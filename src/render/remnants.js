import * as T from 'three';
import {glsl,shader,mesh,rng,TAU} from './common.js';

// Only the launch seed, plane and epoch need to survive a reload. Generate
// the individual orbital elements once per impact and rotate them on GPU.
const vertex=glsl+`
uniform float orbitClock,rupture;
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
  float split=smoothstep(.4,3.,rupture);
  if(spin.w<0.){
    // Exposed mantle fragments fly out along separate trajectories.
    float time=max(0.,rupture-.45+spin.w*.43);
    float expansion=1.-exp(-time*(.18-.28*spin.w));
    center=n*(.63+(a-.63)*expansion)+side*(.24*expansion*time/(1.+time));
    center.xz=rot(time*.053/a)*center.xz;
    t=time;
    heat=1.8*exp(-time*.23)+.04;
  }else{
    center*=1.+split*.31;
    heat=exp(-t*.42)+.32*split*exp(-rupture*.23);
  }
  rock=position+spin.xyz*5.;
  vec3 v=position*(.66+.6*abs(spin.xyz))*(.69+.57*nv(rock*2.7));
  v.xy=rot(spin.y*t*1.43)*v.xy;
  v.yz=rot(spin.x*t*1.21)*v.yz;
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
  constructor(host,common){
    this.host=host;
    this.uniforms={...common,orbitClock:{value:0},rupture:{value:-1}};
    this.material=shader(this.uniforms,fragment,{},vertex);
    this.reset();
  }
  reset(){
    this.batches=[];
    this.count=0;
    this.clock=0;
    this.tick(0,-1);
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
    const shatter=!normal;
    const count=shatter?1350:Math.ceil(6+9*scale*scale);
    this.reserve(this.count+count);
    const {origin,orbit,spin}=this.rocks.geometry.attributes;
    const random=rng(seed),bearing=TAU*random();
    if(normal)this.batches.push([normal.toArray(),scale,radius,seed,epoch]);
    const n=new T.Vector3();
    for(let i=0;i<count;i++){
      if(shatter)n.setFromSphericalCoords(1,Math.acos(2*random()-1),random()*TAU);
      else n.copy(normal);
      const j=this.count++;
      const az=bearing+(random()-.5)*(.055+.42*random()**4);
      const a=shatter?1.04+random()**2*3.8:1.21+random()*.65;
      const large=i===0&&random()<.16*scale;
      const size=shatter ? .012+.138*random()**5 :
        .005+.017*random()**3+(large ? .038+.019*scale : 0);
      origin.setXYZW(j,n.x,n.y,n.z,radius);
      orbit.setXYZW(j,epoch,az,a,size);
      spin.setXYZW(j,random()*2-1,random()*2-1,random()*2-1,shatter?-.1-random():random());
    }
    origin.needsUpdate=orbit.needsUpdate=spin.needsUpdate=true;
    this.rocks.geometry.instanceCount=this.count;
    this.rocks.visible=true;
  }
  tick(dt,rupture){
    this.clock+=dt;
    this.uniforms.orbitClock.value=this.clock;
    this.uniforms.rupture.value=rupture;
    if(this.rocks)this.rocks.visible=this.count>0;
  }
  snapshot(){return {clock:this.clock,batches:this.batches}}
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
    if(broken)this.add(null,1,1,7317);
  }
}
