// Positions are CSS pixels. Inertial tracking and temporary thrust are
// independent, so moving the pointer never snaps a dash back onto a line.
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
export function create(x,y,hp){
  return {x,y,anchorX:x,anchorY:y,vx:0,vy:0,angle:-Math.PI/2,hp,arc:null,bank:0,speed:0};
}
export function burst(p,dir,scale,surge,side=1){
  const a=dir.len>6?Math.atan2(dir.y,dir.x):p.angle;
  const size=(surge?102:77)*scale;
  p.arc={t:0,dx:Math.cos(a),dy:Math.sin(a),size,side};
}
export function resize(p,sx,sy){
  p.anchorX*=sx;p.anchorY*=sy;
  p.vx*=sx;p.vy*=sy;
  if(p.arc)p.arc.size*=Math.min(sx,sy);
}
export function advance(p,dir,aim,dt,scale,surge,width,height){
  const top=(surge?690:565)*scale;
  const omega=14.1;
  if(dir.len===Infinity){
    const length=Math.hypot(dir.x,dir.y)||1;
    const follow=1-Math.exp(-dt*15);
    p.vx+=(dir.x*top/length-p.vx)*follow;
    p.vy+=(dir.y*top/length-p.vy)*follow;
  }else if(aim){
    const dx=aim.x-p.anchorX,dy=aim.y-p.anchorY;
    const coeff=omega*omega*Math.min(1,2*top/(omega*Math.max(.01,Math.hypot(dx,dy))));
    p.vx+=(dx*coeff-2*omega*p.vx)*dt;
    p.vy+=(dy*coeff-2*omega*p.vy)*dt;
  }else{
    p.vx*=Math.exp(-dt*10);p.vy*=Math.exp(-dt*10);
  }
  p.anchorX=clamp(p.anchorX+p.vx*dt,14,width-14);
  p.anchorY=clamp(p.anchorY+p.vy*dt,14,height-14);
  let x=p.anchorX,y=p.anchorY;
  if(p.arc){
    const a=p.arc;
    a.t=clamp(a.t+dt/.72,0,1);
    // An asymmetric teardrop with zero endpoint velocity. The second lobe
    // bows out sideways during the return rather than retracing the launch.
    const u=Math.PI*a.t**.82;
    const push=a.size*Math.sin(u)**2;
    const bend=.52*push*Math.sin(u*2)*a.side;
    x+=a.dx*push-a.dy*bend;
    y+=a.dy*push+a.dx*bend;
    if(a.t===1)p.arc=null;
  }
  x=clamp(x,10,width-10);y=clamp(y,10,height-10);
  const v=Math.hypot(x-p.x,y-p.y)/Math.max(.00001,dt);
  let turn=0;
  if(v>14){
    const delta=Math.atan2(y-p.y,x-p.x)-p.angle;
    turn=Math.atan2(Math.sin(delta),Math.cos(delta));
    p.angle+=clamp(turn*(1-Math.exp(-dt*13)),-dt*10,dt*10);
  }
  p.bank+=(clamp(turn,-1,1)-p.bank)*(1-Math.exp(-dt*7));
  p.speed+=(v-p.speed)*(1-Math.exp(-dt*9));
  p.x=x;p.y=y;
}
export const powers=[
  ['Wisp','A companion gathers stray light.','nova'],
  ['Arc link','Pulses chain between sparks.','burst'],
  ['Aegis','A shield repels incoming hunters.','shield'],
  ['Starfall','Your wisps intercept hunters.','orbit'],
  ['Supernova','Pulses shatter the World Eater.','atom']
];
export function goal(era,assist){
  return (assist?[16,22,28,34,40]:[20,38,60,82,100])[era];
}
export function pulseEnergy(era,assist){
  return assist?Math.ceil(goal(era,true)/4):0;
}

export const chargeDelay=700;
export function meteorCharge(ms){
  // Ease into the existing power curve. Keep 8s for desiccation and 10s for maximum power.
  const progress=ms<4000?.25*Math.max(0,ms-chargeDelay)/(4000-chargeDelay):Math.min(1,(ms-2000)/8000);
  return {progress,scale:1+3*progress};
}
