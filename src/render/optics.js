import * as T from 'three';
import {uniforms,passVertex,shader,mesh,clamp} from './common.js';

// Wide, multi-resolution bloom. All scene shaders produce display-referred
// values and retain headroom for light sources until the final composition.
const filter=`
uniform sampler2D color;
uniform vec2 delta;
uniform float threshold;
varying vec2 st;
vec3 tap(vec2 offset){
  return texture2D(color,st+delta*offset).rgb;
}
void main(){
  vec3 s=tap(vec2(0.))*.2;
  s+=(tap(vec2(-1.,1.))+tap(vec2(1.,1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,-1.)))*.125;
  s+=(tap(vec2(2.,0.))+tap(vec2(-2.,0.))+tap(vec2(0.,2.))+tap(vec2(0.,-2.)))*.075;
  float y=max(s.r,max(s.g,s.b));
  if(threshold>0.)s*=smoothstep(.57,1.25,y)*.88;
  gl_FragColor=vec4(min(s,vec3(4.)),1.);
}`;

const lens=`
precision highp sampler3D;
uniform sampler3D thermalNoise;
uniform float solarRadius;
uniform sampler2D color,glowA,glowB,glowC,glowD;
uniform vec2 center,res;
uniform float time,flare,menuFade,portrait,crush,wake,brightness,bloom,play,tunnel;
varying vec2 st;
vec3 tent(sampler2D tex,vec2 p,vec2 step2){
  return (texture2D(tex,p+step2*vec2(-.5,-.5)).rgb+
    texture2D(tex,p+step2*vec2(.5,-.5)).rgb+
    texture2D(tex,p+step2*vec2(.5,.5)).rgb+
    texture2D(tex,p+step2*vec2(-.5,.5)).rgb)*.25;
}
void main(){
  vec2 scale=res/min(res.x,res.y);
  vec2 x=(st-center)*scale;
  float r=length(x);
  vec2 p=st;
  if(crush>.0){
    float a=crush*1.14/(r+.055);
    mat2 warp=mat2(cos(a),sin(a),-sin(a),cos(a));
    p=center+warp*x*(1.-crush*.32)/scale;
  }
  if(wake>.0){
    float d=r-(1.-wake)*.85;
    p-=x/scale*exp(-190.*d*d)*.071*wake;
  }
  // Heat shimmer is an optical effect confined to the resolved stellar disc
  // and corona. Sample scene and glow at the same refracted coordinates.
  if(solarRadius>0.){
    vec2 q=(st-center)*res/solarRadius;
    float d=length(q);
    if(d<1.54){
      float limb=exp(-abs(d-1.)*5.3);
      float strength=(.15+.85*limb)*(1.-smoothstep(1.25,1.54,d));
      vec2 dir=q/max(.1,d);
      vec3 flow=vec3(q*13.-dir*1.1*sin(time*.52),time*.78);
      vec2 rolling=textureLod(thermalNoise,flow/64.,0.).rg-.5;
      vec3 ripple=vec3(q*41.+rolling*1.64,1.86*time-d*8.);
      vec2 fine=textureLod(thermalNoise,ripple/64.,0.).gb-.5;
      float pixels=min(solarRadius*.019,res.y*.008);
      p+=pixels*strength*(rolling+.49*fine)/res;
    }
  }
  vec3 c=texture2D(color,p).rgb;
  if(tunnel>0.001){
    vec3 m=vec3(0.);
    for(int i=1;i<=5;i++)m+=texture2D(color,p-(p-center)*float(i)*tunnel*.023).rgb;
    c=mix(c,m*.2,min(1.,tunnel*1.6));
  }
  vec3 b=texture2D(glowA,p).rgb*.16+tent(glowB,p,6./res)*.29+
         tent(glowC,p,13./res)*.4+tent(glowD,p,28./res)*.55;
  c+=b*bloom;
  if(crush>.0){
    float horizon=r-.137*crush;
    c*=1.-smoothstep(.0,.65,crush)*(1.-smoothstep(-.018,.0,horizon));
    c+=vec3(1.3,.35,.08)*crush*(1.7*exp(-230.*abs(horizon))+.45*exp(-18.*abs(horizon)));
  }
  c+=vec3(.95,.87,1.)*flare*exp(-r*3.);
  // Soft knee rolls hot emissives toward white.
  vec3 hot=max(c-.78,vec3(0.));
  c=min(c,vec3(.78))+.23*(1.-exp(-4.4*hot));
  c+=.058*min(2.,max(hot.x,max(hot.y,hot.z)));
  c*=brightness;
  vec2 edge=st-.5;
  c*=1.-.58*dot(edge,edge);
  float shade=mix(1.-smoothstep(.235,.52,st.x),1.-smoothstep(.02,.72,st.y),portrait);
  c*=1.-menuFade*shade*.83;
  c=mix(c,vec3(.013,.019,.058),shade*menuFade*.42);
  c*=1.-play*.56*smoothstep(.32,.51,abs(edge.y));
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  gl_FragColor=vec4(c+.008*grain,1.);
}`;

