import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {ejectaField} from '../src/render/ejecta.js';
import {Showers} from '../src/render/meteors.js';
import {Vector3} from 'three';

test('escape streams outlive the blast independently of zoom and spin',()=>{
  const system=new Group(),host=new Group(),surface=new Group();
  system.add(host);host.add(surface);
  const swarm=new Showers(host,surface,{},[]);
  for(const scale of [1,2,4])swarm.launch(new Vector3(0,0,1),true,scale);
  swarm.tick(1.2,true,false);
  surface.rotation.y=1;
  swarm.tick(18,false,false);
  const streams=swarm.escape.streams;
  assert.deepEqual(streams.map(p=>p.geometry.attributes.position.count/4),[256,1024,4096]);
  assert.ok(streams.every(p=>p.parent===system&&p.visible));
  swarm.reset();
  assert.equal(streams.length,0);
});

test('one automatic strike per six passes',()=>{
  const swarm=new Showers(new Group(),new Group(),{},[]);
  const events=[];
  swarm.automatic=impact=>events.push(impact);
  for(let i=0;i<12;i++)swarm.tick(8,true,true);
  assert.equal(events.filter(Boolean).length,2);
  assert.equal(events.length,12);
});

test('rapid fire never replaces airborne debris with a new strike',()=>{
  const swarm=new Showers(new Group(),new Group(),{},[]);
  const n=new Vector3(0,0,1);
  for(const slot of swarm.slots)swarm.launch(n,true);
  swarm.tick(2,true,false);
  swarm.launch(new Vector3(1,0,0),true);
  assert.ok(swarm.slots.every(s=>s.dust.cloud.visible&&s.q.equals(n)));
  assert.equal(swarm.pending.length,1);
  swarm.tick(12,true,false);
  swarm.tick(1.2,true,false);
  assert.equal(swarm.pending.length,0);
  assert.equal(swarm.lastImpact.x,1);
});

for(const city of [true,false])test((city?'City':'Orbit')+' emits 999 extra batches and retires them',()=>{
  const field=ejectaField(new Group(),{},city);
  const {geometry,material}=field.cloud;
  const base=city?678:4540;
  const seen=new Set();
  geometry.computeBoundingSphere();
  assert.ok(Number.isFinite(geometry.boundingSphere.radius));
  for(let i=-1;i<=120;i++){
    field.update(i/10);
    const first=material.uniforms.firstBatch.value;
    for(let j=0;j<geometry.instanceCount;j++)seen.add(first+j);
  }
  assert.equal(seen.size*geometry.attributes.position.count+base,1000*base);
  assert.equal(field.cloud.visible,false);
  field.update(.5);
  assert.ok(field.cloud.visible);
  field.reset();
  assert.equal(field.cloud.visible,false);
});

test('bound fragments follow the moving planet independently of the escaping stream',()=>{
  const system=new Group(),host=new Group(),surface=new Group();
  system.add(host);host.add(surface);
  const swarm=new Showers(host,surface,{},[]);
  swarm.escape.launch(new Vector3(1,0,0),2);
  const [stream]=swarm.escape.streams;
  host.position.set(5,2,-4);
  swarm.escape.tick(120);
  const offset=stream.material.uniforms.planetOffset.value.clone().applyQuaternion(stream.quaternion);
  assert.ok(offset.distanceTo(host.position)<1e-6);
  assert.equal(stream.position.length(),0);
  swarm.escape.tick(421);
  assert.equal(swarm.escape.streams.length,0);
});

test('orbital ejecta launch in a single 100ms pulse while city timing stays independent',()=>{
  for(const city of [false,true]){
    const dust=ejectaField(new Group(),{},city);
    dust.update(.1);
    assert.equal(dust.cloud.geometry.instanceCount,city?27:999);
    dust.update(1);
    assert.equal(dust.cloud.geometry.instanceCount,city?263:999);
  }
});
