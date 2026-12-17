import * as T from 'three';
import {glsl,shader,mesh,rng,group,TAU,clamp,ease,mix} from './common.js';
import {river,bank,elevation,air,noise2} from './terrain.js';

// The same vertex code drives the visible geometry and the shadow pass. Sizes
// and origins are local metres. Batching keeps draw calls independent of population.
const vertex=`
uniform float cityPower,growth,tm,seaZ;
attribute vec4 origin,shape,paint;
varying vec3 loc,norm,paintRGB,lp,extent;
varying float kind,salt;
void main(){
  salt=origin.w;kind=paint.w;
  paintRGB=paint.xyz;
  extent=shape.xyz;
  lp=position*extent;
  vec3 anchor=origin.xyz;
  float a=shape.w;
  if(kind==7.||kind==8.){
    float dir=cos(a);
    anchor.x=mod(origin.x+tm*dir*(12.+24.*salt)+1190.,2380.)-1190.;
    if(kind==8.){
      anchor.y+=53.*sin(tm*.17+salt*13.);anchor.z+=18.*sin(tm*.42+21.*salt);
    }
  }
  if(kind==9.)anchor.y=mod(origin.y+tm*cos(a)*19.+845.,2360.)-845.;
  if(kind==10.){
    anchor.x=mod(origin.x+cos(a)*tm*11.+1790.,3580.)-1790.;
    anchor.y+=272.+66.*sin(.0038*anchor.x)+43.*sin(.0014*anchor.x);
    anchor.z=seaZ+.4+.27*sin(tm+salt*4.);
    a+=atan(.25*cos(.0038*anchor.x)+.061*cos(.0014*anchor.x));
  }
  if(kind==3.)lp.x*=position.z>.0?.006:1.;
  if(kind==13.){
    lp.xyz*=.94+.13*sin(position.y*12.+origin.x)*sin(position.z*10.+origin.y);
    lp.x+=.44*sin(.72*tm+anchor.x*.046)*(.5+position.z);
  }
  if(kind==5.){
    lp.xy*=.5-position.z;
    lp.x+=1.38*sin(.73*tm+anchor.x*.047)*(.5+position.z);
  }
  float s=sin(a),c=cos(a);
  mat2 basis=mat2(c,s,-s,c);
  loc=anchor+vec3(basis*lp.xy,lp.z);
  norm=vec3(basis*normal.xy,normal.z);
  if(kind==3.&&abs(normal.x)>.8)norm=normalize(norm+vec3(0.,0.,1.56));
  if(kind==5.)norm=normalize(norm+vec3(0.,0.,.31));
  if(kind==5.||kind==6.||kind==13.){
    loc.z-=shape.z*(1.-growth)*1.5;
    if(growth<.01)loc.z=-750.;
  }else{
    float rate=smoothstep(salt*.45,.52+salt*.48,cityPower);
    loc.z=mix(-22.,loc.z,rate);
    if(kind==8.&&rate<.98)loc.z=-90.;
    if(cityPower<.025)loc.z=-800.;
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
}`;
const fragment=glsl+air+`
varying vec3 loc,norm,paintRGB,lp,extent;
varying float kind,salt;
void main(){
  vec3 n=normalize(norm);
  vec3 eyeVec=normalize(eye-loc);
  float day=smoothstep(-.21,.21,dawn);
  float lit=1.-day;
  vec3 lighting=lightAt(n,loc);
  float sunSpot=pow(sat(dot(reflect(-lightDir,n),eyeVec)),36.);
  vec3 base=paintRGB;
  vec3 color=base*lighting;
  if(kind==1.||kind==2.){
    if(abs(n.z)<.5){
      bool tall=kind==1.;
      vec2 uv=vec2(abs(n.x)>.5?lp.y:lp.x,lp.z)+.5*vec2(abs(n.x)>.5?extent.y:extent.x,extent.z);
      float floors=tall?max(2.,floor(extent.z/4.2)):max(1.,floor(extent.z/3.6));
      vec2 spacing=tall?vec2(3.4,extent.z/floors):vec2(4.2,extent.z/floors);
      vec2 v=uv/spacing;
      vec2 frame=abs(fract(v)-.5);
      float unit=hash(floor(v)+salt*584.);
      vec2 aa=min(vec2(.25),fwidth(v)*.52);
      vec2 pane=1.-smoothstep((tall?vec2(.435,.37):vec2(.281,.24))-aa,
                              (tall?vec2(.445,.39):vec2(.3,.25))+aa,frame);
      float glass=pane.x*pane.y;
      float border=min(.5*extent.x-abs(lp.x),.5*extent.y-abs(lp.y));
      float edge=max(.5*extent.x-abs(lp.x),.5*extent.y-abs(lp.y));
      glass*=smoothstep(.05,.59,edge);
      vec3 sky=reflect(-eyeVec,n);
      vec3 mirror=mix(vec3(.067,.113,.186),vec3(.483,.611,.758),sat(sky.z*1.67+.14));
      mirror+=vec3(1.,.73,.466)*sunSpot*.64;
      mirror=mix(mirror,vec3(.021,.084,.14),lit);
      float occ=smoothstep(.34,.37,unit);
      vec3 interior=mix(vec3(1.3,.591,.158),vec3(1.38,1.13,.694),unit);
      interior=mix(interior,vec3(.238,.871,1.2),step(.77,salt+azure*.3));
      vec3 win=mirror*(.63+unit*.43)*(.45+lighting*.54)+
               occ*interior*(tall?.22:.45)+interior*lit*occ*.84;
      color=mix(color,win,glass);
      if(tall){
        float band=step(.95,fract(v.y*.25))*step(.65,salt);
        vec3 neon=mix(vec3(.18,.96,1.61),vec3(1.5,.566,.16),step(.56,salt));
        color+=neon*(.34+.67*lit)*(band+.85*(1.-smoothstep(.07,.64,edge))+.72*step(extent.z-1.4,uv.y));
      }
      color*=.71+.29*smoothstep(0.,12.,uv.y);
    }else{
      color*=.77+.2*hash(floor(lp.xy));
    }
  }else if(kind==3.){
    float rows=smoothstep(.78,.99,fract(abs(lp.x)*2.2));
    color*=1.-rows*.29;
    color+=vec3(.33,.206,.134)*sunSpot;
  }else if(kind==4.){
    color=paintRGB*(.89+.58*lit);
  }else if(kind==5.||kind==13.){
    float leaf=nv(loc*.65)+.32*nv(loc*2.8);
    color=mix(color,color*vec3(2.4,.58,.33),orchid);
    color*=.57+.88*leaf+.46*sat(lp.z/extent.z+.45);
    color+=vec3(.029,.069,.008)*day;
  }else if(kind==7.||kind==8.||kind==9.||kind==10.){
    float d=kind==9.?lp.y/extent.y:lp.x/extent.x;
    float across=abs(kind==9.?lp.x/extent.x:lp.y/extent.y);
    float lamp=step(.18,across)*step(.31,abs(d))*step(.02,lp.z);
    color+=lamp*(vec3(1.78,.26,.061)*step(.45,-d)+vec3(1.16,1.57,1.96)*step(.47,d));
    if(abs(d)<.28&&lp.z>0.)color=mix(color,vec3(.124,.25,.36),.61);
    if(kind==8.)color+=vec3(.061,.75,1.12)*step(.3,lp.z/extent.z);
  }else if(kind==11.){
    float stripe=1.-smoothstep(.105,.28,abs(lp.x));
    stripe*=step(.38,fract(lp.y*.081));
    float side=step(extent.x*.5-.72,abs(lp.x));
    if(extent.x>28.)color+=vec3(.63,.78,.875)*(1.-smoothstep(.14,.25,abs(abs(lp.x)-8.)))*step(.43,fract(lp.y*.085));
    color+=vec3(.88,.65,.15)*stripe+vec3(.47,.806,1.12)*side*(.22+lit);
  }else if(kind==12.){
    float stripe=1.-smoothstep(.075,.18,abs(lp.y));
    color+=vec3(.87,.76,.46)*stripe*step(.33,fract(lp.x*.12));
  }
  color+=vec3(.02,.028,.052);
  gl_FragColor=vec4(fogAt(color,loc),1.);
}`;
const color=rgb=>[(rgb>>16)/255,((rgb>>8)&255)/255,(rgb&255)/255];
function batch(scene,base,material){
  const origins=[],sizes=[],paint=[];
  function add(x,y,z,w,d,h,col,k=0,a=0,seed=0){
    origins.push(x,y,z,seed);
    sizes.push(w,d,h,a);
    const [r,g,b]=typeof col==='number'?color(col):col;
    paint.push(r,g,b,k);
  }
  function finish(){
    const geo=new T.InstancedBufferGeometry();
    geo.index=base.index;
    geo.attributes=base.attributes;
    geo.instanceCount=origins.length/4;
    for(const [name,data] of Object.entries({origin:origins,shape:sizes,paint})){
      geo.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(data),4));
    }
    const obj=mesh(scene,geo,material);
    obj.frustumCulled=false;
    return obj;
  }
  return {add,finish};
}
export function city(scene,uniforms){
  const material=shader(uniforms,fragment,{},vertex);
  const boxes=batch(scene,new T.BoxGeometry(),material),box=boxes.add;
  const cylinders=batch(scene,new T.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2),material),cylinder=cylinders.add;
  const trees=batch(scene,new T.CylinderGeometry(.34,.52,1,6).rotateX(Math.PI/2),material),pine=trees.add;
  const crowns=batch(scene,new T.IcosahedronGeometry(.5,1),material),leaf=crowns.add;
  const rnd=rng(51783),pick=list=>list[Math.floor(rnd()*list.length)];
  const roof=[0xa6482d,0xab5a3a,0x426275,0x5a787b,0x587880,0x9c5237];
  const wall=[0xbec5be,0xf1d8b2,0x81a7b4,0x91a59d,0xe8c796];
  const glass=[0x365476,0x376b8b,0x62758a,0x476784,0x8d8480,0x807272];
  const amber=[1.6,.694,.155],ice=[.137,1.18,1.61];
  const slab=0x364153,white=0xbec7cf;
  function tree(x,y,z,h){
    let base=pick([0x305541,0x29565b,0x3f714d,0x416840,0x51713f,0x28605d]);
    const a=rnd()*TAU;
    if(Math.abs(x)<750&&Math.abs(y)<930){
      box(x,y,z+h*.24,h*.067,h*.069,h*.53,0x53342b,6);
      if(rnd()<.76){
        const hue=pick([0x308261,0x81983e,0xab4f25,0x88a43d,0x598c39,0x228268]);
        leaf(x,y,z+h*.66,h*.77,h*.73,h*.76,hue,13,a);
        for(let i=0;i<4;i++){
          const angle=a+i*1.51;
          leaf(x+Math.cos(angle)*h*.21,y+Math.sin(angle)*h*.19,z+h*(.5+i*.079),h*.48,h*.49,h*.52,hue,13,angle);
        }
        return;
      }
      for(let i=0;i<3;i++)pine(x,y,z+h*(.52+.21*i),h*(.76-i*.14),h*(.76-i*.14),h*.61,base,5,a+i*.47);
    }else pine(x,y,z+h*.56,h*.87,h*.85,h,base,5,a);
  }
  function home(x,y,w,d,h){
    const seed=rnd(),ground=12;
    const plaster=pick(wall),top=pick(roof);
    box(x,y,ground+h*.5,w,d,h,plaster,2,0,seed);
    box(x,y,ground+.28,w+.64,d+.71,.56,0x748482,0,0,seed);
    box(x,y,ground+h-.25,w+1.05,d+.87,.52,0xebe3d4,0,0,seed);
    if(Math.abs(x)<500&&Math.abs(y)<700){
      const side=seed<.5?-1:1,front=y-d*.5;
      box(x+1.7,front-2.55,12.17,3.2,5.1,.22,0xb9ac93);
      box(x+side*w*.26,front,12+h*.29,w*.39,5,h*.57,plaster,2,0,seed);
      box(x+side*w*.26,front,12+h*.57+1,w*.46,5.5,2.35,top,3,0,seed);
      box(x,y+d*.5+1,12.84,w+4,.52,1.83,0x5a7b3a);
      if(seed>.44){
        box(x-3,y-1,12+h+2.1,w*.57,d*.64,4.4,plaster,2,0,seed);
        box(x-3,y-1,12+h+5.28,w*.65,d*.7,2.55,top,3,0,seed);
      }
    }
    box(x,y,ground+h+1.87,w+2,d+1.4,4.2,top,3,0,seed);
    box(x+w*.34,y+d*.26,ground+h+2,1.9,2.1,5.4,0x654632,0,0,seed);
    box(x+1.7,y-d*.5-.28,ground+1.58,2.5,.75,3.26,0x55342b,0,0,seed);
    box(x+1.7,y-d*.5-.49,ground+3.44,3.14,1.14,.24,amber,4,0,seed);
  }
  function tower(x,y,w,d,h,landmark=false){
    const seed=rnd();
    const base=pick(glass);
    const glow=seed<.45?ice:amber;
    const build=landmark?cylinder:box;
    build(x,y,11+h*.5,w,d,h,base,1,0,seed);
    build(x,y,12+h,w+1.8,d+1.8,1.8,glow,4,0,seed);
    build(x,y,12+h+h*.047,w*.74,d*.74,h*.092,base,1,0,seed);
    if(h>117){
      build(x,y,12+h*1.094,w*.77,d*.77,2,glow,4,0,seed);
      build(x,y,12+h*1.14,w*.41,d*.41,h*.09,white,1,0,seed);
      cylinder(x,y,12+h*1.24,1.62,1.62,h*.15,white,0,0,seed);
      cylinder(x,y,12+h*1.315,2.5,2.5,2.6,amber,4,0,seed);
    }
    if(landmark){
      for(let i=0;i<12;i++){
        const a=i*TAU/12;
        box(x+.5*w*Math.cos(a),y+.5*d*Math.sin(a),12+h*.5,1.7,2.,h,ice,4,0,seed);
      }
      for(let i=0;i<3;i++)cylinder(x,y,12+h*(.36+i*.26),w*1.14,d*1.14,4,white,0,0,seed);
    }
  }


  // Aurora's southern neighbourhood, split by the causeway.
  for(let j=-9;j<5;j++){
    const y=j*84;
    if(y<82){box(0,y,12,2360,12,.32,slab,12);box(0,y,11.9,2360,16,.22,0x999586)}
    for(let i=-15;i<15;i++){
      const x=i*84+42;
      const south=y<river(x)-bank(x)-76;
      if(!south||Math.hypot(x,y)>1310)continue;
      for(const d of [-1,1])for(const e of [-1,1]){
        const px=x+d*14+rand(-1,1),py=y+e*rand(20,23);
        if(Math.abs(px)<25)continue;
        if(rnd()>.12)home(px,py,rand(14,21),rand(13,18),rand(6,12));
        const tx=px+d*5,ty=py+e*11;
        if(Math.abs(tx)>23&&Math.abs(x-tx)<30)tree(tx,ty,11,rand(7,13));
        if(d===1&&rnd()>.25)tree(x,py+3,11,rand(9,17));
      }
    }
  }
  for(let i=-14;i<=14;i++){
    const x=i*84;
    if(x)box(x,-389,12,11,912,.33,slab,11);
    for(let j=-21;j<3;j++)if(j%3!==0){
      const y=j*39;
      if(y>river(x)-bank(x)-14)continue;
      const edge=x===0?17.4:x+6;
      box(edge,y,15.4,.24,.24,7,white);
      box(edge,y,19.1,1.13,1.13,.83,amber,4);
    }
  }
  // The northern peninsula. Towers taper toward the shore.
  for(let j=0;j<12;j++){
    const y=484+94*j;
    box(0,y,12,2660,18,.35,slab,12);
    for(let i=-14;i<=14;i++){
      const x=i*94;
      if(j===0)box(x,980,12,15,1090,.4,slab,11);
      const tx=x+47,ty=y+47;
      if(Math.abs(tx)<100&&ty<859)continue;
      if(Math.hypot(tx,ty-422)>1650||ty<river(tx)+bank(tx)+78)continue;
      if(rnd()<.115){
        for(let k=0;k<22;k++)tree(tx-33+66*rnd(),ty-33+66*rnd(),11,14+rnd()*14);
        continue;
      }
      const downtown=Math.exp(-Math.hypot(tx-120,ty-1080)/591);
      const maxH=36+downtown*(147+211*rnd());
      const height=(.28+.69*rnd())*maxH;
      tower(tx,ty,35+27*rnd(),36+23*rnd(),height,rnd()<.096);
      if(height>90)tower(tx-30,ty-25,15,19,height*.51);
    }
  }
  tower(176,952,84,84,267,true);
  tower(-196,806,72,72,227,true);
  for(const dir of [-1,1]){
    for(let k=0;k<12;k++){
      const x=dir*(34+275*rnd()),y=433+rnd()*56;
      if(y>river(x)+bank(x)+14)tree(x,y,11,11+5*rnd());
    }
    // Two waterfront arcades and three lit bridges.
    for(let x=-1420;x<=1420;x+=20){
      const y=river(x)+dir*(bank(x)+21);
      box(x,y,8,21,18,9,0x819197);
      box(x,y-dir*8.3,12.8,21,.91,.79,ice,4);
      if(Math.abs(x)>36&&rnd()<.63)tree(x,y+dir*16,11,10+8*rnd());
    }
  }
  for(const x of [-588,0,588]){
    const y=river(x),w=x===0?34:19;
    box(x,360,13,w,2370,2.14,slab,11);
    for(const s of [-1,1]){
      const q=x+s*(w/2-.5);
      box(q,y,14.3,1,411,1.52,white);
      box(q,y,15.25,.72,411,.46,ice,4);
      for(const d of [-1,1]){
        const py=y+d*71;
        box(q,py,21,4.3,6.4,89,0x9cbac9);
        box(q,py,65.7,4.92,7.07,2.81,amber,4);
        for(let i=0;i<=35;i++){
          const k=i/35;
          const h=3+44*k*k;
          box(q,y+d*k*70,15+h*.5,.49,.64,h,i%6===0?ice:white,i%6===0?4:0);
          box(q,y+d*k*70,15+h,.95,2.3,1.52,white);
        }
      }
    }
    for(let k=0;k<51;k++){
      const dir=k%2?1:-1;
      box(x+dir*w*.2,rand(-820,1480),15.43,2.9,6.1,2.43,pick(roof),9,dir>0?0:Math.PI,rnd());
    }
  }
  function rand(a,b){return mix(a,b,rnd())}
  for(let j=-9;j<12;j++){
    const y=j>0?484+94*(j-1):j*84;
    for(let i=0;i<23;i++){
      const dir=i%2?1:-1;
      box(rand(-1140,1140),y+dir*2.21,13.52,5.8,2.51,2.26,pick(wall),7,dir>0?0:Math.PI,rnd());
    }
  }
  for(let i=0;i<14;i++){
    box(rand(-1540,1540),rand(-75,75),0,24,7,4,white,10,i%2?0:Math.PI,rnd());
    box(rand(-1140,1140),rand(717,1320),rand(128,297),23,6,5,white,8,i%2?0:Math.PI,rnd());
  }
  for(let i=0;i<12500;i++){
    const x=rand(-4780,4780),y=rand(-2470,4700);
    if(Math.abs(x)<1420&&y>-854&&y<1680)continue;
    const z=elevation(x,y);
    if(z<3||z>930||noise2(x*.0027,y*.0027)<.36)continue;
    tree(x,y,z-4,15+26*rnd());
  }
  const buildings=boxes.finish(),structures=cylinders.finish(),foliage=trees.finish();
  return {buildings,structures,foliage,canopy:crowns.finish(),vertex};
}

