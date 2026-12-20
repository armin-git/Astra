import * as T from 'three';
import {glsl,shader,mesh,group,vary,u,uniforms,TAU,points,alpha,add,rng,clamp,ease,glow,sparkFrag,mix} from './common.js';
import {ring} from './planet.js';

// Only Pyre and Rime have a solid, displaced crust. Keep the moon meshes unchanged.
const crustVertex=glsl+vary+`
uniform float kind;
void main(){
  vP=position;
  vec3 q=normalize(position);
  float relief=ridge(q*8.+kind*16.)-.55;
  float h=relief*(kind==1.?.021:.009);
  vec4 w=modelMatrix*vec4(q*(1.+h),1.);
  vWorld=w.xyz;
  vN=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

const fragment=glsl+vary+`
uniform vec3 paletteA,paletteB,sunPos;
uniform float kind;
// Rotate on the sphere around a storm's own axis, avoiding mirrored storms
// on the far hemisphere and any seam at the longitude wrap.
vec3 cyclone(vec3 p,vec3 axis,float size,float spin){
  vec3 center=normalize(axis);
  float d=length(p-center)/size;
  float a=spin*exp(-d*d*1.7);
  return center*dot(center,p)*(1.-cos(a))+p*cos(a)+cross(center,p)*sin(a);
}
void main(){
  vec3 p=normalize(vP),n=normalize(vN),view=normalize(cameraPosition-vWorld);
  vec3 sun=normalize(sunPos-vWorld);
  float lat=p.y;
  float noise=fbm(p*4.+kind*7.);
  float delta=fbm(p*22.+noise*.82);
  float high=fbm4(p*70.+delta*.73);
  float elevation=.55*noise+.32*delta+.13*high;
  float fine=fbm4(p*184.+3.*high);
  float vortex=0.,wisps=0.,belts=0.;
  if(kind==2.||kind==4.){
    float iceGiant=step(kind,2.);
    vec3 eye=normalize(mix(vec3(.33,-.32,1.),vec3(-.44,.25,.96),iceGiant));
    vec3 wind=cyclone(p,eye,.29,6.+.44*sin(tm*.37));
    wind=cyclone(wind,vec3(.56,.49,-.69),.21,-5.3);
    wind=cyclone(wind,vec3(-.89,-.37,.29),.16,4.8);
    wind=cyclone(wind,vec3(0.,1.,0.),.38,-4.4);
    wind.xz=rot(.036*tm+.105*sin(wind.y*37.+kind+tm*.56))*wind.xz;
    vec3 eddy=warp(8.*wind+tm*.035);
    vec3 stream=wind+.036*eddy+.008*warp(wind*39.+eddy*1.8);
    lat=stream.y;
    float cells=fbm4(stream*vec3(21.,114.,21.)+12.*eddy.y);
    wisps=fbm4(stream*vec3(56.,290.,56.)+cells*1.4);
    belts=.5+.5*sin(lat*34.+4.2*nv(vec3(7.*lat,3.,kind)));
    elevation=.31*belts+.30*nv(vec3(lat*29.,kind,1.))+.24*cells+.15*wisps;
    elevation+=.094*sin(185.*lat+cells*3.);
    float d=distance(eye,p)+.023*(cells-.5);
    vortex=exp(-sq((d-.117)*19.))-.85*exp(-sq(d*23.));
    high=.48*cells+.52*wisps;
  }
  if(kind==1.||kind==5.){
    vec3 dx=dFdx(vWorld),dy=dFdy(vWorld);
    vec3 a=cross(dy,n),b=cross(n,dx);
    float det=dot(dx,a);
    float bump=(.52*delta+.27*high+.12*fine)*(kind==1.?.012:.007);
    vec3 grad=(a*dFdx(bump)+b*dFdy(bump))*sign(det);
    n=normalize(n-grad/max(abs(det),1.e-9));
  }
  float diffuse=dot(n,sun),lit=smoothstep(-.15,.48,diffuse);
  float fres=pow(1.-sat(dot(view,normalize(vN))),3.);
  vec3 col=mix(paletteA,paletteB,smoothstep(.29,.72,elevation));
  col*=.75+.56*high;
  col*=.087+max(0.,diffuse)*.92;
  col+=vec3(.011,.019,.053)+fres*(paletteB+.11)*(.29+.61*lit);
  if(kind==1.){
    float magma=exp(-66.*abs(elevation-.47));
    float vents=exp(-110.*abs(delta-.51))*smoothstep(.44,.65,noise);
    col+=vec3(1.5,.26,.022)*(magma+vents)*(.86+.28*sin(tm*1.8+high*9.));
    float flow=fbm4(p*92.+warp(p*17.)*2.+vec3(0.,-.22*tm,0.));
    float crust=ridge(p*24.+noise*2.);
    float caldera=1.-smoothstep(.147,.175,length(p-normalize(vec3(.4,-.25,1.)))+.052*(high-.5));
    float lava=smoothstep(.63,.73,noise+.1*(delta-.5))+.92*caldera;
    col*=.47+.60*crust+.35*fine;
    col=mix(col,mix(vec3(.13,.018,.013),vec3(2.4,.53,.032),smoothstep(.33,.63,flow)),sat(lava));
    col+=vec3(1.5,.26,.026)*exp(-122.*abs(crust-.56))*smoothstep(.45,.63,delta);
    col+=vec3(.85,.081,.012)*fres*(.3+flow);
  }
  if(kind==2.||kind==4.){
    vec3 haze=kind==2.?vec3(.53,.32,1.):vec3(1.,.69,.31);
    col+=haze*(.16+.74*lit)*(.39*vortex+.47*(wisps-.44)+.09*belts);
    col+=vec3(.85,.9,1.)*smoothstep(.57,.73,high)*(.12+.36*lit);
    if(kind==2.){
      float flash=pow(sat(sin(tm*4.7+floor(9.*p.y)*13.)),22.);
      float thunder=smoothstep(.62,.78,noise)*flash*(1.-lit);
      col+=vec3(.32,.59,1.5)*thunder*(.3+exp(-95.*abs(high-.49)));
    }else{
      vec3 axis=vec3(sin(.24)*sin(1.84),-cos(.24)*sin(1.84),cos(1.84));
      vec3 radial=normalize(vN);
      float den=dot(axis,sun);
      float t=-dot(axis,radial)/(den+(den<0.?-.0001:.0001));
      float r=length(radial+t*sun);
      float shade=step(0.,t)*smoothstep(1.13,1.22,r)*(1.-smoothstep(2.16,2.35,r));
      col*=1.-shade*(.34+.095*sin(r*145.))*(1.-smoothstep(.46,.55,lit)*.1);
    }
    col+=haze*fres*.27;
  }
  if(kind==5.){
    float ice=smoothstep(.48,.77,abs(lat)+delta*.26);
    col=mix(col,vec3(.67,.9,1.)*(.19+lit*.82)*(.6+high*.68),ice);
    col+=vec3(.06,.46,.59)*exp(-75.*abs(delta+.08*high-.56));
    col+=vec3(.04,.78,.53)*exp(-46.*abs(abs(lat)-.69-.1*noise))*(1.-lit)*(.6+.4*sin(tm+23.*delta));
    float fault=fbm4(p*11.+warp(p*4.)*.72);
    float split=abs(fault-.5+.034*(high-.5));
    col*=1.-.75*exp(-split*55.);
    col+=vec3(.13,.93,1.4)*exp(-split*205.)*(.23+fine)*(.78+.22*sin(tm+noise*20.));
    col+=vec3(.63,.88,1.)*pow(sat(dot(n,normalize(view+sun))),48.)*lit;
    float curtain=abs(abs(p.y)-.76-.065*sin(11.*p.x+3.*p.z+tm*.51));
    float rays=fbm4(vec3(p.xz*84.,tm*.73));
    col+=mix(vec3(.09,1.,.69),vec3(.47,.16,1.),smoothstep(.0,.07,curtain))*exp(-curtain*24.)*rays*(1.-lit);
  }
  if(kind==6.){
    float pit=length(fract(p*7.)-.5);
    col*=1.-.52*(1.-smoothstep(.17,.29,pit))+.27*exp(-52.*abs(pit-.29));
  }
  gl_FragColor=vec4(col,1.);
}`;
// Both ends of each magnetic loop are rooted in an active region.
const magneticField=`
vec3 footpoint(float id,float end,float strand,float ripple){
  float a=id*2.39996,lat=.59*sin(id*3.72);
  vec3 base=vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
  vec3 side=vec3(-sin(a),0.,cos(a));
  return normalize(base+side*(.09+.13*fract(id*.67))*end+
    cross(side,base)*(.12*cos(a)*end+strand*.06+ripple));
}
`;
const stellarFrag=glsl+vary+magneticField+`
// Sample a slice through 3D convection cells without seams at the poles.
float convection(vec3 q,float pixel){
  if(pixel>.65)return .55;
  vec3 tile=floor(q),local=fract(q);
  float first=9.,second=9.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
    vec3 offset=vec3(i,j,k);
    vec3 r=fract((tile+offset)*vec3(.1031,.1030,.0973));
    r+=dot(r,r.yxz+33.33);
    vec3 center=fract((r.xxy+r.yzz)*r.zyx);
    vec3 d=offset+.14+.72*center-local;
    float dist=dot(d,d);
    second=min(second,max(first,dist));
    first=min(first,dist);
  }
  float lane=sqrt(second)-sqrt(first);
  float cell=.72*smoothstep(.012,.22+pixel*.32,lane)+.28*exp(-3.*first);
  return mix(cell,.55,smoothstep(.19,.65,pixel));
}
void main(){
  vec3 p=normalize(vP);
  float mu=sat(dot(normalize(vN),normalize(cameraPosition-vWorld)));
  float px=max(length(dFdx(p)),length(dFdy(p)));
  float t=tm*.009;
  vec3 drift=warp(p*8.+seed+t*.32);
  vec3 flow=p+.029*drift+.004*warp(p*47.+t);
  float layer=fbm4(flow*12.+seed);
  float grain=convection(flow*108.+.21*warp(p*153.+t*2.)+t,px*108.);
  float fine=nv(flow*312.+t*2.)-.5;
  float heat=sat(.17+.57*grain+.65*(layer-.4)+.22*fine);
  vec3 color=mix(vec3(.43,.052,.009),vec3(1.6,.91,.29),heat);
  float nearest=4.;
  vec3 axis=vec3(0.);
  for(int i=0;i<15;i++)for(int j=0;j<2;j++){
    vec3 anchor=footpoint(float(i),float(j*2-1),0.,0.);
    vec3 d=p-anchor;
    float dist=dot(d,d)*(.68+.72*fract(float(i)*.73+float(j)*.43));
    if(dist<nearest){nearest=dist;axis=anchor;}
  }
  vec3 radial=normalize(p-axis+.00001);
  float threads=nv(radial*12.+3.*drift+flow*13.+t);
  float r=sqrt(nearest)+.019*(threads-.5)+.026*(layer-.5);
  float penumbra=1.-smoothstep(.031,.065,r);
  float core=1.-smoothstep(.012,.029,r);
  float activeBelt=exp(-nearest*43.);
  float fibrils=ridge(flow*vec3(13.,34.,13.)+drift+t*.5);
  color+=vec3(1.,.57,.19)*activeBelt*(.24+fibrils*1.4);
  color*=mix(1.,.12+.55*threads,penumbra)*(1.-.89*core);
  color*=.39+.61*mu;
  color+=vec3(.65,.14,.015)*exp(-mu*12.)*(.45+grain);
  gl_FragColor=vec4(color,1.);
}`;
// Sample the corona along the apparent limb in stellar coordinates.
const coronaFrag=glsl+vary+`
uniform mat4 modelMatrix;
void main(){
  vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz*1.65;
  vec3 ray=normalize(vP*1.65-eye);
  vec3 tangent=eye-dot(eye,ray)*ray;
  float height=length(tangent)-1.;
  if(height<-.006)discard;
  vec3 dir=normalize(tangent);
  float h=max(0.,height);
  vec3 q=dir*11.+warp(dir*8.+tm*.012)*(.74+2.*h);
  float streamer=fbm4(q+dir*(h*4.-tm*.046));
  float silk=nv(dir*144.+q*3.+dir*(h*18.-tm*.27));
  float plume=pow(sat(streamer+.31*silk),4.)*exp(-h*6.);
  float jets=nv(dir*338.+q*5.+h*19.-tm*.14);
  float rim=exp(-h*74.)*(.32+.53*silk)+
    1.15*smoothstep(.36,.78,jets)*(1.-smoothstep(.002,.012+.032*silk,h));
  gl_FragColor=vec4(vec3(1.7,.36,.055)*plume+vec3(1.4,.62,.15)*rim,1.-smoothstep(.41,.62,h));
}`;
// Magnetic arches share two footpoints. During a storm their upper
// strands detach and carry a widening plume out through the corona.
const plasmaVertex=glsl+magneticField+`
uniform vec2 res;
varying vec4 tint;
void main(){
  float id=position.x, u=position.y, strand=position.z;
  float a=id*2.39996;
  float phase=fract(tm/(105.+id*4.)+id*.38197);
  float flare=smoothstep(.07,.21,phase)*(1.-smoothstep(.21,.56,phase));
  float lat=.59*sin(id*3.72);
  vec3 base=vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
  vec3 side=vec3(-sin(a),0.,cos(a));
  vec3 up=cross(side,base);
  float arch=sin(PI*u);
  float flow=tm*.39+strand*28.-u*15.;
  float width=.09+.13*fract(id*.67);
  vec3 dir=footpoint(id,cos(PI*u),strand,.012*sin(flow)*arch);
  float h=arch*(width*(1.+strand*.42)+.009*sin(flow)+.115*flare);
  float escape=step(.53,strand)*smoothstep(.14,.55,phase)*arch;
  vec3 pos=dir*(.998+h+escape*(1.1+strand))+up*escape*.42*sin(strand*63.);
  vec4 mv=modelViewMatrix*vec4(pos,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(res.y*length(modelMatrix[0].xyz)*(.014+.018*flare)/max(.1,-mv.z),1.4,19.);
  float opacity=(.11+.21*flare)*(.72+.28*sin(flow));
  if(strand>.53)opacity*=smoothstep(0.,.08,phase)*(1.-smoothstep(.24,.54,phase));
  tint=vec4(vec3(1.65,.28+.39*flare,.043),opacity);
}`;
function solarStorm(sphere,common){
  const coords=[],random=rng(783);
  const corona=mesh(sphere,new T.SphereGeometry(1,128,80),shader(common,coronaFrag,{...add,side:T.BackSide}),5);
  corona.scale.setScalar(1.65);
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
  const sphere=mesh(parent,unit,shader(local,fragment,{},kind===1||kind===5?crustVertex:undefined));
  sphere.scale.setScalar(radius);
  return sphere;
}

export function solarSystem(scene,common,planetRoot){
  const disc=group(scene),unit=new T.SphereGeometry(1,96,64);
  const detailed=new T.SphereGeometry(1,256,160);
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
      sphere=mesh(holder,detailed,shader(common,stellarFrag));
      sphere.scale.setScalar(radius);
      solarStorm(sphere,common);
      flames=[glow(holder,[.82,.31,.04],23,5),glow(holder,[.74,.32,.035],11,4)];
    }else if(kind===3){
      holder.add(planetRoot);
    }else{
      sphere=smallBody(holder,common,detailed,kind,a,b,starOrigin,radius);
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
        if(b.sphere)b.sphere.rotation.y=v.time*(i===0?.0035:.078);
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
