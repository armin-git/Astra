// A little generative score. Voices share a stereo echo bus.
const Sound = (() => {
  const tracks=[
    {name:'First Light',notes:[0,7,12,14,15,19,22,24,26,31],roots:[0,-4,3,-2],step:.52},
    {name:'Sea of Stars',notes:[0,5,7,12,14,17,19,21,24,28],roots:[3,0,-2,-5],step:.42},
    {name:'Afterglow',notes:[0,7,10,12,15,17,19,22,26,27],roots:[-2,1,-4,-7],step:.64}
  ];
  let ctx,out,music,echo,beat=0,next=0,volume=.52,mute=false,track=0;
  function start(){
    if(typeof AudioContext==='undefined')return;
    if(ctx){if(ctx.state==='suspended')ctx.resume();return}
    ctx=new AudioContext();
    out=ctx.createGain();music=ctx.createGain();
    const comp=ctx.createDynamicsCompressor();
    out.connect(comp).connect(ctx.destination);
    music.connect(out);
    echo=ctx.createDelay();
    echo.delayTime.value=.39;
    const feedback=ctx.createGain();feedback.gain.value=.36;
    echo.connect(feedback).connect(echo);
    echo.connect(out);
    set(volume,mute);
    next=ctx.currentTime+.05;
    setInterval(schedule,90);
  }
  function set(v,m){volume=v;mute=m;if(out)out.gain.setTargetAtTime(m?0:v,ctx.currentTime,.04)}
  function voice(f,dur,amp,at,fade=.012,end=0,type='sine',pan=0,bus=out){
    const osc=ctx.createOscillator(),env=ctx.createGain(),p=ctx.createStereoPanner();
    p.pan.value=pan;osc.type=type;osc.frequency.value=f;
    if(end)osc.frequency.exponentialRampToValueAtTime(end,at+dur);
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(amp,at+fade);
    env.gain.exponentialRampToValueAtTime(.0001,at+dur);
    osc.connect(env).connect(p).connect(bus);
    if(bus===music)p.connect(echo);
    osc.start(at);osc.stop(at+dur+.02);
  }
  function schedule(){
    if(ctx.state!=='running')return;
    if(next<ctx.currentTime)next=ctx.currentTime+.02;
    const song=tracks[track];
    while(next<ctx.currentTime+.25){
      const base=55*2**(song.roots[(beat>>4)%4]/12);
      if(beat%16===0){
        for(const [i,n] of [0,12,19,26,31].entries()){
          const f=base*2**(n/12);
          for(let j of [-1,1])voice(f+j*.24,song.step*24,.07/(1+i*.6),next,1.9,0,'sine',j*.48,music);
        }
      }
      if(beat%4===0)voice(base,2,.12,next,.05,base*.95,'sine',0,music);
      const n=song.notes[[3,5,7,4,8,5,6,2,3,5,4,7,9,5,3,1][beat%16]];
      if(beat%2===0||Math.random()>.64)voice(base*4*2**(n/12),2.75,.034,next,.016,0,'sine',Math.sin(beat)*.74,music);
      beat++;next+=song.step;
    }
  }
  let noise;
  function air(at,dur,level,from,to,rise,pan){
    if(!noise){
      noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*3),ctx.sampleRate);
      const ch=noise.getChannelData(0);
      for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;
    }
    const emitter=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    const env=ctx.createGain(),lr=ctx.createStereoPanner();
    emitter.buffer=noise;
    filter.type='lowpass';filter.Q.value=1.45;
    filter.frequency.setValueAtTime(from,at);
    filter.frequency.exponentialRampToValueAtTime(to,at+dur);
    env.gain.setValueAtTime(.0001,at);
    env.gain.linearRampToValueAtTime(level,at+rise);
    env.gain.exponentialRampToValueAtTime(.0001,at+dur);
    lr.pan.setValueAtTime(pan,at);
    lr.pan.linearRampToValueAtTime(-pan,at+dur);
    emitter.connect(filter).connect(env).connect(lr).connect(out);
    emitter.start(at);emitter.stop(at+dur+.02);
  }
  function fx(name,n=0){
    if(!ctx||mute)return;
    const at=ctx.currentTime,f=330*2**([0,3,5,7,10,12,15,17][n%8]/12);
    switch(name){
      case 'pass':air(at,1.42,.115,620,3770,.88,.64);voice(357,1.25,.045,at,.66,73,'sine',-.23);break;
      case 'crater':air(at,2,.58,2010,57,.024,-.2);voice(105,1.6,.38,at,.017,28);voice(52,2,.21,at+.08,.018,24,'triangle');break;
      case 'rumble':air(at,1.68,.16,889,55,.035,.16);voice(73,1.49,.16,at,.017,29);break;
      case 'tap':voice(720,.26,.065,at,.007,440);break;
      case 'eat':voice(f,.45,.115,at);voice(f*2,.21,.035,at);break;
      case 'dash':voice(210,.36,.17,at,.012,28,'triangle');voice(870,.29,.045,at,.04,170);break;
      case 'hit':voice(130,.45,.27,at,.01,32,'triangle');voice(76,.55,.3,at,.02,26);break;
      case 'boom':voice(98,4,.55,at,.02,20);voice(48,6,.36,at,.16,22,'triangle');break;
      case 'chime':for(const [i,x] of [1,1.5,2,2.5,3,4].entries())voice(220*x,2.2,.11,at+i*.09,.024);break;
    }
  }
  function change(){if(!ctx)return;track=(track+1)%tracks.length;beat=0;next=ctx.currentTime+.1;fx('tap')}
  document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume()});
  return {start,set,fx,change,title:()=>tracks[track].name};
})();
