import * as T from 'three';
import {alpha,shader} from './common.js';

// The original sparks and solid rocks supply the first batch. With instanced
// points the other 999 need no per-particle transforms or simulation buffers.
const batches=999;
const vertex=`
uniform float elapsed,firstBatch,span,flight,salt;
#ifdef CITY
uniform float waterHit,fallDepth;
#else
uniform float strength;
uniform vec2 drift;
#endif
varying vec4 tint;
varying vec2 slant;
vec3 random3(uint id){
  uvec3 v=uvec3(id)*uvec3(1597334677u,3812015801u,2798796415u);
  v=(v^(v>>16u))*uvec3(2246822519u,3266489917u,668265263u);
  return vec3(v^(v>>13u))*(1./4294967296.);
}
void main(){
  float batch=firstBatch+float(gl_InstanceID);
  uint id=uint(batch)*8192u+uint(gl_VertexID)+uint(salt);
  vec3 r=random3(id),k=random3(id+15004517u);
  float birth=(batch+r.z)*span/999.;
  float t=(elapsed-birth)/(flight*(.31+.69*k.x));
  if(t<=0.||t>=1.){
    gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
  }
  // Jets share a bearing but split and fan out as the curtain cools.
  float jet=floor(r.x*37.);
  float az=jet*2.39996+salt*.0001+.31*sin(13.*jet+salt)+(r.y-.5)*(.04+.53*k.z*k.z);
  vec2 axis=vec2(cos(az),sin(az));
  float energy=(1.-.65*birth/span)*(.62+.38*sin(jet*17.));
  float arc=4.*t*(1.-t);
  float reach=(.19+1.85*k.y)*energy;
  float loft=(.09+1.21*k.x*k.x)*energy;
  // Launch bearing stays fixed. Only the shard silhouette can tumble.
  float roll=6.283185*r.y+(elapsed-birth)*(k.y-.5)*3.;
  slant=vec2(cos(roll),sin(roll));
  vec2 path=axis*(.05*k.y+reach*t);
  #ifdef CITY
    // Solve the parabola for the chosen apex and a buried endpoint.
    float rise=sqrt(loft);
    float vertical=rise-t*(rise+sqrt(loft+fallDepth));
    vec3 p=vec3(path,loft-vertical*vertical);
    float water=waterHit;
  #else
    // A simultaneous expanding sheet across the footprint, not a nozzle.
    float launch=.11*sqrt(r.z);
    vec2 spread=(axis*(launch+.58*reach*t)+drift*t*.15)*strength;
    // Vary the launch energy within each jet to break up the common apex.
    float loftScale=.27+.96*pow(r.y,2.)+.37*pow(k.z,6.);
    float radius=1.004+.39*loft*loftScale*arc*strength-.34*t*t*t*t;
    vec3 p=normalize(vec3(spread,1.))*radius-vec3(0.,0.,1.);
    float water=0.;
  #endif
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  float chunk=smoothstep(.973,1.,k.z);
  float hot=smoothstep(.88,.99,r.z)*(1.-smoothstep(.08,.85,t));
  vec3 grit=mix(vec3(.068,.041,.033),vec3(.62,.38,.21),k.y*k.y);
  vec3 lava=mix(vec3(1.2,.095,.006),vec3(3.,1.52,.32),r.y);
  vec3 color=mix(grit,lava,hot);
  color=mix(color,mix(vec3(.09,.36,.54),vec3(.84,.96,1.),r.y),water);
  float opacity=.032+.16*smoothstep(.88,.99,r.z)+.43*chunk+.044*water;
  #ifndef CITY
    opacity*=mix(.24,.85,max(chunk,hot));
    float landing=smoothstep(.15,.32,t)*(1.-smoothstep(.0,.022,abs(radius-1.)));
    color+=vec3(1.5,.36,.04)*landing*(.06+chunk);
  #endif
  tint=vec4(color,opacity);
  gl_PointSize=1.+chunk*(1.6+2.2*r.y)+hot*1.2;
}`;
const fragment=`
varying vec4 tint;
varying vec2 slant;
void main(){
  vec2 q=gl_PointCoord-.5;
  float edge=abs(dot(q,slant))+.62*abs(dot(q,vec2(-slant.y,slant.x)));
  gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.17,.49,edge)));
}`;

export function ejectaField(parent,uniforms,city=false){
  const span=city?3.8:.10,flight=city?2.7:5.5;
  const geometry=new T.InstancedBufferGeometry();
  // Three uses position.count for the draw length. IDs provide the actual data.
  geometry.setAttribute('position',new T.BufferAttribute(new Uint8Array(3*(city?590+88:4300+240)),3));
  geometry.boundingSphere=new T.Sphere(new T.Vector3(),city?3:6);
  const u={...uniforms,firstBatch:{value:0},span:{value:span},flight:{value:flight},salt:{value:0}};
  const cloud=new T.Points(geometry,shader(u,fragment,{...alpha,defines:city?{CITY:1}:{}},vertex));
  cloud.visible=false;cloud.frustumCulled=false;cloud.renderOrder=city?10:8;
  parent.add(cloud);
  return {
    cloud,
    reset(){u.salt.value=Math.floor(Math.random()*1000000);cloud.visible=false},
    update(seconds){
      // Drop entire spent batches and never submit future ones.
      const first=Math.max(0,Math.min(batches,Math.floor((seconds-flight)*batches/span)));
      const end=Math.max(0,Math.min(batches,Math.ceil(seconds*batches/span)));
      u.firstBatch.value=first;
      geometry.instanceCount=end-first;
      cloud.visible=end>first;
    }
  };
}
