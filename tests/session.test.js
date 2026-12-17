import {test} from 'node:test';
import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';

function simulate(source,seed=19567){
  const noop=()=>{},nodes={},saved={};
  const math=Object.create(Math);
  math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const node=()=>({dataset:{},style:{},addEventListener:noop,getContext:()=>({setTransform:noop})});
  const context=vm.createContext({
    document:{body:node(),getElementById:id=>nodes[id]??=node(),addEventListener:noop},
    window:{addEventListener:noop},innerWidth:1440,innerHeight:850,devicePixelRatio:1,
    localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},
    performance,Math:math,matchMedia:()=>({matches:false}),requestAnimationFrame:noop,
    structuredClone,Sound:{start:noop,set:noop,fx:noop,title:()=>''},World:{create:()=>null},
    assert,console
  });
  vm.runInContext(fs.readFileSync('game.js','utf8'),context);
  vm.runInContext(source,context);
}

test('Weaving, classic damage, pause and checkpoint retry',()=>simulate(`
  cfg.assist=false;begin();launch();
  player.x=420;player.y=300;orbs=[{x:470,y:350,gold:true}];foes=[{x:450,y:330}];
  trails=Array.from({length:31},(_,i)=>({x:470+70*Math.cos(Math.PI*(1.25+i/15)),y:350+70*Math.sin(Math.PI*(1.25+i/15))}));
  weave();assert.equal(run.food,9);assert.equal(run.loops,1);assert.equal(foes.length,0);
  for(let i=0;i<3;i++){immune=0;hurt(null)}
  step(1/90);assert.equal(modal,'lost');
  action('resume');assert.equal(player.hp,3);assert.equal(run.food,0);
  panel('pause');action('home');action('resume');
  assert.equal(mode,'run');
`));

for(let bits=0;bits<16;bits++)test('Guided run with 4 rapid clicks per era, loadout '+bits,()=>simulate(`
  assert.equal(cfg.assist,true);
  begin();launch();
  for(let stage=0;stage<5;stage++){
    assert.equal(run.stage,stage);
    assert.equal(run.genes.length,stage);
    assert.equal(player.hp,maxHP());
    for(let i=0;i<4;i++)doDash();
    for(let t=0;t<550&&mode==='run'&&!vortex;t++)step(1/120);
    if(stage<4){
      assert.equal(modal,'choice');
      action('gene'+((${bits}>>stage)&1));
    }else{
      assert.ok(vortex);
      for(let i=0;i<4;i++)doDash();
      for(let t=0;t<550&&mode==='run';t++)step(1/120);
      assert.equal(modal,'won');
    }
  }
  assert.equal(checkpoint,null);
  assert.equal(unlocked.stage,4);
  assert.ok(run.score>0);
`,42512+bits));

test('Assist shields the player and wisps harvest without clicks',()=>simulate(`
  begin();launch();
  for(let t=0;t<850;t++){
    if(t%40===0)hurt(null);
    step(1/90);
  }
  assert.ok(run.food>=4);
  assert.equal(player.hp,maxHP());
`));

test('English interface and self-contained game build',()=>{
  const s=fs.readFileSync('Astra-Evolve.html','utf8');
  assert.ok(!/[\u0600-\u06ff]/.test(s));
  assert.doesNotMatch(s,/assets\/origin.png|script src=|<img /);
  assert.ok(s.includes('World Forge'));
  const [,js]=s.match(/<script>([\s\S]+?)<\/script>/);
  new Function(js);
});

