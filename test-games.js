const assert=require('node:assert/strict');
const engines=[['bn',require('./games')],['en',require('./games-en')],['hi',require('./games-hi')]];
let questions=0,missions=0;
for(const [lang,{GAMES,generate}] of engines){let count=0;for(const [id] of GAMES)for(let level=1;level<=10;level++)for(let seed=1;seed<=50;seed++){let m=generate(id,level,seed);let baseline=engines[0][1].generate(id,level,seed);assert.deepEqual(m,generate(id,level,seed));assert.equal(m.steps.length,baseline.steps.length);assert(m.steps.length);for(let [i,s] of m.steps.entries()){assert.equal(s.type,baseline.steps[i].type);if(lang!=='bn')assert(!/[\u0980-\u09ff]/.test(JSON.stringify(s)));if(s.type==='question'){assert(s.options.length>=2);assert.equal(new Set(s.options).size,s.options.length);if(s.scored)assert(s.options.includes(s.correct));assert.equal(s.scored,baseline.steps[i].scored);assert.equal(s.options.length,baseline.steps[i].options.length);if(s.scored)assert.equal(s.options.indexOf(s.correct),baseline.steps[i].options.indexOf(baseline.steps[i].correct));count++}}missions++}questions+=count;console.log(`${lang}: PASS ${count} generated questions`)}console.log(`PASS: ${questions} questions across ${missions} missions.`);
for(const [lang,{GAMES,generate,gameTitle}] of engines){
 const titles=new Set();
 for(const [id] of GAMES){
  const trio=[1,4,9].map(level=>generate(id,level,17));
  assert.equal(new Set(trio.map(m=>m.title)).size,3,`${lang}/${id}: duplicate titles across levels`);
  assert.equal(new Set(trio.map(m=>m.steps[0].text)).size,3,`${lang}/${id}: duplicate opening content`);
  for(const m of trio){assert.equal(m.title,gameTitle(id,m.level));assert(!titles.has(m.title));titles.add(m.title);assert(!/\{[A-Z]+\}/.test(JSON.stringify(m)));}
 }
 assert.equal(titles.size,45);console.log(`${lang}: PASS 45 distinct level-specific titles, distinct opening content for all 15 domains`);
}
