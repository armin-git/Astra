import * as T from 'three';
import {glsl,vary,shader,mesh,add,rng} from './common.js';

// Paired magnetic regions are fixed in stellar coordinates. The dark spots,
// bright faculae and arches all share the same evolving field.
const regions=15;
const magnetic=`
float cycle(float id){return fract(tm/(89.+3.7*id)+.38197*id);}
float storm(float phase){
  return smoothstep(.035,.19,phase)*(1.-smoothstep(.19,.54,phase));
}
float extent(float id){return .088+.125*fract(.67*id+.16);}
vec3 region(float id){
  float a=id*2.39996,lat=.59*sin(id*3.72);
  return vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
}
vec3 fieldAxis(vec3 base,float id){
  vec3 east=normalize(cross(base,vec3(0.,1.,0.)));
  float tilt=.94*cos(id*2.37)+.21;
  return east*cos(tilt)+cross(base,east)*sin(tilt);
}
`;

const photosphere=glsl+vary+magnetic+`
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
  float cell=.46*smoothstep(.012,.27+pixel*.32,lane)+.59*exp(-3.*first);
  return mix(cell,.55,smoothstep(.19,.65,pixel));
}

void main(){
  vec3 p=normalize(vP);
  float mu=sat(dot(normalize(vN),normalize(cameraPosition-vWorld)));
  float px=max(length(dFdx(p)),length(dFdy(p)));
  float t=tm*.047;
  // Differential drift and a slow overturn at the boundaries of large cells.
  vec3 wind=warp(p*6.4+seed+vec3(t*.28,0.,-t*.17));
  vec3 flow=p+.046*wind;
  vec3 curl=warp(flow*19.+wind*1.6+vec3(-t*.37,t*.51,0.));
  flow+=.014*curl;
  float convectionBand=fbm4(flow*11.+seed+wind*.88);
  vec3 granules=flow*168.+.57*warp(flow*136.+t)+.23*warp(flow*382.-t*.63);
  float grain=convection(granules+t*.52,px*168.);
  float fine=(fbm4(granules*2.33+t)-.5)*(1.-smoothstep(.0015,.005,px));
  float turbulence=fbm4(flow*43.+curl*1.6+t*.36);

  float nearest=5.,power=0.,activity=0.,weight=0.;
  vec3 axis=vec3(0.),fieldFlow=vec3(0.);
  for(int i=0;i<${regions};i++){
    float id=float(i);
    vec3 base=region(id);
    if(dot(p,base)<.78)continue;
    vec3 side=fieldAxis(base,id);
    for(int j=0;j<2;j++){
      vec3 foot=normalize(base+side*extent(id)*float(j*2-1));
      float d=dot(p-foot,p-foot);
      // Blend both polarities, including where neighbouring regions overlap.
      float influence=exp(-d*38.);
      fieldFlow+=cross(foot,p)*influence*float(j*2-1);
      activity+=storm(cycle(id))*influence;
      weight+=influence;
      if(d<nearest){
        nearest=d;axis=foot;
        power=fract(id*.75488+.63*float(j)+.18);
      }
    }
  }

  vec3 delta=p-axis;
  activity/=max(.001,weight);
  float belt=1.-exp(-1.35*weight);
  vec3 swirl=cross(axis,delta);
  vec3 curved=flow+fieldFlow*(.84+.41*wind.x)+.005*warp(flow*78.+curl+t);
  // Sample along the magnetic field to give the chromosphere directional fibres.
  vec3 field=normalize(cross(p,wind+.013)+fieldFlow*7.+.0001);
  vec3 q=curved*83.+curl*1.4+t*.23;
  float fibres=.36*nv(q)+.24*(nv(q+field*.86)+nv(q-field*.86))
    +.08*(nv(q+field*1.64)+nv(q-field*1.64));
  float strands=(fibres-.49)*(1.-smoothstep(.005,.017,px));
  float network=fbm4(curved*18.+1.36*wind+vec3(.0,-t*.23,t*.17));
  float ridges=exp(-abs(network-.51)*26.);
  float heat=sat(.43+.27*(grain-.49)+.51*fine+.66*(convectionBand-.48)
    +.60*(turbulence-.49)+.87*strands+.14*ridges);
  vec3 color=mix(vec3(.49,.058,.007),vec3(1.36,.58,.092),heat);
  color+=vec3(.54,.49,.25)*heat*heat*heat;
  // Long cool filaments in absorption, surrounded by hot magnetic knots.
  float line=fbm4(curved*8.+wind*.6+seed*.32)-.48;
  float filament=exp(-abs(line+.024*strands)*83.)*smoothstep(.47,.66,network)*belt;
  color*=1.-.61*filament;
  float knots=smoothstep(.43,.70,network+.58*strands);
  color+=vec3(.92,.57,.24)*belt*(.12+.64*knots+.33*ridges)*(.58+.74*activity);

  // Dark irregular umbrae, with smaller neighbouring pores. The radial
  // structure is confined to the penumbra, never at the centre of a spot.
  vec3 spotOffset=delta+.014*curl+.008*warp(flow*67.+t*.24);
  float width=.011+.052*power*power;
  float r=length(spotOffset)/width;
  float pores=fbm4(curved*54.+seed+t*.19);
  float core=1.-smoothstep(.28,.59,r+.44*(pores-.5));
  float pen=1.-smoothstep(.49,1.15,r+.52*(pores-.5));
  float threads=nv(spotOffset*89.+swirl*52.+wind*3.);
  float specks=smoothstep(.69,.8,pores)*exp(-nearest*150.);
  float contrast=smoothstep(.09,.6,power)*(1.-smoothstep(.011,.049,px));
  color*=1.-contrast*sat(.44*specks+pen*(.67-.39*threads)+.41*core);
  color+=vec3(.12,.032,.005)*core;
  color*=.38+.62*pow(mu,.72);
  color+=vec3(.93,.19,.028)*exp(-mu*13.)*(.37+grain);
  gl_FragColor=vec4(color,1.);
}`;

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
  vec3 wind=warp(dir*9.+tm*.017);
  vec3 q=dir*12.+wind*(.67+2.7*h);
  float streamer=fbm4(q+dir*(h*3.-tm*.059));
  float silk=nv(dir*132.+q*3.+dir*(h*18.-tm*.21));
  float plume=pow(sat(streamer+.27*silk),3.6)*exp(-h*6.1);
  float jets=nv(dir*328.+q*5.+h*19.-tm*.19);
  float spray=smoothstep(.3,.84,jets)*(1.-smoothstep(.0,.009+.036*silk,h));
  float rim=exp(-h*72.)*(.48+.43*silk)+spray;
  vec3 color=vec3(1.58,.27,.037)*plume+vec3(1.44,.58,.11)*rim;
  color+=vec3(.75,.105,.012)*exp(-h*15.)*smoothstep(.32,.8,streamer);
  gl_FragColor=vec4(color,1.-smoothstep(.41,.62,h));
}`;

// Each strand follows a different arc in 3D. Extend the strip along the
// projected normal so it retains a cross-section even when viewed edge-on.
const archVertex=glsl+magnetic+`
attribute vec4 loopData;
varying vec3 arc;
varying vec4 energy;
vec3 path(float u,vec3 base,vec3 side,vec3 across,float flare,float lift){
  float id=loopData.x,s=loopData.y;
  float w=extent(id);
  float bow=sin(PI*u);
  float bend=cos(PI*u);
  float twist=tm*.086+id*7.+5.*u;
  float shear=.28*sin(twist)+s*.53+.22*sin(2.*twist+loopData.z);
  float height=w*(.88+.21*sin(id*17.)+.26*s)+flare*(.096+.05*s);
  height*=1.+.17*bend*sin(id*23.+tm*.043);
  vec3 dir=normalize(base+side*w*(bend*(1.+.14*s)+.26*bow*shear)
    +across*(s*.026+bow*w*shear));
  vec3 center=dir*(.997+bow*(height+.009*sin(twist*2.+s)));
  return center+lift*bow*(base+across*.46*shear+side*bend*.52);
}
void main(){
  float id=loopData.x,s=loopData.y;
  vec3 base=region(id),side=fieldAxis(base,id),across=cross(base,side);
  float phase=cycle(id),flare=storm(phase);
  float erupt=step(.61,s);
  float lift=erupt*smoothstep(.14,.61,phase)*(.44+.54*s);
  float u=uv.x;
  vec3 pos=path(u,base,side,across,flare,lift);
  vec3 tangent=path(u+.002,base,side,across,flare,lift)-pos;
  vec4 eye=modelViewMatrix*vec4(pos,1.);
  // Taper foreshortened bends before the projected tangent reverses.
  vec3 normalPlane=cross(normalize(eye.xyz),normalize(mat3(modelViewMatrix)*tangent));
  float projected=length(normalPlane);
  vec3 axis=normalPlane/max(.18,projected);
  float bow=sin(PI*u);
  float width=loopData.w*(.66+.67*bow)*(.9+.43*flare+1.66*lift);
  float lateral=uv.y*2.-1.;
  eye.xyz+=axis*lateral*width*length(modelMatrix[0].xyz);
  gl_Position=projectionMatrix*eye;
  float visibility=mix(1.,smoothstep(.0,.12,phase)*(1.-smoothstep(.25,.61,phase)),erupt);
  visibility*=smoothstep(.02,.29,projected);
  float facing=dot(normalize(mat3(modelViewMatrix)*base),normalize(-eye.xyz));
  float limb=1.-smoothstep(.0,.46,facing);
  float activeRegion=.38+.52*fract(.72*id+.12)+.85*flare;
  arc=vec3(u,lateral,loopData.z);
  energy=vec4(visibility*activeRegion*(.17+.64*limb),flare,loopData.w,lift);
}`;
const archFragment=glsl+`
varying vec3 arc;
varying vec4 energy;
void main(){
  float u=arc.x,z=arc.z,flare=energy.y;
  // Counter-streaming plasma, with dense, slowly falling knots on both legs.
  float fall=abs(u-.5);
  float drift=tm*.28+flare*.84;
  float curtain=smoothstep(.024,.05,energy.z);
  float y=arc.y;
  float roll=nv(vec3(u*11.,z,tm*.093));
  y+=.34*(roll-.5)+energy.w*.43*(nv(vec3(u*19.,z,tm*.13))-.5);
  float r=abs(y);
  if(r>1.)discard;
  float depth=sqrt(max(0.,1.-r*r));
  float mass=0.;
  vec3 p=vec3(fall*17.-drift,y*3.5,z);
  for(int i=0;i<4;i++){
    float layer=(float(i)-1.5)*.5*depth;
    vec3 q=p+vec3(u*4.,.0,layer*2.4);
    mass+=.25*nv(q+warp(q*.61+tm*.063)*1.6);
  }
  float wisps=nv(vec3(u*9.+drift*.55,y*11.+roll*2.,z));
  float knot=smoothstep(.22,.78,mass+.21*(wisps-.5));
  float density=depth*(.14+1.12*knot)*exp(-r*r*2.7);
  float thread=exp(-abs(y+.13*(wisps-.5))*12.)*(.13+.84*knot);
  float foot=exp(-min(u,1.-u)*15.);
  float light=(density*.42+thread*.58)*mix(.79,.49,curtain);
  vec3 col=mix(vec3(1.37,.127,.016),vec3(1.85,.66,.096),sat(.6*knot+.21*flare+foot));
  gl_FragColor=vec4(col,energy.x*light*(1.+.59*foot)*(1.-smoothstep(.72,1.,abs(arc.y))));
}`;

export function solara(holder,geometry,common,radius){
  const sphere=mesh(holder,geometry,shader(common,photosphere));
  sphere.scale.setScalar(radius);
  const corona=mesh(sphere,new T.SphereGeometry(1,128,80),shader(common,coronaFrag,{...add,side:T.BackSide}),5);
  corona.scale.setScalar(1.65);
  const coords=[],random=rng(783);
  for(let i=0;i<regions;i++)for(let j=0;j<18;j++){
    const s=(j+random())/9-1;
    const width=j%5===0?.043+.025*random():.007+.012*random();
    coords.push(i,s,64*random(),width);
  }
  const strips=new T.InstancedBufferGeometry();
  const plane=new T.PlaneGeometry(1,1,88,1);
  strips.setIndex(plane.index);
  strips.setAttribute('position',plane.attributes.position);
  strips.setAttribute('uv',plane.attributes.uv);
  strips.setAttribute('loopData',new T.InstancedBufferAttribute(new Float32Array(coords),4));
  strips.instanceCount=coords.length/4;
  const material=shader(common,archFragment,{...add,side:T.DoubleSide,forceSinglePass:true},archVertex);
  mesh(sphere,strips,material,6).frustumCulled=false;
  return sphere;
}
