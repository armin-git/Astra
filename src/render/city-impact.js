import * as T from 'three';
import {shader,uniforms,glsl,add,alpha,mesh,glow,rng,TAU,points,sparkFrag} from './common.js';
import {localRelief} from './impact-map.js';
import {ejectaField} from './ejecta.js';

// More texels per metre near the center without clipping the outer valley.
const N=2048,scale=950,limit=4.35;
const index=x=>Math.max(0,Math.min(N-1,Math.floor((Math.asinh(x/scale)/limit+1)*N/2)));
const meters=i=>scale*Math.sinh(((i+.5)/N*2-1)*limit);
export const cityGL=`
uniform sampler2D cityMask;
vec3 impactAt(vec2 xy){
  return textureLod(cityMask,.5+asinh(xy/950.)/8.7,0.).rgb;
}
float pitAt(vec3 damage){return 12.*damage.b-46.*damage.g;}
`;
export class CityDamage{
  constructor(){
    this.pixels=new Uint8Array(N*N*4);
    this.texture=new T.DataTexture(this.pixels,N,N);
    this.texture.magFilter=this.texture.minFilter=T.LinearFilter;
    this.reset();
  }
  reset(){
    this.hits=[];this.pixels.fill(0);this.texture.needsUpdate=true;
  }
  restore(hits){
    this.reset();
    if(!Array.isArray(hits))return;
    for(const hit of hits){
      if(Array.isArray(hit)&&(hit.length===5||hit.length===6)&&hit.every(Number.isFinite)&&hit[3]>=20&&hit[3]<=420*4)
        this.stamp(hit);
    }
  }
  stamp(hit){
    const [x,y,z,r]=hit;
    const charge=T.MathUtils.clamp(((hit[5]??1)-1)/3,0,1);
    this.hits.push(hit);
    const w=r*1.85;
    for(let j=index(y-w);j<=index(y+w);j++)for(let i=index(x-w);i<=index(x+w);i++){
      const dx=meters(i)-x,dy=meters(j)-y;
      const a=Math.atan2(dy,dx);
      const d=Math.hypot(dx,dy)/r*(1+.07*Math.sin(7*a+z)+.04*Math.sin(13*a+x));
      const k=4*(j*N+i),p=this.pixels;
      p[k]=Math.min(255,p[k]+Math.round(255*T.MathUtils.smoothstep(1.6+.18*charge-d,0,1.2)));
      p[k+1]=Math.min(255,p[k+1]+Math.round((96+140*charge)*Math.max(0,1-d*d)**1.5));
      const peaks=1+.34*Math.sin(9*a+x)+.24*Math.cos(17*a+y);
      p[k+2]=Math.min(255,p[k+2]+Math.round((118+74*charge)*peaks*Math.exp(-(((d-1)/.18)**2))));
    }
    this.texture.needsUpdate=true;
  }
}

// One-pixel depth pass uses the actual instanced and displaced vertices.
// Encode linear camera depth in centimetres, avoiding far-plane precision loss.
const depthFrag=`
varying vec3 loc;
void main(){
  float z=floor(100./gl_FragCoord.w+.5);
  gl_FragColor=vec4(mod(z,256.),mod(floor(z/256.),256.),floor(z/65536.),255.)/255.;
}`;
export class CityPicker{
  constructor(){
    this.target=new T.WebGLRenderTarget(1,1);
    this.materials=new Map();
  }
  pick(renderer,approach,x,y){
    const {cam,ground,town}=approach;
    const ndc=new T.Vector2(2*x-1,1-2*y);
    const c=cam.clone(),crop=new T.Matrix4().makeScale(4096,4096,1);
    crop.setPosition(-4096*ndc.x,-4096*ndc.y,0);
    c.projectionMatrix.premultiply(crop);
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const pixel=new Uint8Array(4),prev=renderer.getRenderTarget();
    const color=renderer.getClearColor(new T.Color()),opacity=renderer.getClearAlpha();
    const swapped=[];
    try{
      renderer.setRenderTarget(this.target);
      renderer.setClearColor(0,0);
      renderer.clear();
      for(const scene of [ground,town]){
        for(const obj of scene.children){
          const m=obj.material;
          if(!this.materials.has(m)){
            const cut=scene===town?cityGL+depthFrag.replace('float z=', 'if(impactAt(loc.xy).r>.89)discard;float z='):depthFrag;
            this.materials.set(m,shader(m.uniforms,cut,{},m.vertexShader));
          }
          swapped.push([obj,m]);obj.material=this.materials.get(m);
        }
        renderer.render(scene,c);
      }
      renderer.readRenderTargetPixels(this.target,0,0,1,1,pixel);
    }finally{
      for(const [obj,m] of swapped)obj.material=m;
      renderer.setRenderTarget(prev);
      renderer.setClearColor(color,opacity);
    }
    const depth=(pixel[0]+256*pixel[1]+65536*pixel[2])*.01;
    const p=new T.Vector3(ndc.x,ndc.y,0).applyMatrix4(cam.projectionMatrixInverse);
    const distance=depth>0&&depth<34000?depth:2400;
    p.multiplyScalar(-distance/p.z).applyMatrix4(cam.matrixWorld);
    if(!depth||depth>=34000)p.z=12;
    return p;
  }
}

