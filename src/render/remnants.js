import * as T from 'three';
import {Accretion,fragment as piece} from './accretion.js';
import {DebrisField} from './debris.js';
import {glsl,shader,mesh,rng,TAU,ease,mix} from './common.js';

// Only the launch seed, plane and epoch need to survive a reload. Generate
// the individual orbital elements once per impact and rotate them on GPU.
const vertex=glsl+`
uniform float orbitClock;
attribute vec4 origin,orbit,spin;
varying vec3 rock,oriented;
varying float heat;
void main(){
  float t=max(0.,orbitClock-orbit.x);
  vec3 n=origin.xyz;
  vec3 x=normalize(cross(n,abs(n.y)<.93?vec3(0,1,0):vec3(1,0,0)));
  vec3 side=x*cos(orbit.y)+cross(n,x)*sin(orbit.y);
  float a=orbit.z;
  float rate=sqrt(.32/(a*a*a));
  float angle=rate*t*smoothstep(0.,2.8,t);
  float lift=1.-exp(-t*(.55+spin.w));
  float radius=mix(origin.w,a+.046*sin(angle*2.+spin.z),lift);
  vec3 center=(n*cos(angle)+side*sin(angle))*radius;
  heat=exp(-t*.42);
  rock=position+spin.xyz*5.;
  vec3 v=position*(.66+.6*abs(spin.xyz))*(.69+.57*nv(rock*2.7));
  t*=.045/(orbit.w+.044);
  v.xy=rot(spin.y*t*.63)*v.xy;
  v.yz=rot(spin.x*t*.51)*v.yz;
  oriented=mat3(modelMatrix)*v;
  float size=orbit.w*smoothstep(0.,.57,t);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(center+size*v,1.);
}`;
const fragment=glsl+`
varying vec3 rock,oriented;
varying float heat;
void main(){
  vec3 normalV=normalize(cross(dFdx(oriented),dFdy(oriented)));
  float grain=fbm4(rock*7.);
  float veins=exp(-49.*abs(grain-.54));
  vec3 stone=mix(vec3(.056,.044,.056),vec3(.58,.45,.38),grain);
  vec3 c=stone*(.21+1.51*max(0.,dot(normalV,lightDir)));
  c+=vec3(2.17,.47,.038)*(grain+veins)*heat;
  gl_FragColor=vec4(c,1.);
}`;

