import * as T from 'three';
import {glsl,shader,mesh,group,vary,u,uniforms,TAU,points,alpha,add,rng,clamp,ease,glow,sparkFrag,mix} from './common.js';
import {ring} from './planet.js';

const fragment=glsl+vary+`
uniform vec3 paletteA,paletteB,sunPos;
uniform float kind;
void main(){
  vec3 p=normalize(vP),n=normalize(vN),view=normalize(cameraPosition-vWorld);
  vec3 sun=normalize(sunPos-vWorld);
  float lat=p.y;
  float noise=fbm(p*4.+kind*7.);
  float delta=fbm(p*22.+noise*.82);
  float high=fbm4(p*70.+delta*.73);
  float elevation=.55*noise+.32*delta+.13*high;
  if(kind==2.||kind==4.){
    vec2 storm=p.xy-vec2(.24,-.31);
    float curl=exp(-32.*dot(storm,storm));
    storm=rot(curl*(5.+1.2*sin(tm*.36)))*storm;
    lat=mix(lat,storm.y-.31,curl)+.054*(noise-.5)+.043*(delta-.5);
    float bands=.31*noise+.45*nv(vec3(lat*26.,1.,1.))+.19*nv(vec3(lat*129.,3.,3.))+.05*high;
    elevation=bands+.079*sin(18.*lat+.4*high);
    vec3 wind=p;
    wind.xz=rot(.07*tm*sin(31.*lat)+.21*delta)*wind.xz;
    elevation+=.23*(fbm4(wind*vec3(12.,104.,12.))-.5);
    elevation+=curl*.15*sin(125.*length(storm)+noise*9.-tm);
  }
  float diffuse=dot(n,sun),lit=smoothstep(-.15,.48,diffuse);
  float fres=pow(1.-max(0.,dot(view,n)),3.);
  vec3 col=mix(paletteA,paletteB,smoothstep(.29,.72,elevation));
  col*=.75+.56*high;
  col*=.087+max(0.,diffuse)*.92;
  col+=vec3(.011,.019,.053)+fres*(paletteB+.11)*(.29+.61*lit);
  if(kind==1.){
    float magma=exp(-66.*abs(elevation-.47));
    float vents=exp(-110.*abs(delta-.51))*smoothstep(.44,.65,noise);
    col+=vec3(1.5,.26,.022)*(magma+vents)*(.86+.28*sin(tm*1.8+high*9.));
  }
  if(kind==5.){
    float ice=smoothstep(.48,.77,abs(lat)+delta*.26);
    col=mix(col,vec3(.67,.9,1.)*(.19+lit*.82)*(.6+high*.68),ice);
    col+=vec3(.06,.46,.59)*exp(-75.*abs(delta+.08*high-.56));
    col+=vec3(.04,.78,.53)*exp(-46.*abs(abs(lat)-.69-.1*noise))*(1.-lit)*(.6+.4*sin(tm+23.*delta));
  }
  if(kind==6.){
    float pit=length(fract(p*7.)-.5);
    col*=1.-.52*(1.-smoothstep(.17,.29,pit))+.27*exp(-52.*abs(pit-.29));
  }
  gl_FragColor=vec4(col,1.);
}`;
const stellarFrag=glsl+vary+`
void main(){
  vec3 p=normalize(vP);
  float layer=fbm(p*5.+tm*.085);
  float fire=ridge(p*17.+layer+tm*.068)+.33*fbm4(p*84.+seed);
  float limb=1.-sat(dot(normalize(vN),normalize(cameraPosition-vWorld)));
  float grain=fbm4(p*133.+warp(p*34.+tm*.21)*2.+tm*.24);
  float activeRegion=fbm4(p*6.+.5*layer+seed);
  float spot=smoothstep(.68,.78,activeRegion+.09*(grain-.5));
  float heat=sat(.7*fire+.95*grain+.27*layer-.48);
  vec3 color=mix(vec3(.86,.14,.013),vec3(1.94,1.31,.49),heat);
  color*=1.-.49*limb*limb;
  color*=1.-.92*spot;
  color+=vec3(.59,.34,.11)*exp(-62.*abs(activeRegion-.656));
  gl_FragColor=vec4(color,1.);
}`;
// Magnetic arches share two footpoints. During a storm their upper
// strands detach and carry a widening plume out through the corona.
const plasmaVertex=glsl+`
uniform vec2 res;
varying vec4 tint;
void main(){
  float id=position.x, u=position.y, strand=position.z;
  float a=id*2.39996;
  float phase=fract(tm/15.+floor(id/3.)*.37);
  float flare=smoothstep(.07,.21,phase)*(1.-smoothstep(.21,.56,phase));
  float lat=.59*sin(id*3.72);
  vec3 base=vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
  vec3 side=vec3(-sin(a),0.,cos(a));
  vec3 up=cross(side,base);
  float arch=sin(PI*u);
  float flow=tm*2.6+strand*28.-u*15.;
  float width=.09+.13*fract(id*.67);
  vec3 dir=normalize(base+side*width*cos(PI*u)+up*(.12*cos(a)*cos(PI*u)+strand*.06+.021*sin(flow)*arch));
  float h=arch*(width*(1.+strand*.42)+.024*sin(flow)+.18*flare);
  float escape=step(.53,strand)*smoothstep(.14,.55,phase)*arch;
  vec3 pos=dir*(.998+h+escape*(1.1+strand))+up*escape*.42*sin(strand*63.);
  vec4 mv=modelViewMatrix*vec4(pos,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*length(modelMatrix[0].xyz)*(.014+.018*flare)/max(.1,-mv.z),1.4,19.);
  float opacity=(.11+.21*flare)*(.72+.28*sin(flow));
  if(strand>.53)opacity*=1.-smoothstep(.24,.54,phase);
  tint=vec4(vec3(1.65,.28+.39*flare,.043),opacity);
}`;
function solarStorm(sphere,common){
  const coords=[],random=rng(783);
  for(let i=0;i<15;i++)for(let j=0;j<26;j++){
    const strand=random()*2-1;
    for(let k=0;k<112;k++)coords.push(i,(k+random())/112,strand);
  }
  points(sphere,common,{position:[coords,3]},plasmaVertex,sparkFrag,6);
}
const stoneVertex=glsl+`
varying vec3 localP,worldP,normalP;
varying float tone;
void main(){
  vec3 p=position;
  vec3 translation=instanceMatrix[3].xyz;
  tone=hash(translation.xy);
  p*=.78+.47*nv(p*2.+10.*tone);
  localP=p+tone;
  vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
  worldP=w.xyz;
  normalP=normalize(mat3(modelMatrix*instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const stoneFrag=glsl+`
