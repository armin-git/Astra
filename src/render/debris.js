import * as T from 'three';
import {add,alpha,ease,rng,glsl,group,mesh,shader,points} from './common.js';

// The same local coordinates drive the silhouette, mineral layers and melt
// field. All three turn with the fragment, independent of camera motion.
const vertex=glsl+`
attribute vec4 centerSize,state,phase;
varying vec3 localP,radial,worldP;
varying vec4 geology;
varying vec3 event;
void main(){
  float seedV=state.x;
  float roundness=smoothstep(.20,.58,centerSize.w);
  vec3 d=position;
  localP=d+vec3(seedV*31.,seedV*17.,seedV*6.);
  vec3 axes=.92+.47*warp(vec3(35.*seedV));
  float shape=fbm4(localP*2.8);
  vec3 stone=d*axes*(.72+.5*shape);
  // Broken faces cut through the original rock in different planes.
  vec3 fracture=normalize(vec3(.8,seedV-.5,.38));
  stone-=fracture*max(0.,dot(stone,fracture)-.37-.27*seedV);
  stone.y=max(stone.y,-.32-.41*fract(seedV*23.));
  stone.z=min(stone.z,.47+.33*fract(seedV*57.));
  stone+=.077*warp(localP*6.);
  vec3 v=mix(stone,d*(.99+.025*shape),roundness);
  v.xy=rot(state.y+seedV*8.)*v.xy;
  v.yz=rot(state.y*.61-seedV*12.)*v.yz;
  radial=mat3(modelMatrix)*v;
  worldP=(modelMatrix*vec4(centerSize.xyz+centerSize.w*v,1.)).xyz;
  geology=vec4(state.z,state.w,shape,roundness);
  event=phase.xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
}`;
const fragment=glsl+`
varying vec3 localP,radial,worldP,event;
varying vec4 geology;
uniform vec3 furnace;
uniform float timeSince;
void main(){
  vec3 p=localP;
  float metal=1.-step(.45,abs(geology.x-1.));
  float ice=1.-step(.45,abs(geology.x-2.));
  float mantle=step(2.5,geology.x);
  float heat=geology.y;
  float ageV=timeSince*.085;
  vec3 flow=p*3.8+.63*warp(p*4.3+ageV)+.34*warp(p*9.-ageV*.6);
  float grain=fbm4(p*14.);
  float strata=sin(p.y*63.+18.*geology.z+grain*8.);
  float relief=grain+.05*strata;
  vec3 face=normalize(cross(dFdx(worldP),dFdy(worldP)));
  vec3 n=normalize(mix(face,normalize(radial),.19+.77*geology.w));
  vec3 dp=dFdx(worldP),dq=dFdy(worldP);
  vec3 slope=cross(dq,n)*dFdx(relief)+cross(n,dp)*dFdy(relief);
  n=normalize(n-.0023*slope/max(1.e-8,abs(dot(dp,cross(dq,n)))));
  float ore=smoothstep(.41,.67,relief);
  vec3 base=mix(vec3(.052,.045,.057),vec3(.54,.32,.20),ore);
  base=mix(base,vec3(.12,.21,.24),smoothstep(.52,.69,geology.z)*.94);
  base=mix(base,mix(vec3(.086,.098,.126),vec3(.52,.54,.59),ore),metal);
  base=mix(base,mix(vec3(.055,.23,.35),vec3(.81,.96,1.),ore),ice);
  base*=1.-.7*mantle;
  vec3 view=normalize(cameraPosition-worldP);
  float rim=pow(1.-sat(dot(n,view)),3.);
  float diffuse=max(0.,dot(n,lightDir));
  float shine=pow(max(0.,dot(n,normalize(view+lightDir))),mix(19.,74.,metal));
  vec3 toFire=furnace-worldP;
  float bounce=max(0.,dot(n,normalize(toFire)))/(1.+dot(toFire,toFire)*1.7);
  vec3 color=base*(vec3(.19,.23,.32)+vec3(1.72,1.61,1.49)*diffuse);
  color+=vec3(.48,.72,1.)*(rim*(.13+.55*ice+.24*metal)+shine*(.13+1.65*metal+.89*ice));
  color+=vec3(1.,.22,.039)*base*bounce*(1.1+4.*exp(-timeSince*.061));
  float seam=abs(fbm4(flow+vec3(0.,ageV*.63,0.))-.5+.093*(grain-.5));
  float plates=fbm4(flow*.72+warp(p*8.-ageV)*.25);
  float crust=smoothstep(.018,.17,seam+.16*grain-.074*heat+.23*(plates-.45));
  float channel=exp(-seam*54.);
  float lava=smoothstep(.18,1.13,heat)*(1.-crust)*(.29+.27*mantle+.44*heat);
  float liquid=sat(lava+channel*heat*.85+event.x*(.55+channel));
  color=mix(color,vec3(.55,.017,.002),liquid);
  color+=vec3(1.27,.158,.01)*liquid*liquid+vec3(2.55,.92,.13)*liquid*(channel+.09*lava);
  color+=vec3(2.3,.71,.12)*event.x*(.26+rim);
  gl_FragColor=vec4(color,event.y);
}`;