export class Optics {
  constructor(renderer,noise){
    this.render=renderer;
    this.hdr=renderer.extensions.has('EXT_color_buffer_float');
    const target=(depthBuffer=false)=>new T.WebGLRenderTarget(1,1,{
      type:this.hdr?T.HalfFloatType:T.UnsignedByteType,
      depthBuffer,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter
    });
    this.main=target(true);this.mips=Array.from({length:4},()=>target());
    this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
    this.scene=new T.Scene();
    const full=(f,v)=>shader(uniforms(v),f,{depthTest:false,depthWrite:false},passVertex);
    this.down=full(filter,{color:null,delta:new T.Vector2(),threshold:0});
    this.compose=full(lens,{
      thermalNoise:noise,solarRadius:0,
      color:this.main.texture,glowA:this.mips[0].texture,glowB:this.mips[1].texture,
      glowC:this.mips[2].texture,glowD:this.mips[3].texture,
      center:new T.Vector2(.5,.5),res:new T.Vector2(),time:0,flare:0,menuFade:0,portrait:0,
      crush:0,wake:0,brightness:1,bloom:.35,play:0,tunnel:0
    });
    this.quad=mesh(this.scene,new T.PlaneGeometry(2,2),this.compose);
    this.quad.frustumCulled=false;
  }
  resize(w,h){
    if(w===this.main.width&&h===this.main.height)return;
    this.main.setSize(w,h);
    this.compose.uniforms.res.value.set(w,h);
    this.mips.forEach((m,i)=>m.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));
  }
  draw(scene,camera,fx,after){
    const renderer=this.render;
    renderer.autoClear=false;
    renderer.setRenderTarget(this.main);
    renderer.clear();
    renderer.render(scene,camera);
    if(after)after(renderer);
    this.quad.material=this.down;
    const u=this.down.uniforms;
    let source=this.main;
    for(let i=0;i<this.mips.length;i++){
      u.threshold.value=i===0?1:0;
      u.color.value=source.texture;
      u.delta.value.set(1/source.width,1/source.height).multiplyScalar(i===0?.67:1.35);
      renderer.setRenderTarget(this.mips[i]);
      renderer.render(this.scene,this.cam);source=this.mips[i];
    }
    this.quad.material=this.compose;
    const v=this.compose.uniforms;
    v.center.value.set(fx.x,1-fx.y);
    v.solarRadius.value=fx.solarRadius;
    for(const k of ['time','brightness','crush','wake','flare','menuFade','portrait','play','tunnel'])v[k].value=fx[k];
    v.bloom.value=clamp(fx.bloom,0,.95);
    renderer.setRenderTarget(null);
    renderer.render(this.scene,this.cam);
  }
}
