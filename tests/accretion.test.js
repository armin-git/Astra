import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Vector3} from 'three';
import {Accretion,criticalMass,fragment} from '../src/render/accretion.js';
import {Showers} from '../src/render/meteors.js';

const world=()=>new Showers(new Group(),new Group(),{},[]);
const save=x=>JSON.parse(JSON.stringify(x.snapshot()));
const mass=bodies=>bodies.reduce((sum,b)=>sum+b.mass,0);
const momentum=bodies=>bodies.reduce((v,b)=>v.addScaledVector(b.vel,b.mass),new Vector3());
function pair(r,gap,speed){
  const sim=new Accretion(42);
  sim.bodies=[-1,1].map(sign=>fragment(
    new Vector3(25+sign*(r+gap/2),3,1),new Vector3(-sign*speed,.014,0),
    r,sign===1?2:3,.5+.1*sign,.8));
  sim.total=mass(sim.bodies);
  sim.refresh();
  return sim;
}

test('attraction follows the two masses, not the old world origin',()=>{
  const s=pair(.15,.5,0);
  const start=momentum(s.bodies);
  s.advance(.4);
  assert.ok(s.bodies[0].vel.x>0&&s.bodies[1].vel.x<0);
  assert.ok(momentum(s.bodies).distanceTo(start)<1e-12);
  assert.equal(s.contacts,0);
});

test('fast pebbles bounce even when they could cross each other within one frame',()=>{
  const s=pair(.005,.002,.9);
  const [a,b]=s.bodies;
  s.step();
  assert.equal(s.contacts,1);
  assert.ok(a.vel.x<0&&b.vel.x>0&&a.pos.x<b.pos.x);
  assert.ok(a.flash>0&&b.flash>0);
});

test('slow contact merges ice and mantle, conserving mass and momentum',()=>{
  const s=pair(.14,-.001,.006),start=momentum(s.bodies);
  s.step();
  assert.equal(s.bodies.length,1);
  assert.equal(s.largest.mass,s.total);
  assert.equal(s.largest.ice,s.total/2);
  assert.ok(momentum(s.bodies).distanceTo(start)<1e-12);
  assert.ok(!s.ready);
});

test('each contact has a local burst and larger impacts last longer',()=>{
  const collide=r=>{
    const sim=pair(.2,0,.01);
    const [incoming,core]=sim.bodies;
    const angleAtContact=core.angle;
    incoming.radius=r;incoming.mass=r**3;
    incoming.pos.x=core.pos.x-core.radius-r+.001;
    sim.total=mass(sim.bodies);
    sim.refresh();sim.step();
    assert.equal(sim.contacts,1);
    assert.equal(sim.largest.impacts.length,1);
    const [hit]=sim.largest.impacts;
    assert.equal(hit.n.x,-1);
    assert.equal(hit.angle,angleAtContact);
    const restored=Accretion.restore(save(sim));
    assert.deepEqual(save(restored).impacts,save(sim).impacts);
    assert.ok(restored.largest.impacts[0].n.equals(hit.n));
    restored.advance(hit.life+.05);
    assert.equal(restored.largest.impacts.length,0);
    return hit;
  };
  const large=collide(.15),small=collide(.012);
  assert.ok(large.life>small.life&&large.size>small.size);
  const fast=pair(.005,.002,.9);
  fast.step();
  assert.equal(fast.bodies.flatMap(b=>b.impacts).length,1);
});

test('the new core remains jagged until settling, then rounds continuously over eight seconds',()=>{
  const w=world(),sim=pair(.42,-.01,.002);
  sim.step();sim.time=10;
  w.remnants.sim=sim;
  for(const [settled,roundness] of [[0,0],[2,.15625],[4,.5],[6,.84375],[8,1]]){
    sim.settled=settled;
    w.remnants.tick(0);
    const bin=w.remnants.field.bins.find(b=>b.visible);
    assert.equal(bin.geometry.attributes.phase.getZ(0),roundness);
  }
});

test('returned rocks still emit individual bursts after the new planet takes over',()=>{
  const w=world(),sim=pair(.14,-.001,.006);
  w.remnants.after=sim;
  sim.time=36;sim.settled=15;
  w.remnants.tick(.02);
  const field=w.remnants.field;
  assert.ok(field.bins.every(bin=>!bin.visible));
  assert.equal(field.bursts.geometry.instanceCount,1);
  assert.ok(field.bursts.visible);
  const saved=save(w);
  w.restore(saved);
  assert.equal(field.bursts.geometry.instanceCount,1);
  w.remnants.tick(3);
  assert.equal(field.bursts.visible,false);
  delete saved.rocks.survivors.impacts;
  w.restore(saved);
  assert.ok(w.remnants.after);
  assert.equal(field.bursts.visible,false);
});

test('an interrupted breakup resumes from the same trajectories, spin, heat and camera',()=>{
  const a=world();
  a.remnants.add(new Vector3(0,0,1),4,1,522);
  a.tick(7,false,false);
  a.core=0;a.rupture=0;
  a.remnants.breakApart(7317);
  a.remnants.rotate(.28,.19);
  a.tick(4.717,false,false);
  assert.ok(a.remnants.sim.bodies.some(b=>b.satellite));
  assert.equal(a.reform(),null);
  const b=world();
  b.restore(save(a));
  for(const w of [a,b])w.tick(2.135,false,false);
  assert.deepEqual(save(b.remnants.sim),save(a.remnants.sim));
  assert.ok(b.remnants.view.toArray().every((v,i)=>Math.abs(v-a.remnants.view.toArray()[i])<1e-12));
  assert.equal(b.remnants.field.spray.geometry.attributes.source.count,18500);
});

test('old shattered saves coalesce, retain ejecta through rebirth, and can be reset',()=>{
  const s=world();
  s.restore({version:2,core:0,rupture:90,rocks:{clock:220,batches:[]}});
  s.escape.launch(new Vector3(0,0,1),1);
  const stream=s.escape.streams[0];
  const sim=s.remnants.sim;
  assert.ok(sim.fraction<criticalMass);
  assert.equal(s.reform(),null);
  for(let i=0;i<120&&!sim.ready;i++)s.tick(1,false,false);
  assert.ok(sim.ready&&sim.fraction>=criticalMass);
  assert.ok(Math.abs(mass(sim.bodies)-sim.total)<1e-12);
  assert.ok(sim.bodies.some(b=>b.pos.distanceTo(sim.focus)>5));
  const birth=s.reform();
  assert.ok(birth.water>0&&birth.seed>=1);
  assert.equal(s.core,1);
  assert.equal(s.remnants.after,sim);
  assert.equal(s.escape.streams[0],stream);
  assert.equal(stream.material.uniforms.releaseAt.value,0);
  assert.equal(s.reform(),null);
  const restored=world();
  restored.restore(save(s));
  assert.equal(restored.cooling,true);
  assert.equal(restored.delay,45);
  assert.deepEqual(save(restored.remnants.after),save(sim));
  restored.reset();
  assert.equal(restored.remnants.after,null);
  assert.equal(restored.remnants.field.root.visible,false);
  assert.equal(restored.cooling,false);
});
