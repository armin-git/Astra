import {glsl,group,points,uniforms,rng,TAU,sparkFrag,ease} from './common.js';

// Spirals orbit at different angular speeds. The disc condenses into the
// equatorial rings as a newborn star cools.
const vert=glsl+`
uniform float activeAmount;
uniform vec2 res;
attribute vec3 driftSeed;
varying vec4 tint;
void main(){
  float f=position.x,arm=position.y,z=position.z;
  float r=.73+f*2.23;
  float a=arm+tm*.55/(.34+r*r)-f*5.+driftSeed.x*.26;
  float wind=.069*sin(a*4.+tm*.65);
  r+=.07*sin(a*6.-r*3.+tm*.37)+.074*driftSeed.z;
  vec3 p=vec3(r*cos(a),r*sin(a),z*(.11+.07*r)+wind);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  float twinkle=.7+.3*sin(tm*3.+arm+driftSeed.x*15.);
  float large=pow(driftSeed.y,10.);
  gl_PointSize=clamp((.71+13.*large)*twinkle*res.y*.004/max(.2,-mv.z),1.,13.);
  vec3 c=mix(vec3(.1,.53,1.71),vec3(.69,.33,.96),f);
  c=mix(c,vec3(1.36,.68,.18),smoothstep(.72,.92,driftSeed.z));
  tint=vec4(c,activeAmount*twinkle*(.66+large)*(1.-smoothstep(.43,1.,f)));
}`;
export function genesis(parent,common){
  const scene=group(parent),params={...common,...uniforms({activeAmount:0})},r=rng(1060927);
  const p=[],k=[];
  for(let j=0;j<21000;j++){
    const radial=r(),arm=(j%5)*TAU/5;
    const chaos=r()**3;
    p.push(radial,arm+(r()-.5)*(.16+.92*chaos),(r()-.5)*(.28+2.5*chaos));
    k.push(r(),r(),r());
  }
  points(scene,params,{position:[p,3],driftSeed:[k,3]},vert,sparkFrag,6);
  return (age,z)=>{
    const amount=(1.-ease(.18,1.04,age))*(1-ease(.43,.57,z));
    scene.visible=amount>.001;
    scene.rotation.set(1.14+.13*Math.sin(common.tm.value*.21),0,.39,'ZXY');
    params.activeAmount.value=amount;
  };
}
