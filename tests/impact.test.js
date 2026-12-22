import {meteorCharge} from '../src/flight.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {ImpactMap,coolingSeconds} from '../src/render/impact-map.js';
import {planet} from '../src/render/planet.js';
import {Showers} from '../src/render/meteors.js';

const center=new T.Vector3(0,0,1);
test('full charge excavates a deeper and wider basin and leaves higher peaks',()=>{
  const depth=[];
  for(const scale of [1,2,4]){
    const map=new ImpactMap();
    map.stamp({n:center,manual:true,radius:.047*3.8*scale});
    depth.push(-map.height(center));
    if(scale===4){
      assert.ok(map.height(new T.Vector3(.3,0,1).normalize())<0);
      const restored=new ImpactMap();
      restored.restore(map.encode());
      assert.equal(restored.height(center),map.height(center));
    }
  }
  assert.ok(depth[2]>3*depth[0]&&depth[2]>depth[1]&&depth[1]>depth[0]);
});
function world(){
  const surface=new T.Group();
  const showers=new Showers(new T.Group(),surface,{},[]);
  return showers;
}
function strike(s,n){
  s.launch(n,true);
  s.tick(1.2,false,false);
}

test('flight, blast and escaping particles continue across orbit visibility changes',()=>{
  const s=world(),slot=s.launch(center,true);
  s.tick(.25,false,false);
  assert.ok(slot.trail.visible);
  s.reset(true);
  for(const orbit of [true,false,true,false])s.tick(.25,orbit,false);
  assert.ok(slot.hit.visible&&slot.landed);
  const stream=s.escape.streams[0];
  for(const orbit of [false,true,false]){
    const previous=slot.u.elapsed.value;
    s.tick(.4,orbit,false);
    assert.ok(slot.hit.visible&&slot.dust.cloud.visible);
    assert.ok(slot.u.elapsed.value>previous);
    assert.equal(s.escape.streams[0],stream);
  }
  assert.equal(s.scars.length,1);
  s.tick(13,false,false);
  assert.ok(!slot.active&&!slot.hit.visible);
});

test('Repeated strikes deepen a basin, raise its rim and leave remote terrain intact',()=>{
  const m=new ImpactMap(),sphere=new T.SphereGeometry(1,80,60);
  const hit={n:center,radius:.1786,manual:true};
  const rim=new T.Vector3(Math.sin(.173),0,Math.cos(.173));
  m.stamp(hit);
  const first=m.height(center);
  assert.ok(first<0&&m.height(rim)>0);
  m.stamp(hit);m.deform(sphere);
  assert.ok(m.height(center)<first);
  assert.ok(sphere.attributes.position.getZ(30*81+20)<.98);
  assert.equal(m.height(center.clone().negate()),0);
  for(let i=0;i<18;i++)m.stamp(hit);
  assert.ok(m.height(center)>-.33&&m.height(center)<-.30);
  m.clear();m.deform(sphere);
  assert.ok(sphere.attributes.position.getZ(30*81+20)>.999);
});

test('Orbit, terrain transition, tour reset and reload preserve more than ten sites',()=>{
  const s=world();
  strike(s,center);
  const h=s.map.height(center);
  const before=s.revision;
  for(let i=0;i<14;i++)strike(s,new T.Vector3(Math.cos(i),Math.sin(i),0));
  assert.ok(s.scars.length>0);
  // Allow queued strikes to land before measuring the age of the newest crater.
  for(let i=0;i<30&&s.pending.length;i++)s.tick(1.2,false,false);
  assert.equal(s.pending.length,0);
  assert.equal(s.revision-before,14);
  assert.equal(s.scars.length,15);
  s.tick(20,false,false);
  s.reset(true);
  s.tick(.3,true,false);
  const data=JSON.parse(JSON.stringify(s.snapshot()));
  const restored=world();
  restored.restore(data);
  assert.equal(restored.scars.length,15);
  assert.deepEqual(restored.map.data,s.map.data);
  assert.equal(restored.map.height(center),h);
  assert.ok(restored.lastImpact.distanceTo(s.lastImpact)<1e-6);
  assert.ok(restored.scars[0].t>=20);
  restored.reset();
  assert.equal(restored.map.height(center),0);
  assert.equal(restored.lastImpact,null);
});

