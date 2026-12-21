import {glsl,vary,alpha,mesh,shader,ease} from './common.js';
import {dryThreshold,tideGL} from './impact-map.js';
import * as T from 'three';

// Use the same continents for the waterline and the plume source.
export const coastGL=`
float continent(vec3 q,out vec3 terrain,out float twist1){
  vec3 v=q*3.65+vec3(seed);
  twist1=fbm(v*1.48);
  terrain=v+twist1*.85+.074*warp(v*4.);
  return fbm(terrain);
}
`;

// Ray march the near-side atmospheric shell only where an evaporation
// front can intersect it. The centre and clock live with the saved crater.
const steam=glsl+vary+tideGL+coastGL+`
uniform mat3 objectLight;
uniform float steamFade;
void main(){
  vec3 ray=normalize(objectLight*(vWorld-cameraPosition));
  vec3 start=normalize(vP)*1.16;
  float along=-dot(start,ray);
  float path=along-sqrt(max(0.,along*along-1.16*1.16+1.));
  vec3 mid=normalize(start+ray*path*.5);
  vec3 sun=normalize(objectLight*lightDir);
  float day=smoothstep(-.32,.6,dot(mid,sun));
  float forward=pow(max(dot(ray,sun),0.),7.);
  float jitter=hash(floor(gl_FragCoord.xy));
  vec4 sum=vec4(0.);
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float t=hit.w;
    if(t>112.||sum.a>.98)break;
    vec3 source=texelFetch(scarRows,ivec2(1,i),0).xyz;
    if(source.y<=0.)continue;
    float radius=source.x;
    float power=sqrt(min(1.,source.y*5.));
    float front=max(boilFront(radius,t),radius>${dryThreshold}?1.09:0.)*radius;
    float width=.035+.084*power;
    if(abs(distance(mid,hit.xyz)-front)>width*2.5+path*.6)continue;
    vec3 terrain;
    float twist1;
    float ground=continent(mid,terrain,twist1)+(.495-source.z)*.56;
    float coast=1.-smoothstep(.41,.63,ground);
    float eddy=fbm4(mid*9.+vec3(.022*t,seed,.0));
    float feed=(.17+.83*coast)*smoothstep(.16,.61,eddy);
    float energy=smoothstep(.12,2.6,t)*(1.-smoothstep(32.,112.,t))*power*feed;
    float top=.014+(.06+.084*power)*smoothstep(.3,8.,t)*(.36+.64*feed);
    float count=detail>1.5?15.:9.;
    float stride=path/count;
    for(int j=0;j<15;j++){
      if(float(j)>=count||sum.a>.98)break;
      vec3 p=start+ray*(float(j)+jitter)*stride;
      float h=length(p)-1.,z=h/top;
      if(z>1.||z<0.)continue;
      vec3 q=normalize(p);
      float dist=distance(q,hit.xyz)-front;
      float spread=width*(.3+z);
      if(abs(dist-.091*z)>spread*1.7)continue;
      // Wind shear, large overturning lobes and fine turbulent strands.
      vec3 flow=p*24.-q*t*.32+vec3(1.,.18,-.26)*(h*12.-.065*t);
      vec3 roll=warp(flow*.52+seed);
      float noise=fbm4(flow+roll*2.7);
      float crosswind=(dist-.091*z+width*(noise-.5)*1.15)/spread;
      float density=exp(-crosswind*crosswind*2.4)*smoothstep(.32,.64,noise);
      density*=smoothstep(0.,.08,z)*(1.-smoothstep(.52,1.,z));
      float opacity=1.-exp(-density*stride*energy*48.);
      float scatter=.35+.65*day+.48*forward;
      float light=.27+.65*noise+.75*(noise-nv(flow+roll*2.7+sun*.48));
      vec3 color=mix(vec3(.32,.48,.69),vec3(1.14,1.21,1.28),light)*scatter;
      color+=vec3(1.45,.48,.09)*exp(-z*5.)*(1.-smoothstep(14.,72.,t));
      sum.rgb+=color*(1.-sum.a)*opacity;
      sum.a+=(1.-sum.a)*opacity;
    }
  }
  gl_FragColor=vec4(sum.rgb/max(.0001,sum.a),sum.a*steamFade);
}`;
export function steamLayer(surface,local){
  local.steamFade={value:0};
  const shell=mesh(surface,new T.SphereGeometry(1.16,128,80),shader(local,steam,alpha),4);
  return ({zoom,age,scars})=>{
    local.steamFade.value=(1-ease(.45,.523,zoom))*ease(1,2,age);
    shell.visible=local.steamFade.value>.001&&scars.some(s=>s.t<112&&(s.escaped||s.condensate));
  };
}
