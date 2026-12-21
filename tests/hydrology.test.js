import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Vector3} from 'three';
import {meteorCharge} from '../src/flight.js';
import {ImpactMap,normalRadius,coolingSeconds} from '../src/render/impact-map.js';
import {Showers} from '../src/render/meteors.js';

const pole=new Vector3(0,0,1);
const world=()=>new Showers(new Group(),new Group(),{},[]);
function advance(s,dt,supply=.5){
  s.tick(dt,false,false,null,supply);
  s.waterCycle.sample(supply,s.scars);
  return s.waterCycle.sea;
}
function hit(s,ms,supply=.5){
  s.launch(pole,true,meteorCharge(ms).scale);
  advance(s,1.15,supply);
}
test('minor impacts flood normally, medium steam condenses and no permanent hole is carved in the water mask',()=>{
  const s=world();
  hit(s,100);
  assert.equal(advance(s,20),.5);
  assert.equal(s.waterCycle.cloud,0);
  hit(s,5000);
  const low=advance(s,19);
  assert.ok(low<.46&&s.waterCycle.cloud>0);
  const save=s.snapshot();
  const next=world();next.restore(save);
  assert.ok(Math.abs(advance(next,0)-low)<.001);
  assert.ok(advance(next,90)>low);
  assert.equal(advance(next,coolingSeconds),.5);
  assert.equal(next.waterCycle.cloud,0);
  assert.equal(next.map.encodeDry(),'');
});
test('the permanent boundary is strictly above eight seconds and outlasts cooling, saves and overlapping impacts',()=>{
  const s=world();
  hit(s,8000);
  assert.equal(s.map.encodeDry(),'');
  hit(s,8001);
  const mask=s.map.dry.slice();
  assert.ok(mask.includes(255));
  hit(s,100);
  advance(s,coolingSeconds+1);
  assert.equal(s.scars.length,0);
  const restored=world();
  restored.restore(JSON.parse(JSON.stringify(s.snapshot())));
  assert.deepEqual(restored.map.dry,mask);
  assert.ok(advance(restored,0)<.4);
  restored.reset();
  assert.equal(advance(restored,0),.5);
  assert.ok(!restored.map.dry.some(Boolean));
});
test('old saves recover large dry basins even after the transient scar record expires',()=>{
  for(const n of [pole,new Vector3(-1,0,0),new Vector3(0,1,0)]){
    const map=new ImpactMap();
    map.stamp({n,radius:normalRadius*4,manual:true});
    const s=world();
    s.restore({version:2,archive:map.encode(),hits:[]});
    assert.ok(s.map.dry.includes(255));
    assert.deepEqual(s.map.data,map.data);
  }
});
test('closely spaced impacts never double-spend water, and a dry world produces no new steam',()=>{
  const s=world();
  for(const n of [pole,new Vector3(1,0,0),new Vector3(0,1,0)]){
    s.launch(n,true,4);
    advance(s,1.15);
  }
  assert.ok(s.waterCycle.loss+s.scars.reduce((a,b)=>a+b.condensate,0)<=.500001);
  assert.equal(advance(s,20),0);
  advance(s,coolingSeconds);
  hit(s,9000);
  assert.equal(advance(s,coolingSeconds),0);
  hit(s,10000);
  assert.equal(advance(s,10),0);
  assert.equal(s.waterCycle.cloud,0);
  assert.equal(s.waterCycle.loss,.5);
  assert.ok(advance(s,1,1)>.49);
});

test('repeat strikes fly to the exposed floor, while a flooded basin intercepts the meteor at sea level',()=>{
  const s=world();
  hit(s,10000);
  const floor=1+s.map.height(pole);
  const incoming=s.launch(pole,true);
  advance(s,.4);
  assert.ok(floor<.8);
  assert.ok(Math.abs(incoming.end.length()-floor)<1e-6);
  advance(s,.78);
  assert.ok(Math.abs(incoming.hit.position.length()-floor)<1e-6);
  const small=world();
  hit(small,100);
  advance(small,160);
  const next=small.launch(pole,true);
  advance(small,.3);
  assert.equal(next.end.length(),1);
});

test('orbital rocks accumulate, core resists small hits, and destruction survives a reload until reset',()=>{
  const s=world();
  hit(s,100);
  const first=s.remnants.count;
  assert.ok(first>0);
  hit(s,5300);
  assert.equal(s.core,1);
  assert.ok(s.remnants.count>first);
  const restored=world();
  restored.restore(JSON.parse(JSON.stringify(s.snapshot())));
  assert.equal(restored.remnants.count,s.remnants.count);
  assert.deepEqual(restored.remnants.rocks.geometry.attributes.orbit.array,s.remnants.rocks.geometry.attributes.orbit.array);
  for(let i=0;i<2;i++)hit(restored,10000);
  assert.ok(restored.core>0&&restored.core<.5);
  advance(restored,170);
  hit(restored,10000);
  assert.equal(restored.core,0);
  advance(restored,8);
  const broken=world();
  broken.restore(JSON.parse(JSON.stringify(restored.snapshot())));
  assert.ok(broken.rupture>2.65);
  assert.equal(broken.core,0);
  assert.equal(broken.remnants.count,restored.remnants.count);
  assert.equal(broken.launch(pole,true,4),undefined);
  broken.reset();
  assert.equal(broken.remnants.count,0);
  assert.equal(broken.core,1);
  assert.equal(broken.rupture,-1);
  assert.ok(broken.launch(pole,true));
});
