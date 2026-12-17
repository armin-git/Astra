import * as T from 'three';
import {group,mesh,uniforms,glsl,shader,basicVertex,vary,alpha,add,glow,TAU,mix,clamp} from './common.js';

// The flight layer has an orthographic camera. Its units match pointer
// coordinates, independent of the much wider altitude range behind it.
const skin=glsl+vary+`
uniform vec3 shell,vein;
uniform float charge,kind;
void main(){
  vec3 n=normalize(vN);
  float ndl=sat(dot(n,normalize(vec3(-.52,.64,.64))));
  vec3 eye=vec3(0.,0.,1.);
  float spec=pow(sat(dot(n,normalize(vec3(-.47,.58,1.47)))),56.);
  float fres=pow(1.-sat(n.z),2.);
  float fleck=nv(vP*6.+tm*.68);
  vec3 body=shell*(.18+.82*ndl);
  float seam=pow(sat(cos((vP.x+vP.z*.4)*27.-tm*3.)),12.);
  body+=vein*(seam*.36+fleck*.16+fres*.48);
  body+=vec3(.92,1.23,1.51)*(spec+fres*.74);
  body+=charge*.41;
  if(kind>.5)body=body*.46+vein*(.74+.51*fleck)+fres*.35;
  gl_FragColor=vec4(body,1.);
}`;
const wingVertex=`
uniform float tm,side,level,rank,charge,pace;
varying vec2 shape;
varying float shine;
void main(){
  float s=uv.x,c=uv.y;
  float flex=tm*(3.96+.68*pace)-s*2.14-rank*.42;
  float wave=sin(flex)*.34+.18;
  float span=(19.+level*8.1)*pow(.93,rank);
  float reach=span*s;
  float chord=(1.-s*s)*(17.+8.8*sin(s*3.14))*(1.-.076*rank);
  float curl=sin(flex+.46)*reach*.12;
  vec3 p=vec3(9.-rank*9.1-(1.-c)*chord-(.26+rank*.34)*reach-s*s*6.+curl,
              side*(reach*cos(wave)+3.-3.*rank*s),sin(wave)*reach+sin(c*3.14)*4.6-rank*1.37);
  p.x+=charge*4.*s;
  p.z+=sin(4.*s+tm*4.+c)*s*2.;
  shape=uv;
  shine=cos(flex)*.31+.71;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const wingFrag=`
