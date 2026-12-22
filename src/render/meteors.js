import * as T from 'three';
import {Remnants} from './remnants.js';
import {Hydrosphere} from './hydrology.js';
import {ImpactMap,coolingSeconds,dryThreshold} from './impact-map.js';
import {ejectaField} from './ejecta.js';
import {EscapeStreams} from './escape.js';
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
  float ageSec=max(0.,elapsed-.075*pow(extra.z,4.));
  float life=1.6+extra.x*7.8,t=min(1.,ageSec/life);
  vec2 xy=(position.xy*.16+drift*.044)*min(ageSec,life)*strength;
  float h=(.014+.017*position.z)*life*life*t*(1.-t)*strength;
  float radius=1.031+h-.37*t*t*t*t;
  vec3 p=normalize(vec3(xy,1.))*radius-vec3(0.,0.,1.);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*strength*(.004+.017*pow(extra.y,2.))*(1.-t*.3)/max(.15,-mv.z),1.,14.);
  vec3 c=mix(vec3(2.5,.42,.035),vec3(2.3,1.22,.36),extra.z);
  tint=vec4(mix(c,vec3(.12,.053,.024),smoothstep(.18,.94,t)),step(.0001,ageSec));
  tint.rgb+=vec3(1.4,.38,.053)*extra.y*step(.4,t)*(1.-smoothstep(.0,.027,abs(radius-1.)));
}`;
const shards=glsl+`
uniform float elapsed,strength;
uniform vec2 drift;
varying vec3 rockColor;
void main(){
  float id=float(gl_InstanceID);
  vec3 a=fract(sin(vec3(id+1.)*vec3(17.3,51.8,92.1))*3453.);
  float life=4.2+7.9*a.x;
  float t=sat((elapsed-.06*a.z)/life);
  float angle=id*2.4;
  vec2 xy=(vec2(cos(angle),sin(angle))*(.28+1.04*a.y)+drift*.44)*t;
  float radius=1.006+strength*life*life*.016*t*(1.-t)-.36*t*t*t*t;
  vec3 center=normalize(vec3(xy,1.))*radius-vec3(0.,0.,1.);
  float grit=nv(position*3.7+a*61.);
  vec3 v=position*(.47+a)*(.0018+.0058*pow(a.z,3.))*strength*(.56+.86*grit);
  v.xy=rot(angle+elapsed*(a.x-.5)*4.)*v.xy;
  v.yz=rot(angle+elapsed*(a.y-.5)*3.)*v.yz;
  vec3 normalW=normalize(mat3(modelMatrix)*v);
  rockColor=vec3(.058,.046,.041)+vec3(.4,.31,.24)*sat(dot(normalW,lightDir));
  rockColor+=vec3(2.2,.48,.032)*exp(-t*2.7)*(a.y+1.3*smoothstep(.44,.65,grit));
  rockColor+=vec3(3.,.69,.11)*(.31+a.z)*step(.4,t)*(1.-smoothstep(.0,.044,abs(radius-1.)));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(center+v*smoothstep(0.,.02,t),1.);
}`;
// Trace from the far wall of a loose volume so the camera can enter the dust.
const plumeVertex=`
uniform float strength;
varying vec3 entry,eye,sun;
uniform vec3 lightDir;
void main(){
  entry=(position+vec3(0.,0.,.085))*sqrt(strength);
  mat4 inv=inverse(modelMatrix);
  eye=(inv*vec4(cameraPosition,1.)).xyz;
  sun=normalize(mat3(inv)*lightDir);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(entry,1.);
}`;
const plumeFrag=glsl+`
uniform float elapsed,strength,contact;
uniform vec2 drift;
varying vec3 entry,eye,sun;
void main(){
  float t=elapsed;
  if(t<=.01||t>=9.)discard;
  float scale=sqrt(strength);
  vec3 ray=normalize(entry-eye);
  vec3 center=vec3(0.,0.,.085);
  float farWall=length(entry-eye)/scale;
  float span=min(farWall,2.*dot(entry/scale-center,ray));
  vec3 start=entry/scale-ray*span;
  vec3 planet=eye+vec3(0.,0.,contact);
  float along=-dot(planet,ray);
  float disc=along*along-dot(planet,planet)+1.;
  if(disc>0.&&along>0.)span-=max(0.,farWall-(along-sqrt(disc))/scale);
  if(span<=0.)discard;
  float grow=1.-exp(-t*3.);
  float rise=.25*(1.-exp(-t*.68));
  float fade=smoothstep(.02,.31,t)*(1.-smoothstep(1.,9.,t));
  float stepLen=span/36.;
  vec3 p=start+ray*stepLen*(.28+.44*hash(floor(gl_FragCoord.xy)));
  vec4 acc=vec4(0.);
  for(int i=0;i<36;i++,p+=ray*stepLen){
    float edge=1.-smoothstep(.42,.61,length(p-center));
    float h=(length(p*scale+vec3(0.,0.,contact))-1.)/scale;
    if(edge<=0.||h<=0.||h>.54)continue;
    vec2 xy=p.xy-drift*(h*.31+.012*t);
    float r=length(xy);
    vec3 flow=vec3(xy/(1.+.085*t),h-rise)*17.+seed;
    vec3 roll=warp(flow*.64+vec3(.13*t,0.,-.27*t));
    // A thin ground surge rolls under slower, uneven rising billows.
    float radial=r+.092*roll.x;
    float loft=rise*(.72+.78*roll.y);
    float base=exp(-sq((radial-.265*grow-.012*t)/.085)-sq(h/.062)-t*.54);
    float cloud=exp(-sq((radial-.157*grow-.018*t)/.117)-sq((h-loft)/(.078+.013*t)));
    float envelope=(base+cloud)*edge*fade*smoothstep(.0,.031,h);
    if(envelope<.005)continue;
    vec3 q=flow+2.2*roll+vec3(0.,0.,-.36*t);
    float n=fbm4(q);
    float density=smoothstep(.28,.72,n)*envelope;
    float opacity=1.-exp(-density*stepLen*5.1);
    float lit=sat(.36+.36*sun.z+1.9*(n-fbm4(q+sun*.94))+.25*h);
    vec3 col=mix(vec3(.066,.058,.069),vec3(.72,.63,.52),lit);
    col+=vec3(2.4,.61,.09)*exp(-t*.86-h*7.-r*5.)*(.6+n);
    acc.rgb+=(1.-acc.a)*opacity*col;
    acc.a+=(1.-acc.a)*opacity;
  }
  gl_FragColor=vec4(acc.rgb/max(.001,acc.a),acc.a);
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
  const r=rng(1207),velocity=[],debris=[],extra=[],spray=[];
  for(let i=0;i<4300;i++){
    const a=r()*TAU,l=r();
    if(i<410){
      velocity.push(Math.cos(a)*l,Math.sin(a)*l,r());
      extra.push(r(),r(),r());
    }
    const jet=i%3?a:Math.round(a*9/TAU)*TAU/9+.12*(r()-.5);
    debris.push(Math.cos(jet)*l,Math.sin(jet)*l,.26+r()*.7);
    spray.push(r(),r(),r());
  }
  return {velocity,debris,extra,spray};
}
const data=particleSeed();
function projectile(host,surface,common){
  const u={...common,...uniforms({ice:0,size:.025,span:.91,alpha:1,axis:new T.Vector3(),elapsed:0,strength:1})};
  const trail=group(host),hit=group(surface);
  u.drift={value:new T.Vector2()};
  u.contact={value:1};
  const plume=new T.SphereGeometry(.63,32,20);
  mesh(hit,plume,shader(u,plumeFrag,{transparent:true,depthWrite:false,depthTest:false,side:T.BackSide},plumeVertex),9).frustumCulled=false;
  const stone=mesh(trail,new T.IcosahedronGeometry(1,4),shader(u,ablatingStone,{},rockVertex),7);
  const streak=mesh(trail,new T.PlaneGeometry(1,1,1,32),
    shader(u,wakeFrag,{...add,side:T.DoubleSide,forceSinglePass:true},wakeVertex),8);
  streak.frustumCulled=false;
  const halo=glow(trail,[1.68,.41,.09],.27,9,1);
  const groupValues={position:[data.velocity,3],extra:[data.extra,3]};
  points(trail,u,groupValues,embers,sparkFrag,9);
  points(hit,u,{position:[data.debris,3],extra:[data.spray,3]},ejecta,sparkFrag,10);
  const chips=new T.InstancedBufferGeometry();
  chips.attributes=new T.IcosahedronGeometry(1,1).attributes;
  chips.instanceCount=240;
  mesh(hit,chips,shader(u,'varying vec3 rockColor; void main(){gl_FragColor=vec4(rockColor,1.);}',{},shards),4).frustumCulled=false;
  const blast=glow(hit,[2.98,1.44,.51],.66,10,1);
  blast.position.z=.039;
  const fire=glow(hit,[2.,.33,.05],.36,11);
  fire.position.z=.058;
  trail.visible=hit.visible=false;
  const dust=ejectaField(hit,u);
  // Include dynamically created effects in the terrain depth pass during zoom.
  for(const root of [trail,hit])root.traverse(obj=>obj.layers.set(1));
  return {u,trail,hit,stone,halo,blast,fire,dust,active:false,idle:0,start:new T.Vector3(),end:new T.Vector3(),q:new T.Vector3()};
}

