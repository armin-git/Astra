import * as T from 'three';

export const TAU=Math.PI*2;
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
export const mix=(a,b,s)=>a+(b-a)*s;
export const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const damp=(a,b,t,dt)=>mix(a,b,1-Math.exp(-dt*t));
export function rng(seed=1){
  let v=seed>>>0;
  return ()=>((v=(Math.imul(v,1664525)+1013904223)>>>0)/4294967296);
}
export const u=value=>({value});
export function uniforms(values){
  return Object.fromEntries(Object.entries(values).map(([name,value])=>[name,u(value)]));
}
export function makeNoise(){
  const next=rng(6875141),n=64,bytes=new Uint8Array(n*n*n*4);
  for(let i=0;i<bytes.length;i++)bytes[i]=next()*256;
  const noise=new T.Data3DTexture(bytes,n,n,n);
  noise.wrapS=noise.wrapT=noise.wrapR=T.RepeatWrapping;
  noise.generateMipmaps=true;
  noise.magFilter=T.LinearFilter;
  noise.minFilter=T.LinearMipmapLinearFilter;
  noise.needsUpdate=true;
  return noise;
}
export const glsl=`
precision highp sampler3D;
uniform sampler3D volume;
uniform float tm,seed,age,water,life,dawn,orchid,azure,detail,nearGround,system,motion;
uniform vec3 lightDir;
const float PI=3.14159265;
const float TAU=6.2831853;
const mat3 twist=mat3(0.,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){
  vec3 v=fract(vec3(p.xyx)*.1031);
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
mat2 rot(float r){float s=sin(r),c=cos(r);return mat2(c,s,-s,c);}
float nv(vec3 p){return textureLod(volume,p/64.,0.).x;}
vec3 warp(vec3 p){return textureLod(volume,p/64.,0.).xyz-.5;}
float fbm(vec3 p){
  float val=0.,a=.50;
  for(int i=0;i<7;++i){
    val+=a*nv(p);
    p=twist*p*2.06+vec3(1.2,3.4,5.6);
    a*=.51;
  }
  return val;
}
float fbm4(vec3 p){
  return nv(p)*.52+nv(twist*p*2.1)*.27+nv(p*4.23)*.14+nv(twist*p*8.5)*.07;
}
float ridge(vec3 p){
  float sum=0.,a=.5,weight=1.;
  for(int k=0;k<6;++k){
    float f=1.-abs(nv(p)*2.-1.);
    f=f*f*weight;
    sum+=a*f;
    weight=sat(f*2.1);
    a*=.52;p=twist*p*2.15;
  }
  return sum;
}
`;
export const basicVertex=`
varying vec3 vP,vWorld,vN;
void main(){
  vP=position;
  vN=normalize(mat3(modelMatrix)*normal);
  vec4 w=modelMatrix*vec4(position,1.);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
export const vary=`varying vec3 vP,vWorld,vN;
`;
export const passVertex=`
varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
export const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending};
export const alpha={transparent:true,depthWrite:false};
export function shader(uniforms,fragmentShader,options={},vertexShader=basicVertex){
  return new T.ShaderMaterial({uniforms,fragmentShader,vertexShader,...options});
}
export function mesh(parent,geo,mat,order=0){
  const m=new T.Mesh(geo,mat);
  m.renderOrder=order;parent.add(m);return m;
}
export function group(parent){
  const g=new T.Group();parent.add(g);return g;
}
export function attrs(geo,values){
  for(const [name,[a,n]] of Object.entries(values)){
    geo.setAttribute(name,new T.Float32BufferAttribute(a,n));
  }
  return geo;
}
export function points(parent,uniforms,values,vertex,fragment,order=1,opts={}){
  const p=new T.Points(attrs(new T.BufferGeometry(),values),shader(uniforms,fragment,{...add,...opts},vertex));
  p.renderOrder=order;p.frustumCulled=false;parent.add(p);
  return p;
}
export const sparkFrag=`
varying vec4 tint;
void main(){
  vec2 q=gl_PointCoord-.5;
  float r=dot(q,q);
  float a=exp(-r*15.)*.24+exp(-r*105.);
  gl_FragColor=vec4(tint.rgb,a*tint.a);
}`;
export function glow(parent,tint,size,order=7,variant=0){
  const material=shader(uniforms({tint:new T.Vector3(...tint),opacity:1,variant}),`
  varying vec2 st;
  uniform vec3 tint;
  uniform float opacity,variant;
  void main(){
    vec2 p=st*2.-1.;
    float d=length(p);
    float a=exp(-d*5.)+.72*exp(-d*12.);
    if(variant>.5){
      a+=.96*exp(-abs(p.y)*575.-abs(p.x)*3.);
      a+=.26*exp(-abs(p.x)*440.-abs(p.y)*8.);
      a+=.24*pow(abs(sin(atan(p.y,p.x)*6.)),26.)*exp(-d*8.);
    }
    gl_FragColor=vec4(tint,opacity*a*(1.-smoothstep(.76,1.,d)));
  }`,{...add},`
    varying vec2 st;
    void main(){
      st=uv;
      vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);
      pos.xy+=position.xy*length(modelMatrix[0].xyz);
      gl_Position=projectionMatrix*pos;
    }
  `);
  const m=mesh(parent,new T.PlaneGeometry(1,1),material,order);
  m.scale.setScalar(size);return m;
}
export function smoothAngle(a,b){
  return Math.atan2(Math.sin(b-a),Math.cos(b-a));
}