// A hot spray is emitted with each mantle slab. Fine droplets decouple
// and coast away, while the heavier fragments continue to attract each other.
const sprayVertex=glsl+`
attribute vec4 source,drift;
uniform float timeSince;
varying vec4 tint;
void main(){
  float t=timeSince;
  float temp=source.w*exp(-t*drift.w)*(1.-smoothstep(42.,55.,t));
  vec4 eye=modelViewMatrix*vec4(source.xyz+drift.xyz*t,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp((2.3+source.w*5.6)*5./max(.1,-eye.z),.75,21.);
  tint=vec4(mix(vec3(.57,.11,.041),vec3(3.5,.49,.02)+vec3(.64,.79,.17)*temp,temp),
    smoothstep(0.,.55,t)*min(1.,temp*1.54)*(.7+.3*sin(source.x*52.+t*1.4)));
}`;
const sprayFragment=`
varying vec4 tint;
void main(){
  float r=length(gl_PointCoord-.5)*2.;
  gl_FragColor=vec4(tint.rgb,tint.a*(exp(-r*r*16.)+.19*exp(-r*r*3.4)));
}`;
const dustVertex=glsl+`
attribute vec4 anchor,plume;
uniform float timeSince;
varying vec4 tint;
varying float id;
void main(){
  vec4 eye=modelViewMatrix*vec4(anchor.xyz,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp(anchor.w*res.y*projectionMatrix[1][1]/max(.1,-eye.z),1.,720.);
  float hot=plume.x;
  id=plume.y;
  tint=vec4(mix(vec3(.37,.33,.39),vec3(1.57,.29,.039),sat(hot)),
    (.12+.28*hot)*plume.z*smoothstep(.04,.84,timeSince)*smoothstep(.16,1.,-eye.z));
}`;
const dustFragment=glsl+`
varying vec4 tint;
varying float id;
uniform float timeSince;
void main(){
  vec2 q=2.*gl_PointCoord-1.;
  float r=dot(q,q);
  if(r>1.)discard;
  float cloud=fbm4(vec3(q*2.6+id*11.,id*35.+timeSince*.091));
  gl_FragColor=vec4(tint.rgb,tint.a*sq(1.-r)*smoothstep(.23,.78,cloud));
}`;

