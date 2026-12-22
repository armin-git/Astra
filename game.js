var Flight = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/flight.js
  var flight_exports = {};
  __export(flight_exports, {
    advance: () => advance,
    burst: () => burst,
    chargeDelay: () => chargeDelay,
    create: () => create,
    goal: () => goal,
    meteorCharge: () => meteorCharge,
    powers: () => powers,
    pulseEnergy: () => pulseEnergy,
    resize: () => resize
  });
  var clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
  function create(x, y, hp) {
    return { x, y, anchorX: x, anchorY: y, vx: 0, vy: 0, angle: -Math.PI / 2, hp, arc: null, bank: 0, speed: 0 };
  }
  function burst(p, dir, scale, surge, side = 1) {
    const a = dir.len > 6 ? Math.atan2(dir.y, dir.x) : p.angle;
    const size = (surge ? 102 : 77) * scale;
    p.arc = { t: 0, dx: Math.cos(a), dy: Math.sin(a), size, side };
  }
  function resize(p, sx, sy) {
    p.anchorX *= sx;
    p.anchorY *= sy;
    p.vx *= sx;
    p.vy *= sy;
    if (p.arc) p.arc.size *= Math.min(sx, sy);
  }
  function advance(p, dir, aim, dt, scale, surge, width, height) {
    const top = (surge ? 690 : 565) * scale;
    const omega = 14.1;
    if (dir.len === Infinity) {
      const length = Math.hypot(dir.x, dir.y) || 1;
      const follow = 1 - Math.exp(-dt * 15);
      p.vx += (dir.x * top / length - p.vx) * follow;
      p.vy += (dir.y * top / length - p.vy) * follow;
    } else if (aim) {
      const dx = aim.x - p.anchorX, dy = aim.y - p.anchorY;
      const coeff = omega * omega * Math.min(1, 2 * top / (omega * Math.max(0.01, Math.hypot(dx, dy))));
      p.vx += (dx * coeff - 2 * omega * p.vx) * dt;
      p.vy += (dy * coeff - 2 * omega * p.vy) * dt;
    } else {
      p.vx *= Math.exp(-dt * 10);
      p.vy *= Math.exp(-dt * 10);
    }
    p.anchorX = clamp(p.anchorX + p.vx * dt, 14, width - 14);
    p.anchorY = clamp(p.anchorY + p.vy * dt, 14, height - 14);
    let x = p.anchorX, y = p.anchorY;
    if (p.arc) {
      const a = p.arc;
      a.t = clamp(a.t + dt / 0.72, 0, 1);
      const u = Math.PI * a.t ** 0.82;
      const push = a.size * Math.sin(u) ** 2;
      const bend = 0.52 * push * Math.sin(u * 2) * a.side;
      x += a.dx * push - a.dy * bend;
      y += a.dy * push + a.dx * bend;
      if (a.t === 1) p.arc = null;
    }
    x = clamp(x, 10, width - 10);
    y = clamp(y, 10, height - 10);
    const v = Math.hypot(x - p.x, y - p.y) / Math.max(1e-5, dt);
    let turn = 0;
    if (v > 14) {
      const delta = Math.atan2(y - p.y, x - p.x) - p.angle;
      turn = Math.atan2(Math.sin(delta), Math.cos(delta));
      p.angle += clamp(turn * (1 - Math.exp(-dt * 13)), -dt * 10, dt * 10);
    }
    p.bank += (clamp(turn, -1, 1) - p.bank) * (1 - Math.exp(-dt * 7));
    p.speed += (v - p.speed) * (1 - Math.exp(-dt * 9));
    p.x = x;
    p.y = y;
  }
  var powers = [
    ["Wisp", "A companion gathers stray light.", "nova"],
    ["Arc link", "Pulses chain between sparks.", "burst"],
    ["Aegis", "A shield repels incoming hunters.", "shield"],
    ["Starfall", "Your wisps intercept hunters.", "orbit"],
    ["Supernova", "Pulses shatter the World Eater.", "atom"]
  ];
  function goal(era, assist) {
    return (assist ? [16, 22, 28, 34, 40] : [20, 38, 60, 82, 100])[era];
  }
  function pulseEnergy(era, assist) {
    return assist ? Math.ceil(goal(era, true) / 4) : 0;
  }
  var chargeDelay = 700;
  function meteorCharge(ms) {
    const progress = ms < 4e3 ? 0.25 * Math.max(0, ms - chargeDelay) / (4e3 - chargeDelay) : Math.min(1, (ms - 2e3) / 8e3);
    return { progress, scale: 1 + 3 * progress };
  }
  return __toCommonJS(flight_exports);
})();
;
const ASTRA_VERSION="2.1.0-beta.1";
'use strict';
const $=id=>document.getElementById(id);
const field=$('field'),c=field.getContext('2d'),space=$('space');
const TAU=Math.PI*2,random=Math.random,rand=(a,b)=>a+(b-a)*random();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const icons={
  minus:'<path d="M4 12h16"/>',
  orbit:'<circle cx="12" cy="12" r="6"/><path d="M6 10C-5 20 6 19 13 15S26 5 18 7"/>',
  layers:'<path d="M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  cloud:'<path d="M6 18h12a4.5 4.5 0 100-9A7 7 0 005 10a4 4 0 001 8Z"/>',
  city:'<path d="M3 21V9h6v12m0-14V3h8v18m0-8h4v8M1 21h22M12 7h2m-2 4h2m-2 4h2M6 13v1"/>',
  sliders:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  bolt:'<path d="M18 3 7 14m15-7L11 18m2-16L4 11"/><circle cx="7.5" cy="16.5" r="5.5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"/>',
  full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
  shrink:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  play:'<path fill="currentColor" stroke="none" d="M5 4q0-2 2-1l14 8q2 1 0 2L7 21q-2 1-2-1Z"/>',
  arrow:'<path d="m7 6 6 6-6 6m6-12 6 6-6 6"/>',
  book:'<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1Zm10 1v14"/>',
  settings:'<path d="m10 2-.7 2.5-2 .95-2.45-.85-2 3.5L4.7 10v4l-1.85 1.9 2 3.5 2.45-.85 2 .95L10 22h4l.7-2.5 2-.95 2.45.85 2-3.5L19.3 14v-4l1.85-1.9-2-3.5-2.45.85-2-.95L14 2Z"/><circle cx="12" cy="12" r="3.5"/>',
  next:'<path d="M5 5v14l11-7z M19 5v14"/>',
  eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3.4"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  pause:'<path stroke-width="3.5" d="M8.5 6v12m7-12v12"/>',
  burst:'<path d="m14 2-11 12h8l-1 8 11-13h-8z"/>',
  atom:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-40 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(40 12 12)"/>',
  plus:'<path d="M12 3v18M3 12h18"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  loop:'<path d="M2 20Q25 12 18 5C11-2 0 10 11 16L21 21m-1-5 1 5-5 .5"/>',
  heart:'<path d="M12 21 3 12C-2 4 8 0 12 7 16 0 26 4 21 12Z"/>',
  nova:'<path d="M12 1Q13 11 23 12 13 13 12 23 11 13 1 12 11 11 12 1Z"/>',
  shield:'<path d="m12 2 9 4q0 12-9 16Q3 18 3 6Z"/><path d="m8 11 3 3 5-5"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
};
const icon=n=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+icons[n]+'</svg>';
function load(id,def){try{return JSON.parse(localStorage.getItem('astra.v1.'+id))??def}catch{return def}}
function save(id,obj){try{localStorage.setItem('astra.v1.'+id,JSON.stringify(obj))}catch{}}
const savedPrefs=load('prefs',{});
const cfg={
  quality:[0,1,2].includes(savedPrefs.quality)?savedPrefs.quality:2,
  motion:savedPrefs.motion??!matchMedia('(prefers-reduced-motion: reduce)').matches,
  volume:savedPrefs.volume??.48,mute:savedPrefs.mute??false,assist:savedPrefs.assist??true,
  telemetry:savedPrefs.telemetry??false
};
let checkpoint=load('run',null),best=load('best',0),unlocked=load('world',null);
const pref=()=>{save('prefs',cfg);Sound.set(cfg.volume,cfg.mute)};
const eras=[['Stardust'],['Molten Core'],['Primordial Sea'],['Living World'],['Stellar Mind']];
const targetEnergy=()=>Flight.goal(run.stage,cfg.assist);
let guardian=0,barrier=0,pending=0,pulses=0,helperBeat=0;
let wisps=[],arcs=[];
const genes=[
  [['atom','Gravity well','Extend your pull on stardust by 90%.'],['burst','Solar jet','Move faster and glide farther with each pulse.']],
  [['heart','Second heart','Grow two health crystals and gain an extra wisp.'],['time','Phase shift','Recharge your pulse faster.']],
  [['loop','Orbital bloom','Each closed loop releases a shockwave beyond its edge.'],['nova','Twin suns','Golden sparks are worth twice as much.']],
  [['shield','Symbiosis','Speed up your wisps and regrow a heart every 10 seconds.'],['play','Time dilation','Slow every incoming threat by 35%.']]
];
let W,H,S,D,stars=[],clock=0,mode='menu',modal='',hiddenUI=false;
let vortex=null,bolts=[];
let run,player,orbs=[],foes=[],trails=[],sparks=[],waves=[],labels=[],meteors=[],loops=[],age=0,gameTime=0;
let aim=null,held=null,keys=new Set(),waitMove=true,shake=0,combo=0,comboTime=0,immune=0,dash=0,cool=0,enemyTimer=0,meteorTimer=0,regen=0;
let camera={x:.5,y:.5,stage:0,radius:.2,tilt:0,spin:0,light:2.86,glow:.56,rings:.5};
let touring=false,tourTime=0,lastTour=-1,showUI=true;
const fingers=new Map();
let worldStage=4,autoSpin=true,forgeOpen=true,water=.5,bio=1,tool='rotate',collapse=-1,noticeTime=0,toastTime=0,skyTime=0;
let pointer={x:.5,y:.5},scaleFX=1;
const gene=id=>run.genes.includes(id),maxHP=()=>gene(2)?5:3;
function resize(){
  const ow=W||innerWidth,oh=H||innerHeight;
  W=innerWidth;H=innerHeight;S=Math.min(W,H);D=clamp(S/820,.74,1.5);
  const px=Math.min(devicePixelRatio,cfg.quality===0?1:2,Math.sqrt(9200000/(W*H)));
  universe?.resize(W,H,cfg.quality);
  field.width=Math.round(W*px);field.height=Math.round(H*px);
  c.setTransform(px,0,0,px,0,0);
  for(const obj of [vortex,player,aim,...bolts,...orbs,...foes,...trails,...sparks,...waves,...labels,...loops.flatMap(l=>l.path)]){
    if(obj){obj.x*=W/ow;obj.y*=H/oh}
  }
  if(player)Flight.resize(player,W/ow,H/oh);
  if(ow!==W||oh!==H){meteors=[];held=null;fingers.clear();arcs=[]}
  scaleFX=[.45,.75,1][cfg.quality];
  stars=Array.from({length:Math.floor(clamp(W*H/3300,130,860)*scaleFX)},()=>({x:random(),y:random(),r:rand(.35,1.65),z:random(),phase:random()*TAU}));
}
function btn(a,label,ico='',kind='',end=false){
  return `<button class="${kind}" data-a="${a}">${ico?icon(ico):''}${label}${end?'<span class="tail">'+icon('arrow')+'</span>':''}</button>`;
}
function round(a,label,ico,kind=''){
  return `<button class="circle ${kind}" data-a="${a}" aria-label="${label}" title="${label}">${icon(ico)}</button>`;
}
const settingsBtn=()=>btn('settings','Settings','settings');
const helpBtn=()=>btn('help','How to play','book');
const fsBtn=()=>round('fullscreen','Full screen',document.fullscreenElement?'shrink':'full');
let forgeLive=false,freshStart=false;
function home(){
  if(touring)stopTour();
  saveForge();
  document.body.className='';fingers.clear();
  if(!forgeLive){
    universe?.reset('menu');
    loadForge();
  }else if(universe){
    if(universe.target!==3)universe.focus(3);
    universe.goal=.349;
  }
  mode='menu';hiddenUI=false;modal='';keys.clear();held=null;
  panel('');$('hud').hidden=true;
  noticeTime=0;$('notice').style.opacity=0;
  player=null;
  menu();
}
function menu(){
  const el=$('menu');
  el.dir='ltr';el.lang='en';
  el.hidden=$('tools').hidden=$('foot').hidden=hiddenUI;
  $('tools').innerHTML=round('mute',cfg.mute?'Enable sound':'Mute',cfg.mute?'mute':'sound')+fsBtn();
  $('actions').innerHTML=(checkpoint?btn('resume','Continue','play','primary',true)+btn('new','New universe','plus'):btn('new','New universe','play','primary',true))+btn('explore','World Forge','globe')+helpBtn()+settingsBtn();
  $('foot').innerHTML='<button data-a="track" title="'+'Next track'+'"><span class="eq '+(cfg.mute?'quiet':'')+'">'+[35,73,100,58,81,40].map((h,i)=>'<i style="--h:'+h+'%;--d:-'+i*.25+'s"></i>').join('')+'</span>'+Sound.title()+icon('next')+'</button>'+round('hide','Hide interface','eye');
  $('foot').innerHTML+='<span class="release">v'+ASTRA_VERSION.split('-')[0]+' <b>Beta</b></span>';
}
function toast(text,duration=2.2){
  $('toast').textContent=text;$('toast').style.opacity=1;toastTime=duration;
}
function announce(title,sub,dur=2.2){
  $('notice').innerHTML='<b>'+sub+'</b>'+title;
  $('notice').lang='en';noticeTime=dur;$('notice').style.opacity=1;
}
function panel(id){
  modal=id;keys.clear();held=aim=null;
  const layer=$('layer');
  layer.hidden=!id;
  for(const el of ['tools','menu','foot','hud'])$(el).inert=!!id;
  if(!id)return;
  $('notice').style.opacity=0;noticeTime=0;
  const close=round('back','Back','close','close');
  const head=(top,title)=>'<div class="kicker">'+top+'</div><h2>'+title+'</h2>';
  const back=btn('back','Back','','minor');
  const homeBtn=btn('home','Main menu','','minor');
  const row=(label,content)=>'<label class="row">'+label+content+'</label>';
  const help=(i,title,desc)=>'<div class="guide">'+icon(i)+'<p><b>'+title+'</b>'+desc+'</p></div>';
  const toggle=b=>b?'On':'Off';
  let content='';
  switch(id){
    case 'settings':
      content=close+head('ASTRA','Settings')+

        row('Flight assist',btn('assist',toggle(cfg.assist)))+
        row('Graphics',btn('quality',['Eco','High','Ultra'][cfg.quality]))+
        row('Show FPS',btn('telemetry',toggle(cfg.telemetry)))+
        row('Motion effects',btn('motion',toggle(cfg.motion)))+
        row('Audio',btn('mute',toggle(!cfg.mute)))+
        row('Volume','<input id="volume" type="range" min="0" max="100" value="'+Math.round(cfg.volume*100)+'">')+
        row('Full screen',fsBtn())+btn('resetAll','Reset everything','','minor')+back;
      break;
    case 'resetAll':
      content=head('ASTRA','Reset everything?')+
        '<p>This permanently clears your world, impact history, checkpoint, unlocked powers, best score and settings on this device.</p>'+
        btn('back','Cancel','','minor')+btn('eraseAstra','Erase all Astra data','','minor');
      break;
    case 'help':
      content=close+head('ASTRA','How to play')+
        help('mouse','Steer','Move your mouse, drag a finger or use WASD. Follow blue sparks and the brighter golden ones.')+
        help('burst','Pulse','Click or press Space for a curved burst. With Flight Assist on, four pulses can fill an era. Wisps collect light and block damage.')+
        help('loop','Weave a loop','Cross your own trail to harvest everything inside. Trap hunters and the World Eater for bonus damage.')+
        help('atom','Evolve','Gain a power and pick a mutation each era. Turn off Flight Assist for a survival run. Press Esc to pause.')+
        help('orbit','Explore','Scroll or pinch to change altitude. In World Forge, use 1–4 to travel, T for a tour and H to hide controls.')+back;
      break;
    case 'confirm':
      content=head('ASTRA','A new universe?')+'<p>'+'This replaces your current checkpoint. Your best score and discovered world stay safe.'+'</p>'+btn('start','Begin again','play','primary')+back;
      break;
    case 'pause':
      content=head('ASTRA','Paused')+btn('back','Resume','play','primary')+helpBtn()+settingsBtn()+homeBtn+'<p>'+'Returning to the menu saves the start of this era.'+'</p>';
      break;
    case 'choice':
      content=head('Era complete'+'  /  0'+(run.stage+1),'Choose a mutation')+
        '<p>Next era · '+eras[run.stage+1][0]+'</p>'+
        '<div class="gift">'+icon(Flight.powers[run.stage+1][2])+'<span><b>'+Flight.powers[run.stage+1][0]+' unlocked</b><br>'+Flight.powers[run.stage+1][1]+'</span></div>'+
        genes[run.stage].map(([i,n,d,f,g],j)=>btn('gene'+j,'<span><b>'+n+'</b><small>'+d+'</small></span>',i,'option')).join('');
      break;
    case 'won':case 'lost':{
      const won=id==='won';
      content=head('Era'+'  0'+(run.stage+1)+'  /  '+eras[run.stage][0],won?'A star awakens':'Light fades')+
        '<p>'+(won?'Your world has become conscious. Explore it, change its age and watch the cities light up at night.':'Dash through hunters or cross your trail to trap them. Retry from the start of this era.')+'</p>'+
        '<div class="results">'+[['Score',run.score],['Loops',run.loops],['Best',best]].map(([k,v])=>'<div><span class="stat">'+k+'</span>'+v.toLocaleString('en-US')+'</div>').join('')+'</div>'+
        (won?btn('explore','Explore world','globe','primary'):btn('resume','Retry era','play','primary'))+homeBtn;
      break;
    }
  }
  layer.className=['choice','won','lost'].includes(id)?'wide':'';
  layer.innerHTML='<div class="card" lang="'+'en'+'" dir="'+'ltr'+'">'+content+'</div>';
}
function back(){
  if(['choice','lost','won'].includes(modal))return;
  if(modal){panel(mode==='run'&&modal!=='pause'?'pause':'');return}
  if(mode==='run')panel('pause');
  if(mode==='explore'){if(!showUI){showUI=true;explorerHUD()}else home()}
  if(mode==='menu'&&hiddenUI){hiddenUI=false;menu()}
}
function resetAstra(){
  if(modal!=='resetAll')return;
  // Block pagehide, visibility and frame autosaves before removing the keys.
  const previous=freshStart;
  freshStart=true;
  try{
    for(const key of ['forge','run','world','best','prefs','meteorTried'])
      localStorage.removeItem('astra.v1.'+key);
  }catch{
    freshStart=previous;
    toast('Could not clear local storage.');return;
  }
  checkpoint=unlocked=null;best=0;meteorTried=false;
  forgeLive=touring=false;showUI=true;
  collapse=-1;shake=age=0;held=aim=player=null;keys.clear();fingers.clear();
  orbs=[];foes=[];trails=[];sparks=[];waves=[];labels=[];loops=[];meteors=[];
  bolts=[];wisps=[];arcs=[];vortex=null;
  Object.assign(cfg,{quality:2,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,
    volume:.48,mute:false,assist:true,telemetry:false});
  home();
  if(universe)universe.showers.delay=25;
  resize();
  Sound.set(cfg.volume,cfg.mute);
  toast('Astra reset. Your new world is ready.');
}
function action(a){
  if(a==='resetAll'){panel('resetAll');return}
  if(a==='eraseAstra'){resetAstra();return}
  Sound.start();Sound.fx('tap');
  switch(a){
    case 'rebuild':
      if(universe?.showers.core!==0)return;
      stopTour();held=null;collapse=-1;
      universe.reset('explore');
      universe.showers.reset();universe.approach?.impacts.restore([]);
      universe.showers.delay=25;
      run.seed=rand(1,50);water=.5;worldStage=4;bio=1;autoSpin=true;
      saveForge();explorerHUD();toast('A new Astra has formed.');return;
    case 'fullscreen':
      (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('Full screen unavailable'));return;
    case 'hide':hiddenUI=true;menu();return;
    case 'track':if(cfg.mute){cfg.mute=false;pref()}Sound.change();menu();return;

    case 'mute':cfg.mute=!cfg.mute;break;
    case 'assist':cfg.assist=!cfg.assist;pending=0;break;
    case 'telemetry':cfg.telemetry=!cfg.telemetry;frameCount=0;mark=performance.now();$('fps').textContent='Sampling…';break;
    case 'quality':cfg.quality=(cfg.quality+1)%3;resize();break;
    case 'motion':cfg.motion=!cfg.motion;break;
    case 'settings':case 'help':case 'pause':panel(a);return;
    case 'back':back();return;
    case 'home':home();return;
    case 'new':if(checkpoint){panel('confirm');return} // fall through
    case 'start':begin();return;
    case 'resume':begin(checkpoint);return;
    case 'gene0':case 'gene1':
      run.genes.push(run.stage*2+Number(a.slice(-1)));run.stage++;Sound.fx('chime');begin(run);return;
    case 'dash':doDash();return;
    case 'explore':explore();return;
    case 'forge':forgeOpen=!forgeOpen;explorerHUD();return;
    case 'lastImpact':{
      const n=universe?.showers.lastImpact;
      if(!n)return;
      stopTour();autoSpin=false;
      universe.focus(3);universe.navigate(.34);
      universe.yaw=-Math.atan2(n.x,n.z);universe.tilt=Math.asin(clamp(n.y,-1,1));
      universe.panX=universe.panY=0;
      saveForge();explorerHUD();return;
    }
    case 'impact':
      if(universe?.showers.core===0){toast('Wait for a new world to form or choose Rebuild now.');return}
      stopTour();
      tool=tool==='rotate'?'impact':'rotate';
      if(tool==='impact'){
        if(universe?.target!==3||(universe?.zoom>.53&&universe?.zoom<.81)||universe?.zoom<.19){
          universe?.focus(3);universe?.navigate(.34);
        }
        if(worldStage<1)worldStage=1;
        toast(universe?.zoom>=.81?'Click a building or street to strike it.':'Click anywhere on Astra to send a meteor there.',4);
      }
      explorerHUD();return;
    case 'collapse':
      if(universe?.showers.core===0){action('rebuild');return}
      stopTour();
      if(collapse<0){
        universe?.focus(3);universe?.navigate(.34);
        collapse=0;Sound.fx('boom');
      }
      return;
    case 'spin':autoSpin=!autoSpin;saveForge();explorerHUD();return;
    case 'sun':if(universe)universe.sunGoal+=Math.PI/2;saveForge();return;
    case 'tour':if(touring)stopTour();else startTour();return;
    case 'ui':showUI=!showUI;explorerHUD();return;
    case 'far':zoomBy(-.069);return;
    case 'near':zoomBy(.069);return;
    default:
      if(a.startsWith('goto-'))fly(+a.slice(5));
      if(a.startsWith('body-'))selectBody(+a.slice(5));
      return;
  }
  pref();if(mode==='menu')menu();else if(mode==='run')hud();
  if(modal)panel(modal);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(b){b.blur();action(b.dataset.a)}
  else if(e.target===$('layer'))back();
});
document.addEventListener('input',e=>{const el=e.target;
  if(el.id==='age'){
    worldStage=Number(el.value);
    if(universe)universe.showers.cooling=false;
  }
  if(el.id==='water')water=el.value/100;
  if(el.id==='bio')bio=el.value/100;
  if(mode==='explore'&&$('ageName')&&universe?.showers.core!==0){$('ageName').textContent=eras[Math.round(worldStage)][0];saveForge()}
  if(e.target.id==='volume'){cfg.volume=e.target.value/100;pref()}});
