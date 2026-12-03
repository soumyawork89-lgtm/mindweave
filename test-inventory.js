'use strict';
const assert=require('node:assert/strict');
const {MW_STORY_DATA,mwBuild,mwEditionTitle}=require('./journey-engine');
const {mwInventory,mwInventoryState,mwStage,mwComplete}=require('./story-inventory');
let total=0,chapters=0,actions=0,stages=0;
for(const tier of ['easy','middle','hard']){
 const items=mwInventory(MW_STORY_DATA,tier);assert.equal(items.length,360);assert.equal(new Set(items.map(x=>x.id)).size,360);assert.equal(new Set(items.map(x=>x.arc)).size,20);total+=items.length;
 for(const lang of ['bn','en','hi']){
  const titles=items.map(x=>mwEditionTitle(MW_STORY_DATA.find(a=>a.id===x.arc),lang,x.seed));assert.equal(new Set(titles).size,360);
  for(const x of items)for(let ch=0;ch<3;ch++){
   const history=Array.from({length:ch},(_,chapter)=>({chapter,choice:chapter%2})),game=mwBuild(x.arc,ch,lang,x.seed,history);chapters++;
   assert(!/\{\w+\}/.test(JSON.stringify(game)));assert(game.steps[0].text.length>0);
   for(const q of game.steps.filter(q=>q.type==='question')){actions++;assert.equal(q.options.length,new Set(q.options).size);if(q.scored){assert(q.resolve&&q.assessment&&!q.hint);assert(q.interaction==='sequence'?q.correct.split(' → ').every(o=>q.options.includes(o)):q.options.includes(q.correct));}}
  }
  for(const arc of new Set(items.map(x=>x.arc))){const openings=items.filter(x=>x.arc===arc).map(x=>mwBuild(arc,0,lang,x.seed,[]).steps[0].text);assert.equal(new Set(openings).size,18,`Opening variations: ${arc}/${lang}`)}
 }
 const p=mwInventoryState(MW_STORY_DATA,tier);const seen=new Set();
 for(let n=1;n<=18;n++){let stage=mwStage(MW_STORY_DATA,tier,p);assert.equal(stage.stage,n);assert.equal(stage.items.length,20);assert.equal(stage.stageDone,0);assert.equal(new Set(stage.items.map(x=>x.arc)).size,20);if(n<18)assert.equal(mwComplete(MW_STORY_DATA,tier,p,items.find(x=>!stage.items.includes(x)&&!stage.items.some(y=>y.id===x.id)&&!seen.has(x.id)).id),false);for(let i=0;i<20;i++){let item=stage.items[i];assert(!seen.has(item.id));seen.add(item.id);assert(mwComplete(MW_STORY_DATA,tier,p,item.id));assert.equal(mwComplete(MW_STORY_DATA,tier,p,item.id),false);if(i<19)assert.equal(mwStage(MW_STORY_DATA,tier,p).stage,n);}stages++;}
 assert.equal(seen.size,360);assert(mwStage(MW_STORY_DATA,tier,p).finished);assert.equal(mwStage(MW_STORY_DATA,tier,p).completed,360);
}
console.log(`PASS: ${total} inventory editions, ${chapters} localized chapter instances, ${actions} interactive action instances, ${stages} stage transitions; all 20-family collections exhausted without repeats or premature unlocks.`);
