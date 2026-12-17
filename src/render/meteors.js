import * as T from 'three';
import {group,mesh,glow,points,glsl,vary,add,shader,uniforms,rng,sparkFrag,TAU,clamp,ease,mix} from './common.js';

const Z=new T.Vector3(0,0,1);
const wakeVertex=`
uniform float size,span;
varying vec2 st;
void main(){
  st=uv;
  vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
  vec3 dir=normalize(modelViewMatrix[2].xyz);
  vec3 side=normalize(cross(normalize(-p.xyz),dir));
  float width=size*(1.+2.35*sqrt(st.y)+1.16*st.y);
  p.xyz+=side*position.x*width*3.+dir*(span*st.y-size*.42);
  gl_Position=projectionMatrix*p;
}`;
const wakeFrag=glsl+`
uniform float alpha,ice;
varying vec2 st;
void main(){
  float t=st.y;
  float u=st.x*2.-1.;
  vec3 p=vec3(u*3.,t*10.-tm*8.,tm*.7);
  float eddy=fbm4(p*.96);
  float flame=fbm4(p*3.+eddy);
  float v=u+(eddy-.51)*.29*(.32+t)+.08*sin(t*6.);
  float l=pow(1.-t,1.9);
  float ribbon=exp(-abs(v)*(8.+t*21.));
  float band=exp(-abs(abs(v)-.16)*34.);
  float f=exp(-abs(v)*6.)*l*(.26+1.39*eddy+.47*flame);
  float g=pow(1.-t,.72)*ribbon*2.5;
  vec3 hot=mix(vec3(1.55,.31,.036),vec3(.12,.64,1.31),ice);
  vec3 color=hot*(f*1.25+band*l*.56);
  color+=mix(vec3(1.4,.88,.43),vec3(.43,1.2,1.72),ice)*g*(.78+flame);
  color+=vec3(.41,.22,1.)*exp(-abs(v)*2.4)*t*l*.58;
  gl_FragColor=vec4(color,alpha*(1.-smoothstep(.74,1.,abs(u))));
}`;
const ablatingStone=glsl+vary+`
uniform vec3 axis;
uniform float ice;
void main(){
  vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  float leading=sat(.55-.53*dot(n,axis));
  float grit=fbm4(vP*7.);
  float rim=pow(1.-sat(dot(n,normalize(cameraPosition-vWorld))),2.);
  float melt=exp(-abs(grit-.46)*31.);
  vec3 c=vec3(.28,.102,.07)*grit;
  c+=mix(vec3(1.84,.46,.065),vec3(.33,.69,1.39),ice)*(.23+1.22*melt+rim+leading*leading);
  c+=vec3(1.6,1.31,.99)*pow(leading,5.);
  gl_FragColor=vec4(c,1.);
}`;
const embers=glsl+`
uniform float size,span,alpha,ice;
uniform vec2 res;
varying vec4 tint;
attribute vec3 extra;
void main(){
  float f=fract(position.z+tm*(.71+extra.y*.74));
  float a=f*extra.x;
  vec3 p=vec3(position.xy*(.31+7.*a)*size,a*span*.88);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*size*.82*extra.z*(1.-f)/max(.1,-mv.z),1.,14.);
  tint=vec4(mix(vec3(1.48,.58,.13),vec3(.28,1.,1.4),ice)+.46*extra.y,alpha*(1.-f));
}`;
// The surface event lives on the spinning parent. Debris follows short
// parabolas in the local tangent frame. The front travels over the sphere.
const ejecta=glsl+`
uniform vec2 drift;
uniform float elapsed,strength;
uniform vec2 res;
varying vec4 tint;
attribute vec3 extra;
void main(){
  float life=.45+extra.x*2.35,t=min(1.,elapsed/life);
  vec2 xy=(position.xy*.26+drift*.13)*elapsed*strength;
  float h=.15*elapsed*(life-elapsed)*strength;
  vec3 p=normalize(vec3(xy,1.))*(1.031+h)-vec3(0.,0.,1.);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*strength*(.004+.016*extra.y)*(1.-t*.52)/max(.15,-mv.z),1.,28.);
  vec3 c=mix(vec3(2.,.39,.087),vec3(1.27,1.13,.69),extra.z);
  tint=vec4(mix(c,vec3(.78,.12,.016),t),1.-smoothstep(.62,1.,t));
}`;
// A low rolling curtain follows the globe. Hotter material rises downrange.
const plumeVertex=`
uniform float elapsed,strength;
uniform vec2 drift;
varying vec2 tex;
varying vec3 state;
void main(){
  float id=float(gl_InstanceID);
  float seed=fract(sin(id*78.23+1.)*4357.1);
  float dust=step(17.5,id);
  float t=max(0.,elapsed-.04-seed*mix(.65,.13,dust));
  float growth=1.-exp(-t*1.6);
  float a=id*2.39996;
  vec2 radial=vec2(cos(a),sin(a));
  vec2 xy=radial*mix(.085*growth,(.22+.09*seed)*(1.-exp(-t*1.2)),dust);
  xy+=drift*growth*mix(.17,.055,dust);
  float h=mix((.09+.23*seed)*growth+.018*t,.024*growth,dust);
  vec3 p=normalize(vec3(xy*strength,1.))*(1.033+h*strength)-vec3(0.,0.,1.);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  float radius=(.055+.066*seed)*(.4+growth+.12*t)*strength;
  mv.xy+=position.xy*2.*radius*smoothstep(0.,.16,t);
  gl_Position=projectionMatrix*mv;
  tex=uv*2.-1.;
  state=vec3(t,seed,dust);
}`;
const plumeFrag=glsl+`
varying vec2 tex;
varying vec3 state;
void main(){
  float r=dot(tex,tex);
  if(r>1.)discard;
  float t=state.x;
  float n=fbm4(vec3(tex*2.4+state.y*41.,state.y*13.+t*.65));
  float density=smoothstep(.04,.68,1.-r+1.28*(n-.56))*(1.-r);
  float heat=exp(-t*2.3)*(1.-.85*state.z);
  vec3 ash=mix(vec3(.065,.048,.055),vec3(.61,.49,.39),n*n+.14*tex.y+.12);
  vec3 ember=mix(vec3(.7,.064,.008),vec3(2.8,1.56,.53),smoothstep(.24,.73,n));
  gl_FragColor=vec4(ash+ember*heat,density*.74*(1.-smoothstep(1.1,4.3,t)));
}`;
const rippleVertex=`
uniform float elapsed,strength;
varying vec2 st;
void main(){
  st=uv;
  float a=uv.x*6.283185;
  float r=(1.-exp(-elapsed*2.3))*.52*strength*(.73+.45*uv.y);
  vec3 p=vec3(sin(r)*cos(a),sin(r)*sin(a),cos(r))*1.032-vec3(0.,0.,1.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const rippleFrag=`
