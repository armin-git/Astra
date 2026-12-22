import {rng,TAU,clamp,ease} from './common.js';
import {Vector3} from 'three';

// Lengths in Astra radii, mass proportional to volume. Time is compressed.
// There is no force at the old planet's origin after the fracture.
const STEP=1/60, G=.251;
export const criticalMass=.56;
export function fragment(pos,vel,radius,kind,seed,heat){
  return {pos,vel,radius,mass:radius**3,kind,seed,heat,angle:seed*TAU,
    ice:kind===2?radius**3:0,spin:(Math.sin(seed*251)*.038)/(radius+.044),flash:0,impacts:[]};
}

// Keep the hit on the larger body, even when the other array slot survives a merger.
function impact(target,x,y,z,radius,speed2,time){
  const n=new Vector3(x,y,z).normalize();
  if(!n.lengthSq())n.set(0,0,1);
  const size=radius*(1+.38*clamp(Math.sqrt(speed2)*2));
  target.impacts.push({n,size,time,angle:target.angle,life:.46+1.85*ease(.005,.24,size)});
}

function collide(a,b,x,y,z,d,time){
  const total=a.mass+b.mass,fa=a.mass/total,fb=b.mass/total;
  const dx=b.vel.x-a.vel.x,dy=b.vel.y-a.vel.y,dz=b.vel.z-a.vel.z;
  const speed2=dx*dx+dy*dy+dz*dz;
  const escape2=2*G*total/(a.radius+b.radius);
  // Contact dissipates kinetic energy. Hot, partially molten faces stick
  // at higher approach speeds than cold ice or solid crust.
  const sticky=1.6+.84*Math.min(1,a.heat+b.heat);
  const merge=speed2<escape2*sticky+.00065;
  const major=a.mass>=b.mass?a:b;
  if(merge||x*dx+y*dy+z*dz<0){
    if(major===a)impact(a,x,y,z,b.radius,speed2,time);
    else impact(b,-x,-y,-z,a.radius,speed2,time);
  }
  if(merge){
    const spin=(a.spin*a.mass*a.radius**2+b.spin*b.mass*b.radius**2+
      .65*a.mass*fb*(z*dx-x*dz));
    a.pos.lerp(b.pos,fb);
    a.vel.lerp(b.vel,fb);
    a.kind=major.kind;a.seed=major.seed;a.satellite=major.satellite;a.angle=major.angle;
    for(const hit of b.impacts)a.impacts.push(hit);
    a.heat=Math.min(1.45,fa*a.heat+fb*b.heat+3.5*speed2*Math.sqrt(fa*fb));
    a.ice+=b.ice;a.mass=total;a.radius=Math.cbrt(total);
    a.spin=clamp(spin/(total*a.radius**2),-.085/a.radius,.085/a.radius);
    b.mass=0;
    a.flash=Math.max(a.flash,Math.min(1,4*Math.sqrt(fa*fb)));
    return true;
  }
  const depth=a.radius+b.radius-d;
  if(d<1e-9){x=1;y=z=0}else{x/=d;y/=d;z/=d}
  const normalSpeed=dx*x+dy*y+dz*z;
  a.pos.x-=x*depth*fb;a.pos.y-=y*depth*fb;a.pos.z-=z*depth*fb;
  b.pos.x+=x*depth*fa;b.pos.y+=y*depth*fa;b.pos.z+=z*depth*fa;
  if(normalSpeed>=0)return false;
  const j=-normalSpeed*(1.43-.18*Math.min(1,a.heat+b.heat));
  a.vel.x-=x*j*fb;a.vel.y-=y*j*fb;a.vel.z-=z*j*fb;
  b.vel.x+=x*j*fa;b.vel.y+=y*j*fa;b.vel.z+=z*j*fa;
  a.flash=Math.max(a.flash,Math.min(1,j*fb*3));
  b.flash=Math.max(b.flash,Math.min(1,j*fa*3));
  return true;
}