const plumeVertex=`
varying vec3 point,origin;
void main(){
  point=position;
  origin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const plumeFrag=glsl+`
uniform float elapsed,waterHit;
varying vec3 point,origin;
void main(){
  vec3 rd=normalize(point-origin);
  float span=-2.*dot(point,rd);
  if(span<=0.)discard;
  float stepLen=span/24.;
  vec3 p=point+rd*stepLen*hash(gl_FragCoord.xy);
  vec4 cloud=vec4(0.);
  float age=max(elapsed,0.);
  float lift=.73*(1.-exp(-age*.43));
  float grow=1.-exp(-age*3.);
  float fade=1.-smoothstep(3.,12.,age*(1.+waterHit));
  for(int i=0;i<24;i++,p+=rd*stepLen){
    float h=p.z+.42;
    if(h<-.18||cloud.a>.98)continue;
    vec2 xy=p.xy-vec2(.21,.08)*h;
    float r=length(xy);
    float head=length(vec2(r-.135*grow,h-lift))-.28*grow;
    float column=max(r-.17*grow,h-lift);
    float wave=length(vec2(r-.68*grow,h*2.4))-.144*grow+.022*age;
    float d=min(head,min(column,wave));
    if(d>.15)continue;
    vec3 q=vec3(xy,h-.12*age)*9.;
    q+=warp(q*.38+age*.13)*1.4;
    float n=fbm4(q);
    float density=smoothstep(-.04,.15,(n-.48)*.64-d)*fade;
    float a=1.-exp(-density*stepLen*6.);
    float l=sat(.3+.32*h+2.6*(n-fbm4(q+lightDir*.73)));
    vec3 c=mix(vec3(.072,.054,.046),vec3(.64,.52,.39),l);
    c=mix(c,vec3(.45,.64,.77)*(.64+l),waterHit);
    c+=vec3(3.5,.76,.075)*exp(-age*1.4-r*3.-h*2.)*(n+.27)*(1.-waterHit*.85);
    cloud.rgb+=(1.-cloud.a)*a*c;cloud.a+=(1.-cloud.a)*a;
  }
  gl_FragColor=vec4(cloud.rgb/max(.001,cloud.a),cloud.a);
}`;
const sprayVertex=`
attribute vec3 velocity;
uniform float elapsed,waterHit,fallDepth,units;
varying vec4 tint;
void main(){
  float t=max(0.,elapsed-position.y*.31);
  vec3 p=velocity*t;
  p.z-=(.54+fallDepth/16.)*t*t;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp((2.+position.x*5.)*450./max(1.,-mv.z*units),1.,11.);
  vec3 hot=mix(vec3(2.6,.74,.08),vec3(.48,.78,1.),waterHit);
  tint=vec4(mix(hot,vec3(.16,.08,.04),smoothstep(.3,3.,t)),step(.0001,t));
}`;

function eventSlot(scene,common){
  const u={...common,...uniforms({elapsed:0,waterHit:0,fallDepth:1,units:1})};
  const root=new T.Group();scene.add(root);root.visible=false;
  const plume=mesh(root,new T.SphereGeometry(1,26,16),
    shader(u,plumeFrag,alpha,plumeVertex),11);
  plume.position.z=.84;plume.scale.setScalar(2);
  const flash=glow(root,[3.7,1.31,.32],4,14);
  const stone=mesh(root,new T.DodecahedronGeometry(.094,1),new T.MeshBasicMaterial({color:0xffcc71}));
  const tail=mesh(root,new T.ConeGeometry(.082,2.4,12,10, true),
    new T.ShaderMaterial({...add,side:T.DoubleSide,forceSinglePass:true,vertexShader:`
      varying float progress;
      void main(){progress=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying float progress;void main(){gl_FragColor=vec4(2.,.42,.046,pow(1.-progress,2.));}`}),9);
  const halo=glow(root,[3.7,.95,.14],1.1,10);
  const rnd=rng(632),pos=[],vel=[];
  for(let i=0;i<590;i++){
    const a=rnd()*TAU,s=.14+rnd()*1.4;
    pos.push(rnd(),rnd(),0);vel.push(Math.cos(a)*s,Math.sin(a)*s,.24+rnd()*1.46);
  }
  const sparks=points(root,u,{position:[pos,3],velocity:[vel,3]},sprayVertex,sparkFrag,12);
  sparks.frustumCulled=false;
  const rock=new T.InstancedMesh(new T.DodecahedronGeometry(.5),new T.MeshBasicMaterial(),88);
  rock.frustumCulled=false;root.add(rock);
  const pieces=Array.from({length:88},(_,i)=>{
    const a=rnd()*TAU;
    rock.setColorAt(i,new T.Color().setScalar(.045+.29*rnd()));
    return {x:Math.cos(a),y:Math.sin(a),dist:.42+rnd()*1.42,h:.26+rnd()*1.1,
      scale:new T.Vector3(.018+rnd()*.068,.014+rnd()*.065,.027+rnd()*.078)};
  });
  return {root,u,plume,stone,tail,halo,flash,sparks,rock,pieces,dust:ejectaField(root,u,true),dir:new T.Vector3(),mount:new T.Group()};
}
const rubbleVertex=localRelief+cityGL+`
varying vec3 shade;
uniform vec3 lightDir;
void main(){
  vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
  p.z+=displacement(p)+pitAt(impactAt(p.xy));
  vec3 n=normalize(mat3(instanceMatrix)*normal);
  shade=instanceColor*(.31+.79*max(dot(n,lightDir),0.));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const rubbleFrag=`
varying vec3 shade;
void main(){gl_FragColor=vec4(shade,1.);}
`;
export class CityImpacts{
  constructor(common){
    this.damage=new CityDamage();
    this.scene=new T.Scene();this.slots=[];this.common=common;
    this.pending=[];
    this.pickPass=new CityPicker();
    this.obj=new T.Object3D();
  }
  buildDebris(local,elevation){
    this.elevation=elevation;
    const mat=shader(local,rubbleFrag,{},rubbleVertex);
    this.debris=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat,128*96);
    this.debris.frustumCulled=false;
    this.scene.add(this.debris);
    this.rebuild();
  }
  rebuild(){
    if(!this.debris)return;
    const obj=this.obj;
    let index=0;
    for(const [x,y,z,r,at] of this.damage.hits.slice(-128)){
      const rnd=rng(at|0);
      for(let j=0;j<96;j++){
        const a=rnd()*TAU,d=r*(.66+.74*rnd());
        const px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;
        const h=this.elevation(px,py);
        if(h<-1)continue;
        const size=Math.min(2.9,r*.048)*(.13+rnd()**2);
        obj.position.set(px,py,h+.27*size);
        obj.rotation.set(rnd(),rnd(),a);
        obj.scale.set(size*(1+rnd()),size*.83,size*(.38+rnd()));
        obj.updateMatrix();
        this.debris.setMatrixAt(index,obj.matrix);
        this.debris.setColorAt(index++,new T.Color(.34,.248,.176).multiplyScalar(.24+rnd()));
      }
    }
    this.debris.count=index;
    this.debris.visible=index>0;
    this.debris.instanceMatrix.needsUpdate=true;
    if(this.debris.instanceColor)this.debris.instanceColor.needsUpdate=true;
  }
  restore(hits){
    this.pending.length=0;
    this.damage.restore(hits);
    this.rebuild();
    for(const s of this.slots)s.root.visible=false;
  }
  // Switch coordinate frames without restarting the emitter or changing its anchor.
  project(surface,ground,camera,radius){
    for(const {root,mount,u} of this.slots){
      if(!root.visible)continue;
      if(ground){
        if(root.parent!==this.scene){
          this.scene.add(root);
          mount.removeFromParent();
        }
        u.units.value=1;
        continue;
      }
      if(root.parent!==mount){
        mount.quaternion.copy(surface.quaternion).invert();
        surface.add(mount);
        mount.add(root);
      }
      const distance=Math.max(.01,camera.position.length()-1);
      const wide=T.MathUtils.smoothstep(distance,.34,1.25);
      const scale=T.MathUtils.lerp(1/radius,Math.max(1/radius,Math.min(.09,.008*distance)/root.scale.x),wide);
      mount.scale.setScalar(scale);
      mount.position.copy(root.position).multiplyScalar(1/radius-scale);
      mount.position.z+=1+Math.min(.012,.004*distance);
      mount.position.applyQuaternion(mount.quaternion);
      u.units.value=radius;
    }
  }
  launch(point,cam,sea,scale=1){
    let s=this.slots.find(v=>!v.root.visible);
    if(!s&&this.slots.length<8){
      s=eventSlot(this.scene,this.common);
      this.slots.push(s);
    }
    if(!s){
      this.pending.push([point.clone(),{position:cam.position.clone(),quaternion:cam.quaternion.clone()},sea,scale]);
      return;
    }
    const radius=T.MathUtils.clamp(cam.position.distanceTo(point)*.076,34,420)*scale;
    // Include roof height, the river bed, both damage layers and horizon curvature.
    const far=Math.hypot(point.x,point.y)+7*radius;
    s.u.fallDepth.value=Math.max(.1,(point.z+145+far*far/400000)/radius);
    s.scale=scale;
    if(s.root.parent!==this.scene){
      s.mount.removeFromParent();
      this.scene.add(s.root);
    }
    s.dust.reset();
    s.root.position.copy(point);s.root.scale.setScalar(radius);
    s.time=-.85;s.landed=false;s.root.visible=true;
    s.dir.set(Math.random()>.5?.52:-.52,0,0).applyQuaternion(cam.quaternion);
    s.dir.z=1;s.dir.normalize();
    s.tail.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),s.dir);
    s.u.waterHit.value=Math.abs(point.z-sea)<.15?1:0;
    this.animate(s);
  }
  land(s){
    s.landed=true;
    const {x,y,z}=s.root.position;
    this.damage.stamp([x,y,z,s.root.scale.x,Date.now(),s.scale]);
    this.rebuild();
  }
  tick(dt,onLand){
    while(this.pending.length&&this.slots.some(s=>!s.root.visible))this.launch(...this.pending.shift());
    for(const s of this.slots){
      if(!s.root.visible)continue;
      s.time+=dt;
      if(!s.landed&&s.time>=0){this.land(s);onLand(s.root.position,s.scale)}
      if(s.time>=12){s.root.visible=false;continue}
      this.animate(s);
    }
  }
  animate(s){
    const t=s.time;
    s.u.elapsed.value=t;
    s.dust.update(t);
    s.stone.visible=s.halo.visible=s.tail.visible=t<0;
    s.plume.visible=s.flash.visible=t>=0;
    s.sparks.visible=t>=0&&t<4.4;
    s.rock.visible=t>=0&&t<3.2&&!s.u.waterHit.value;
    if(t<0){
      s.stone.position.copy(s.dir).multiplyScalar(-t*10);
      s.tail.position.copy(s.stone.position).addScaledVector(s.dir,1.2);
      s.halo.position.copy(s.stone.position);
      return;
    }
    s.flash.material.uniforms.opacity.value=2.7*Math.exp(-5*t)+.41*Math.exp(-t);
    if(s.rock.visible){
      const obj=this.obj;
      s.pieces.forEach((p,i)=>{
        const f=Math.min(1,t/(.8+p.h));
        const rise=Math.sqrt(p.h),vertical=rise-f*(rise+Math.sqrt(p.h+s.u.fallDepth.value));
        obj.position.set(p.x*p.dist*f,p.y*p.dist*f,p.h-vertical*vertical);
        obj.rotation.set(i+t*2*p.x,i*.53+t*1.5*p.y,i);
        obj.scale.copy(p.scale);
        obj.updateMatrix();s.rock.setMatrixAt(i,obj.matrix);
      });
      s.rock.instanceMatrix.needsUpdate=true;
    }
  }
}