uniform float elapsed;
varying vec2 st;
void main(){
  float d=st.y-.59+.022*sin(st.x*69.115)+.013*sin(st.x*157.08);
  float l=exp(-abs(d)*28.)+.46*exp(-abs(d+.16)*48.)+.19*exp(-abs(d)*5.);
  vec3 c=mix(vec3(1.48,.59,.14),vec3(.41,.88,1.2),smoothstep(.15,1.,elapsed));
  gl_FragColor=vec4(c,1.15*l*exp(-elapsed*1.82));
}`;
const rockVertex=glsl+`
varying vec3 vP,vWorld,vN;
void main(){
  vP=position;
  vN=normal;
  vec3 p=position*(.66+.57*nv(position*3.));
  vec4 world=modelMatrix*vec4(p,1.);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
function particleSeed(){
  const r=rng(1207),velocity=[],debris=[],extra=[];
  for(let i=0;i<410;i++){
    const a=r()*TAU,l=r();
    velocity.push(Math.cos(a)*l,Math.sin(a)*l,r());
    debris.push(Math.cos(a)*l,Math.sin(a)*l,.26+r()*.7);
    extra.push(r(),r(),r());
  }
  return {velocity,debris,extra};
}
const data=particleSeed();
function projectile(host,surface,common){
  const u={...common,...uniforms({ice:0,size:.025,span:.91,alpha:1,axis:new T.Vector3(),elapsed:0,strength:1})};
  const trail=group(host),hit=group(surface);
  u.drift={value:new T.Vector2()};
  const quad=new T.PlaneGeometry(1,1);
  const plume=new T.InstancedBufferGeometry();
  plume.index=quad.index;
  plume.attributes=quad.attributes;
  plume.instanceCount=56;
  mesh(hit,plume,shader(u,plumeFrag,{transparent:true,depthWrite:false},plumeVertex),9).frustumCulled=false;
  const stone=mesh(trail,new T.IcosahedronGeometry(1,4),shader(u,ablatingStone,{},rockVertex),7);
  const streak=mesh(trail,new T.PlaneGeometry(1,1,1,32),
    shader(u,wakeFrag,{...add,side:T.DoubleSide,forceSinglePass:true},wakeVertex),8);
  streak.frustumCulled=false;
  const halo=glow(trail,[1.68,.41,.09],.27,9,1);
  const groupValues={position:[data.velocity,3],extra:[data.extra,3]};
  points(trail,u,groupValues,embers,sparkFrag,9);
  points(hit,u,{position:[data.debris,3],extra:[data.extra,3]},ejecta,sparkFrag,10);
  const front=mesh(hit,new T.PlaneGeometry(1,1,128,8),
    shader(u,rippleFrag,{...add,side:T.DoubleSide,forceSinglePass:true},rippleVertex),8);
  front.frustumCulled=false;
  const blast=glow(hit,[2.98,1.44,.51],.66,10,1);
  blast.position.z=.039;
  const fire=glow(hit,[2.,.33,.05],.36,11);
  fire.position.z=.058;
  trail.visible=hit.visible=false;
  return {u,trail,hit,stone,halo,blast,fire,active:false,start:new T.Vector3(),end:new T.Vector3(),q:new T.Vector3()};
}

// Fixed pool bounds memory use even when a whole swarm is launched by hand.
export class Showers {
  constructor(host,surface,common,scars){
    this.slots=Array.from({length:7},()=>projectile(host,surface,common));
    this.scars=scars;
    this.surface=surface;
    this.rnd=rng(806);
    this.reset();
  }
  reset(){
    this.scars.length=0;
    for(const s of this.slots)s.active=s.trail.visible=s.hit.visible=false;
    this.turn=0;this.cursor=0;this.delay=1.35;
  }
  launch(q=null,manual=false){
    const s=this.slots[this.cursor++%this.slots.length],u=s.u;
    const r=this.rnd,sign=r()>.5?1:-1;
    const size=manual?.037:q?.025+r()*.009:.009+r()*.015;
    const ice=!q&&r()>.32;
    s.active=true;s.landed=false;s.manual=manual;s.impact=!!q;
    s.trail.visible=true;s.hit.visible=false;
    s.time=0;s.duration=q?(manual?1.14:1.48):2.1+r()*.63;
    u.size.value=size;u.ice.value=+ice;
    u.strength.value=size/.035;u.span.value=q?1.17:1.52;
    s.halo.material.uniforms.tint.value.set(...(ice?[.37,1.2,2.5]:[2.,.53,.074]));
    s.halo.scale.setScalar(size*13.4);
    s.stone.scale.set(size,.91*size,size*1.26);
    if(q){
      s.q.copy(q).normalize();
      s.end.copy(s.q).applyQuaternion(this.surface.quaternion);
      const side=Math.abs(s.end.x)>.39?Math.sign(s.end.x):sign;
      const v=new T.Vector3(side*(1.25+r()*.75),1.74,1.05);
      v.addScaledVector(s.end,Math.max(.46-s.end.dot(v),0));
      s.start.copy(s.end).add(v);
      this.delay=4.05;
    }else{
      // Closest approach stays outside the atmosphere, including at midpass.
      const a=(.08+r()*.29)*sign;
      const b=new T.Vector3(Math.sin(a),Math.cos(a),0).multiplyScalar(.46+.36*r());
      b.z=1.07;
      const f=new T.Vector3(Math.cos(a),-Math.sin(a),.02).multiplyScalar(3.3*sign);
      s.start.copy(b).add(f);
      s.end.copy(b).sub(f);
    }
    return s;
  }
  automatic(impact){
    const r=this.rnd;
    if(!impact)return this.launch();
    const n=new T.Vector3(-.43+.94*r(),.05+r()*.54,.82).normalize();
    n.applyQuaternion(this.surface.quaternion.clone().invert());
    return this.launch(n);
  }
  tick(dt,visible,auto,sound){
    for(const scar of this.scars)scar.t+=dt;
    if(visible&&auto&&dt>0&&(this.delay-=dt)<=0){
      const hit=this.turn++%3!==1;
      this.automatic(hit);
      if(!hit)sound?.('pass');
      this.delay=hit?5.5+this.rnd()*2:4.1+this.rnd()*2;
    }
    for(const s of this.slots){
      if(!s.active)continue;
      const u=s.u;
      s.time+=dt;
      const f=clamp(s.time/s.duration),after=Math.max(0,s.time-s.duration);
      if(s.impact)s.end.copy(s.q).applyQuaternion(this.surface.quaternion);
      const a=f*(.76+.24*f);
      s.trail.position.lerpVectors(s.start,s.end,a);
      u.axis.value.subVectors(s.start,s.end).normalize();
      s.trail.quaternion.setFromUnitVectors(Z,u.axis.value);
      s.stone.rotation.set(s.time*3.,s.time*4.,s.time*.9);
      u.alpha.value=ease(0,.14,f)*(s.impact?1.-ease(0,.18,after):1.-ease(.89,1,f));
      s.halo.material.uniforms.opacity.value=u.alpha.value;
      s.stone.visible=f<1;
      s.trail.visible=visible&&u.alpha.value>.001;
      if(f>=1&&s.impact){
        if(!s.landed){
          s.landed=true;
          this.scars.unshift({n:s.q.clone(),radius:u.size.value*2.82,t:0});
          this.scars.length=Math.min(this.scars.length,10);
          s.hit.position.copy(s.q);
          s.hit.quaternion.setFromUnitVectors(Z,s.q);
          const incoming=u.axis.value.clone().negate()
            .applyQuaternion(this.surface.quaternion.clone().invert())
            .applyQuaternion(s.hit.quaternion.clone().invert());
          u.drift.value.set(incoming.x,incoming.y);
          if(visible)sound?.(s.manual?'crater':'rumble');
        }
        u.elapsed.value=after;
        const size=u.strength.value;
        s.blast.scale.setScalar(size*(.31+.64*ease(0,.24,after)));
        s.fire.scale.setScalar(size*(.14+.52*ease(0,1.8,after)));
        s.blast.material.uniforms.opacity.value=3.8*Math.exp(-after*19)+1.3*Math.exp(-after*4.6);
        s.fire.material.uniforms.opacity.value=1.2*Math.exp(-after*1.79);
        s.hit.visible=visible;
      }
      if(f>=1&&(!s.impact||after>5))s.active=s.hit.visible=s.trail.visible=false;
    }
  }
}
