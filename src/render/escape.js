import * as T from 'three';
import {add,shader} from './common.js';

// Planet radii and simulation seconds. Positive excess speed gives an
// unbound orbit. Solve the hyperbolic time equation from the impact point.
const vertex=`
uniform vec3 planetOffset;
uniform float releaseAt,clockTime,seedValue,launchSpan,contact;
varying vec4 tint;
void main(){
  float id=float(gl_VertexID/4);
  float tail=float(gl_VertexID%4);
  float wide=smoothstep(6.,42.,length(modelViewMatrix[3].xyz));
  vec3 r=fract(sin((id+seedValue)*vec3(13.19,77.31,41.53))*17351.);
  float t=clockTime-launchSpan*r.y*r.y-tail*mix(.0015,.063,wide);
  if(t<0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
  // A narrow fan of bound ejecta shares a plane through the impact.
  // Spread in orbital period stretches the fan into a ring before reentry.
  if(int(id)%12==0){
    if(tail>0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float flight=max(0.,t-releaseAt);
    t=min(t,releaseAt);
    float heading=seedValue+.068*(r.y-.5);
    vec3 tangent=vec3(cos(heading),sin(heading),0.);
    float a=1.19+.37*r.z;
    float rate=sqrt(.32/(a*a*a));
    float end=300.+200.*r.x;
    float landed=t-end;
    if(landed>=0.){landed+=flight;flight=0.;}
    if(landed>=.62){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float altitude=(a-1.)*smoothstep(0.,6.,t)*(1.-smoothstep(end-42.,end,t));
    float phase=rate*min(t,end);
    float radius=mix(contact,1.,smoothstep(0.,1.,t))+altitude*(1.-.16*cos(phase))+.006*smoothstep(end-2.,end,t);
    vec3 p=planetOffset+radius*(vec3(0.,0.,cos(phase))+tangent*sin(phase));
    p+=flight*radius*rate*(tangent*cos(phase)-vec3(0.,0.,sin(phase)));
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp((1.4+2.9*r.x)*sqrt(5./max(.1,-eye.z)),1.3,7.);
    float hot=max(exp(-t*.18),smoothstep(end-15.,end,t));
    tint=vec4(mix(vec3(.58,.76,1.),vec3(2.,.57,.13),hot),.52+.36*r.z);
    if(landed>=0.){
      float f=landed/.62;
      gl_PointSize*=1.+(2.+4.*r.x)*sqrt(f);
      tint=vec4(3.1,.67,.11,(1.-f)*(1.-f)*(.65+r.x));
    }
    return;
  }
  float jet=floor(r.x*17.);
  float angle=jet*2.4+seedValue+.23*(r.y-.5);
  float up=.28+.67*fract(jet*.618)+.04*r.z;
  vec3 dir=vec3(vec2(cos(angle),sin(angle))*sqrt(1.-up*up),up);
  float mu=.32,excess=.56+1.84*r.z*r.z;
  vec3 velocity=dir*sqrt(2.*mu+excess*excess);
  float a=mu/(excess*excess),tau=a/excess;
  float m=t/tau,b=1.+1./a,k=velocity.z/excess;
  float h=asinh(m/(b+k));
  for(int i=0;i<4;i++){
    float s=sinh(h),c=cosh(h);
    h-=(b*s-h+k*(c-1.)-m)/(b*c-1.+k*s);
  }
  vec3 p=vec3(0.,0.,1.-a*(cosh(h)-1.))+velocity*(t-tau*(sinh(h)-h));
  p.z+=(contact-1.)*exp(-t*1.6);
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  float bright=pow(r.y,6.);
  gl_PointSize=clamp((2.4+bright*4.)*sqrt(29./max(1.,-eye.z)),1.4,6.)+wide*1.75;
  vec3 light=mix(vec3(.21,1.36,2.45),vec3(2.3,.62,.09),exp(-t*.135));
  tint=vec4(light,(.24+.47*wide+.75*bright)*exp(-.72*tail)*min(1.,80./max(1.,-eye.z)));
}`;
const fragment=`
varying vec4 tint;
void main(){
  vec2 d=gl_PointCoord-.5;
  gl_FragColor=vec4(tint.rgb,tint.a*exp(-dot(d,d)*14.));
}`;

export class EscapeStreams{
  constructor(host){
    this.host=host;
    this.streams=[];
  }
  launch(normal,scale,launchSpan=.09,contact=1){
    const count=Math.round(256*Math.min(4,scale)**2);
    const geo=new T.BufferGeometry();
    // Each head has three samples of its recent trajectory.
    geo.setAttribute('position',new T.BufferAttribute(new Uint8Array(count*4*3),3));
    const u={releaseAt:{value:1e6},contact:{value:contact},launchSpan:{value:launchSpan},planetOffset:{value:new T.Vector3()},clockTime:{value:0},seedValue:{value:Math.random()*97}};
    const points=new T.Points(geo,shader(u,fragment,add,vertex));
    points.layers.set(1);
    points.frustumCulled=false;points.renderOrder=10;
    points.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),normal);
    // Follow the system's camera offset, independently of the rotating planet.
    if(this.host.parent){
      points.position.copy(this.host.position);
      this.host.parent.add(points);
    }else this.host.add(points);
    points.userData.inverse=points.quaternion.clone().invert();
    this.streams.push(points);
  }
  tick(dt,broken=false){
    for(let i=this.streams.length-1;i>=0;i--){
      const p=this.streams[i];
      const u=p.material.uniforms;
      if(broken&&u.releaseAt.value>540)u.releaseAt.value=u.clockTime.value;
      if(p.parent!==this.host){
        p.material.uniforms.planetOffset.value.subVectors(this.host.position,p.position).applyQuaternion(p.userData.inverse);
      }
      // Even the slowest fragment has passed the camera's far plane.
      if((p.material.uniforms.clockTime.value+=dt)<540)continue;
      p.removeFromParent();p.geometry.dispose();p.material.dispose();
      this.streams.splice(i,1);
    }
  }
  clear(){this.tick(Infinity)}
}