export class Remnants {
  constructor(host,common,surface){
    this.host=host;
    this.surface=surface;
    this.uniforms={...common,orbitClock:{value:0}};
    this.material=shader(this.uniforms,fragment,{},vertex);
    this.reset();
  }
  reset(){
    this.sim=this.after=null;
    this.view=new T.Quaternion();
    if(this.field){this.field.root.visible=false;this.field.previous=null}
    this.batches=[];
    this.count=0;
    this.clock=0;
    this.tick(0);
    if(this.rocks)this.rocks.geometry.instanceCount=0;
  }
  reserve(count){
    if(this.capacity>=count)return;
    this.capacity=2**Math.ceil(Math.log2(Math.max(128,count)));
    const base=new T.IcosahedronGeometry(1,1);
    const geo=new T.InstancedBufferGeometry();
    geo.setAttribute('position',base.attributes.position);
    for(const key of ['origin','orbit','spin']){
      const array=new Float32Array(this.capacity*4);
      if(this.rocks)array.set(this.rocks.geometry.attributes[key].array);
      geo.setAttribute(key,new T.InstancedBufferAttribute(array,4));
    }
    if(this.rocks){
      this.rocks.geometry.dispose();
      this.rocks.geometry=geo;
    }else{
      this.rocks=mesh(this.host,geo,this.material,1);
      this.rocks.frustumCulled=false;
      this.rocks.layers.set(1);
    }
  }
  add(normal,scale,radius=1,seed=Math.floor(Math.random()*2147483647),epoch=this.clock){
    if(!normal){this.breakApart(seed);return}
    const count=Math.ceil(6+9*scale*scale);
    this.reserve(this.count+count);
    const {origin,orbit,spin}=this.rocks.geometry.attributes;
    const random=rng(seed),bearing=TAU*random();
    this.batches.push([normal.toArray(),scale,radius,seed,epoch]);
    const n=normal;
    for(let i=0;i<count;i++){
      const j=this.count++;
      const az=bearing+(random()-.5)*(.055+.42*random()**4);
      const a=1.21+random()*.65;
      const large=i===0&&random()<.16*scale;
      const size=.005+.017*random()**3+(large ? .038+.019*scale : 0);
      origin.setXYZW(j,n.x,n.y,n.z,radius);
      orbit.setXYZW(j,epoch,az,a,size);
      spin.setXYZW(j,random()*2-1,random()*2-1,random()*2-1,random());
    }
    origin.needsUpdate=orbit.needsUpdate=spin.needsUpdate=true;
    this.rocks.geometry.instanceCount=this.count;
    this.rocks.visible=true;
  }
  // Sample the orbital shader at breakup. From here on each fragment
  // carries its own velocity, including the tangential component.
  breakApart(seed){
    const debris=[];
    if(this.count){
      const {origin,orbit,spin}=this.rocks.geometry.attributes;
      for(let i=0;i<this.count;i++){
        const n=new T.Vector3().fromBufferAttribute(origin,i);
        const x=n.clone().cross(Math.abs(n.y)<.93?new T.Vector3(0,1,0):new T.Vector3(1,0,0)).normalize();
        const side=x.applyAxisAngle(n,orbit.getY(i));
        const t=this.clock-orbit.getX(i),a=orbit.getZ(i);
        const rate=Math.sqrt(.32/a**3),angle=rate*t*ease(0,2.8,t);
        const h=.55+spin.getW(i),lift=1-Math.exp(-t*h);
        const radius=mix(origin.getW(i),a+.046*Math.sin(angle*2+spin.getZ(i)),lift);
        const radial=n.clone().multiplyScalar(Math.cos(angle)).addScaledVector(side,Math.sin(angle));
        const vel=side.multiplyScalar(Math.cos(angle)).addScaledVector(n,-Math.sin(angle))
          .multiplyScalar(rate*radius*ease(0,2.8,t)).addScaledVector(radial,h*(a-radius));
        const phase=.5+.5*spin.getX(i);
        if(t<.8){
          // Fresh ejecta leave the impact in a cone, not a single stack.
          const fan=new T.Vector3().fromBufferAttribute(spin,i);
          radial.addScaledVector(fan,.16*(1-t/.8)).normalize();
          vel.addScaledVector(fan,.22);
        }
        debris.push(piece(radial.multiplyScalar(radius),vel,orbit.getW(i),phase<.3?1:0,phase,Math.exp(-t*.42)));
      }
    }
    if(this.after){
      const main=this.after.largest;
      for(const b of this.after.bodies){
        if(b===main||b.pos.distanceTo(main.pos)>120*main.radius)continue;
        b.pos.sub(main.pos).multiplyScalar(1/main.radius).applyQuaternion(this.view);
        b.vel.sub(main.vel).multiplyScalar(1/main.radius).applyQuaternion(this.view);
        b.impacts.length=0;
        debris.push(b);
      }
      this.after=null;
    }
    this.batches=[];
    this.view.identity();
    this.sim=new Accretion(seed,debris);
    this.tick(0);
  }
  rotate(dx,dy){
    this.view.premultiply(new T.Quaternion().setFromEuler(new T.Euler(dy,dx,0))).normalize();
  }
  tick(dt){
    this.clock+=dt;
    this.uniforms.orbitClock.value=this.clock;
    if(this.rocks)this.rocks.visible=!this.sim&&this.count>0;
    const active=this.sim||this.after;
    if(!active)return;
    active.advance(dt);
    if(this.sim)this.count=active.bodies.length;
    this.field??=new DebrisField(this.host,this.uniforms,this.surface);
    this.field.root.quaternion.copy(this.view);
    this.field.update(active,!!this.after);
  }
  snapshot(){
    return {clock:this.clock,batches:this.batches,view:this.view.toArray(),
      simulation:this.sim?.snapshot(),survivors:this.after?.snapshot()};
  }
  restore(data,broken){
    this.reset();
    if(Number.isFinite(data?.clock))this.clock=Math.max(0,data.clock);
    for(const batch of Array.isArray(data?.batches)?data.batches:[]){
      if(!Array.isArray(batch))continue;
      const [point,scale,radius,seed,epoch]=batch;
      if(!Array.isArray(point)||point.length!==3||!point.every(Number.isFinite)||
         ![scale,radius,seed,epoch].every(Number.isFinite)||scale<=0||scale>4)continue;
      this.add(new T.Vector3().fromArray(point).normalize(),scale,radius,seed,epoch);
    }
    if(broken){
      this.sim=Accretion.restore(data?.simulation);
      if(!this.sim)this.breakApart(7317);
    }else this.after=Accretion.restore(data?.survivors);
    if(data?.view?.length===4&&Array.isArray(data.view)&&data.view.every(Number.isFinite))
      this.view.fromArray(data.view).normalize();
    this.tick(0);
  }
}
