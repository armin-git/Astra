import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {ejectaField} from '../src/render/ejecta.js';
import {Showers} from '../src/render/meteors.js';
import {Vector3} from 'three';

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
