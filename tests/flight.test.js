import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as Flight from '../src/flight.js';
import {heightAt,lensAt,moveLens,projectedRadius} from '../src/render/camera.js';
import * as T from 'three';

test('solar shimmer tracks the projected limb across zoom, aspect and render scale',()=>{
  const cam=new T.PerspectiveCamera(),radius=2.04;
  for(const [w,h] of [[1098,901],[390,844],[1920,1080]]){
    let previous=0;
    for(const zoom of [.21,.33,.405]){
      lensAt(cam,zoom,{w,h,radius,x:.56,y:.43});
      const distance=cam.position.length();
      const z=radius**2/distance;
      const limb=new T.Vector3(Math.sqrt(radius**2-z*z),0,z).project(cam);
      const center=new T.Vector3().project(cam);
      const size=projectedRadius(cam,distance,radius,h*2);
      assert.ok(Math.abs(size-(limb.x-center.x)*w)<1e-6);
      assert.ok(size>previous);
      previous=size;
    }
  }
});

test('city rotation moves foreground and skyline right together without translating the eye',()=>{
  for(const z of [.81,.958,1]){
    const cam=new T.PerspectiveCamera(),opts={w:1600,h:900,x:.5,y:.5};
    lensAt(cam,z,opts);
    const eye=cam.position.clone();
    const points=[.65,6].map(k=>new T.Vector3(0,k*heightAt(z),-.19*heightAt(z)).add(eye));
    for(const direction of [1,-1]){
      lensAt(cam,z,{...opts,azimuth:direction*.15});
      assert.ok(cam.position.distanceTo(eye)<1e-10);
      for(const p of points)assert.ok(p.clone().project(cam).x*direction>0);
    }
  }
});

for(const rate of [90,144,240]){
  test('Resting pulse bends back to cursor at '+rate+' Hz',()=>{
    const p=Flight.create(400,300,3),aim={x:400,y:300},dir={x:1,y:0,len:100};
    Flight.burst(p,dir,1,false,1);
    let extent=0,up=0,down=0,maxStep=0,prev={...p};
    for(let i=0;i<rate;i++){
      Flight.advance(p,dir,aim,1/rate,1,false,900,740);
      up=Math.max(up,p.y-300);
      down=Math.min(down,p.y-300);
      extent=Math.max(extent,p.x-400);
      maxStep=Math.max(maxStep,Math.hypot(prev.x-p.x,prev.y-p.y));
      prev={...p};
    }
    assert.ok(maxStep<440/rate,'no single-frame launch');
    assert.ok(extent>75&&extent<=77,'short burst');
    assert.ok(up>20&&down< -20,'curved return');
    assert.ok(Math.abs(p.x-400)<.01&&Math.abs(p.y-300)<.01);
  });
}
test('Steering settles and no snap after target moves mid-pulse',()=>{
  const p=Flight.create(353,204,4);
  const dir={x:1,y:0,len:100};
  Flight.burst(p,dir,1,true,-1);
  let max=0;
  for(let i=0;i<250;i++){
    const aim=i<40?{x:586,y:338}:{x:234,y:470};
    const x=p.x,y=p.y;
    Flight.advance(p,dir,aim,1/120,1,true,800,700);
    max=Math.max(max,Math.hypot(p.x-x,p.y-y));
  }
  assert.ok(max<10);
  assert.ok(Math.hypot(p.x-234,p.y-470)<.01);
});
test('Monotone zoom covers the system and reaches individual houses',()=>{
  const c=new T.PerspectiveCamera();
  const lens={zoom:0,speed:0,goal:1};
  let prev=Infinity;
  for(let i=0;i<500;i++){
    moveLens(lens,1/90);
    lensAt(c,lens.zoom,{w:1920,h:1080,x:.5,y:.5});
    const h=heightAt(lens.zoom);
    assert.ok(h<=prev);
    prev=h;
    assert.ok(c.position.z>1);
    assert.ok(c.projectionMatrix.elements.every(Number.isFinite));
  }
  assert.equal(lens.zoom,1);
  assert.ok((c.position.z-1)*200000<110);
});

test('meteor charge starts after 700ms and caps at ten seconds',()=>{
  for(const ms of [0,100,700])assert.equal(Flight.meteorCharge(ms).scale,1);
  assert.ok(Flight.meteorCharge(701).scale>1);
  assert.equal(Flight.meteorCharge(4000).progress,.25);
  assert.deepEqual(Flight.meteorCharge(6000),{progress:.5,scale:2.5});
  for(const ms of [10000,60000])assert.deepEqual(Flight.meteorCharge(ms),{progress:1,scale:4});
});
