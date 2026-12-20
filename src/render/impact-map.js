import * as T from 'three';

// Signed radial elevation in a fixed-size equirectangular atlas.
const W=512,H=256;
export class ImpactMap {
  constructor(){
    this.data=new Uint8Array(W*H);
    this.texture=new T.DataTexture(this.data,W,H,T.RedFormat);
    this.texture.wrapS=T.RepeatWrapping;
    this.texture.magFilter=this.texture.minFilter=T.LinearFilter;
    this.clear();
  }
  clear(){
    this.data.fill(192);this.encoded='';this.texture.needsUpdate=true;
  }
  stamp({n,radius,manual}){
    const lon=Math.atan2(n.z,n.x);
    const charge=manual?T.MathUtils.clamp((radius/(.047*3.8)-1)/3,0,1):0;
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
        const ridge=.97+.046*fold;
        const rim=(.41+.23*fold+.12*Math.sin(94*v+63*w))*Math.exp(-(((d-ridge)/.135)**2));
        // Cut broad terraces below the fractured rim. Keep headroom for repeat hits.
        const wall=energy*Math.sin(d*32+fold*1.8)*d*bowl;
        const delta=manual?rim*(34+64*energy)-(bowl+.135*wall)*(34+100*energy+36*charge):6*(rim-bowl);
        this.data[k]=Math.round(T.MathUtils.clamp(this.data[k]+delta,0,255));
      }
    }
    this.texture.needsUpdate=true;this.encoded=null;
  }
  height(n){
    const x=(Math.atan2(n.z,n.x)/(2*Math.PI)+.5)*W-.5;
    const y=T.MathUtils.clamp((Math.asin(T.MathUtils.clamp(n.y,-1,1))/Math.PI+.5)*H-.5,0,H-1);
    const i=Math.floor(x),j=Math.floor(y),f=x-i;
    const row=k=>this.data[k*W+(i+W)%W]*(1-f)+this.data[k*W+(i+1)%W]*f;
    // Preserve small strikes and the existing save format. Reserve the deep
    // end of the atlas for catastrophic impacts, down to 32% of the radius.
    const h=T.MathUtils.lerp(row(j),row(Math.min(j+1,H-1)),y-j)-192;
    return h*.00048-.228*(Math.max(0,-h-34)/158)**1.5+.032*(Math.max(0,h-20)/43)**2;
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
    if(this.encoded===null){
      let bytes='';
      for(let i=0;i<this.data.length;i+=4096)bytes+=String.fromCharCode(...this.data.subarray(i,i+4096));
      this.encoded=btoa(bytes);
    }
    return this.encoded;
  }
  restore(encoded){
    this.clear();
    if(typeof encoded!=='string'||!encoded||encoded.length>180000)return;
    try{
      const bytes=atob(encoded);
      if(bytes.length!==this.data.length)return;
      for(let i=0;i<bytes.length;i++)this.data[i]=bytes.charCodeAt(i);
      this.encoded=encoded;
    }catch{}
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
float floodPhase(float d,float seconds,float radius){
  float travel=48.+min(45.,radius*108.);
  return (seconds-12.)/travel-(1.-clamp(d,0.,1.));
}
float basinPhase(vec3 q){
  for(int i=0;i<scarCount;i++){
    vec4 hit=scarAt(i);
    float radius=widthAt(i);
    float d=distance(q,hit.xyz)/radius;
    if(d<1.08)return floodPhase(d,hit.w,radius);
  }
  return 2.;
}`;
