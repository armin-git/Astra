import test from 'node:test';
import assert from 'node:assert/strict';
import {CityDamage} from '../src/render/city-impact.js';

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
