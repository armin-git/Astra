import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {ejectaField} from '../src/render/ejecta.js';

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