test('rendering and restoring 24 fresh craters keeps the oldest until cooling finishes',()=>{
  const s=world(),now=Date.now();
  const hits=Array.from({length:24},(_,i)=>({
    point:[Math.cos(i),0,Math.sin(i)],radius:.1786,manual:true,at:now-i*1000
  }));
  s.restore({hits});
  const body=planet(new T.Scene(),{});
  const u=body.body.material.uniforms;
  const draw=()=>body.tick({scars:s.scars,zoom:.34,age:4,rings:1,hero:0});
  draw();
  assert.equal(u.scarCount.value,24);
  assert.ok(u.scarRows.value.image.height>=24);
  assert.ok(Math.abs(u.scarRows.value.image.data[23*8]-hits[23].point[0])<1e-6);
  const frozen=s.map.data.slice();
  s.tick(coolingSeconds-s.scars.at(-1).t-.25,false,false);
  draw();
  assert.equal(u.scarCount.value,24);
  s.tick(.5,false,false);
  draw();
  assert.equal(u.scarCount.value,23);
  assert.deepEqual(s.map.data,frozen);
});

test('Relief wraps across longitude seam and supports both poles',()=>{
  for(const n of [new T.Vector3(-1,0,0),new T.Vector3(0,1,0),new T.Vector3(0,-1,0)]){
    const m=new ImpactMap();
    m.stamp({n,radius:.18,manual:true});
    assert.ok(m.height(n)<-.01);
    assert.equal(m.height(n.clone().negate()),0);
  }
});

