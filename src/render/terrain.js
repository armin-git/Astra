import * as T from 'three';
import {cityGL} from './city-impact.js';
import {reliefGL,localRelief,tideGL} from './impact-map.js';
import {glsl,clamp,ease,mix,attrs,mesh,shader,alpha} from './common.js';

export const R=200000;
export const river=x=>272+66*Math.sin(.0038*x)+43*Math.sin(.0014*x);
export const bank=x=>55+13*Math.cos(x*.006);
function randomGrid(x,y){
  let v=Math.imul(x,198491317)^Math.imul(y,6542989);
  v=Math.imul(v^v>>>15,0x2c1b3c6d);v=Math.imul(v^v>>>12,0x297a2d39);
  return ((v^v>>>15)>>>0)/4294967296;
}
export function noise2(x,y){
  const i=Math.floor(x),j=Math.floor(y),a=ease(0,1,x-i),b=ease(0,1,y-j);
  return mix(mix(randomGrid(i,j),randomGrid(i+1,j),a),mix(randomGrid(i,j+1),randomGrid(i+1,j+1),a),b);
}
export function elevation(x,y){
  const r=Math.sqrt(x*x+y*y);
  const bend=-r*r/(2*R);
  const coast=Math.abs(y-river(x))-bank(x);
  const urban=1-ease(5550,6850,Math.hypot(x,y-420));
  const slope=ease(5600,10200,r+1720*(noise2(x*.00072,y*.00065)-.5));
  let a=1,w=1,sum=0,px=x*.0004+105.6,py=y*.00043-72;
  for(let i=0;i<7;i++){
    const n=1-Math.abs(2*noise2(px,py)-1);
    sum+=a*w*n*n;
    w=clamp(2.6*n*n);
    a*=.49;
    const nx=1.88*px+.824*py;
    py=1.88*py-.824*px;px=nx;
  }
  const mountain=103+Math.sqrt(sum+.01)*(520+1340*ease(5200,17600,r));
  const bay=0;
  const high=(mountain*slope+sum*96)*(1-bay)-bay*170;
  const blocks=mix(-30,11.8,ease(-34,21,coast));
  return mix(high+bend,blocks,urban);
}

