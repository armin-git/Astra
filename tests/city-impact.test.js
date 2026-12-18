import test from 'node:test';
import assert from 'node:assert/strict';
import {CityDamage,CityImpacts} from '../src/render/city-impact.js';
import {Group,PerspectiveCamera,Vector3} from 'three';

test('city strike crosses render passes repeatedly without restarting or duplicating',()=>{
  const impacts=new CityImpacts({}),surface=new Group(),camera=new PerspectiveCamera();
  const target=new Vector3(67,41,12);
  camera.position.set(0,-300,115);
  impacts.launch(target,camera,0);
  const s=impacts.slots[0],root=s.root;
  let hits=0;
  for(const [index,ground] of [true,false,false,true,false,true].entries()){
    impacts.tick(.3,()=>hits++);
    camera.position.set(0,0,ground?1.003:62);
    impacts.project(surface,ground,camera,200000);
    assert.ok(root.visible&&root.position.equals(target));
    assert.equal(root.parent,ground?impacts.scene:s.mount);
    assert.equal(s.landed,index>=2);
    assert.ok(Math.abs(s.u.elapsed.value-(.3*(index+1)-.85))<1e-6);
  }
  assert.equal(hits,1);
  assert.equal(impacts.damage.hits.length,1);
  assert.equal(surface.children.length,0);
});

test('city damage survives a save round trip and clears on reset',()=>{
  const city=new CityDamage();
  city.stamp([80,80,12,95,1000]);
  city.stamp([90,85,10,105,2000]);
  city.stamp([-100,-100,10,220,3000,4]);
  assert.ok(city.pixels.some((v,i)=>i%4===1&&v>210));
  const saved=JSON.stringify(city.hits), pixels=city.pixels.slice();
  assert.ok(pixels.some(Boolean));
  city.restore(JSON.parse(saved));
  assert.equal(JSON.stringify(city.hits),saved);
  assert.deepEqual(city.pixels,pixels);
  city.restore([]);
  assert.equal(city.pixels.some(Boolean),false);
});