document.addEventListener('fullscreenchange',()=>{if(mode==='menu')menu();if(mode==='explore')explorerHUD();if(modal)panel(modal)});
window.addEventListener('resize',resize);


function hud(){
  $('hud').lang='en';$('hud').className=vortex?'boss':'';
  $('hud').hidden=false;
  $('hud').innerHTML=`<div class="vitals">${round('pause','Pause','pause')}<div class="hp" id="hp"></div></div>
  <div class="era"><div id="eraTitle" class="stat">${'ERA'} 0${run.stage+1}  ·  ${eras[run.stage][0]}</div><div class="bar"><i id="progress"></i></div><div class="badge" id="count"></div></div>
  <div class="score"><div id="points"></div><div class="stat" id="combo"></div></div>
  <div class="ability-set">
    <div class="ability-icons">${Flight.powers.slice(0,run.stage+1).map(([title,desc,i])=>'<span title="'+title+' · '+desc+'">'+icon(i)+'</span>').join('')}</div>
    <div class="stat">${cfg.assist?'Assist on':'Survival'}</div>
  </div>
  <div id="hint"></div>
  <button data-a="dash" id="dash" class="dash" title="${'Dash · Space'}"></button>`;
  updateHUD();
}
function updateHUD(){
  if(mode!=='run')return;
  const goal=targetEnergy();
  const set=(id,v)=>{if($(id).dataset.last!==v){$(id).innerHTML=v;$(id).dataset.last=v}};
  set('hp',Array.from({length:maxHP()},(_,i)=>'<i class="'+(player.hp>i?'live':'')+'"></i>').join(''));
  set('points',run.score.toLocaleString('en-US'));
  set('combo',combo>1?'×'+combo+' '+'chain':'');
  set('count',Math.min(run.food,goal)+' / '+goal);
  $('progress').style.width=Math.min(100,run.food/goal*100)+'%';
  $('dash').className='dash'+(cool>0?' wait':'');
  set('dash',cool>0?Math.max(.1,cool).toFixed(1):icon('burst'));
  let hint='';
  if(waitMove&&cfg.assist)hint='Move to gather light · Click to pulse';
  else if(waitMove)hint='Move your mouse or drag to gather light';
  else if(pending&&cfg.assist)hint=pending+' pulse'+(pending>1?'s':'')+' queued';
  else if(cfg.assist&&gameTime<6)hint='Your wisps gather light · Scroll to zoom';
  else if(gameTime<7)hint='Click or Space to dash through red hunters';
  else if(gameTime<15&&!run.loops)hint='Cross your trail to capture everything inside a loop';
  if(vortex){
    set('eraTitle','World eater');
    set('count',vortex.hp+' / 6');
    $('progress').style.width=vortex.hp/6*100+'%';
    hint=cfg.assist?'Click to fire a supernova':'Loop around the black hole or dash through its core';
  }
  set('hint',hint);
}
function showField(){
  forgeLive=false;
  universe?.reset('run');fingers.clear();touring=false;showUI=true;
  document.body.className='playing';
  $('menu').hidden=$('tools').hidden=$('foot').hidden=true;
  panel('');noticeTime=0;
  $('notice').style.opacity=0;
  orbs=[];foes=[];trails=[];sparks=[];waves=[];labels=[];loops=[];meteors=[];
  shake=combo=comboTime=immune=dash=cool=gameTime=age=0;
  vortex=null;bolts=[];guardian=1.6;barrier=0;pending=0;pulses=0;helperBeat=0;arcs=[];wisps=[];
}
function begin(data){
  freshStart=false;
  saveForge();
  run=data?structuredClone(data):{stage:0,score:0,seed:rand(1,50),loops:0,genes:[]};
  run.food=0;
  checkpoint=structuredClone(run);save('run',checkpoint);
  showField();
  if(universe){
    universe.goal=universe.zoom=run.stage===0?.293:.327;
    if(run.stage===0)universe.look=0;
  }
  player=Flight.create(W/2,H/2,maxHP());
  const count=1+Math.floor(run.stage/2)+Number(gene(2));
  wisps=Array.from({length:count},(_,i)=>({x:W/2+Math.cos(i*TAU/count)*83*D,y:H/2+Math.sin(i*TAU/count)*62*D,seed:i*TAU/count,phase:0}));
  waitMove=true;regen=10;enemyTimer=3;meteorTimer=6;
  camera.light=2.86;camera.tilt=0;camera.spin=0;
  for(let i=0;i<14;i++)spawnOrb();
  if(!data){
    mode='birth';$('hud').hidden=true;
    camera.stage=0;camera.radius=.001;camera.glow=0;camera.x=camera.y=.5;
    Sound.fx('boom');shock(player,Math.hypot(W,H)*.8,'#8aeaff',2);
    scatter(player,'#99eaff',420,S*.94,2.25);
    scatter(player,'#ffb876',160,S*.56,2.1);
  }else{
    if(data.stage===0)camera.stage=0;
    if(mode==='end'){
      scatter(player,'#bbdaff',138,S*.44,1.06);
      shock(player,S*.49,'#8fbfff',1.15);
    }
    launch();
  }
}
function launch(){
  mode='run';age=0;hud();
  announce(eras[run.stage][0],'Era 0'+(run.stage+1)+'  ·  '+Flight.powers[run.stage][0]);
}
function finish(win){
  mode='end';age=0;
  $('hud').hidden=true;
  if(run.score>best){best=run.score;save('best',best)}
  if(win){
    if(run.stage===4){
      unlocked=structuredClone(run);save('world',unlocked);
      checkpoint=null;save('run',null);panel('won');
    }else panel('choice')
    Sound.fx('chime');shock(player,S,'#6bffff',1.3);
  }else{panel('lost');Sound.fx('boom')}
  scatter(player,win?'#97ffff':'#ff4b67',130,S*.5,1);
}
let savedRevision=-1,forgeClock=0;
function saveForge(){
  if(freshStart||!forgeLive||!universe||touring)return;
  const {showers,yaw,tilt,sunGoal}=universe;
  const state={seed:run.seed,genes:run.genes,origin:unlocked?.seed??null,
    water,bio,worldStage,autoSpin,yaw,tilt,sunGoal,damage:showers.snapshot(),
    cityHits:universe.approach?.impacts.damage.hits};
  try{
    localStorage.setItem('astra.v1.forge',JSON.stringify(state));
    savedRevision=showers.revision;
  }catch{
    savedRevision=showers.revision;
    toast('World changes could not be saved. Check browser storage.',5);
  }
  forgeClock=0;
}
window.addEventListener('pagehide',saveForge);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveForge()});
function loadForge(){
  run=structuredClone(unlocked)||{seed:rand(1,50),genes:[0]};
  water=gene(2)?.61:.5;bio=1;tool='rotate';forgeOpen=W>=900&&H>570;collapse=-1;
  worldStage=4;autoSpin=true;
  const s=load('forge',null);
  if(universe&&s?.origin===(unlocked?.seed??null)&&Array.isArray(s.genes)&&
     [s.seed,s.water,s.bio,s.worldStage,s.yaw,s.tilt,s.sunGoal].every(Number.isFinite)){
    run.seed=s.seed;run.genes=s.genes;
    water=clamp(s.water,0,1);bio=clamp(s.bio,0,1);worldStage=clamp(s.worldStage,0,4);
    autoSpin=!!s.autoSpin;
    universe.yaw=s.yaw;universe.tilt=s.tilt;universe.sunGoal=universe.solarAngle=s.sunGoal;
    universe.showers.restore(s.damage);
    universe.approach?.impacts.restore(s.cityHits);
  }
  forgeLive=true;
  savedRevision=universe?.showers.revision??-1;
}
function explore(){
  freshStart=false;
  if(!forgeLive){showField();loadForge()}
  mode='explore';hiddenUI=false;showUI=true;fingers.clear();
  document.body.className='playing';
  $('menu').hidden=$('tools').hidden=$('foot').hidden=true;
  panel('');forgeOpen=universe?.showers.core!==0&&W>=900&&H>570;
  if(universe)universe.goal=universe.showers.core===0 ? .245 : .34;
  saveForge();explorerHUD();
  if(!meteorTried&&universe?.showers.core!==0)toast('Drag to rotate. Click Astra to launch a meteor.',6);
}
let meteorTried=load('meteorTried',false);
const stops=World.views?.map(v=>v[1])||[0,.34,.635,.958];
function stopTour(){
  if(!touring)return;
  touring=false;
  const prev=load('forge',null);
  if(prev&&mode==='explore'){
    water=prev.water;bio=prev.bio;worldStage=prev.worldStage;autoSpin=prev.autoSpin;
    universe.sunGoal=prev.sunGoal;
  }
  if(mode==='explore')explorerHUD();
}
function startTour(){
  if(universe?.showers.core===0)return;
  if(!universe)return;
  saveForge();
  touring=true;tourTime=0;lastTour=-1;collapse=-1;forgeOpen=false;
  tool='rotate';autoSpin=true;worldStage=4;bio=1;water=.49;
  universe.reset('explore');
  universe.goal=0;
  explorerHUD();
}
function fly(i){
  stopTour();tool='rotate';
  if(!universe)return;
  if(i>=2&&universe.showers.core===0){toast('Wait for a new world to form or choose Rebuild now.');return}
  if(i===1&&universe.showers.core===0){
    universe.focus(3);universe.navigate(.245);explorerHUD();return;
  }
  if(i===0)forgeOpen=false;
  if(i>=2){
    if(i===3){universe.azimuth=0;toast('Click a building or street to strike it. Drag to look around.',4)}
    if(W<1040)forgeOpen=false;
    universe.focus(3);
  }
  universe.navigate(stops[i]);explorerHUD();
}
function zoomBy(ds){
  stopTour();
  if(!universe)return;
  let z=clamp(universe.goal+ds,0,1);
  if(mode==='explore'&&universe.target!==3&&z>.405){
    z=.405;
    if(toastTime<=0&&universe.showers.core!==0)toast('Choose Clouds or City to descend on Astra');
  }
  if(mode==='explore'&&forgeOpen&&(z<.2||z>.49)){forgeOpen=false;explorerHUD()}
  universe.navigate(z);
}
function selectBody(index){
  if(!universe)return;
  stopTour();tool='rotate';universe.focus(index);explorerHUD();
}
function tickTour(dt){
  const u=universe;
  tourTime+=dt;
  const t=tourTime;
  const actions=[
    [0,0],[4,.34],[11,.545],[14,.64],[18,.81],[22,.958],[28,1],[34,.34],[39,0]
  ];
  for(const [i,[at,z]] of actions.entries()){
    if(t>=at&&i>lastTour){
      u.navigate(z);lastTour=i;
      if(i===6)u.sunGoal=-.53;
      if(i===7)u.sunGoal=0;
    }
  }
  if(t>=6.1&&t-dt<6.1)u.showers.automatic(false);
  if(t>=8.25&&t-dt<8.25)u.showers.automatic(true);
  if(t>18&&t<34)u.azimuth=.28*Math.sin((t-18)*.31);
  if(t>43){u.goal=.34;u.azimuth=0;stopTour()}
}
function explorerHUD(){
  const el=$('hud');
  el.hidden=false;el.className='exploring';
  const range=(id,title,min,max,step,val)=>`<label>${title}<input type="range" min="${min}" max="${max}" step="${step}" id="${id}" value="${val}"></label>`;
  const broken=universe?.showers.core===0;
  const bar=stops.slice(0,broken?2:4).map((v,i)=>btn('goto-'+i,['System',broken?'Debris':'Orbit','Clouds','City'][i],['atom','orbit','cloud','city'][i],'stop')).join('');
  const labels=universe?World.worlds.map((v,i)=>btn('body-'+i,broken&&i===3?'Debris':v.name,'','body-name')).join(''):'';
  const tools=`<div class="forge-tools">
    ${broken?btn('rebuild','Rebuild now','atom','pill'):''}
    ${broken?'':btn('tour',touring?'Stop tour':'Take a tour',touring?'pause':'play',touring?'active pill':'pill')}
    ${round('ui','Hide controls · H','eye')}
    ${fsBtn()}
  </div>`;
  if(!showUI){el.innerHTML='<div class="restore">'+round('ui','Show controls · H','eye')+'</div>';return}
  el.innerHTML=`
    <div class="vitals">
      ${round('home','Main menu','close')}
      ${broken?'':round('forge','World Forge','sliders',forgeOpen?'selected':'')}
      <div class="heading"><span class="stat" id="ageName">${broken?'Accretion':eras[Math.round(worldStage)][0]}</span><strong id="lensName"></strong><span class="stat" id="coreState"></span></div>
    </div>
    ${tools}
    <div id="labels" hidden>${labels}</div>
    ${forgeOpen&&!broken?`<div class="forge">
      <h3>World Forge</h3>
      ${range('age','Time',0,4,.01,worldStage)}
      ${range('water','<span>Water supply <span id="oceanState" style="float:right;color:#90e4ff"></span></span>',0,100,1,water*100)}
      ${range('bio','Civilization',0,100,1,bio*100)}
      ${btn('collapse','Big crunch','atom','minor')}
      <small>Collapse this world to birth another.</small>
      ${btn('resetAll','Reset everything','','minor')}
    </div>`:''}
    <div class="forge-bottom">
      <div class="powers">
        ${broken?`<div class="assembly"><span id="massReadout"></span><div><i id="massLine"></i></div></div>`:`
        <button class="pill ${tool==='impact'?'active':!meteorTried?'meteor-guide':''}" data-a="impact"
          aria-pressed="${tool==='impact'}" title="Click the planet or a city block to launch a meteor.">
          ${icon('bolt')}Meteor
        </button>
        ${round('sun','Change light','sun')}
        ${round('spin','Toggle rotation','globe',autoSpin?'selected':'')}
        <button class="circle" id="lastImpact" data-a="lastImpact" title="Last impact" aria-label="Last impact" hidden>${icon('orbit')}</button>`}
      </div>
      <div class="stops">${round('far','Zoom out','minus')}${bar}${round('near','Zoom in','plus')}</div>
      <div class="controls-note" id="exploreHint"></div>
    </div>
  `;
  updateForge();
}
function updateForge(){
  if(!showUI||!universe||mode!=='explore')return;
  const u=universe,z=u.zoom,labels=$('labels'),el=$('lensName');
  if(forgeOpen&&u.showers.waterCycle){
    const state=$('oceanState'),sea=u.showers.waterCycle.sea;
    const label=worldStage<2?'':sea<.005?'Arid':'Sea '+Math.round(100*sea)+'%';
    if(state&&state.textContent!==label)state.textContent=label;
  }
  const core=u.showers.core??1;
  const sim=u.showers.remnants?.sim;
  const coreLabel=u.target!==3?'':sim?sim.bodies.length+' fragments · '+sim.contacts+' collisions':core<1?'Core '+Math.ceil(core*100)+'%':'';
  if(sim){
    const label=sim.settled>0?'New core stabilizing':'Largest body · '+Math.floor(sim.fraction*100)+'% mass';
    if($('massReadout').textContent!==label)$('massReadout').textContent=label;
    $('massLine').style.transform='scaleX('+sim.progress+')';
  }
  if($('coreState').textContent!==coreLabel)$('coreState').textContent=coreLabel;
  if($('lastImpact'))$('lastImpact').hidden=!u.showers.lastImpact||core===0;
  const name=sim&&u.target===3&&z>.126?(sim.settled>0?'Planet forming':'Debris field'):u.viewName;
  if(el.textContent!==name)el.textContent=name;
  const bodies=u.screenLabels(W,H);
  labels.hidden=!bodies.length;
  if(bodies.length){
    const used=[];
    for(const {x,y,r,i,valid} of bodies){
      const node=labels.children[i];
      const dx=clamp(x,40,W-40),dy=y+r+13;
      node.style.transform=`translate3d(${dx}px,${dy}px,0) translateX(-50%)`;
      node.hidden=!valid||x<0||x>W||y<0||y>H-62||used.some(p=>Math.abs(p.x-dx)<80&&Math.abs(p.y-dy)<26);
      if(!node.hidden)used.push({x:dx,y:dy});
    }
  }
  const nearest=z<.159?0:z<.525?1:z<.81?2:3;
  for(const [i,el] of [...$('hud').querySelectorAll('.stop')].entries()){
    el.classList.toggle('active',nearest===i);
  }
  const hint=core===0&&u.target===3?'Drag to orbit · Scroll to zoom':touring?'Tour in progress':z<.15?'Select a world':universe?.target===3&&(z<=.56||z>=.81)?`Click to strike · Hold ${Flight.chargeDelay/1000}s to charge`:z>.62?'Drag to orbit · Shift to pan':'Drag to rotate · Scroll to zoom';
  if($('exploreHint').textContent!==hint)$('exploreHint').textContent=hint;
}
function drawCharge({x,y},ms){
  if(ms<=Flight.chargeDelay)return;
  const {progress:p,scale}=Flight.meteorCharge(ms);
  const t=cfg.motion?ms*.001:0;
  const w=Math.min(340,W-48),end=w*p,hue=188-170*p;
  const ink='hsl('+hue+' 100% 65%)';
  const line=(a,b,d,e,color,width=1)=>{
    c.beginPath();c.moveTo(a,b);c.lineTo(d,e);
    c.lineWidth=width;c.strokeStyle=color;c.stroke();
  };
  c.save();
  c.globalAlpha=Math.min(1,(ms-Flight.chargeDelay)/110);
  // Leave the target unobstructed even when the rail slides away from an edge.
  c.translate(x,y);
  for(const side of [-1,1]){
    line(side*8,0,side*16,0,ink,1.5);
    line(0,side*8,0,side*16,ink,1.5);
  }
  const left=clamp(x-w/2,24,W-w-24);
  c.translate(left-x,(y>158?-86:92));
  c.beginPath();
  c.moveTo(-14,-34);c.lineTo(w+2,-34);c.lineTo(w+14,-22);
  c.lineTo(w+14,32);c.lineTo(-2,32);c.lineTo(-14,20);c.closePath();
  c.fillStyle='rgba(2,9,23,.91)';c.fill();
  c.strokeStyle='#89cfff63';c.lineWidth=1;c.stroke();
  line(-14,-34,26,-34,ink,2);
  line(w-26,32,w+14,32,ink,2);
  c.textBaseline='middle';c.textAlign='left';
  c.font='bold 12px monospace';c.fillStyle=ink;
  c.fillText(p===1?'OVERDRIVE':'METEOR CHARGE',0,-17);
  c.textAlign='right';c.fillStyle='white';
  c.font='bold 15px monospace';c.fillText(Math.max(1,Math.floor(p*100))+'%',w,-17);
  c.fillStyle='#1c3449';c.fillRect(0,-5,w,10);
  const beam=c.createLinearGradient(0,0,w,0);
  beam.addColorStop(0,'#2474ff');beam.addColorStop(.32,'#48eeff');
  beam.addColorStop(.68,'#b593ff');beam.addColorStop(.88,'#ff6836');beam.addColorStop(1,'#ffca65');
  c.shadowColor=ink;c.shadowBlur=13;c.fillStyle=beam;c.fillRect(0,-5,end,10);
  c.shadowBlur=0;
  for(let i=1;i<30;i++){
    const a=i*w/30;
    line(a-1,5,a+1,-5,'#02112699',1.5);
    if(i%5===0)line(a,7,a,10,'#a7daf9aa');
  }
  c.save();c.globalCompositeOperation='lighter';
  c.shadowColor=ink;c.shadowBlur=7;
  for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(0,0);
    for(let i=1;i<56;i++){
      const f=i/56;
      c.lineTo(f*end,Math.sin(f*3.14)*Math.sin(i*23+t*14+j*3)*(2+4*p)*Math.cos(i*4-t*7));
    }
    c.lineTo(end,0);c.strokeStyle=j?ink:'#ffffffcf';c.lineWidth=1;c.stroke();
  }
  for(let i=0;i<26;i++){
    const f=(i*.618+t*(1.3+i%4*.2))%1;
    const a=end-f*Math.min(end,35+i*4),b=f*Math.sin(i*7)*(9+p*9);
    c.globalAlpha=(1-f)*Math.min(1,p*10);
    line(a,b,a+5*(1-f),b*.85,ink,1.4);
  }
  c.restore();
  c.shadowColor=ink;c.shadowBlur=12;
  line(end,-9,end,9,'white',3);
  line(Math.max(0,end-19),0,end+7,0,'#ffffffd9',1);
  c.shadowBlur=0;c.font='bold 11px monospace';
  c.fillText(scale.toFixed(2)+'×',w,20);
  c.textAlign='left';c.fillStyle=p===1?ink:'#bcd9ee';
  c.fillText(p===1?'MAX  /  RELEASE TO FIRE':'RELEASE TO FIRE',0,20);
  c.textAlign='center';c.fillStyle='white';
  c.fillText(Math.min(10,ms/1000).toFixed(1)+'s',w*.61,20);
  c.restore();
}
function strike(x,y,scale=1){
  if(universe?.target===3&&universe.zoom>=.81){
    universe.cityStrike(x,y,W,H,scale);Sound.fx('pass');return;
  }
  if(!universe||universe.target!==3||worldStage<.7||universe.zoom>.56)return toast('Select Astra in orbit first');
  const n=universe.aim(x,y,W,H);
  if(!n)return toast('Aim at the planet surface');
  universe.showers.launch(n,true,scale);Sound.fx('pass');
  autoSpin=false;
  $('hud').querySelector('[data-a="spin"]')?.classList.remove('selected');
  if(!meteorTried){meteorTried=true;save('meteorTried',true);$('hud').querySelector('.meteor-guide')?.classList.remove('meteor-guide');$('toast').style.opacity=0;toastTime=0;}

}
function moveTarget(e){
  aim={x:e.clientX,y:e.clientY};
  if(mode==='run'&&!modal)waitMove=false;
}
function fingerDistance(){
  const [a,b]=fingers.values();
  return a&&b?dist(a,b):0;
}
field.addEventListener('pointermove',e=>{
  pointer={x:e.clientX/W,y:e.clientY/H};
  if(modal)return;
  if(fingers.has(e.pointerId)){
    const before=fingerDistance();
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(fingers.size>1){
      zoomBy((fingerDistance()-before)/S*.93);held=null;return;
    }
  }
  if(mode==='run'&&(e.pointerType==='mouse'||held?.id===e.pointerId))moveTarget(e);
  if(mode==='explore'&&held?.id===e.pointerId){
    if(held.canStrike){
      if(Flight.meteorCharge(performance.now()-held.started).progress>0){
        held.x=e.clientX;held.y=e.clientY;return;
      }
      if(!e.shiftKey&&Math.hypot(e.clientX-held.x,e.clientY-held.y)<held.threshold)return;
      held.canStrike=false;
    }
    universe?.drag(e.clientX-held.x,e.clientY-held.y,e.shiftKey||held.right);
    held.x=e.clientX;held.y=e.clientY;
  }
});
field.addEventListener('contextmenu',e=>e.preventDefault());
field.addEventListener('pointerdown',e=>{
  if(modal)return;
  const enteringForge=mode==='menu';
  if(enteringForge){
    Sound.start();
    if(hiddenUI){hiddenUI=false;menu()}
    else if(universe){
      const hit=universe.showers.core===0||universe.aim(e.clientX,e.clientY,W,H);
      if(hit){
        const {yaw,tilt}=universe;
        explore();
        universe.yaw=yaw;universe.tilt=tilt;autoSpin=false;
        explorerHUD();
      }
      else scatter({x:e.clientX,y:e.clientY},'#99eeff',25,95,.6);
    }
    if(mode!=='explore')return;
  }
  if(!['run','explore'].includes(mode))return;
  stopTour();
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});field.setPointerCapture(e.pointerId);
  if(fingers.size>1){held=null;return}
  if(mode==='explore'){
    if(universe?.zoom<.15){
      const hit=universe.screenLabels(W,H).find(p=>Math.hypot(e.clientX-p.x,e.clientY-p.y)<p.r+12);
      if(hit){selectBody(hit.i);return}
    }
  }
  held={id:e.pointerId,x:e.clientX,y:e.clientY,right:e.button===2};
  if(universe?.showers.core!==0&&!enteringForge&&mode==='explore'&&e.button===0&&!e.shiftKey&&collapse<0&&universe?.target===3&&
    universe.zoom>=.15&&(universe.zoom<=.56||universe.zoom>=.81)&&worldStage>=.7){
    held.canStrike=true;
    held.started=performance.now();
    held.city=universe.zoom>=.81;
    held.threshold=e.pointerType==='touch'?10:5;
  }
  if(mode==='run'){
    moveTarget(e);
    if(e.pointerType==='mouse')doDash();
  }
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])field.addEventListener(ev,e=>{
  fingers.delete(e.pointerId);
  if(held?.id!==e.pointerId)return;
  const press=held;
  held=null;
  if(!press.canStrike)return;
  const charge=Flight.meteorCharge(performance.now()-press.started);
  if(ev==='pointerup'&&mode==='explore'&&!modal&&!e.shiftKey&&collapse<0&&
    (charge.progress>0||Math.hypot(e.clientX-press.x,e.clientY-press.y)<press.threshold))
    strike(e.clientX,e.clientY,charge.scale);
});
window.addEventListener('blur',()=>{held=null;fingers.clear()});
field.addEventListener('wheel',e=>{
  if(held?.canStrike)held.canStrike=false;
  if(modal||!['explore','run','menu'].includes(mode))return;
  e.preventDefault();
  if(mode==='menu')explore();
  zoomBy(-clamp(e.deltaY*(e.deltaMode===1?19:e.deltaMode===2?320:1),-160,160)*.00052);
},{passive:false});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!e.repeat){back();return}
  if(e.target.matches('input,button')||modal)return;
  if(['run','explore'].includes(mode)){
    if(['Equal','NumpadAdd','Minus','NumpadSubtract'].includes(e.code)){
      zoomBy(e.code==='Equal'||e.code==='NumpadAdd'?.055:-.055);return;
    }
    if(mode==='explore'){
      if(e.code==='KeyH')action('ui');
      if(e.code==='KeyT')action('tour');
      if(['Digit1','Digit2','Digit3','Digit4'].includes(e.code))fly(Number(e.code.slice(-1))-1);
      return;
    }
  }
  if(mode==='menu'&&e.code==='Enter'){action(checkpoint?'resume':'new');return}
  if(mode==='birth'&&e.code==='Space'){age=3;return}
  if(mode!=='run')return;
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)doDash()}
  if(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowRight','ArrowLeft','ArrowDown'].includes(e.code)){
    e.preventDefault();keys.add(e.code);aim=null;waitMove=false;
  }
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{if(mode==='run'&&!modal)panel('pause')});
function direction(){
  const key=(a,b)=>+(keys.has('Key'+a)||keys.has('Arrow'+b));
  const x=key('D','Right')-key('A','Left'),y=key('S','Down')-key('W','Up');
  if(x||y)return {x,y,len:Infinity};
  return aim?{x:aim.x-player.x,y:aim.y-player.y,len:dist(player,aim)}:{x:0,y:0,len:0};
}
function lineOfPower(from,to,col='#74eaff'){
  const path=[{x:from.x,y:from.y}];
  const dx=to.x-from.x,dy=to.y-from.y;
  const l=Math.hypot(dx,dy)||1,side=random()<.5?1:-1;
  for(let i=1;i<21;i++){
    const f=i/21;
    const w=Math.sin(f*Math.PI)*(side*l*.133+rand(-10,10)*D);
    path.push({x:from.x+f*dx-dy*w/l,y:from.y+f*dy+dx*w/l});
  }
  path.push({x:to.x,y:to.y});arcs.push({path,col,time:.36});
}
function burstWave(){
  const assisted=cfg.assist;
  const bolts=assisted?2+run.stage:run.stage>0?1+Math.floor(run.stage/2):0;
  const pool=orbs.slice();
  let source=player;
  let amount=0;
  for(let i=0;i<bolts&&pool.length;i++){
    const target=pool.sort((a,b)=>dist(a,source)-dist(b,source)).shift();
    if(!assisted&&dist(source,target)>D*(135+run.stage*22))break;
    lineOfPower(source,target,i%2?'#ffbf7b':'#68ffff');
    amount+=target.gold?(gene(5)?6:3):1;
    scatter(target,target.gold?'#ffda8a':'#7de8ff',18,124*D,.56);
    orbs.splice(orbs.indexOf(target),1);
    source=target;
  }
  amount=Math.max(Flight.pulseEnergy(run.stage,assisted),amount);
  if(amount&&!vortex)gain(source,amount);
  if(run.stage>=2){
    foes=foes.filter(f=>{
      if(dist(player,f)>(run.stage===4?334:175)*D)return true;
      lineOfPower(player,f,'#d2aaff');scatter(f,'#ec91ff',34,198*D,.63);
      gain(f,2);return false;
    });
  }
  if(vortex&&assisted){
    lineOfPower(player,vortex,'#ffa56c');
    attackVortex(2);
  }
}
function doDash(){
  if(mode!=='run'||modal)return;
  if(!vortex&&noticeTime>.27)noticeTime=.27;
  if(cool>0){if(cfg.assist)pending=Math.min(3,pending+1);return}
  waitMove=false;
  Flight.burst(player,direction(),D,gene(1),pulses++%2===0?1:-1);
  dash=.48;cool=cfg.assist?(gene(3)?.76:.94):(gene(3)?.87:1.54);
  immune=Math.max(immune,.67);
  Sound.fx('dash');shock(player,(118+run.stage*52)*D,'#aafaff',.61);
  if(run.stage>1)shock(player,(100+run.stage*31)*D,'#cc98ff',.87);
  burstWave();
}
function orbitWisps(dt){
  for(const [i,w] of wisps.entries()){
    const a=age*(i%2?1.94:-1.32)+w.seed;
    const distX=(62+11*i)*D;
    const f=1-Math.exp(-dt*6.8);
    w.x=mix(w.x,player.x+Math.cos(a)*distX,f);
    w.y=mix(w.y,player.y+Math.sin(a)*distX*.69,f);
    w.phase=a;
  }
}
function companions(dt){
  guardian-=dt;
  if(run.stage>=2&&barrier>0)barrier-=dt;
  orbitWisps(dt);
  if(!wisps.length||guardian>0)return;
  guardian=(cfg.assist?1.54:3.41)*(gene(6)?.58:1);
  const w=wisps[(helperBeat++)%wisps.length];
  const near=foes.slice().sort((a,b)=>dist(a,player)-dist(b,player))[0];
  if(vortex){
    if(cfg.assist&&helperBeat%2===0){
      lineOfPower(w,vortex,'#d8acff');attackVortex(1);
    }
  }else if(near&&run.stage>=3&&(cfg.assist||dist(near,player)<D*210)){
    lineOfPower(w,near,'#ffdda8');scatter(near,'#ff96b7',29,142*D,.7);
    foes.splice(foes.indexOf(near),1);gain(near,2);
  }else if(orbs.length){
    const item=orbs.reduce((a,b)=>dist(a,w)<dist(b,w)?a:b);
    if(cfg.assist||dist(item,w)<D*124){
      lineOfPower(w,item,'#90fbff');gain(item,item.gold?(gene(5)?6:3):1);
      orbs.splice(orbs.indexOf(item),1);
    }
  }
}
function spawnOrb(){
  const orb={phase:rand(0,TAU),gold:random()<.16};
  for(let i=0;i<20;i++){
    orb.x=rand(36,W-36);orb.y=rand(W>H?H*.15:H*.2,H*.88);
    if(dist(orb,player)>90*D&&orbs.every(o=>dist(orb,o)>54*D))break;
  }
  orbs.push(orb);
}
function spawnFoe(){
  const edge=Math.floor(random()*4);
  const foe={x:edge<2?(edge?W+22:-22):random()*W,y:edge>=2?(edge===2?H+22:-22):random()*H,phase:random()*TAU,fast:run.stage>=2&&random()<.3};
  foes.push(foe);
}
function meteor(){
  const a=rand(0,TAU);
  const dx=Math.cos(a),dy=Math.sin(a),len=Math.hypot(W,H);
  // Crossing time is measured from the warning, independent of screen size.
  meteors.push({x:player.x,y:player.y,dx,dy,len,time:-1.42});
}
function gain(o,value){
  combo=comboTime>0?Math.min(combo+1,12):1;comboTime=2.4;
  run.score+=value*10*combo;run.food+=value;
  scatter(o,value>1?'#ffd786':'#79ffff',12,86*D,.47);Sound.fx('eat',combo-1);
}
function hurt(o){
  if(immune>0)return;
  if(cfg.assist||run.stage>=2&&barrier<=0){
    if(o){o.x+=Math.cos(o.angle||0)*-130*D;o.y+=Math.sin(o.angle||0)*-130*D}
    barrier=cfg.assist?1.9:6;
    immune=1.15;shock(player,136*D,'#67ffdd',.71);Sound.fx('tap');
    if(cfg.assist)run.score=Math.max(0,run.score-10);
    return;
  }
  player.hp--;immune=1.65;combo=comboTime=0;shake=.32;
  Sound.fx('hit');scatter(player,'#ff3869',55,210*D,.72);shock(player,92*D,'#ff3677',.52);
  if(o){o.x+=Math.sign(o.x-player.x)*135*D;o.y+=Math.sign(o.y-player.y)*135*D}
}
function inside(p,path){
  let yes=false;
  for(let i=0,j=path.length-1;i<path.length;j=i++){
    const a=path[i],b=path[j];
    if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)yes=!yes;
  }
  return yes;
}
function weave(){
  const end=trails.length-1;
  for(let i=0;i<end-9;i++){
    if(dist(trails[i],player)>15*D)continue;
    const path=trails.slice(i);
    let area=0,x=0,y=0;
    for(let k=0;k<path.length;k++){
      const a=path[k],b=path[(k+1)%path.length];
      area+=a.x*b.y-a.y*b.x;x+=a.x;y+=a.y;
    }
    if(Math.abs(area)<3700*D*D)continue;
    const mid={x:x/path.length,y:y/path.length};
    const r=Math.sqrt(Math.abs(area)/(2*Math.PI));
    const caught=o=>inside(o,path)||(gene(4)&&dist(o,mid)<r+95*D);
    let total=0;
    orbs=orbs.filter(o=>{if(!caught(o))return true;total+=o.gold?(gene(5)?6:3):1;scatter(o,'#90ffff',18,120*D,.4);return false});
    foes=foes.filter(o=>{if(!caught(o))return true;total+=4;scatter(o,'#ff9999',30,180*D,.6);return false});
    loops.push({path,time:.65});trails=[];run.loops++;
    if(gene(4))shock(mid,r+95*D,'#bc9bff',.62);
    if(vortex&&caught(vortex))attackVortex(2);
    if(total){gain(mid,total+2);labels.push({...mid,text:'LOOP'+'  +'+(total+2),time:1.25})}
    break;
  }
}
function startVortex(){
  vortex={x:W/2,y:H/2,time:0,next:2.25,hp:6,stun:0};
  orbs=[];foes=[];meteors=[];trails=[];immune=2;
  player.hp=maxHP();cool=0;pending=0;dash=0;
  hud();Sound.fx('boom');shock(vortex,S*.64,'#c786ff',1.15);
  announce('World eater','Final encounter');
}
function attackVortex(power){
  if(vortex.stun>0)return;
  vortex.hp=Math.max(0,vortex.hp-power);vortex.stun=cfg.assist?.59:.83;
  run.score+=1000*power;
  Sound.fx('chime');shock(vortex,180*D,'#80eaff',.54);
  scatter(vortex,'#ffbd79',70,290*D,.7);immune=Math.max(immune,.85);
}
function stepVortex(dt){
  const v=vortex;
  const k=gene(7)?.65:1;
  v.time+=dt*k;v.stun=Math.max(0,v.stun-dt);
  v.x=W*(.5+.17*Math.sin(v.time*.65));
  v.y=H*(.5+.16*Math.sin(v.time*1.12));
  const d=dist(v,player);
  if(d<64*D&&dash>0)attackVortex(1);
  else if(d<43*D&&v.stun<=0)hurt(null);
  if(d<228*D&&d>0&&dash<=0&&v.stun<=0){
    const pull=dt*D*68*(1-d/(228*D));
    player.anchorX+=(v.x-player.x)*pull/d;player.anchorY+=(v.y-player.y)*pull/d;
  }
  if(v.time>=v.next){
    v.next+=2.55;
    const n=12-v.hp;
    for(let i=0;i<n;i++){
      const a=i*TAU/n+v.time;
      bolts.push({x:v.x,y:v.y,vx:Math.cos(a),vy:Math.sin(a)});
    }
    Sound.fx('dash');shock(v,120*D,'#ff537b',.5);
  }
  bolts=bolts.filter(b=>{
    b.x+=b.vx*155*D*dt*k;b.y+=b.vy*155*D*dt*k;
    if(dist(b,player)<18*D){hurt(null);return false}
    return b.x>-10&&b.x<W+10&&b.y>-10&&b.y<H+10;
  });
}
function step(dt){
  gameTime+=dt;dash=Math.max(0,dash-dt);immune=Math.max(0,immune-dt);cool=Math.max(0,cool-dt);
  if((comboTime-=dt)<=0)combo=0;
  if(gene(6)&&(regen-=dt)<=0){regen=10;player.hp=Math.min(maxHP(),player.hp+1)}
  if(pending&&cool<=0){pending--;doDash()}
  const x0=player.x,y0=player.y;
  Flight.advance(player,direction(),aim,dt,D,gene(1),W,H);
  while(trails.length&&gameTime-trails[0].time>2.85)trails.shift();
  const dx=player.x-x0,dy=player.y-y0,steps=Math.ceil(Math.hypot(dx,dy)/(6*D));
  for(let j=1;j<=steps;j++){
    const pt={x:x0+dx*j/steps,y:y0+dy*j/steps,time:gameTime,boost:dash>0};
    if(!trails.length||dist(pt,trails.at(-1))>3*D)trails.push(pt);
  }
  if(steps)weave();
  companions(dt);
  if(dash>0)scatter(player,'#adfaff',3,90*D,.26);
  if(vortex){
    stepVortex(dt);
    if(!vortex.hp)finish(true);
    else if(!player.hp)finish(false);
    return;
  }
  const pull=(gene(0)?119:63)*D*(cfg.assist?1.33:1);
  orbs=orbs.filter(o=>{
    const d=dist(o,player);
    if(d<21*D){gain(o,o.gold?(gene(5)?6:3):1);return false}
    if(d<pull){
      const f=Math.min(.96,dt*(3+16*(1-d/pull)));
      o.x=mix(o.x,player.x,f);o.y=mix(o.y,player.y,f);
    }else{o.x+=Math.sin(gameTime+o.phase)*dt*6;o.y+=Math.cos(gameTime+o.phase)*dt*6}
    return true;
  });
  while(orbs.length<14)spawnOrb();
  const rate=(gene(7)?.65:1)*(cfg.assist?.79:1);
  if((enemyTimer-=dt)<=0&&foes.length<(cfg.assist?3:3+run.stage)){
    spawnFoe();enemyTimer=rand(2,3.4)-run.stage*.22;
  }
  if(run.stage>=1&&(meteorTimer-=dt)<=0){
    meteor();meteorTimer=rand(4,6.5)-run.stage*.56;
  }
  foes=foes.filter(o=>{
    const d=dist(o,player);
    if(d<(dash>0?48:24)*D){
      if(dash>0){gain(o,2);scatter(o,'#ff6177',32,170*D,.65);return false}
      hurt(o);
    }
    const a=Math.atan2(player.y-o.y,player.x-o.x)+.3*Math.sin(gameTime*2+o.phase);
    o.angle=a;const s=(62+run.stage*13)*(o.fast?1.58:1)*D*dt*rate;
    o.x+=Math.cos(a)*s;o.y+=Math.sin(a)*s;
    return true;
  });
  meteors=meteors.filter(m=>{
    m.time+=dt*rate;
    const s=meteorPos(m);
    if(dist(s,player)<30*D&&m.time>-.55)hurt(null);
    return m.time<.75;
  });
  if(player.hp<=0)finish(false);
  else if(run.food>=targetEnergy()){
    if(run.stage===4)startVortex();
    else finish(true);
  }
}
function meteorPos(m){return {x:m.x+m.dx*m.time*m.len*2,y:m.y+m.dy*m.time*m.len*2}}


