import * as T from 'three';
import {glsl,passVertex,shader,mesh,points,rng,u,uniforms} from './common.js';

// A large domain-warped nebula, evaluated on the GPU. Reuse the high-frequency
// density field across frames; two depth planes drift independently.
const interstellar=glsl+`
varying vec2 st;
void main(){
  vec2 x=(st-.5)*vec2(2.28,1.26);
  vec3 p=vec3(x*2.12,7.34);
  p.xy*=rot(-.18);
  float m=fbm(p*.84);
  vec3 d0=warp(p*.8+5.)*.47+warp(p*2.6)*.129;
  float dist=x.y-.55*x.x+.185+.57*(m-.51)+.18*d0.x;
  float band=exp(-sq(dist*3.3))+.23*exp(-sq((dist-.49)*7.));
  p+=d0;
  float dens=fbm(p*2.+m*1.5);
  float w=fbm(p*4.85+2.03*dens);
  float filament=fbm(p*14.+2.*w+3.*dens);
  float thin=fbm4(p*48.+filament*2.);
  float warpD=dens+.41*(w-.5)+.24*(filament-.5)+.077*(thin-.5);
  float light=exp(-abs(warpD-.56)*15.);
  vec3 background=vec3(.008,.013,.044)+vec3(.033,.038,.12)*m*m*2.;
  float t=sin(.8+x.x*5.+m*4.5);
  vec3 gas=mix(vec3(.052,.18,.54),vec3(.39,.099,.41),.5+.5*t);
  vec3 c=background+gas*(.18+.99*band)*pow(w,1.95);
  c+=band*mix(vec3(.18,.28,.72),vec3(.69,.21,.40),smoothstep(.4,.55,m))*light*(.42+.77*filament);
  c+=band*vec3(1.,.57,.36)*light*light*pow(filament,3.4)*2.;
  c+=vec3(.21,.58,.76)*band*pow(max(0.,1.-abs(warpD-.4)*6.),3.)*w*.31;
  c*=.32+.68*smoothstep(.28,.56,warpD);
  c+=vec3(.26,.32,.65)*pow(thin,5.)*band*.7;
  c+=vec3(.12,.09,.21)*pow(filament,4.)*2.;
  // Unresolved stars are part of the far dust layer.
  for(int k=0;k<3;k++){
    vec2 v=st*vec2(1620.,924.)*(1.+float(k)*.35);
    float f=hash(floor(v));
    c+=vec3(.77,.82,1.)*pow(f,35.)*.65*(.19+band)*exp(-dot(fract(v)-.5,fract(v)-.5)*15.);
  }
  gl_FragColor=vec4(c,1.);
}`;
export const skyColor=`
vec3 airColor(vec3 dir){
  float h=clamp(dir.z,-.16,1.);
  float rising=smoothstep(-.15,.25,dawn);
  float sundot=max(0.,dot(dir,lightDir));
  vec3 horizon=mix(vec3(.09,.15,.34),vec3(1.07,.613,.408),rising);
  vec3 upper=mix(vec3(.008,.01,.055),vec3(.064,.312,.69),rising);
  vec3 sunset=mix(horizon,upper,1.-exp(-max(0.,h)*4.3));
  sunset+=vec3(.7,.38,.1)*rising*(.42*pow(sundot,9.)+.59*pow(sundot,128.)+2.9*pow(sundot,1500.));
  sunset+=vec3(.08,.18,.27)*(1.-smoothstep(.0,.12,abs(h)));
  return sunset;
}
`;
const background=glsl+skyColor+`
uniform sampler2D atlas;
uniform vec2 res;
uniform float systemTime;
// Three staggered trails in the distant sky, occluded by foreground worlds.
vec3 passingMeteors(vec2 uv){
  float cycle=floor(systemTime/24.);
  float phase=mod(systemTime,24.)-3.-hash(vec2(cycle,seed))*5.;
  if(phase<0.||phase>4.)return vec3(0.);
  float flip=hash(vec2(seed,cycle+13.))<.5?-1.:1.;
  float driftY=.62+.25*hash(vec2(cycle,31.));
  vec3 sum=vec3(0.);
  for(int i=0;i<3;i++){
    float k=float(i),t=(phase-.34*k)/ (2.12+.16*k);
    vec2 path=vec2(1.48*flip,-.46+.047*k);
    vec2 head=vec2(.5,driftY-.09*k)+(t-.5)*path;
    vec2 d=(uv-head)*res;
    vec2 axis=normalize(path*res);
    float along=-dot(d,axis),across=abs(dot(d,vec2(-axis.y,axis.x)));
    float width=max(.85,res.y*.0015)*(1.-.13*k);
    float tail=exp(-max(0.,along)/(.073*res.x))*smoothstep(-width,width,along);
    float core=exp(-length(d)/(width*2.));
    vec3 tint=mix(vec3(.26,.73,1.5),vec3(1.5,.53,.22),k*.5);
    sum+=tint*(tail*(exp(-across/width)*1.85+.18*exp(-across/(width*6.)))+core*3.);
    sum+=vec3(2.)*core*core;
  }
  return sum;
}
uniform vec2 drift,aspect;
uniform mat4 cameraToWorld,inverseP;
varying vec2 st;
void main(){
  vec2 p=(st-.5)*aspect;
  vec2 tc=.5+p+drift*.008+vec2(sin(tm*.029),cos(tm*.041))*.009;
  vec3 c=texture2D(atlas,tc).rgb;
  vec3 haze=texture2D(atlas,.5+p*.87+drift*.014+vec2(.16,-.09)+sin(tm*.04)*.015).rgb;
  // Advect fine gas separately from the distant star atlas.
  if(nearGround<1.){
    vec3 domain=vec3(p*vec2(6.,4.)+drift*.04,seed+tm*.018*motion);
    vec3 wind=warp(domain)+.29*warp(domain*3.7-tm*.023*motion);
    float gas=fbm4(domain*3.2+wind*1.76);
    float veil=exp(-abs(gas-.54)*22.);
    float dust=smoothstep(.31,.68,gas);
    vec3 threads=mix(vec3(.10,.46,.78),vec3(.69,.19,.48),dust);
    float band=smoothstep(.054,.39,c.r+c.b+haze.b*.25);
    c*=1.+band*(dust-.54)*.49;
    c+=threads*band*veil*(.09+.31*nv(domain*38.+wind*9.));
  }
  c=(c+haze*.19)*(1.-.49*system);
  if(system>.90&&motion>.5)c+=passingMeteors(st)*smoothstep(.90,1.,system);
  if(nearGround>0.){
    vec4 ray=inverseP*vec4(st*2.-1.,1.,1.);
    vec3 dir=normalize(mat3(cameraToWorld)*ray.xyz);
    vec3 col=airColor(dir);
    if(dir.z>-.1){
      vec3 v=vec3(dir.xy/max(dir.z+.09,.05),tm*.009)*vec3(.66,.80,1.);
      float scud=fbm4(v+seed)+fbm4(v*3.)*.28;
      col=mix(col,mix(vec3(.23,.28,.42),vec3(1.,.88,.77),smoothstep(-.1,.4,dawn)),
              smoothstep(.65,.84,scud)*smoothstep(-.02,.16,dir.z)*.68);
    }
    c=mix(c,col+c*.2*(1.-smoothstep(-.08,.23,dawn)),nearGround);
  }
  gl_FragColor=vec4(c,1.);
}`;
const starVertex=`
uniform vec2 drift,res;
uniform float tm,nearGround,motion,system;
varying vec4 tint;
varying float size;
attribute vec2 params;
void main(){
  vec2 p=position.xy;
  float z=position.z;
  p+=drift*vec2(.017,.027)*z;
  p+=motion*vec2(sin(tm*.03+z),cos(tm*.024))*z*.016;
  p=fract(p+1.04)*1.08-.54;
  gl_Position=vec4(p*2.,.999,1.);
  float f=pow(params.x,6.);
  size=f;
  gl_PointSize=clamp((.81+f*3.2+pow(f,19.)*17.)*res.y/950.,1.,42.);
  vec3 col=mix(vec3(.49,.76,1.2),vec3(1.22,.87,.73),params.y);
  tint=vec4(col,(.62+.68*f)*(.79+.21*sin(tm*2.14+params.y*987.))*(1.-nearGround));
}`;
const starFrag=`
varying vec4 tint; varying float size;
void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float d=length(p);
  float bright=exp(-d*d*6.5);
  if(size>.85){
    bright=exp(-d*5.5)+exp(-d*d*90.)*1.2;
    bright+=exp(-min(p.x,p.y)*40.-d*3.)*.83;
  }
  gl_FragColor=vec4(tint.rgb*bright,tint.a);
}`;
export function makeSky(renderer,scene,common){
  const atlas=new T.WebGLRenderTarget(2560,1440,{depthBuffer:false});
  const tmp=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const gen=mesh(tmp,new T.PlaneGeometry(2,2),shader(common,interstellar,{},passVertex));
  gen.frustumCulled=false;
  renderer.setRenderTarget(atlas);renderer.render(tmp,cam);renderer.setRenderTarget(null);
  gen.material.dispose();gen.geometry.dispose();
  const skyU={...common,...uniforms({
    systemTime:0,atlas:atlas.texture,aspect:new T.Vector2(.9,.9),inverseP:new T.Matrix4(),cameraToWorld:new T.Matrix4()
  })};
  const bg=mesh(scene,new T.PlaneGeometry(2,2),shader(skyU,background,{depthWrite:false,depthTest:false},passVertex),-200);
  bg.frustumCulled=false;
  const random=rng(8566),pos=[],params=[];
  for(let i=0;i<8100;i++){
    pos.push(random(),random(),random());params.push(random(),random());
  }
  const stars=points(scene,common,{position:[pos,3],params:[params,2]},starVertex,starFrag,-180);
  return (camera,dt)=>{
    if(common.system.value>.90&&common.motion.value)skyU.systemTime.value+=dt;
    skyU.inverseP.value.copy(camera.projectionMatrixInverse);
    skyU.cameraToWorld.value.copy(camera.matrixWorld);
    skyU.aspect.value.set(Math.min(.9,camera.aspect*.50),Math.min(.9,1.61/camera.aspect));
    stars.visible=common.nearGround.value<.99;
  };
}