export const air=reliefGL+cityGL+tideGL+`
uniform mat3 objectLight;
uniform vec3 eye;
uniform float terrainMix,seaZ,cityPower,growth;
uniform sampler2D lightMap;
uniform mat4 sunMatrix;
uniform float shadowReady;
float shadowAt(vec3 v,vec3 n){
  if(shadowReady<.5)return 1.;
  vec4 q=sunMatrix*vec4(v,1.);
  vec3 p=q.xyz*.5+.5;
  float edge=max(abs(p.x-.5),abs(p.y-.5));
  if(edge>.495)return 1.;
  float bias=.00014+.00036*(1.-sat(dot(n,lightDir)));
  float vis=0.;
  for(int i=0;i<4;i++){
    vec2 o=vec2(i%2,i/2)-.5;
    vis+=step(p.z-bias,textureLod(lightMap,p.xy+o/2048.,0.).x);
  }
  return mix(.32+.17*vis,1.,smoothstep(.45,.495,edge));
}
vec3 fogAt(vec3 col,vec3 v){
  vec3 q=normalize(objectLight*(v+vec3(0.,0.,200000.)));
  float ash=archivedDamage(q),heat=0.;
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float d=distance(q,hit.xyz)/widthAt(i);
    float zone=(1.-smoothstep(.77,1.12,d))*cooling(hit.w);
    ash=max(ash,zone);
    heat=max(heat,zone*exp(-hit.w*.045));
  }
  float burnt=aridity(q);
  ash=max(ash,burnt);
  heat=max(heat,burnt*.64);
  if(ash>.001){
    float charred=fbm4(v*.029);
    col=mix(col,col*vec3(.27,.19,.16)+.046*charred,ash);
    col+=vec3(1.7,.35,.034)*heat*(.12+exp(-55.*abs(charred-.54)));
  }
  vec3 d=v-eye;
  float l=length(d);
  float day=smoothstep(-.21,.16,dawn);
  float haze=1.-exp(-l*.000172*exp(-max(.0,v.z)*.00013));
  float nearFog=1.-exp(-l*.00028);
  float towards=pow(sat(dot(d/l,lightDir)),5.);
  vec3 cloud=mix(vec3(.056,.096,.22),vec3(.71,.55,.44),day);
  cloud+=day*vec3(.48,.176,.053)*towards;
  vec3 horizon=mix(vec3(.085,.14,.28),vec3(.81,.51,.37),day);
  horizon+=day*vec3(.19,.052,.02)*towards;
  col=mix(col,cloud,.54*nearFog);
  return mix(col,horizon,haze*haze);
}
vec3 lightAt(vec3 n,vec3 v){
  float day=smoothstep(-.19,.22,dawn);
  float sky=max(0.,n.z);
  vec3 fill=mix(vec3(.075,.102,.216),vec3(.465,.54,.63),day);
  vec3 sun=mix(vec3(.175,.326,.67),vec3(1.22,.83,.58),day);
  float diffuse=max(0.,dot(n,lightDir));
  return (.68+.32*sky)*fill+sun*diffuse*shadowAt(v,n);
}
`;
const groundVertex=localRelief+cityGL+`
varying vec3 loc,norm;
void main(){
  loc=position;
  loc.z+=displacement(loc)+pitAt(impactAt(loc.xy));
  norm=normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
}
`;
const groundFrag=glsl+air+`
varying vec3 loc,norm;
void main(){
  float l=length(loc.xy);
  vec3 n=normalize(norm);
  vec3 f=normalize(cross(dFdx(loc),dFdy(loc)));
  n=normalize(mix(n,f,.38));
  vec3 p=loc*.0091;
  float detailA=fbm4(p);
  float moss=fbm4(p*4.7+.47*detailA);
  float gravel=fbm4(p*51.);
  float slope=1.-n.z;
  vec3 forest=mix(vec3(.066,.177,.113),vec3(.363,.456,.143),moss);
  forest=mix(forest,vec3(.486,.218,.094)+.27*moss,orchid*.62);
  forest=mix(vec3(.32,.217,.153),forest,growth);
  vec3 stone=mix(vec3(.22,.19,.205),vec3(.52,.474,.44),detailA);
  vec3 col=mix(forest,stone,smoothstep(.1,.47,slope+.17*moss));
  vec3 sand=mix(vec3(.38,.205,.114),vec3(.92,.703,.47),detailA);
  sand=mix(sand,vec3(.42,.192,.103),smoothstep(170.,1580.,loc.z));
  col=mix(sand,col,.32*smoothstep(.57,.76,moss));
  col=mix(col,vec3(.922,.89,.93),smoothstep(1210.,1620.,loc.z+370.*detailA-410.*slope));
  col=mix(col,vec3(.696,.55,.36),1.-smoothstep(3.,10.,loc.z-seaZ));
  col*=.5+.46*detailA+.46*gravel;
  col*=mix(.92,1.,smoothstep(0.,62.,loc.z));
  col*=lightAt(n,loc);
  vec3 blast=impactAt(loc.xy);
  vec3 rubble=mix(vec3(.033,.023,.017),vec3(.245,.173,.121),gravel)*(.38+lightAt(f,loc));
  col=mix(col,rubble,smoothstep(.05,.82,blast.r+.24*(moss-.5))*step(.001,blast.r));
  col+=vec3(.28,.168,.09)*blast.b*(.35+gravel);
  float heat=(1.-smoothstep(1.,2.,age));
  col+=vec3(1.2,.23,.034)*exp(-49.*abs(detailA-.51))*heat;
  gl_FragColor=vec4(fogAt(col,loc),terrainMix*(1.-smoothstep(25200.,34200.,l)));
}`;
const seaVertex=`
uniform float seaZ;
varying vec3 loc;
void main(){
  loc=position;
  loc.z+=seaZ;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
}`;
const seaFrag=glsl+air+`
varying vec3 loc;
uniform highp sampler2D cityTides;
uniform int cityTideCount;
void main(){
  vec2 q=loc.xy;
  vec3 globe=normalize(objectLight*vec3(q,200000.));
  if(age>=2.&&(water<.005||max(aridity(globe),heatZone(globe))>.5))discard;
  float phase=reliefHeight(globe)<-.5?basinPhase(globe):2.;
  if(impactAt(q).g>.002){
    for(int i=0;i<cityTideCount;i++){
      vec4 hit=texelFetch(cityTides,ivec2(0,i),0);
      if(hit.w<0.)break;
      float d=distance(q,hit.xy)/hit.z;
      if(d<1.){phase=min(phase,floodPhase(d,hit.w,hit.z*.001));break;}
    }
  }
  vec3 wave=vec3(q*vec2(.084,.32),tm*.24);
  wave.xy+=.63*warp(wave*.45).xy;
  vec2 perturb=warp(wave).xy+.47*warp(wave*3.45).xy;
  phase+=.043*perturb.x+.16*(fbm4(loc*.024)-.5);
  if(phase<0.&&age>=2.)discard;
  vec3 n=normalize(vec3(.125*perturb,1.));
  float day=smoothstep(-.22,.16,dawn);
  vec3 view=normalize(eye-loc);
  float glint=pow(sat(dot(reflect(-lightDir,n),view)),185.);
  float fac=pow(1.-sat(dot(n,view)),2.3);
  vec3 waterColor=mix(vec3(.018,.158,.25),vec3(.031,.48,.52),fbm4(loc*.011));
  vec3 reflection=mix(vec3(.08,.119,.246),vec3(.481,.568,.663),day);
  float plank=nv(vec3(.034*q.x+.52*perturb.x,2.,3.));
  float vertical=nv(vec3(.015*q.x,5.,1.))+.16*perturb.y;
  float ripples=smoothstep(218.,401.,q.y+vertical*70.);
  reflection=mix(reflection,vec3(.04,.105,.21)+.16*plank,ripples*.84);
  reflection+=mix(vec3(.15,.74,1.),vec3(1.28,.64,.3),vertical)*pow(plank,6.)*ripples*cityPower;
  vec3 color=mix(waterColor,reflection,fac)*(.21+day*.79);
  float eq=abs(q.y-(272.+66.*sin(.0038*q.x)+43.*sin(.0014*q.x)));
  float bank=55.+13.*cos(q.x*.006);
  float edge=smoothstep(-9.,11.,eq-bank+perturb.x*11.)*(1.-smoothstep(900.,2050.,length(q)));
  color+=vec3(.22,.44,.39)*edge*(.25+day);
  float lights=pow(nv(vec3(.07*q.x+perturb.y,.136*q.y+tm*.09,14.)),5.);
  color+=vec3(1.6,.764,.22)*lights*cityPower*(1.-day)*smoothstep(0.,160.,q.y);
  color+=vec3(1.86,1.17,.53)*glint*day;
  color*=.5+.5*shadowAt(loc,n);
  float lava=1.-smoothstep(1.,2.,age);
  float hot=fbm4(vec3(q*.046,tm*.17));
  color=mix(color,vec3(.186,.049,.025)+vec3(1.83,.42,.031)*smoothstep(.23,.76,hot),lava);
  float surf=exp(-max(phase,0.)*13.)*(.75+.32*cos(phase*150.+perturb.y*3.));
  color+=vec3(.53,.91,1.)*surf*(.72+.38*perturb.x)*(.28+day)*(1.-lava);
  gl_FragColor=vec4(fogAt(color,loc),terrainMix*(1.-smoothstep(25700.,33500.,length(q))));
}`;

export function terrain(scene,uniform){
  const pos=[],ndx=[],M=165;
  // Nonuniform grid: dense at the river, progressively coarser toward the horizon.
  const at=i=>Math.sign(i)*(Math.abs(i)*10.8+Math.pow(i/M,8)*35000);
  for(let j=-M;j<=M;j++){
    const y=at(j);
    for(let i=-M;i<=M;i++){
      const x=at(i),k=pos.length/3;
      pos.push(x,y,elevation(x,y));
      if(i<M&&j<M){
        const n=k+2*M+1;
        ndx.push(k,k+1,n,n,k+1,n+1);
      }
    }
  }
  const geometry=attrs(new T.BufferGeometry(),{position:[pos,3]});
  geometry.setIndex(ndx);geometry.computeVertexNormals();
  const land=mesh(scene,geometry,shader(uniform,groundFrag,{transparent:true},groundVertex),-2);
  const ocean=mesh(scene,new T.PlaneGeometry(72000,72000),shader(uniform,seaFrag,{transparent:true},seaVertex),-1);
  return {land,ocean};
}
