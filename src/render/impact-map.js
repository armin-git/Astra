import * as T from 'three';

// Signed radial elevation in a fixed-size equirectangular atlas.
const W=512,H=256;
export const normalRadius=.047*3.8;
export const dryThreshold=normalRadius*3.25; // Eight seconds on the ten-second charge.
function pack(data){
  let bytes='';
  for(let i=0;i<data.length;i+=4096)bytes+=String.fromCharCode(...data.subarray(i,i+4096));
  return btoa(bytes);
}
function unpack(encoded,data){
  if(typeof encoded!=='string'||!encoded||encoded.length>180000)return false;
  try{
    const bytes=atob(encoded);
    if(bytes.length!==data.length)return false;
    for(let i=0;i<bytes.length;i++)data[i]=bytes.charCodeAt(i);
    return true;
  }catch{return false}
}
export class ImpactMap {
  constructor(){
    this.data=new Uint8Array(W*H);
    this.texture=new T.DataTexture(this.data,W,H,T.RedFormat);
    this.texture.wrapS=T.RepeatWrapping;
    this.texture.magFilter=this.texture.minFilter=T.LinearFilter;
    this.dry=new Uint8Array(W*H);
    this.dryTexture=new T.DataTexture(this.dry,W,H,T.RedFormat);
    this.dryTexture.wrapS=T.RepeatWrapping;
    this.dryTexture.magFilter=this.dryTexture.minFilter=T.LinearFilter;
    this.clear();
  }
  clear(){
    this.data.fill(192);this.encoded='';this.texture.needsUpdate=true;
    this.dry.fill(0);this.dryEncoded='';this.dryTexture.needsUpdate=true;
  }
  stamp({n,radius,manual},climateOnly=false){
    const lon=Math.atan2(n.z,n.x);
    const charge=manual?T.MathUtils.clamp((radius/normalRadius-1)/3,0,1):0;
    const permanent=manual&&radius>dryThreshold;
    const energy=Math.sqrt(charge);
    for(let y=0;y<H;y++){
      const lat=((y+.5)/H-.5)*Math.PI;
      const a=Math.sin(lat)*n.y,b=Math.cos(lat)*Math.hypot(n.x,n.z);
      if(a+b<1-radius*radius*.72)continue;
      for(let x=0;x<W;x++){
        const dot=a+b*Math.cos(((x+.5)/W-.5)*2*Math.PI-lon);
        const d=Math.sqrt(Math.max(0,2-2*dot))/radius;
        const k=y*W+x;
        if(d>1.2)continue;
        const bowl=Math.max(0,1-d*d/.89)**(1.6-.55*energy);
        // Fracture the uplift into spurs, saddles and occasional tall peaks.
        const lng=((x+.5)/W-.5)*2*Math.PI;
        const u=Math.cos(lat)*Math.cos(lng),v=Math.sin(lat),w=Math.cos(lat)*Math.sin(lng);
        const fold=Math.sin(47*u+33*v-29*w)*Math.cos(57*w-38*v+15*u);
        if(permanent){
          const arid=1-T.MathUtils.smoothstep(d+.038*fold,1.015,1.155);
          this.dry[k]=Math.max(this.dry[k],Math.round(arid*255));
        }
        if(climateOnly)continue;
        const ridge=.97+.046*fold;
        const rim=(.41+.23*fold+.12*Math.sin(94*v+63*w))*Math.exp(-(((d-ridge)/.135)**2));
        // Cut broad terraces below the fractured rim. Keep headroom for repeat hits.
        const wall=energy*Math.sin(d*32+fold*1.8)*d*bowl;
        const delta=manual?rim*(34+64*energy)-(bowl+.135*wall)*(34+100*energy+36*charge):6*(rim-bowl);
        this.data[k]=Math.round(T.MathUtils.clamp(this.data[k]+delta,0,255));
      }
    }
    if(permanent){this.dryTexture.needsUpdate=true;this.dryEncoded=null}
    if(!climateOnly){this.texture.needsUpdate=true;this.encoded=null}
  }
  sample(n,data){
    const x=(Math.atan2(n.z,n.x)/(2*Math.PI)+.5)*W-.5;
    const y=T.MathUtils.clamp((Math.asin(T.MathUtils.clamp(n.y,-1,1))/Math.PI+.5)*H-.5,0,H-1);
    const i=Math.floor(x),j=Math.floor(y),f=x-i;
    const row=k=>data[k*W+(i+W)%W]*(1-f)+data[k*W+(i+1)%W]*f;
    return T.MathUtils.lerp(row(j),row(Math.min(j+1,H-1)),y-j);
  }
  height(n){
    // Preserve small strikes and the existing save format. Reserve the deep
    // end of the atlas for catastrophic impacts, down to 32% of the radius.
    const h=this.sample(n,this.data)-192;
    return h*.00048-.228*(Math.max(0,-h-34)/158)**1.5+.032*(Math.max(0,h-20)/43)**2;
  }
  // CPU equivalent of basinVertex for picking and meteor contact.
  surfaceRadius(n,scars,water,age){
    const height=this.height(n);
    if(height>=0||water<=0||age<=1)return 1+height;
    const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
    let phase=2,heat=this.sample(n,this.dry)/255;
    for(const s of scars){
      const r=s.radius,d=n.distanceTo(s.n)/r;
      if(d>1.65)continue;
      const power=smooth(.08,.28,(r/normalRadius-1)/3);
      const reach=1.23+.30*smooth(.22,.72,r);
      const front=(.78+(reach-.78)*smooth(0,5,s.t))*(1-smooth(26,115,s.t));
      heat=Math.max(heat,power*smooth(0,.55,s.t)*smooth(0,.2,front)*(1-smooth(front-.09,front+.05,d)));
      if(d<1.08)phase=Math.min(phase,(s.t-34*power-12)/(48+Math.min(45,r*108))-Math.max(0,1-d));
    }
    const lift=smooth(-.12,.14,phase)*smooth(1,2,age)*smooth(0,.3,water)*(1-heat);
    return 1+height*(1-lift);
  }
  deform(geometry){
    const pos=geometry.attributes.position;
    const base=geometry.userData.base??=pos.array.slice();
    const n=new T.Vector3();
    for(let i=0;i<pos.count;i++){
      n.fromArray(base,i*3);
      n.multiplyScalar(1+this.height(n));
      pos.setXYZ(i,n.x,n.y,n.z);
    }
    pos.needsUpdate=true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  }
  encode(){
    return this.encoded??=pack(this.data);
  }
  encodeDry(){return this.dryEncoded??=pack(this.dry)}
  restore(encoded,dry){
    this.clear();
    if(unpack(encoded,this.data))this.encoded=encoded;
    if(unpack(dry,this.dry))this.dryEncoded=dry;
  }
  // Older worlds only retained elevation after cooling. Require a broad,
  // deep floor in multiple directions to avoid classifying small pits.
  recoverDryBasins(){
    const n=new T.Vector3(),axis=new T.Vector3(),probe=new T.Vector3();
    const candidates=[];
    for(let k=0;k<this.data.length;k++)if(this.data[k]<=40)candidates.push(k);
    // Recover from the lowest point first rather than the northern edge.
    candidates.sort((a,b)=>this.data[a]-this.data[b]);
    for(const k of candidates){
      if(this.dry[k])continue;
      const lon=((k%W+.5)/W-.5)*2*Math.PI,lat=((Math.floor(k/W)+.5)/H-.5)*Math.PI;
      n.set(Math.cos(lat)*Math.cos(lon),Math.sin(lat),Math.cos(lat)*Math.sin(lon));
      axis.set(-Math.sin(lon),0,Math.cos(lon));
      const widths=[];
      for(let i=0;i<12;i++){
        let d=.38;
        while(d<.66&&this.height(probe.copy(n).applyAxisAngle(axis,d))<-.008)d+=.02;
        widths.push(d);
        axis.applyAxisAngle(n,Math.PI/6);
      }
      widths.sort((a,b)=>a-b);
      if(widths[3]<.45)continue;
      this.stamp({n,manual:true,radius:Math.min(.72,Math.max(.59,widths[6]*1.19))},true);
    }
  }
}
export const reliefGL=`
uniform sampler2D relief;
float reliefHeight(vec3 p){
  return texture2D(relief,vec2(atan(p.z,p.x)/6.2831853,asin(clamp(p.y,-1.,1.))/3.14159265)+.5).r*255.-192.;
}
float archivedDamage(vec3 p){
  return smoothstep(.5,29.,-reliefHeight(p));
}`;
export const localRelief=reliefGL+`
uniform mat3 objectLight;
float displacement(vec3 p){
  return reliefHeight(normalize(objectLight*(vec3(p.xy,200000.))))*.28;
}`;

