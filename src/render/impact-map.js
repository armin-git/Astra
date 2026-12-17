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
    for(let y=0;y<H;y++){
      const lat=((y+.5)/H-.5)*Math.PI;
      const a=Math.sin(lat)*n.y,b=Math.cos(lat)*Math.hypot(n.x,n.z);
      if(a+b<1-radius*radius*.72)continue;
      for(let x=0;x<W;x++){
        const dot=a+b*Math.cos(((x+.5)/W-.5)*2*Math.PI-lon);
        const d=Math.sqrt(Math.max(0,2-2*dot))/radius;
        const k=y*W+x;
        if(d>1.2)continue;
        const bowl=Math.max(0,1-d*d/.89)**1.6;
        const rim=.32*Math.exp(-(((d-.97)/.116)**2));
        const delta=(rim-bowl)*(manual?34:6);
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
    return (T.MathUtils.lerp(row(j),row(Math.min(j+1,H-1)),y-j)-192)*.00048;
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