function disposeProjectile(s){
  for(const root of [s.trail,s.hit]){
    root.removeFromParent();
    root.traverse(obj=>{
      obj.geometry?.dispose();
      obj.material?.dispose();
    });
  }
  s.active=s.trail.visible=s.hit.visible=false;
}

export class Showers {
  constructor(host,surface,common,scars){
    this.escape=new EscapeStreams(host);
    this.remnants=new Remnants(host,common,surface);
    this.slots=[];
    this.createProjectile=()=>projectile(host,surface,common);
    this.scars=scars;
    this.map=new ImpactMap();
    this.waterCycle=new Hydrosphere();
    this.revision=0;
    this.surface=surface;
    this.rnd=rng(806);
    this.reset();
  }
  snapshot(){
    return {version:2,cooling:this.cooling,delay:this.delay,core:this.core,rupture:this.rupture,rocks:this.remnants.snapshot(),
      dry:this.map.encodeDry(),loss:this.waterCycle.loss,last:this.lastImpact?.toArray(),archive:this.map.encode(),hits:this.scars.map(s=>({
      point:s.n.toArray(),radius:s.radius,manual:s.manual,escaped:s.escaped,condensate:s.condensate,initialSea:s.initialSea,at:Date.now()-1000*s.t
    }))};
  }
  restore(data){
    this.reset();
    if(data?.version===2)this.map.restore(data.archive,data.dry);
    this.waterCycle.reset(data?.loss);
    this.core=Number.isFinite(data?.core)?clamp(data.core):1;
    this.cooling=this.core>0&&data?.cooling===true;
    if(this.cooling&&Number.isFinite(data.delay))this.delay=clamp(data.delay,0,45);
    this.rupture=this.core===0?Math.max(0,Number.isFinite(data.rupture)?data.rupture:20):-1;
    this.remnants.restore(data?.rocks,this.core===0);
    if(Array.isArray(data?.last)&&data.last.length===3&&data.last.every(Number.isFinite))
      this.lastImpact=new T.Vector3().fromArray(data.last).normalize();
    for(const s of Array.isArray(data?.hits)?data.hits:[]){
      if(!Array.isArray(s?.point)||s.point.length!==3||!s.point.every(Number.isFinite)||
         !Number.isFinite(s.at)||!Number.isFinite(s.radius)||s.radius<=0||s.radius>1)continue;
      const n=new T.Vector3().fromArray(s.point);
      if(n.lengthSq()<.5)continue;
      const scar={n:n.normalize(),radius:s.radius,manual:!!s.manual,t:Math.max(0,(Date.now()-s.at)/1000)};
      scar.escaped=Number.isFinite(s.escaped)?clamp(s.escaped):0;
      scar.condensate=Number.isFinite(s.condensate)?clamp(s.condensate):0;
      scar.initialSea=Number.isFinite(s.initialSea)?clamp(s.initialSea):.5;
      if(data.dry===undefined&&scar.manual&&scar.radius>dryThreshold)this.map.stamp(scar,true);
      if(scar.t<coolingSeconds)this.scars.push(scar);
      if(s.manual&&!this.lastImpact)this.lastImpact=n.clone();
      if(data.version!==2)this.map.stamp(scar);
    }
    if(data?.version===2&&data.dry===undefined)this.map.recoverDryBasins();
  }
  reset(keep=false){
    if(keep)return;
    this.escape.clear();
    this.resetSurface();
  }
  resetSurface(){
    this.remnants.reset();
    this.core=1;this.rupture=-1;this.cooling=false;
    this.waterCycle.reset();
    this.scars.length=0;this.lastImpact=null;this.map.clear();this.revision++;
    for(const s of this.slots)disposeProjectile(s);
    this.slots.length=0;
    this.turn=0;this.delay=1.35;
  }
  reform(){
    const {sim,view}=this.remnants;
    if(this.core!==0||!sim?.ready)return null;
    const ice=sim.largest.ice/sim.largest.mass;
    // Escaping streams are already independent of the old planet.
    this.resetSurface();
    this.remnants.after=sim;
    this.remnants.view=view;
    this.remnants.tick(0);
    this.cooling=true;
    this.delay=45;
    return {seed:1+49*((sim.seed*0.61803398875)%1),water:clamp(.19+1.65*ice,.19,.76)};
  }
  launch(q=null,manual=false,scale=1){
    if(this.core<=0)return;
    let s=this.slots.find(slot=>!slot.active);
    if(!s){
      s=this.createProjectile();
      this.slots.push(s);
    }
    s.idle=0;
    const u=s.u;
    const r=this.rnd,sign=r()>.5?1:-1;
    const size=manual?.047*scale:q?.025+r()*.009:.009+r()*.015;
    const ice=!q&&r()>.32;
    s.active=true;s.landed=false;s.manual=manual;s.impact=!!q;
    s.dust.reset();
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
      const depth=Math.max(0,-this.map.height(s.q));
      // Steepen the final approach so deep crater walls do not block the shot.
      if(depth>.02)v.lerp(s.end.clone().multiplyScalar(v.length()),ease(.02,.23,depth)*.84);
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
  tick(dt,inOrbit,auto,sound,supply=.5,age=4){
    this.escape.tick(dt,this.core===0);
    if(this.rupture>=0)this.rupture+=dt;
    this.remnants.tick(dt);
    // Keep recently finished effects reusable, then free memory after a burst.
    for(let i=this.slots.length-1;i>=0;i--){
      const s=this.slots[i];
      if(!s.active&&(s.idle+=dt)>15){
        disposeProjectile(s);
        this.slots.splice(i,1);
      }
    }
    for(const scar of this.scars)scar.t+=dt;
    while(this.scars.length&&this.scars.at(-1).t>=coolingSeconds)this.scars.pop();
    if(this.core>0&&inOrbit&&auto&&dt>0&&(this.delay-=dt)<=0){
      // Preserve the former three-event cadence, replacing every second hit with a flyby.
      const phase=this.turn++%6;
      this.automatic(phase===0);
      if(phase!==0)sound?.('pass');
      this.delay=phase%3===1?4.1+this.rnd()*2:5.5+this.rnd()*2;
    }
    for(const s of this.slots){
      if(!s.active)continue;
      const u=s.u;
      s.time+=dt;
      const f=clamp(s.time/s.duration),after=Math.max(0,s.time-s.duration);
      if(s.impact&&!s.landed){
        this.waterCycle.sample(supply,this.scars);
        s.contact=this.map.surfaceRadius(s.q,this.scars,this.waterCycle.sea,age);
        s.end.copy(s.q).applyQuaternion(this.surface.quaternion).multiplyScalar(s.contact);
      }
      const a=f*(.76+.24*f);
      s.trail.position.lerpVectors(s.start,s.end,a);
      u.axis.value.subVectors(s.start,s.end).normalize();
      s.trail.quaternion.setFromUnitVectors(Z,u.axis.value);
      s.stone.rotation.set(s.time*3.,s.time*4.,s.time*.9);
      u.alpha.value=ease(0,.14,f)*(s.impact?1.-ease(0,.18,after):1.-ease(.89,1,f));
      s.halo.material.uniforms.opacity.value=u.alpha.value;
      s.stone.visible=f<1;
      s.trail.visible=u.alpha.value>.001;
      if(f>=1&&s.impact){
        if(!s.landed){
          s.landed=true;
          const normal=s.end.clone().normalize(),scale=u.size.value/.047;
          this.escape.launch(normal,scale,.09,s.contact);
          this.remnants.add(normal,scale,s.contact);
          if(s.manual&&scale>3.25){
            const penetration=ease(.06,.24,1-s.contact);
            this.core=Math.max(0,this.core-(.25+.135*penetration)*(scale/4)**2);
            if(this.core===0){
              this.cooling=false;this.rupture=0;
              this.remnants.breakApart(Math.floor(Math.random()*2147483647));
              for(const other of this.slots)if(other!==s&&!other.landed){
                other.active=other.trail.visible=other.hit.visible=false;
              }
            }
          }
          // Reserve the impact history for player strikes during ambient showers.
          this.scars.unshift({n:s.q.clone(),radius:u.size.value*(s.manual?3.8:2.82),t:after,manual:s.manual});
          this.waterCycle.impact(this.scars[0],supply,age,this.scars);
          this.map.stamp(this.scars[0]);
          if(s.manual)this.lastImpact=s.q.clone();
          this.revision++;
          s.hit.position.copy(s.q).multiplyScalar(s.contact);
          u.contact.value=s.contact;
          s.hit.quaternion.setFromUnitVectors(Z,s.q);
          const incoming=u.axis.value.clone().negate()
            .applyQuaternion(this.surface.quaternion.clone().invert())
            .applyQuaternion(s.hit.quaternion.clone().invert());
          u.drift.value.set(incoming.x,incoming.y);
          if(inOrbit||s.manual)sound?.(s.manual?'crater':'rumble');
        }
        u.elapsed.value=after;
        s.dust.update(after);
        const size=u.strength.value;
        s.blast.scale.setScalar(size*(.31+.64*ease(0,.24,after)));
        s.fire.scale.setScalar(size*(.14+.52*ease(0,1.8,after)));
        s.blast.material.uniforms.opacity.value=3.8*Math.exp(-after*19)+1.3*Math.exp(-after*4.6);
        s.fire.material.uniforms.opacity.value=1.55*Math.exp(-after*.72);
        s.hit.visible=true;
      }
      if(f>=1&&(!s.impact||after>12.7))s.active=s.hit.visible=s.trail.visible=false;
    }
  }
}