// Keep the cooling layer until even the widest flood front has settled.
export const coolingSeconds=150;
export function impactRows(rows=16){
  const texture=new T.DataTexture(new Float32Array(rows*8),2,rows,T.RGBAFormat,T.FloatType);
  texture.needsUpdate=true;
  return texture;
}
export function reserveRows(uniform,count){
  if(uniform.value.image.height<count){
    uniform.value.dispose();
    uniform.value=impactRows(2**Math.ceil(Math.log2(count)));
  }
  uniform.value.needsUpdate=true;
  return uniform.value.image.data;
}
export const impactRowsGL=`
uniform highp sampler2D scarRows;
uniform int scarCount;
vec4 scarAt(int i){return texelFetch(scarRows,ivec2(0,i),0);}
float widthAt(int i){return texelFetch(scarRows,ivec2(1,i),0).x;}
// Planet-fixed atmospheric damage survives rotation and save/restore.
uniform int weatherCount;
float atmosphereGap(vec3 q){
  float gap=0.;
  for(int i=0;i<weatherCount;i++){
    vec4 hit=scarAt(i);
    float radius=min(.78,widthAt(i)*1.55)*smoothstep(0.,1.7,hit.w);
    float d=distance(q,hit.xyz);
    if(d>=radius)continue;
    float edge=d/radius+.095*(sin(71.*q.x+47.*q.z)*sin(53.*q.y-38.*q.z));
    gap=max(gap,(1.-smoothstep(.71,.95,edge))*(1.-smoothstep(95.,${coolingSeconds}.0,hit.w)));
  }
  return gap;
}
float cooling(float seconds){return 1.-smoothstep(22.,${coolingSeconds}.0,seconds);}
`;
export const tideGL=impactRowsGL+`
uniform sampler2D aridMap;
float aridity(vec3 q){
  vec2 uv=vec2(atan(q.z,q.x)/6.2831853,asin(clamp(q.y,-1.,1.))/3.14159265)+.5;
  return textureLod(aridMap,uv,0.).r;
}
float boilPower(float radius){
  return smoothstep(.08,.28,(radius-${normalRadius})/${normalRadius*3});
}
// The evaporation front outruns the molten floor and retreats as it cools.
float boilFront(float radius,float seconds){
  float reach=1.23+.30*smoothstep(.22,.72,radius);
  return mix(.78,reach,smoothstep(0.,5.,seconds))*(1.-smoothstep(26.,115.,seconds));
}
float heatZone(vec3 q){
  float heat=0.;
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    if(hit.w>115.)break;
    float r=widthAt(i),power=boilPower(r);
    if(power==0.)continue;
    float d=distance(q,hit.xyz)/r;
    float front=boilFront(r,hit.w);
    heat=max(heat,power*smoothstep(.0,.55,hit.w)*smoothstep(.0,.2,front)*
      (1.-smoothstep(front-.09,front+.05,d)));
  }
  return heat;
}
float floodPhase(float d,float seconds,float radius){
  float travel=48.+min(45.,radius*108.);
  return (seconds-12.)/travel-(1.-clamp(d,0.,1.));
}
float basinPhase(vec3 q){
  float phase=2.;
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float radius=widthAt(i);
    float d=distance(q,hit.xyz)/radius;
    if(d<1.08)phase=min(phase,floodPhase(d,hit.w-34.*boilPower(radius),radius));
  }
  return phase;
}`;