export class Accretion {
  constructor(seed,orbiters=[]){
    this.seed=seed;this.time=0;this.carry=0;this.contacts=0;
    this.bodies=[];this.focus=new Vector3();this.settled=0;

    const rand=rng(seed);
    // Pack distinct fragments inside the rupturing shell. Large pieces
    // carry the bulk of the mass, small ejecta receive higher launch speeds.
    for(let i=0;i<340;i++){
      const r=i<9?.19+.084*rand():i<68?.093+.062*rand():.018+.066*rand()**2;
      const n=new Vector3(),pos=new Vector3();
      let clear=false;
      for(let tries=0;tries<160&&!clear;tries++){
        n.setFromSphericalCoords(1,Math.acos(2*rand()-1),TAU*rand());
        pos.copy(n).multiplyScalar(.38+.78*Math.cbrt(rand()));
        clear=this.bodies.every(b=>b.pos.distanceToSquared(pos)>(r+b.radius)**2);
      }
      if(!clear)continue;
      const v=n.clone().multiplyScalar(.118+.065*rand()+.51*rand()**3*Math.max(0,1-r*6));
      v.x+=.033*pos.z;v.z-=.033*pos.x;
      const kind=pos.length()<.77?1:rand()<.22?2:rand()<.5?3:0;
      this.bodies.push(fragment(pos,v,r,kind,rand(),kind===2?.09:kind===3?1.42:.48+.53*rand()));
    }
    const impulse=new Vector3();
    let mass=0;
    for(const b of this.bodies){impulse.addScaledVector(b.vel,b.mass);mass+=b.mass}
    for(const b of this.bodies)b.vel.addScaledVector(impulse,-1/mass);
    this.jets=this.bodies.filter(b=>b.kind===3&&b.radius>.065).map(b=>[...b.pos.toArray(),...b.vel.toArray()]);
    if(!this.jets.length)this.jets.push([0,0,0,0,.2,0]);
    for(const b of orbiters)b.satellite=true;
    this.bodies.push(...orbiters);
    this.total=this.bodies.reduce((sum,b)=>sum+b.mass,0);
    this.refresh();
  }
  get fraction(){return this.largest.mass/this.total}
  get progress(){return .86*clamp(this.fraction/criticalMass)+.14*clamp(this.settled/8)}
  get ready(){return this.settled>=8}
  refresh(){
    this.largest=this.bodies.reduce((a,b)=>a.mass>b.mass?a:b);
  }
  advance(dt){
    this.carry+=dt;
    while(this.carry>=STEP){
      this.carry-=STEP;
      this.step();
    }
  }
  step(){
    // Resolve all contacts, but neglect distant mutual forces between
    // pebbles. Keep the larger gravity sources first, sweep pebbles by X.
    const bodies=this.bodies;
    const small=.063;
    bodies.sort((a,b)=>(b.radius>=small)-(a.radius>=small)||a.pos.x-b.pos.x);
    this.time+=STEP;
    let merged=false;
    // Symmetric pair impulses conserve linear momentum. Softening limits
    // near-contact accelerations without inventing a central attractor.
    for(let i=0;i<bodies.length;i++){
      const a=bodies[i];
      if(!a.mass)continue;
      const p=a.pos;
      for(let j=i+1;j<bodies.length;j++){
        const b=bodies[j];
        if(!b.mass)continue;
        const x=b.pos.x-p.x;
        if(a.radius<small&&x>.18)break;
        const y=b.pos.y-p.y,z=b.pos.z-p.z;
        const d2=x*x+y*y+z*z,r=a.radius+b.radius;
        if(d2<r*r){
          if(collide(a,b,x,y,z,Math.sqrt(d2),this.time))this.contacts++;
          if(!b.mass)merged=true;
          continue;
        }
        // Resolve fast, small pairs at their first swept contact. A
        // pebble can travel further than its diameter in one physics step.
        if(d2<(r+.045)**2&&r<.085){
          const dx=(b.vel.x-a.vel.x)*STEP,dy=(b.vel.y-a.vel.y)*STEP,dz=(b.vel.z-a.vel.z)*STEP;
          const approach=-(x*dx+y*dy+z*dz);
          const travel2=dx*dx+dy*dy+dz*dz;
          const disc=approach*approach-travel2*(d2-r*r);
          if(approach>0&&disc>=0&&approach-Math.sqrt(disc)<travel2){
            const at=(approach-Math.sqrt(disc))/travel2;
            if(collide(a,b,x+dx*at,y+dy*at,z+dz*at,r,this.time))this.contacts++;
            if(!b.mass)merged=true;
            continue;
          }
        }
        const soft=d2+.015*r*r;
        const impulse=G*STEP/(soft*Math.sqrt(soft));
        const dv=impulse*b.mass,dw=impulse*a.mass;
        a.vel.x+=dv*x;a.vel.y+=dv*y;a.vel.z+=dv*z;
        b.vel.x-=dw*x;b.vel.y-=dw*y;b.vel.z-=dw*z;
      }
      p.addScaledVector(a.vel,STEP);
      a.angle+=a.spin*STEP;
      a.heat*=Math.exp(-STEP/(12+75*a.radius));
      a.flash*=.93;
      if(a.impacts.length)a.impacts=a.impacts.filter(hit=>this.time-hit.time<hit.life);
    }
    if(merged){this.bodies=bodies.filter(b=>b.mass);this.refresh()}
    if(this.fraction>=criticalMass)this.settled+=STEP;
    const follow=ease(.22,criticalMass,this.fraction);
    this.focus.lerp(this.largest.pos,Math.min(1,follow*STEP*(1+this.settled)+ease(5,8,this.settled)));
  }
  snapshot(){
    return {seed:this.seed,total:this.total,time:this.time,carry:this.carry,contacts:this.contacts,
      impacts:this.bodies.flatMap((b,i)=>b.impacts.map(h=>[i,...h.n.toArray(),h.size,h.time,h.angle,h.life])),
      jets:this.jets,focus:this.focus.toArray(),settled:this.settled,bodies:this.bodies.map(b=>[
        ...b.pos.toArray(),...b.vel.toArray(),b.radius,b.kind,b.seed,b.heat,b.angle,b.spin,b.flash,b.mass,b.ice,+!!b.satellite
      ])};
  }
  static restore(data){
    if(!data||!Array.isArray(data.bodies)||!data.bodies.length||
      ![data.seed,data.time,data.total,data.contacts,data.settled,data.carry].every(Number.isFinite)||
      data.total<=0||data.carry<0||data.carry>STEP||!Array.isArray(data.focus)||data.focus.length!==3||
      !data.focus.every(Number.isFinite)||!data.bodies.every(v=>Array.isArray(v)&&v.length===16&&v.every(Number.isFinite)&&v[6]>0&&v[13]>0))return null;
    const sim=Object.create(Accretion.prototype);
    for(const k of ['seed','time','total','carry','contacts','settled'])sim[k]=data[k];
    if(!Array.isArray(data.jets)||!data.jets.length||!data.jets.every(j=>Array.isArray(j)&&j.length===6&&j.every(Number.isFinite)))return null;
    sim.jets=data.jets;
    sim.focus=new Vector3().fromArray(data.focus);
    sim.bodies=data.bodies.map(v=>{
      const b=fragment(new Vector3().fromArray(v),new Vector3().fromArray(v,3),v[6],v[7],v[8],v[9]);
      b.angle=v[10];b.spin=v[11];b.flash=v[12];b.mass=v[13];b.ice=v[14];b.satellite=!!v[15];
      return b;
    });
    for(const h of Array.isArray(data.impacts)?data.impacts:[]){
      if(!Array.isArray(h)||h.length!==8||!h.every(Number.isFinite)||!sim.bodies[h[0]]||
         h[4]<=0||h[5]>sim.time||h[7]<=0||h[7]>3||sim.time-h[5]>=h[7])continue;
      sim.bodies[h[0]].impacts.push({n:new Vector3().fromArray(h,1),size:h[4],time:h[5],angle:h[6],life:h[7]});
    }
    sim.refresh();
    return sim;
  }
}