export class DebrisField {
  constructor(host,common){
    this.root=group(host);
    this.u={...common,timeSince:{value:0},furnace:{value:new T.Vector3()}};
    this.mat=shader(this.u,fragment,{},vertex);
    this.bins=[];
    for(const detail of [1,5,12,22]){
      const overlay=detail===22;
      const obj=mesh(this.root,new T.InstancedBufferGeometry(),overlay?shader(this.u,fragment,alpha,vertex):this.mat,overlay?4:1);
      obj.layers.set(1);obj.frustumCulled=false;
      obj.userData.detail=detail;
      this.bins.push(obj);
    }
    const cloud=(count,keys,v,f,order)=>{
      const attrs={position:[new Float32Array(count*3),3]};
      for(const k of keys)attrs[k]=[new Float32Array(count*4),4];
      const p=points(this.root,this.u,attrs,v,f,order);
      p.layers.set(1);return p;
    };
    this.haze=cloud(220,['anchor','plume'],'uniform vec2 res;\n'+dustVertex,dustFragment,6);
    this.spray=cloud(18500,['source','drift'],sprayVertex,sprayFragment,7);
  }
  reserve(bin,count){
    if(bin.userData.capacity>=count)return;
    const size=bin.userData.capacity=2**Math.ceil(Math.log2(Math.max(16,count)));
    bin.geometry.dispose();
    const g=bin.geometry=new T.InstancedBufferGeometry();
    g.setAttribute('position',new T.IcosahedronGeometry(1,bin.userData.detail).attributes.position);
    for(const k of ['centerSize','state','phase']){
      g.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(size*4),4).setUsage(T.DynamicDrawUsage));
    }
  }
  update(sim,reborn){
    this.root.visible=true;
    const t=this.u.timeSince.value=sim.time;
    const smooth=ease(0,8,sim.settled),main=sim.largest;
    const solid=ease(8,12,sim.settled);
    const scale=1+smooth*(1/main.radius-1);
    const shift=sim.focus;
    this.u.furnace.value.copy(main.pos).sub(shift).multiplyScalar(scale);
    const {anchor,plume}=this.haze.geometry.attributes;
    const {source,drift}=this.spray.geometry.attributes;
    const scatter=this.spray.visible=t<55;
    let clouds=0;
    for(const bin of this.bins){
      this.reserve(bin,bin.userData.detail<10?sim.bodies.length:bin.userData.detail===12?64:1);
      bin.geometry.instanceCount=0;
    }
    for(const b of sim.bodies){
      const big=b===main;
      if(big&&reborn&&solid>=1)continue;
      const rad=b.radius*scale,seed=b.seed;
      const x=(b.pos.x-shift.x)*scale,y=(b.pos.y-shift.y)*scale,z=(b.pos.z-shift.z)*scale;
      const g=this.bins[big&&reborn?3:rad>.32?2:rad>.065?1:0].geometry;
      const i=g.instanceCount++;
      const {centerSize,state,phase}=g.attributes;
      const heat=Math.max(b.heat,big?smooth*1.08:0);
      centerSize.setXYZW(i,x,y,z,rad*(b.satellite?1:ease(0,.72,t))*(big?1+.021*smooth:1));
      state.setXYZW(i,seed,b.angle,b.kind,heat);
      phase.setXYZW(i,b.flash,big?1-solid:1,0,0);
      if((rad>.078||b.flash>.15)&&clouds<anchor.count){
        const radius=rad*(2.42+Math.min(3,t*.14))+.16;
        anchor.setXYZW(clouds,x,y,z,radius);
        plume.setXYZW(clouds++,heat+b.flash,seed,(.19+.81*Math.exp(-t*.05)+b.flash)*(big?1-solid:1),0);
      }
    }
    for(const bin of this.bins){
      bin.visible=bin.geometry.instanceCount>0;
      for(const k of ['centerSize','state','phase'])bin.geometry.attributes[k].needsUpdate=true;
    }
    this.haze.geometry.setDrawRange(0,clouds);
    anchor.needsUpdate=plume.needsUpdate=true;
    if(scatter&&sim!==this.previous){
      const rand=rng(sim.seed+379);
      const jets=sim.jets;
      for(let i=0;i<source.count;i++){
        const j=jets[i%jets.length],a=rand()*.24,h=rand()**3;
        source.setXYZW(i,j[0]+(rand()-.5)*a,j[1]+(rand()-.5)*a,j[2]+(rand()-.5)*a,.16+.97*rand()**3);
        const v=.67+h*2.8;
        drift.setXYZW(i,j[3]*v+(rand()-.5)*a,j[4]*v+(rand()-.5)*a,j[5]*v+(rand()-.5)*a,.081+.1*rand());
      }
      source.needsUpdate=drift.needsUpdate=true;
    }
    this.spray.position.copy(shift).multiplyScalar(-scale);
    this.spray.scale.setScalar(scale);
    this.previous=sim;
  }
}