varying vec3 localP,worldP,normalP;
varying float tone;
uniform float visibility;
void main(){
  vec3 n=normalize(mix(normalize(cross(dFdx(worldP),dFdy(worldP))),normalP,.5));
  float d=dot(n,lightDir);
  float ridge=fbm4(localP*8.);
  float rim=pow(1.-sat(dot(normalize(cameraPosition-worldP),n)),3.);
  vec3 color=mix(vec3(.252,.234,.293),vec3(.678,.46,.314),tone*.55);
  color*=.68+1.05*ridge;
  color*=max(.0,d)*1.31+.09;
  color+=vec3(.035,.037,.092)+vec3(.26,.44,.72)*rim*(.33+max(.0,d));
  gl_FragColor=vec4(color,visibility);
}`;
function boulders(parent,common,count,resolution,place){
  const local={...common,visibility:u(1)};
  const geometry=new T.IcosahedronGeometry(1,resolution);
  const mat=shader(local,stoneFrag,{transparent:true,depthWrite:true},stoneVertex);
  const stones=new T.InstancedMesh(geometry,mat,count);
  const obj=new T.Object3D();
  const rnd=rng(43982+count);
  for(let i=0;i<count;i++){
    const [x,y,z,r]=place(i,rnd);
    obj.position.set(x,y,z);
    obj.rotation.set(rnd()*6,rnd()*6,rnd()*6);
    obj.scale.set(r*(.72+rnd()*.72),r*(.68+rnd()*.42),r);
    obj.updateMatrix();
    stones.setMatrixAt(i,obj.matrix);
  }
  stones.frustumCulled=false;stones.renderOrder=6;
  parent.add(stones);
  return stones;
}
export const worlds=[
  {name:'Solara',radius:2.04,orbit:0,phase:0,kind:0},
  {name:'Pyre',radius:.56,orbit:4.9,phase:2.88,kind:1,a:[.14,.022,.037],b:[.99,.58,.2]},
  {name:'Vesper',radius:.8,orbit:8.14,phase:4.65,kind:2,a:[.17,.07,.32],b:[.97,.69,.91]},
  {name:'Astra',radius:1,orbit:13,phase:.31,kind:3},
  {name:'Umbra',radius:1.73,orbit:20,phase:2.25,kind:4,a:[.43,.11,.025],b:[1.21,.96,.69]},
  {name:'Rime',radius:1.35,orbit:28,phase:5.85,kind:5,a:[.029,.15,.31],b:[.46,1.,1.02]}
];
function smallBody(parent,common,unit,kind,a,b,sunPos,radius){
  const local={...common,...uniforms({
    kind,paletteA:new T.Vector3(...a),paletteB:new T.Vector3(...b),sunPos
  })};
  const sphere=mesh(parent,unit,shader(local,fragment));
  sphere.scale.setScalar(radius);
  return sphere;
}

export function solarSystem(scene,common,planetRoot){
  const disc=group(scene),unit=new T.SphereGeometry(1,96,64);
  const direction=new T.Quaternion().setFromEuler(new T.Euler(1.01,0,.15,'ZXY'));
  const starOrigin=new T.Vector3();
  const bodies=worlds.map((spec,i)=>{
    const {orbit,kind,radius,a,b}=spec;
    let orbitLine;
    if(i!==0){
      const path=Array.from({length:256},(_,i)=>{
        const a=i/256*TAU;
        return new T.Vector3(orbit*Math.cos(a),orbit*Math.sin(a),0).applyQuaternion(direction);
      });
      orbitLine=new T.LineLoop(new T.BufferGeometry().setFromPoints(path),
        new T.LineBasicMaterial({color:new T.Color(.46,.72,.97),...alpha,opacity:.35}));
      orbitLine.renderOrder=1;disc.add(orbitLine);
    }
    let sphere,flames,ornament;
    const holder=group(disc);
    if(i===0){
      sphere=mesh(holder,unit,shader(common,stellarFrag));
      sphere.scale.setScalar(radius);
      solarStorm(sphere,common);
      flames=[glow(holder,[.82,.31,.04],23,5),glow(holder,[.74,.32,.035],11,4)];
    }else if(kind===3){
      holder.add(planetRoot);
    }else{
      sphere=smallBody(holder,common,unit,kind,a,b,starOrigin,radius);
      sphere.rotation.z=kind===4?.24:-.29;
      if(kind===4)ornament=ring(holder,common,radius,[1.,.79,.6],.24,.92);
    }
    return {...spec,holder,orbitLine,sphere,flames,ornament,coord:new T.Vector3()};
  });
  const belt=group(disc);belt.quaternion.copy(direction);
  const outer=boulders(belt,common,1950,0,(i,rnd)=>{
    const a=rnd()*TAU,r=15.34+rnd()*2.1;
    return [Math.cos(a)*r,Math.sin(a)*r,(rnd()-.5)*.75,.02+rnd()**4*.095];
  });
  const parent=bodies[3].holder;
  const moonLight=new T.Vector3(-5,2.3,1.55);
  const moon=smallBody(parent,common,unit,6,[.086,.083,.139],[.74,.68,.67],moonLight,.126);
  const lil=smallBody(parent,common,unit,6,[.103,.073,.12],[.64,.55,.51],moonLight,.066);
  const nearBelt=group(parent);
  nearBelt.rotation.set(1.76,0,.37,'ZXY');
  const rubble=boulders(nearBelt,common,380,1,(i,rnd)=>{
    const a=rnd()*TAU,r=1.37+rnd()*1.05;
    return [Math.cos(a)*r,Math.sin(a)*r,(rnd()-.5)*(.055+.32*rnd()**7),.0029+rnd()**7*.014];
  });
  const drift=group(parent);
  const rocks=boulders(drift,common,47,3,(i,rnd)=>{
    const a=rnd()*TAU,r=1.46+rnd()*.81;
    return [Math.cos(a)*r,Math.sin(a)*r*.78,rnd()*.83,.011+.082*rnd()**4];
  });
  const offset=new T.Vector3();
  return {
    bodies,
    tick(v){
      for(let i=0;i<bodies.length;i++){
        const b=bodies[i];
        const a=b.phase+v.orbit*(.77/Math.pow(b.orbit||1,1.5));
        b.coord.set(b.orbit*Math.cos(a),b.orbit*Math.sin(a),0).applyQuaternion(direction);
        if(b.sphere)b.sphere.rotation.y=v.time*.078;
        if(b.orbitLine){
          b.orbitLine.visible=v.system>.01;
          b.orbitLine.material.opacity=.33*v.system;
        }
        b.holder.position.copy(b.coord);
        b.holder.visible=i===3||v.system>.001||i===v.target||i===v.from;
      }
      offset.copy(bodies[v.from].coord).lerp(bodies[v.target].coord,v.swap).multiplyScalar(-v.lock);
      disc.position.copy(offset);
      starOrigin.copy(offset);
      disc.updateMatrixWorld(true);
      bodies[4].ornament.tick(1);
      belt.rotateZ(v.dt*.007);
      outer.visible=v.system>.05;
      outer.material.uniforms.visibility.value=v.system;
      const a=v.orbit*.055;
      moon.position.set(-1.47*Math.cos(a-.08),.85+.34*Math.sin(a),-1.38+1.35*Math.sin(a));
      moon.rotation.y=v.time*.084;
      lil.position.set(1.58*Math.cos(-a*.67),-.64+.29*Math.sin(-a*.67),-.22+1.38*Math.sin(-a*.67));
      lil.rotation.y=-v.time*.071;
      const visible=(1.-ease(.42,.49,v.zoom))*v.solidity;
      moon.visible=lil.visible=visible>.001;moon.scale.setScalar(.126*visible);lil.scale.setScalar(.066*visible);
      rubble.visible=rocks.visible=visible>.003;
      rubble.material.uniforms.visibility.value=rocks.material.uniforms.visibility.value=visible;
      rubble.rotation.z=v.orbit*.069;
      nearBelt.rotation.x=1.767+.052*Math.sin(v.time*.089);
      drift.rotation.z=-v.orbit*.013;
      rocks.scale.setScalar(1.);
    }
  };
}
