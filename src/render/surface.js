import {tideGL,coolingSeconds,impactRows,reserveRows} from './impact-map.js';
import * as T from 'three';
import {CityImpacts,cityGL} from './city-impact.js';
import {R,terrain,elevation} from './terrain.js';
import {city} from './architecture.js';
import {glsl,uniforms,passVertex,shader,mesh,clamp,ease,mix} from './common.js';

// Rays are intersected with a moving weather layer in local metres. The same
// camera position drives the centre of the ground pass and the cloud pass.
const cloudShader=glsl+tideGL+`
uniform mat3 objectLight;
uniform vec3 eye;
uniform mat4 frame,invP;
uniform float strength,vapor;
varying vec2 st;
float cloudMass(vec3 p){
  vec3 point=vec3(p.xy*.00069,p.z*.00111)+vec3(tm*.023,-tm*.008,tm*.007);
  point.xy+=.26*warp(point*.86).xy;
  float wisps=fbm4(point*1.37+seed);
  float anvil=nv(point*.44+seed*.61);
  float cover=mix(wisps,anvil,.39);
  // A lighter column directly above the landing corridor.
  float gap=1.-smoothstep(400.,2030.,length(p.xy-vec2(150.,-230.)));
  float density=smoothstep(.44,.708,cover-.205*gap+.06*vapor);
  float cap=smoothstep(1170.,2190.,p.z)*(1.-smoothstep(3150.,4520.,p.z));
  return density*cap;
}
void main(){
  vec4 ray=invP*vec4(st*2.-1.,1.,1.);
  vec3 d=normalize(mat3(frame)*ray.xyz);
  if(abs(d.z)<.004)discard;
  float start=(1140.-eye.z)/d.z,end=(4500.-eye.z)/d.z;
  float a=max(.0,min(start,end)),b=min(33000.,max(start,end));
  if(a>=b)discard;
  float n=detail>1.5?29.:detail>.5?17.:10.;
  float stepLen=(b-a)/n;
  vec3 column=eye+d*clamp((2600.-eye.z)/d.z,a,b);
  vec3 q=normalize(objectLight*vec3(column.xy,200000.));
  float intact=(1.-atmosphereGap(q))*(1.-aridity(q))*max(vapor,smoothstep(.0,.24,water));
  if(intact<.001)discard;
  float pos=a+stepLen*(.425+.15*hash(gl_FragCoord.xy));
  vec4 sum=vec4(0.);
  float lit=smoothstep(-.07,.16,dawn);
  for(int i=0;i<29;i++){
    if(float(i)>=n||sum.a>.986)break;
    vec3 p=eye+pos*d;
    float mass=cloudMass(p);
    if(mass>.009){
      float shadow=cloudMass(p+lightDir*373.);
      float local=sat(.74+(mass-shadow)*1.2-shadow*.42+.27*(p.z-2060.)/2010.);
      vec3 color=mix(vec3(.265,.37,.626),vec3(1.06,.976,.916),local);
      color+=vec3(.26,.164,.12)*pow(sat(dot(d,lightDir)),5.);
      color=mix(vec3(.105,.116,.22),color,lit);
      float alpha=1.-exp(-mass*.0029*stepLen);
      sum+=vec4(color,1.)*alpha*(1.-sum.a);
    }
    pos+=stepLen;
  }
  gl_FragColor=vec4(sum.rgb/max(.001,sum.a),sum.a*strength*intact);
}`;
export class Approach {
  constructor(common){
    this.common=common;
    this.impacts=new CityImpacts(common);
    this.local={...common,...uniforms({eye:new T.Vector3(),terrainMix:0,seaZ:0,growth:1,cityPower:1,
      lightMap:null,sunMatrix:new T.Matrix4(),shadowReady:0,
      frame:new T.Matrix4(),invP:new T.Matrix4(),strength:0})};
    this.local.cityMask={value:this.impacts.damage.texture};
    this.local.cityTides={value:impactRows()};
    this.local.cityTideCount={value:0};
    this.clouds=new T.Scene();
    const cover=shader(this.local,cloudShader,{transparent:true,depthTest:false,depthWrite:false},passVertex);
    mesh(this.clouds,new T.PlaneGeometry(2,2),cover).frustumCulled=false;
    this.cam=new T.PerspectiveCamera();
    this.shadowCam=new T.OrthographicCamera(-1560,1560,1640,-1640,50,12200);
    this.ground=new T.Scene();this.town=new T.Scene();
    this.counter=0;
  }
  build(){
    if(this.map)return;
    this.map=terrain(this.ground,this.local);
    this.city=city(this.town,this.local);
    this.impacts.buildDebris(this.local,elevation);
    this.depth=new T.WebGLRenderTarget(2048,2048,{
      minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,
      depthTexture:new T.DepthTexture(2048,2048,T.UnsignedIntType)
    });
    this.local.lightMap.value=this.depth.depthTexture;
    this.depthMaterial=shader(this.local,cityGL+'varying vec3 loc; void main(){if(impactAt(loc.xy).r>.89)discard;gl_FragColor=vec4(1.);}',{colorWrite:false},this.city.vertex);
  }
  shadows(renderer){
    const v=this.local,cam=this.shadowCam;
    v.shadowReady.value=0;
    if(v.dawn.value<-.02||v.detail.value<.5||v.cityPower.value<.04||this.zoom<.717)return;
    if(this.counter++%3===0||!this.shadowValid){
      cam.position.copy(v.lightDir.value).multiplyScalar(5910);
      cam.position.y+=270;cam.lookAt(0,270,0);cam.updateMatrixWorld(true);
      v.sunMatrix.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
      this.town.overrideMaterial=this.depthMaterial;
      renderer.setRenderTarget(this.depth);
      renderer.clearDepth();
      renderer.render(this.town,cam);
      this.town.overrideMaterial=null;
      this.shadowValid=true;
    }
    v.shadowReady.value=1;
  }
  tick(worldCamera,z,renderer){
    this.zoom=z;
    if(z<.42)return;
    this.build();
    const v=this.local,c=this.cam;
    const hits=this.impacts.damage.hits,now=Date.now();
    let count=0;
    while(count<hits.length&&now-hits[hits.length-1-count][4]<coolingSeconds*1000)count++;
    v.cityTideCount.value=count;
    const rows=reserveRows(v.cityTides,count);
    for(let i=0;i<count;i++){
      const hit=hits[hits.length-1-i];
      rows[i*8]=hit[0];rows[i*8+1]=hit[1];rows[i*8+2]=hit[3];
      rows[i*8+3]=Math.max(0,(now-hit[4])/1000);
    }
    // Rebase on Astra's +Z pole so house-sized details don't jitter in orbit coordinates.
    c.copy(worldCamera);
    c.position.z-=1;
    c.position.multiplyScalar(R);
    c.near=clamp(c.position.z*.0008,.41,47);
    c.far=220000;
    const a=worldCamera.projectionMatrix.elements;
    c.updateProjectionMatrix();
    c.projectionMatrix.elements[8]=a[8];c.projectionMatrix.elements[9]=a[9];
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    c.updateMatrixWorld(true);
    v.frame.value.copy(c.matrixWorld);v.invP.value.copy(c.projectionMatrixInverse);
    v.eye.value.copy(c.position);
    v.terrainMix.value=ease(.483,.59,z);
    v.strength.value=ease(.465,.609,z)*(1-ease(.69,.85,z))*ease(1,2,v.age.value);
    v.seaZ.value=clamp((v.water.value-.5)*67,-30,32);
    v.growth.value=ease(2.08,3,v.age.value)*ease(.56,.705,z)*ease(0,.25,v.water.value);
    v.cityPower.value=ease(3,4,v.age.value)*ease(.525,.615,z)*v.life.value;
    this.city.buildings.visible=this.city.structures.visible=v.cityPower.value>.02;
    this.city.canopy.visible=this.city.foliage.visible=v.growth.value>.03&&z>.64;
    this.shadows(renderer);
  }
  render(renderer,renderOrbital){
    const z=this.zoom;
    if(z<.465)return;
    const v=this.local;
    if(v.terrainMix.value>.001){
      renderer.clearDepth();
      renderer.render(this.ground,this.cam);
      renderer.render(this.town,this.cam);
      renderOrbital();
      renderer.render(this.impacts.scene,this.cam);
    }
    if(v.strength.value>.001)renderer.render(this.clouds,this.cam);
  }
}