uniform float tm,side,rank,charge;
uniform vec3 shell,vein;
varying vec2 shape;
varying float shine;
void main(){
  float s=shape.x,c=shape.y;
  float silk=pow(abs(cos(c*19.+s*3.9+sin(s*6.)*.73)),20.);
  float ripple=.5+.5*sin(s*33.-tm*5.+sin(c*11.));
  float edge=pow(abs(c*2.-1.),18.);
  float rib=pow(max(0.,cos(c*66.+3.1*sin(s*8.+c))),16.);
  vec3 color=mix(shell,vein,s);
  color+=vec3(.13,.21,.36)*ripple+.61*silk+.81*edge+rib*.4;
  color=mix(color,vec3(1.6,1.45,.83),charge*.65);
  gl_FragColor=vec4(color*(.88+.41*shine),min(1.,.33+.23*shine+.26*silk+.25*edge+.35*s));
}`;
const tailVertex=`
uniform float tm,side,level,rank,pace;
varying vec2 shape;
void main(){
  float s=uv.x;
  float r=(sin(4.6*s-tm*4.+rank)+sin(s*8.-tm*3.5))*.5;
  float z=cos(s*8.-tm*5.+rank)*s*5.;
  vec3 p=vec3(-7.-s*(34.+level*7.-rank*12.),
    side*(1.+rank*3.+r*s*(11.+level*3.)+s*rank*8.)+(uv.y-.5)*2.64*(1.-s*.73),z);
  shape=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const tailFrag=`
uniform vec3 vein;
varying vec2 shape;
void main(){gl_FragColor=vec4(vein+.36,1.-.65*shape.x);}
`;
const hazardVertex=glsl+`
varying vec3 vP,vWorld,vN;
void main(){
  vP=position;
  vN=normalize(mat3(modelMatrix)*normal);
  vec3 p=position*(.91+.24*nv(position*3.+tm*.46));
  vec4 w=modelMatrix*vec4(p,1.);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const crystalFrag=glsl+vary+`
uniform vec3 hue;
uniform float enemy;
void main(){
  vec3 n=normalize(vN);
  float d=dot(n,normalize(vec3(-.5,.7,.6)));
  float fres=pow(1.-abs(n.z),1.78);
  vec3 c=hue*(.86+.25*d)+.69*max(d,0.)+fres*.64;
  if(enemy>.5){
    float molten=abs(fbm4(vP*1.5+tm*.24)-.46);
    c=vec3(.24,.01,.045)+hue*(exp(-molten*68.)+.31*d+fres*.92);
  }
  gl_FragColor=vec4(c,1.);
}`;
function makeCreature(scene,common){
  const body=group(scene),wings=[];
  const dna={...common,...uniforms({
    shell:new T.Vector3(.09,.331,.8),vein:new T.Vector3(.11,1.45,1.79),
    charge:0,pace:0,level:0,kind:0
  })};
  const shell=shader(dna,skin);
  const hot=shader({...dna,...uniforms({kind:1})},skin);
  const sphere=new T.SphereGeometry(1,32,16);
  const core=mesh(body,sphere,shell);core.scale.set(16,8.4,9);
  const front=mesh(body,sphere,hot);front.position.set(8.4,0,5.1);front.scale.set(8.1,5.6,5.5);
  const jewel=mesh(body,new T.OctahedronGeometry(1),hot);jewel.scale.set(5,2,2);
  jewel.position.set(-13,0,4);
  const aura=glow(body,[.067,.366,.696],97,7);
  const fin=new T.PlaneGeometry(1,1,28,13);
  const tail=new T.PlaneGeometry(1,1,48,1);
  for(const side of [-1,1]){
    for(let rank=0;rank<3;rank++){
      const local={...dna,...uniforms({rank,side})};
      const flipper=mesh(body,fin,shader(local,wingFrag,{...alpha,side:T.DoubleSide,forceSinglePass:true},wingVertex),4-rank);
      const tendril=mesh(body,tail,shader(local,tailFrag,{...add,side:T.DoubleSide,forceSinglePass:true},tailVertex),6);
      flipper.frustumCulled=tendril.frustumCulled=false;
      wings.push({rank,flipper,tendril});
    }
  }
  const halo=mesh(body,new T.TorusGeometry(26,.68,6,80),hot);
  return (a,v)=>{
    const p=a.player;
    body.position.set(p.x,v.h-p.y,0);
    body.rotation.set(p.bank*.57,.15*Math.sin(v.time*3.),-p.angle,'ZXY');
    body.scale.setScalar(a.scale*(1.02+.038*a.stage));
    const thrust=Math.min(1,a.dash*3.);
    aura.material.uniforms.opacity.value=.56+thrust*.52;
    jewel.rotation.x=v.time*4.;
    dna.level.value=a.stage;dna.charge.value=thrust;
    dna.pace.value=clamp(p.speed/330);
    dna.shell.value.set(...(a.orange?[.89,.132,.069]:[.034,.39,.88]));
    dna.vein.value.set(...(a.purple?[.96,.56,1.54]:a.orange?[1.61,1.1,.36]:[.17,1.35,1.52]));
    for(const w of wings){
      w.flipper.visible=w.rank<=Math.floor(a.stage/2);
      w.tendril.visible=w.rank<=a.stage;
    }
    halo.visible=a.stage>=3;halo.rotation.set(.68+Math.sin(v.time*3.)*.29,1.02,v.time*.9);
  };
}
function makeCrystal(scene,common,hue,enemy){
  const g=group(scene);
  const local={...common,...uniforms({hue:new T.Vector3(...hue),enemy:+enemy})};
  const core=mesh(g,enemy?new T.IcosahedronGeometry(1,1):new T.OctahedronGeometry(1),
    shader(local,crystalFrag,{},enemy?hazardVertex:basicVertex));
  if(!enemy)core.scale.set(.76,1.39,.76);
  const light=glow(g,hue,enemy?5.8:9.,3,enemy?0:1);
  light.material.uniforms.opacity.value=enemy?.67:.51;
  return {g,core};
}
export class Creatures {
  constructor(common){
    this.scene=new T.Scene();this.cam=new T.OrthographicCamera(-1,1,1,-1,10,1400);
    this.cam.position.set(0,0,700);
    this.body=makeCreature(this.scene,common);
    this.gems=Array.from({length:14},()=>makeCrystal(this.scene,common,[.073,.972,1.45],false));
    this.foes=Array.from({length:8},()=>makeCrystal(this.scene,common,[1.48,.05,.154],true));
    this.motes=Array.from({length:4},()=>makeCrystal(this.scene,common,[1.,.54,1.38],false));
  }
  render(renderer,a,w,h,time){
    const c=this.cam;
    c.left=0;c.right=w;c.top=h;c.bottom=0;c.updateProjectionMatrix();
    this.body(a,{w,h,time});
    function update(pool,list,scale){
      pool.forEach(({g,core},i)=>{
        const p=list[i];g.visible=!!p;
        if(!p)return;
        const x=time*2.81+p.phase;
        g.position.set(p.x,h-p.y,-18);
        g.scale.setScalar(a.scale*scale*(p.gold?1.24:1)*(.97+.088*Math.sin(x)));
        core.rotation.set(Math.sin(x)*.37,x*1.16,.34*Math.sin(1.2*x));
        if('gold' in p){
          const rgb=p.gold?[1.48,.766,.112]:[.064,.94,1.33];
          core.material.uniforms.hue.value.set(...rgb);
          g.children[1].material.uniforms.tint.value.set(...rgb);
        }
      });
    }
    update(this.gems,a.orbs,6.83);
    update(this.foes,a.foes,15);
    update(this.motes,a.wisps,5.72);
    renderer.clearDepth();
    renderer.render(this.scene,c);
  }
}
