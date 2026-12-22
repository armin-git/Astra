import * as T from 'three';
import {genesis} from './genesis.js';
import {Showers} from './meteors.js';
import {Creatures} from './creature.js';
import {Approach} from './surface.js';
import {R} from './terrain.js';
import {TAU,clamp,ease,mix,damp,uniforms,makeNoise,glow,smoothAngle} from './common.js';
import {makeSky} from './sky.js';
import {planet} from './planet.js';
import {solarSystem,worlds} from './system.js';
import {Optics} from './optics.js';
import {lensAt,moveLens,projectedRadius,viewName,views} from './camera.js';

const HOME=3;
class Universe {
  constructor(canvas){
    const renderer=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance',antialias:false});
    renderer.setClearColor(0x020318);renderer.info.autoReset=false;
    this.renderer=renderer;
    const scene=new T.Scene(),cam=new T.PerspectiveCamera();
    this.scene=scene;this.cam=cam;
    this.common=uniforms({
      tm:0,seed:13.74,age:4,water:.5,vapor:0,life:1,dawn:.52,orchid:0,azure:0,nearGround:0,
      lightDir:new T.Vector3(),detail:2,system:0,motion:1,
      res:new T.Vector2(),drift:new T.Vector2(),volume:makeNoise()
    });
    this.fx=new Optics(renderer,this.common.volume.value);
    this.sky=makeSky(renderer,scene,this.common);
    this.planet=planet(scene,this.common);
    this.seedDisc=genesis(this.planet.root,this.common);
    this.approach=new Approach(this.common);
    this.creatures=new Creatures(this.common);
    this.system=solarSystem(scene,this.common,this.planet.root);
    const host=this.system.bodies[HOME].holder;
    this.glint=glow(host,[2.24,1.32,.57],.936,9,1);
    this.nova=glow(host,[3.1,1.21,.34],1.,11);
    this.corona=glow(host,[.22,.51,1.4],2.61,8);
    this.scars=[];
    this.showers=new Showers(host,this.planet.surface,this.common,this.scars);
    // Orbital debris needs the local terrain depth buffer while descending.
    this.effectCam=new T.PerspectiveCamera();
    for(const s of this.showers.slots){
      for(const group of [s.trail,s.hit])group.traverse(obj=>obj.layers.set(1));
    }
    // Occlude the overlay with the actual deformed surface, including deep pits.
    const horizon=new T.Mesh(this.planet.body.geometry,new T.MeshBasicMaterial({colorWrite:false}));
    horizon.layers.set(2);
    this.planet.surface.add(horizon);
    const surfaceUniforms=this.planet.body.material.uniforms;
    surfaceUniforms.aridMap={value:this.showers.map.dryTexture};
    surfaceUniforms.relief={value:this.showers.map.texture};
    for(const key of ['scarRows','scarCount','weatherCount','objectLight','relief','aridMap'])this.approach.local[key]=surfaceUniforms[key];
    // The render shader lifts water over submerged basins. Match it when
    // Three raycasts the CPU mesh, without rebuilding relief on every frame.
    const body=this.planet.body;
    body.getVertexPosition=(index,out)=>{
      out.fromBufferAttribute(body.geometry.attributes.position,index);
      if(out.lengthSq()<.999999){
        out.normalize();
        out.multiplyScalar(this.showers.map.surfaceRadius(out,this.scars,this.common.water.value,this.look));
      }
      return out;
    };
    this.ray=new T.Raycaster();
    this.pointer=new T.Vector2();
    this.proj=new T.Vector3();
    this.orbit=0;this.time=0;
    this.swap=1;this.from=HOME;this.target=HOME;
    this.scale=1;
    this.reset('menu',true);
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true});
    canvas.addEventListener('webglcontextrestored',()=>location.reload());
  }
  get viewName(){return this.target===3?viewName(this.zoom,this.look):this.zoom<.1?'Solar system':worlds[this.target].name}
  navigate(value){
    if(this.showers.core===0&&this.target===HOME)value=Math.min(.36,value);
    if(this.target!==HOME&&value>.407){
      this.from=this.target=HOME;this.swap=1;
      this.zoom=.27;
    }
    this.goal=clamp(value);
    if(value>.85&&this.zoom<.85){
      this.pitch=0;this.panX=this.panY=0;
    }
  }
  drag(dx,dy,pan=false){
    if(this.zoom<.124){
      this.orbit+=dx*.14;
      return;
    }
    const sensitivity=.35;
    dx*=sensitivity;
    dy*=sensitivity;
    if(this.zoom<.57){
      if(this.showers.core===0&&this.target===HOME){
        this.showers.remnants.rotate(dx*.0065,dy*.0062);
        return;
      }
      this.yaw+=dx*.0065;
      this.tilt=clamp(this.tilt+dy*.0062,-1.48,1.48);
      return;
    }
    if(pan){
      const s=Math.sin(this.azimuth),c=Math.cos(this.azimuth);
      const px=(dx*c+dy*s)*.0000028,py=(dy*c-dx*s)*.0000028;
      this.panX=clamp(this.panX-px,-.0025,.0025);
      this.panY=clamp(this.panY+py,-.0025,.0025);
    }else{
      this.azimuth+=dx*.006;
      this.pitch=clamp(this.pitch-dy*.0034,-1.02,.19);
    }
  }
  screenLabels(w,h){
    if(this.zoom>.147)return [];
    return this.system.bodies.map((b,i)=>{
      const point=b.holder.getWorldPosition(new T.Vector3());
      const p=this.toScreen(point,w,h);
      const r=h*b.radius*.5*this.cam.projectionMatrix.elements[5]/Math.max(1,this.cam.position.z-point.z);
      return {...p,r,i,name:b.name};
    });
  }
  aim(x,y,w,h){
    if(this.showers.core===0)return null;
    this.pointer.set(2*x/w-1,1-2*y/h);
    this.ray.setFromCamera(this.pointer,this.cam);
    const body=this.planet.body;
    const hit=this.ray.intersectObject(body,false)[0];
    return hit?this.planet.surface.worldToLocal(hit.point).normalize():null;
  }
  cityStrike(x,y,w,h,scale=1){
    const a=this.approach;
    if(!a.map||this.zoom<.81||this.target!==HOME)return;
    const point=a.impacts.pickPass.pick(this.renderer,a,x/w,y/h);
    a.impacts.launch(point,a.cam,a.local.seaZ.value,scale);
  }
  reset(mode,instant=false){
    const menu=mode==='menu';
    this.goal=menu?.349:.34;
    this.yaw=0;this.tilt=0;this.pitch=0;this.azimuth=0;this.panX=this.panY=0;
    this.target=this.from=HOME;this.swap=1;this.speed=0;
    this.zoom=this.goal;
    this.muX=0;this.muY=0;
    if(mode!=='explore'){
      this.showers.reset();
      this.approach.impacts.restore([]);
    }
    this.solarAngle=0;this.sunGoal=0;
    this.dragX=this.dragY=0;
    if(instant){
      this.x=.723;this.y=.486;
      this.look=4;this.menuFade=1;this.brightness=1;
    }
  }
  focus(index){
    if(!(index>=0&&index<worlds.length))return;
    this.from=this.target;this.target=index;this.swap=0;
    this.goal=.33;
  }
  resize(width,height,quality){
    const maxPixels=[1050000,2350000,5500000][quality];
    const factor=Math.min([.72,1,1.22][quality]*devicePixelRatio,Math.sqrt(maxPixels/(width*height)))*this.scale;
    let w=Math.max(2,Math.floor(width*factor)),h=Math.max(2,Math.floor(height*factor));
    if(this.renderer.domElement.width!==w||this.renderer.domElement.height!==h){
      this.renderer.setSize(w,h,false);
      this.common.res.value.set(w,h);
      this.fx.resize(w,h);
    }
  }
  toScreen(vec,w,h){
    this.proj.copy(vec).project(this.cam);
    return {x:(1+this.proj.x)*w*.5,y:(1-this.proj.y)*h*.5,valid:this.proj.z<1&&this.proj.z>0};
  }
  render(v){
    if(this.lost)return false;
    const {mode,w,h,dt,motion}=v;
    const menu=mode==='menu',view=mode==='explore',end=mode==='end',play=mode==='run';
    const tall=w/h<=.8;
    const speed=motion?dt:1;
    this.time+=dt;
    this.orbit+=dt*(v.spin?1:0)*(motion?1:.2);
    this.muX=damp(this.muX,(v.cursor.x-.5)*2,4.3,speed);
    this.muY=damp(this.muY,(v.cursor.y-.5)*2,4.3,speed);
    this.menuFade=damp(this.menuFade,menu&&!v.hidden?1:0,4.2,speed);
    if(menu)this.goal=tall?.305:mix(.318,.349,ease(1.13,1.67,w/h));
    if(end)this.goal=tall?.291:.337;
    if(this.showers.core===0&&this.target===HOME){
      const recoil=mix(.34,.245,ease(.25,2.3,this.showers.rupture));
      this.goal=Math.min(this.goal,this.showers.rupture<5?recoil:menu?.27:.34);
      this.zoom=Math.min(this.zoom,.44);
    }
    moveLens(this,dt,motion);
    const z=this.zoom;
    const sys=1-ease(.09,.235,z);
    const lock=ease(.044,.201,z);
    const ground=ease(.52,.706,z);
    const centered=(1-ease(.35,.505,z))*(1-sys);
    const shift=motion&&menu;
    const mx=shift?this.muX*.012:0,my=shift?this.muY*.018:0;
    let cx=.5,cy=.5;
    if(menu||end){
      cx=tall?.5:mix(.782,.73,ease(1.13,1.66,w/h))+mx;
      cy=tall?.253:.492+my;
    }else if(view&&v.panel&&w>760)cx+=.101*centered;
    else if(view&&w<=760&&v.panel)cy-=.10*centered;
    this.x=damp(this.x,cx,4.5,speed);this.y=damp(this.y,cy,4.5,speed);
    this.look=damp(this.look,v.age,2.35,speed);
    const collapse=v.collapse;
    const crush=ease(0,2.5,collapse)*(collapse<2.5);
    const born=collapse>=2.5?ease(2.5,4.5,collapse):mode==='birth'?ease(.1,2.3,v.elapsed):1;
    const solidity=Math.max(.0001,(1-crush)*born);
    this.swap=Math.min(1,this.swap+speed*1.1);
    const swap=ease(0,1,this.swap);
    const radius=mix(1,mix(worlds[this.from].radius,worlds[this.target].radius,swap),lock);
    lensAt(this.cam,z,{w,h,x:this.x,y:this.y,azimuth:this.azimuth,pitch:this.pitch,panX:this.panX,panY:this.panY,radius,shake:motion?v.shake:0});
    if(this.swap===1)this.from=this.target;
    if(this.target!==HOME&&this.target!==0){
      const b=this.system.bodies[this.target].sphere;
      b.rotation.x=this.tilt;
    }
    const after=this.showers.remnants.after;
    const satellites=after?ease(8,27,after.settled):1;
    this.system.tick({time:this.time,orbit:this.orbit,dt,system:sys,lock,swap,from:this.from,target:this.target,zoom:z,solidity:solidity*satellites*(1-ease(.6,3,this.showers.rupture))});
    if(this.target!==HOME){
      const b=this.system.bodies[this.target].sphere;
      b.rotation.y+=this.yaw;
    }
    const p=this.planet;
    const turn=1-ease(.37,.574,z);
    if(v.spin&&(this.target!==HOME||this.showers.core>0))this.yaw+=(motion?dt*.045:0)*turn;
    if(turn===1)this.yaw=smoothAngle(0,this.yaw);
    p.surface.rotation.set(this.tilt,this.yaw,.23,'ZXY');
    p.ringed.axis.rotation.x=1.767+.052*Math.sin(this.time*.089)+.11*this.tilt;
    p.root.scale.setScalar(solidity);
    const common=this.common;
    this.solarAngle=damp(this.solarAngle,this.sunGoal,2.4,speed);
    const farLight=new T.Vector3(-.859,.58,.163).normalize();
    farLight.applyAxisAngle(new T.Vector3(0,1,0),this.solarAngle);
    const lowSun=new T.Vector3(-.326,.941,.158).normalize().applyAxisAngle(new T.Vector3(1,0,0),this.solarAngle);
    const sun=common.lightDir.value.copy(farLight).lerp(lowSun,ease(.43,.735,z)).normalize();
    common.tm.value=this.time*(motion?1:.3);
    common.seed.value=v.seed;
    common.age.value=this.look;
    common.life.value=v.life;
    common.orchid.value=v.orchid;
    common.azure.value=v.azure;
    common.nearGround.value=ground;
    common.dawn.value=sun.z;
    common.drift.value.set((motion?this.muX:0)+this.orbit*.013+sys*1.31,(motion?-this.muY:0)-sys*.57);
    common.detail.value=v.quality;
    common.system.value=sys;
    common.motion.value=+motion;
    this.sky(this.cam,dt);
    this.seedDisc(this.look,z);
    const local=this.target===HOME&&this.swap===1&&z>.19&&z<.524&&solidity>.96&&this.look>.77;
    this.showers.tick(dt,local,mode!=='end'&&!v.skipShowers&&motion,v.onSound,v.water,this.look);
    const cycle=this.showers.waterCycle;
    cycle.sample(v.water,this.scars);
    common.water.value=cycle.sea;
    common.vapor.value=cycle.cloud;
    this.approach.impacts.tick(dt,(point,scale)=>{
      const normal=point.clone();
      normal.z+=200000;
      this.showers.escape.launch(normal.normalize(),scale,1.6);
      this.showers.remnants.add(normal,scale);
      this.approach.shadowValid=false;
      this.showers.revision++;
      v.onSound?.('crater');
    });
    if(this.reliefRevision!==this.showers.revision){
      this.showers.map.deform(p.body.geometry);
      this.reliefRevision=this.showers.revision;
    }
    const rupture=this.showers.rupture;
    p.root.visible=rupture<2.65;
    const remains=this.showers.remnants;
    const birth=remains.after?remains.after.settled-8:-1;
    const forming=remains.sim?.settled||0;
    this.nova.visible=(rupture>=0&&rupture<6)||forming>5||(birth>=0&&birth<3);
    this.nova.scale.setScalar(1+7*ease(.15,2.7,rupture));
    this.nova.material.uniforms.opacity.value=5*ease(0,.74,rupture)*(1-ease(.74,5.2,rupture));
    if(forming>5||birth>=0&&birth<3){
      this.nova.scale.setScalar(3.4);
      this.nova.material.uniforms.opacity.value=2.4*(birth<0?ease(5,8,forming):1-ease(0,3,birth));
    }
    p.tick({core:this.showers.core,rupture,hero:+menu,zoom:z,age:this.look,rings:v.rings*(birth>=0?ease(1,30,birth):1),scars:this.scars,cityHits:this.approach.impacts.damage.hits});
    // Tangent point of a unit sphere as seen by the perspective camera.
    const dist=this.cam.position.length();
    const tangent=1/Math.max(dist,1.1);
    const a=Math.atan2(sun.y,sun.x)+.075*Math.sin(this.time*.072);
    this.glint.position.set(Math.cos(a),Math.sin(a),0).multiplyScalar(Math.sqrt(1-tangent*tangent)*1.008);
    this.glint.position.z=tangent+.023;
    this.corona.position.copy(this.glint.position);
    const flare=mix(.41,1,ease(0,1,this.look))*(1-ease(.38,.49,z))*(1-sys)*solidity*(1.1-.74*Math.abs(sun.z));
    this.glint.visible=this.corona.visible=rupture<2.65;
    this.glint.material.uniforms.opacity.value=flare*(1.1+.081*Math.sin(this.time*1.6));
    this.corona.material.uniforms.opacity.value=.74*flare;
    this.brightness=damp(this.brightness,play?.79:1.,3,speed);
    this.renderer.info.reset();
    this.planet.body.visible=z<.604;
    this.approach.tick(this.cam,z,this.renderer);
    const groundPass=z>=.465&&this.approach.local.terrainMix.value>.001;
    this.cam.layers.set(0);
    if(!groundPass)this.cam.layers.enable(1);
    this.approach.impacts.project(this.planet.surface,groundPass,this.cam,R);
    const solarRadius=motion&&this.target===0&&this.swap===1&&lock===1
      ?projectedRadius(this.cam,dist,radius,this.fx.main.height)
      :0;
    this.fx.draw(this.scene,this.cam,{
      time:this.time,x:this.x,y:this.y,solarRadius,crush,flare:(1-born)*2.3,
      brightness:this.brightness,menuFade:this.menuFade,portrait:+tall,
      play:+play,tunnel:Math.abs(this.speed)*1.41,wake:v.wave,bloom:.32
    },renderer=>{
      this.approach.render(renderer,()=>{
        if(!this.showers.remnants.count&&!this.showers.remnants.after&&!this.showers.escape.streams.length&&!this.showers.slots.some(s=>s.active))return;
        const cam=this.effectCam.copy(this.cam);
        // Match the rebased camera's near and far planes in planetary units.
        cam.projectionMatrix.copy(this.approach.cam.projectionMatrix);
        cam.projectionMatrix.elements[14]/=R;
        cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
        cam.layers.set(1);
        cam.layers.enable(2);
        renderer.render(this.scene,cam);
      });
      if(v.actor)this.creatures.render(renderer,v.actor,w,h,this.time);
    });
    return true;
  }
}

let active;
export const create=(canvas)=>{
  try{
    active=new Universe(canvas);
    return active;
  }catch(e){console.error('Could not initialize WebGL 2',e);return null}
};
export {views,worlds,viewName};