test('Forge restores the same world and manual strike after a fresh browser session',async()=>{
  const {default:vm}=await import('node:vm');
  const {readFileSync}=await import('node:fs');
  const data=new Map();
  const game=readFileSync('game.js','utf8');
  function open(drag=false){
    const noop=()=>{},nodes={};
    const node=()=>({style:{},dataset:{},setPointerCapture:noop,addEventListener(type,fn){this[type]=fn},getContext:()=>({setTransform:noop}),
      querySelectorAll:()=>[],querySelector:()=>null});
    const model={showers:world(),reset(){this.showers.reset();this.yaw=this.tilt=this.sunGoal=0},
      resize:noop,screenLabels:()=>[],render:()=>true,focus:noop,navigate:noop,zoom:.34,target:3};
    const context=vm.createContext({
      document:{body:node(),getElementById:id=>nodes[id]??=node(),addEventListener:noop},
      window:{addEventListener:noop,location:{reload:noop}},innerWidth:1440,innerHeight:850,devicePixelRatio:1,
      localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},
      performance,Math,matchMedia:()=>({matches:false}),requestAnimationFrame:noop,
      structuredClone,Sound:{start:noop,set:noop,fx:noop,title:()=>''},World:{create:()=>model,worlds:[]},
      assert,console
    });
    vm.runInContext(game,context);
    const field=nodes.field;
    const down={pointerId:1,pointerType:'mouse',button:0,clientX:900,clientY:350};
    model.aim=()=>center;
    let dragged=0;
    model.drag=dx=>{dragged+=dx};
    field.pointerdown(down);
    assert.equal(vm.runInContext('mode',context),'explore');
    if(drag){
      down.clientX+=30;
      field.pointermove(down);
      assert.equal(dragged,30);
    }
    field.pointerup({...down,type:'pointerup'});
    assert.ok(!model.showers.slots.some(slot=>slot.active));
    return {model,eval:code=>vm.runInContext(code,context)};
  }
  const first=open();
  const widths=[],labels=[];
  const ctx=first.eval('c');
  for(const name of ['save','restore','translate','beginPath','moveTo','lineTo','closePath','fill','stroke'])ctx[name]=()=>{};
  ctx.createLinearGradient=()=>({addColorStop(){}});
  ctx.fillRect=(x,y,w)=>widths.push(w);
  ctx.fillText=text=>labels.push(text);
  first.eval('for(const ms of [700,6000,10000])drawCharge({x:20,y:80},ms)');
  assert.deepEqual(widths,[340,170,340,340]);
  assert.ok(labels.includes('10.0s'));
  assert.ok(labels.includes('50%')&&labels.includes('100%'));
  const seed=first.eval('run.seed');
  first.eval('water=.39;bio=.65;autoSpin=false;universe.yaw=.27');
  const live=first.model.showers.launch(center,true);
  first.model.showers.tick(.3,true,false);
  first.eval('home()');
  assert.ok(live.active&&live.trail.visible);
  first.model.showers.tick(.9,true,false);
  const plume=live.hit,stream=first.model.showers.escape.streams[0];
  first.eval('explore();home();explore()');
  assert.ok(live.active&&live.landed&&plume.visible);
  assert.equal(first.model.showers.escape.streams[0],stream);
  assert.equal(first.model.showers.scars.length,1);
  assert.equal(first.eval('run.seed'),seed);
  first.eval('drawWorld(.01);fly(3);fly(1);drawWorld(.01)');
  const second=open(true);
  assert.equal(second.eval('run.seed'),seed);
  assert.equal(second.eval('water'),.39);
  assert.equal(second.eval('bio'),.65);
  assert.equal(second.model.yaw,.27);
  assert.ok(second.model.showers.map.height(center)<-.01);
  assert.ok(second.model.showers.lastImpact.equals(center));
  const event={pointerId:1,pointerType:'mouse',button:0,clientX:500,clientY:350,type:'pointerup'};
  const field=second.eval('field'),shots=[];
  second.model.zoom=.958;
  second.model.cityStrike=(x,y,w,h,scale)=>shots.push(scale);
  second.model.drag=()=>{};
  for(const duration of [100,11000,11000]){
    field.pointerdown(event);
    second.eval('held.started-='+duration);
    if(shots.length===2)field.pointermove({...event,clientX:550});
    field.pointerup(event);
  }
  assert.deepEqual(shots,[1,4,4]);
  // A drag that begins before charging stays a drag even after full charge.
  field.pointerdown(event);
  field.pointermove({...event,clientX:550});
  second.eval('held.started-=11000');
  field.pointerup(event);
  assert.equal(shots.length,3);
  second.model.zoom=.34;
  second.model.aim=()=>center;
  field.pointerdown(event);
  second.eval('held.started-=800');
  field.pointermove({...event,clientX:650});
  assert.equal(second.eval('held.x'),650);
  second.eval('held.started-=10000');
  field.pointerup({...event,clientX:670});
  second.model.showers.tick(1.2,false,false);
  assert.equal(second.model.showers.scars[0].radius,.047*4*3.8);
  data.set('unrelated','safe');
  second.eval("action('resetAll');action('back')");
  assert.ok(data.has('astra.v1.forge'));
  second.eval("action('resetAll');action('eraseAstra');saveForge()");
  assert.equal(data.has('astra.v1.forge'),false);
  assert.equal(data.get('unrelated'),'safe');
  assert.equal(second.model.showers.remnants.count,0);
  assert.equal(second.model.showers.core,1);
  assert.equal(second.model.showers.scars.length,0);
  assert.equal(second.eval('mode'),'menu');
  second.eval("explore();saveForge()");
  assert.equal(JSON.parse(data.get('astra.v1.forge')).damage.hits.length,0);
  second.eval("action('resetAll');action('eraseAstra');saveForge()");
  assert.equal(data.has('astra.v1.forge'),false);
  assert.equal(data.get('unrelated'),'safe');
});

test('even short orbital charges excavate a much deeper bowl and full charge leaves room for another strike',()=>{
  const depth=ms=>{
    const map=new ImpactMap();
    const hit={n:center,manual:true,radius:.1786*meteorCharge(ms).scale};
    map.stamp(hit);
    const first=-map.height(center);
    map.stamp(hit);
    assert.ok(-map.height(center)>first);
    return first;
  };
  assert.ok(depth(5000)>3*depth(700));
  assert.ok(depth(10000)>.24);
});