const sprites=new Map();
function halo(x,y,r,col,alpha=1){
  if(!sprites.has(col)){
    const tile=document.createElement('canvas');tile.width=tile.height=160;
    const g=tile.getContext('2d'),gr=g.createRadialGradient(80,80,0,80,80,80);
    for(const [t,a] of [[0,'ff'],[.09,'bd'],[.24,'58'],[.48,'1e'],[.76,'09'],[1,'00']])gr.addColorStop(t,col+a);
    g.fillStyle=gr;g.fillRect(0,0,160,160);sprites.set(col,tile);
  }
  const prev=c.globalAlpha;c.globalAlpha=prev*clamp(alpha,0,1);
  c.drawImage(sprites.get(col),x-r,y-r,2*r,2*r);c.globalAlpha=prev;
}
function dot(x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();
}
function circle(x,y,r,w,col){
  c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=w;c.strokeStyle=col;c.stroke();
}
function streak(x,y,x2,y2,w,col){
  c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=w;c.strokeStyle=col;c.stroke();
}
function star(x,y,r,col){
  c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);
  c.quadraticCurveTo(x,y,x+r*.8,y);c.quadraticCurveTo(x,y,x,y+r);
  c.quadraticCurveTo(x,y,x-r*.8,y);c.quadraticCurveTo(x,y,x,y-r);c.fill();
}
function scatter(p,col,n,speed,dur){
  for(let i=0;i<n*scaleFX;i++){
    const a=random()*TAU,v=rand(.13,1)*speed,life=rand(.44,1)*dur;
    sparks.push({x:p.x,y:p.y,dx:v*Math.cos(a),dy:v*Math.sin(a),time:life,life,col,size:rand(.6,2.5)*D});
  }
}
function shock(p,max,col,dur){waves.push({x:p.x,y:p.y,max,time:dur,life:dur,col})}
function effects(dt){
  c.globalCompositeOperation='lighter';
  for(const p of sparks){
    const a=clamp(p.time/p.life,0,1);
    c.globalAlpha=Math.sqrt(a);
    p.x+=p.dx*dt*a;p.y+=p.dy*dt*a;
    if(cfg.motion)streak(p.x,p.y,p.x-p.dx*.049*a,p.y-p.dy*.049*a,p.size,p.col);
    dot(p.x,p.y,p.size,p.col);halo(p.x,p.y,p.size*6,p.col,.66);p.time-=dt;
  }
  sparks=sparks.filter(p=>p.time>0);
  for(const o of waves){
    const f=o.time/o.life;
    c.globalAlpha=f*f;
    circle(o.x,o.y,o.max*(1-f*f),2*D,o.col);
    c.globalAlpha*=.2;circle(o.x,o.y,o.max*(1-f*f)*.98,14*D,o.col);
    o.time-=dt;
  }
  waves=waves.filter(p=>p.time>0);
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
}
function starlight(homeScreen){
  c.globalCompositeOperation='lighter';
  const t=cfg.motion?clock:0;
  for(const s of stars){
    const x=(s.x*W+t*2.6*s.z+(pointer.x-.5)*s.z*12+W)%W;
    const y=s.y*H+Math.sin(t*.34+s.phase)*s.z*7;
    const a=(.58+.42*Math.sin(s.phase+t*1.65))*(homeScreen?.83:.56);
    const r=s.r*s.z*D;
    c.globalAlpha=a;
    if(homeScreen&&y>H*.69){
      if(s.z>.56){halo(x,y,r*8,s.phase>3?'#8cffff':'#ffb775',.9);dot(x,y,r*.9,'#ffedda')}
    }else{
      if(s.z>.89){halo(x,y,r*7,'#779bff');star(x,y,r*3.6,'#d2eaff')}
      else dot(x,y,r,'#d0eaff');
    }
  }
  if(homeScreen){
    const phase=(t%10)-1.3;
    if(Math.abs(phase)<1.3){
      c.globalAlpha=.54*(1-Math.abs(phase)/1.3);
      const x=W*(.3-phase*.155),y=H*(.12+phase*.14);
      const g=c.createLinearGradient(x,y,x+W*.1,y-H*.09);
      g.addColorStop(0,'#dbfaff');g.addColorStop(1,'#586bff00');
      streak(x,y,x+.1*W,y-.09*H,D,g);halo(x,y,12*D,'#dbfaff');
    }
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
}
function fallback(){
  const x=W*camera.x,y=H*camera.y,r=camera.radius*S;
  const pal=[['#76a6ff','#352bb5'],['#ffa052','#741722'],['#68ebff','#064297'],['#70ebc9','#034d78'],['#5edaf9','#363296']][Math.round(camera.stage)];
  c.save();c.globalAlpha=camera.glow;
  halo(x,y,r*2.8,pal[0],.88);
  if(camera.stage<.5){halo(x,y,r,'#ffffff');c.restore();return}
  const g=c.createRadialGradient(x-r*.56,y-r*.62,0,x,y,r);
  g.addColorStop(0,pal[0]);g.addColorStop(.53,pal[1]);g.addColorStop(.98,'#090b26');g.addColorStop(1,pal[0]);
  dot(x,y,r,g);c.translate(x,y);c.rotate(-.35);
  for(let i=0;i<45;i++){
    c.beginPath();c.ellipse(0,0,r*(1.25+i*.014),r*(.25+i*.0028),0,0,Math.PI);
    c.strokeStyle=i%3?'#aaaaff38':'#ffd3aa78';c.lineWidth=1;c.stroke();
  }
  c.restore();
}
function drawWorld(dt){
  const view=mode==='explore',menu=mode==='menu';
  if(view&&touring)tickTour(dt);
  
  if(forgeLive&&collapse>=0){
    const prev=collapse;collapse+=dt;
    if(prev<2.5&&collapse>=2.5){
      run.seed=rand(1,50);universe?.showers.reset();universe?.approach?.impacts.restore([]);Sound.fx('chime');
      shock({x:camera.x*W,y:camera.y*H},S*.72,'#cbecff',1.5);
      scatter({x:camera.x*W,y:camera.y*H},'#ffe3c4',255,S,1.7);
    }
    if(collapse>4.5)collapse=-1;
  }
  if(forgeLive&&universe?.showers.cooling&&!touring){
    worldStage=Math.min(4,worldStage+dt/22);
    if(worldStage>=4)universe.showers.cooling=false;
    if(view&&showUI){
      if($('age'))$('age').value=worldStage;
      const era=eras[Math.round(worldStage)][0];
      if($('ageName').textContent!==era)$('ageName').textContent=era;
    }
  }
  const scene={
    actor:mode==='run'?{player,wisps,foes,orbs,stage:run.stage,vortex,dash,immune,orange:gene(1),purple:gene(3),scale:D}:null,
    w:W,h:H,dt,mode,elapsed:age,spin:!forgeLive||(autoSpin&&!held?.canStrike),quality:cfg.quality,motion:cfg.motion,
    seed:run.seed,age:forgeLive?worldStage:run.stage,
    water:forgeLive?water:gene(2)?.61:.5,life:forgeLive?bio:1,
    rings:gene(0)?1.14:.77,orchid:+gene(5),azure:+gene(7),
    cursor:pointer,panel:forgeOpen&&universe?.showers.core!==0,hidden:hiddenUI,collapse:forgeLive?collapse:-1,
    skipShowers:touring||forgeLive&&collapse>=0,
    onSound:type=>{Sound.fx(type);if(type==='crater')shake=.22},
    shake:shake*rand(-.016,.016),wave:0
  };
  const hadCore=universe?.showers.core>0;
  if(!universe?.render(scene)){
    camera.stage=scene.age;camera.radius=menu?.39:.32;camera.glow=menu?1:.78;
    camera.x=menu?.72:.5;camera.y=.5;
    fallback();starlight(menu);
  }
  if(hadCore&&universe.showers.core===0&&forgeLive){
    held=null;shake=.83;tool='rotate';Sound.fx('boom');
    if(view){
      stopTour();forgeOpen=false;showUI=true;
      universe.focus(3);universe.navigate(.245);explorerHUD();
      announce('Astra shattered','Core collapse',3);
    }
  }
  if(forgeLive&&universe&&!touring){
    const birth=universe.showers.remnants?.sim?.ready&&universe.showers.reform();
    if(birth){
      universe.approach?.impacts.restore([]);
      run.seed=birth.seed;water=birth.water;bio=.32;worldStage=universe.look=1;
      held=null;tool='rotate';autoSpin=true;
      if(view){
        explorerHUD();announce('Astra reborn','Gravity forged a new world',4);
      }
      Sound.fx('chime');
    }
    forgeClock+=dt;
    if(savedRevision!==universe.showers.revision||forgeClock>=15)saveForge();
  }
}
function drawTrail(){
  c.globalCompositeOperation='lighter';
  for(const l of loops){
    c.globalAlpha=l.time;
    c.beginPath();l.path.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();
    c.fillStyle='#5aeaff66';c.fill();c.strokeStyle='#ccffff';c.lineWidth=3*D;c.stroke();
  }
  const col=gene(1)?'#ffa54a':'#50deff';
  c.lineCap='round';
  for(let i=1;i<trails.length;i++){
    const p=trails[i],last=trails[i-1],f=clamp(1-(gameTime-p.time)/2.85,0,1);
    c.globalAlpha=.16+.7*f;
    streak(p.x,p.y,last.x,last.y,(1+f*2)*D,p.boost?'#ffffff':col);
    c.globalAlpha*=.18;
    streak(p.x,p.y,last.x,last.y,(4+f*8)*D,col);
    if(i%3===0)halo(p.x,p.y,18*D,col,.85);
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
}
function organism(){
  const p=player,t=clock*4,stage=run.stage;
  const col=gene(1)?'#ffae50':'#4feaff',wing=gene(3)?'#c482ff':'#69d8ff';
  c.save();c.translate(p.x,p.y);c.rotate(p.angle);c.scale(D,D);
  c.globalCompositeOperation='lighter';
  if(immune>.32&&Math.sin(clock*31)<0)c.globalAlpha=.43;
  halo(0,0,dash>0?94:57,col,.93);
  for(const sign of [-1,1]){
    c.save();c.scale(1,sign);
    for(let i=0;i<=stage;i++){
      const len=29+i*11;
      c.beginPath();c.moveTo(0,4);
      c.bezierCurveTo(-len*.6,4+i*9,-len*.75,i*3+Math.sin(t+i)*16,-len,5+i*4+Math.sin(t+i*2)*10);
      c.lineWidth=1;c.strokeStyle=col+'ac';c.stroke();
    }
    if(stage>=2){
      const spread=(29+stage*5)*(.9+.15*Math.sin(t*1.6));
      for(let j=0;j<stage-1;j++){
        const h=spread-j*6,x=5-j*19;
        const g=c.createLinearGradient(0,0,x,h);
        g.addColorStop(0,col+'bb');g.addColorStop(.55,wing+'22');g.addColorStop(1,wing+'77');
        c.beginPath();c.moveTo(9,0);c.bezierCurveTo(12,17,x+2,h*.6,x-10,h);
        c.quadraticCurveTo(x-11,h*.66,x-31,h*.83);
        c.quadraticCurveTo(-16,h*.45,-9,0);c.closePath();c.fillStyle=g;c.fill();
        c.lineWidth=1;c.strokeStyle=wing;c.stroke();
        star(x-10,h,3.2,'#ffffff');
        for(let k=1;k<6;k++){
          c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-7,12,x-9-k*3,h*(1-k*.052));
          c.strokeStyle=col+'66';c.stroke();
        }
      }
    }
    c.restore();
  }
  if(stage>=1){
    c.rotate(t*.62);c.strokeStyle=col;c.lineWidth=1.2;c.beginPath();c.ellipse(0,0,18,11,0,0,TAU);c.stroke();
    dot(18,0,gene(5)?4:2.4,'#ffd887');dot(-18,0,2.4,'#b2ffff');
  }
  if(immune>0||gene(6))circle(0,0,26+Math.sin(t)*2,1.6,immune>0?'#ffffff':'#8affcd77');
  dot(0,0,8+Math.sin(t)*.75,'#ffffff');star(0,0,16,col);
  c.restore();
}
function drawPowers(dt){
  c.save();c.globalCompositeOperation='lighter';
  for(const channel of arcs){
    const f=Math.max(0,channel.time/.36);
    c.globalAlpha=f;
    c.beginPath();
    channel.path.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));
    c.strokeStyle=channel.col;c.lineWidth=1.9*D;c.stroke();
    c.globalAlpha=f*.16;c.lineWidth=8*D;c.stroke();
    const p=channel.path[Math.floor((1-f)*(channel.path.length-1))];
    c.globalAlpha=f;halo(p.x,p.y,31*D,channel.col);
    channel.time-=dt;
  }
  arcs=arcs.filter(a=>a.time>0);
  for(const w of wisps){
    c.globalAlpha=.22;streak(w.x,w.y,player.x,player.y,1.1*D,'#8ad9ff');
    c.globalAlpha=.92;
    const col=run.stage>2?'#ffb79b':'#a588ff';
    halo(w.x,w.y,26*D,col);star(w.x,w.y,7*D,'#f9eaff');
    c.beginPath();c.ellipse(w.x,w.y,10*D,5*D,w.phase,0,TAU);
    c.strokeStyle=col;c.lineWidth=D;c.stroke();
  }
  if(run.stage>=2&&barrier<=0||immune>.3){
    c.globalAlpha=.56;
    const size=(39+Math.sin(clock*2.1)*3)*D;
    for(let i=0;i<3;i++){
      const a=i*TAU/3+clock;
      c.beginPath();c.arc(player.x,player.y,size,a,a+1.75);
      c.strokeStyle='#71ffe4';c.lineWidth=1.5*D;c.stroke();
    }
  }
  c.restore();
}
function drawObjects(dt){
  if(vortex){
    const v=vortex;
    for(const b of bolts){
      halo(b.x,b.y,27*D,'#ff2047');dot(b.x,b.y,7*D,'#ff174c');dot(b.x,b.y,3.4*D,'#ffda8e');
    }
    c.save();c.translate(v.x,v.y);c.scale(D,D);c.rotate(-.3+Math.sin(v.time*.9)*.25);
    halo(0,0,147,v.stun>0?'#6ee6ff':'#ed277c',.9);
    c.globalCompositeOperation='lighter';
    for(let i=0;i<48;i++){
      const r=49+i*.84+6*Math.sin(clock*3+i);
      c.strokeStyle=i%2?'#ff652777':'#a335ff88';c.lineWidth=1.2;
      c.beginPath();c.ellipse(0,0,r,r*.36,0,i+clock*2,i+clock*2+3);c.stroke();
    }
    c.globalCompositeOperation='source-over';
    dot(0,0,40,'#03010c');
    circle(0,0,41,2,v.stun>0?'#8cffff':'#ffdfbb');
    for(let i=0;i<v.hp;i++){
      const a=i*TAU/6+clock*.46;
      c.beginPath();c.arc(0,0,48,a,a+.92);c.lineWidth=3;c.strokeStyle=v.stun>0?'#6efaff':'#ff5076';c.stroke();
    }
    c.restore();
  }
  for(const m of meteors){
    if(m.time<-.5){
      c.save();c.globalAlpha=.5+.4*Math.sin(m.time*20);
      c.setLineDash([8,6]);streak(m.x-m.dx*m.len,m.y-m.dy*m.len,m.x+m.dx*m.len,m.y+m.dy*m.len,2*D,'#ff4461');
      circle(m.x,m.y,24*D,2,'#ff443f');c.restore();
    }else{
      const p=meteorPos(m);
      const g=c.createLinearGradient(p.x,p.y,p.x-m.dx*220*D,p.y-m.dy*220*D);
      g.addColorStop(0,'#ff353d');g.addColorStop(1,'#ff1d5200');
      streak(p.x,p.y,p.x-m.dx*220*D,p.y-m.dy*220*D,19*D,g);
      halo(p.x,p.y,74*D,'#ff2f45');dot(p.x,p.y,11*D,'#ffdf9b');
    }
  }
  for(const o of orbs){
    const s=(o.gold?1.28:1)*D*(1+.11*Math.sin(clock*4+o.phase));
    if(!universe){
      halo(o.x,o.y,35*s,o.gold?'#ffae27':'#49eaff');
      dot(o.x,o.y,5*s,o.gold?'#ffae27':'#49eaff');
    }
    star(o.x,o.y,9*s,o.gold?'#fff7c1':'#c9fdff');
    if(o.gold)circle(o.x,o.y,12*s,1.4,'#ffe19b99');
  }
  for(const o of foes){
    c.save();c.translate(o.x,o.y);c.scale(D,D);c.rotate(o.angle);
    if(!universe){halo(0,0,54,'#ff1244');dot(0,0,14,'#8f0030')}
    c.rotate(clock*2);
    for(let i=0;i<5;i++){
      c.rotate(TAU/5);
      c.beginPath();c.moveTo(-4,13);c.lineTo(1,19);c.lineTo(5,13);c.strokeStyle='#ff5066';c.lineWidth=1.69;c.stroke();
    }
    dot(0,0,4,'#fff8b3');c.restore();
  }
  drawTrail();drawPowers(dt);if(!universe)organism();
  for(const l of labels){
    c.save();c.font='bold '+17*D+'px Segoe UI';c.textAlign='center';c.fillStyle='#b8ffff';c.globalAlpha=Math.min(1,l.time*2);
    c.fillText(l.text,l.x,l.y);c.restore();l.y-=dt*38;l.time-=dt;
  }
  labels=labels.filter(l=>l.time>0);
  for(const l of loops)l.time-=dt;
  loops=loops.filter(l=>l.time>0);
}
let last=performance.now(),frameCount=0,mark=last;
function stats(now){
  const el=$('fps');
  el.hidden=!cfg.telemetry;
  if(!cfg.telemetry)return;
  frameCount++;
  if(now-mark>=900){
    const fps=Math.round(frameCount*1000/(now-mark));
    el.textContent=fps+' FPS  ·  '+space.width+' × '+space.height;
    frameCount=0;mark=now;
  }
}
function frame(now){
  stats(now);
  const dt=clamp((now-last)*.001,0,.05);last=now;clock+=dt;
  const live=modal&&mode!=='end'?0:dt;
  age+=live;
  c.clearRect(0,0,W,H);
  if(mode!=='menu'){
    if(mode==='birth'&&age>(cfg.motion?2.3:.45))launch();
    if(mode==='run'){
      if(waitMove&&live)orbitWisps(live);
      if(!waitMove&&live){
        let left=live;
        while(left>0&&mode==='run'){
          const tick=Math.min(left,1/90);
          step(tick);left-=tick;
        }
        updateHUD();
      }
      drawWorld(live);
      c.save();
      if(shake>0&&cfg.motion)c.translate(rand(-16,16)*shake,rand(-16,16)*shake);
      
      if(mode==='run')drawObjects(live);
      c.restore();
    }else drawWorld(live);
  }else drawWorld(live);
  shake=Math.max(0,shake-live);
  effects(live);
  if(held?.canStrike){
    if(mode!=='explore'||modal||collapse>=0||universe.target!==3||
      (held.city?universe.zoom<.81:universe.zoom<.15||universe.zoom>.56))held.canStrike=false;
    else drawCharge(held,now-held.started);
  }
  if(mode==='explore')updateForge();
  if(noticeTime>0&&(noticeTime-=dt)<=0)$('notice').style.opacity=0;
  if(toastTime>0&&(toastTime-=dt)<=0)$('toast').style.opacity=0;
  requestAnimationFrame(frame);
}
const universe=World.create(space);
pref();resize();home();requestAnimationFrame(frame);


