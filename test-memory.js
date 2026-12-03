'use strict';
const assert=require('node:assert/strict');const {MW_STORY_DATA,mwBuild,MW_RECALL}=require('./journey-engine');
let stories=0,questions=0;
for(const a of MW_STORY_DATA)for(const lang of ['en','bn','hi'])for(let seed=1001;seed<=1018;seed++){
 const chapters=[0,1,2].map(ch=>mwBuild(a.id,ch,lang,seed,Array.from({length:ch},(_,chapter)=>({chapter,choice:0}))));
 const all=chapters.flatMap(c=>c.steps);const encoding=all[0].text;const end=all.findIndex(x=>x.storyEnd),intro=all.findIndex(x=>x.assessmentIntro);assert(end>0&&intro===end+1);assert.equal(all.filter(s=>s.encode).length,1);assert(!all.slice(0,intro+1).some(s=>s.scored));const q=all.slice(intro+1);assert.equal(q.length,{easy:3,middle:5,hard:7}[a.tier]);
 for(const [i,item] of q.entries()){assert(item.scored&&item.assessment&&item.recall);assert.equal(item.questionNumber,i+1);assert.equal(item.questionTotal,q.length);assert.equal(item.recall_origin_chapter,0);assert.equal(item.resolve,MW_RECALL[lang].ack);assert(!item.hint);for(const answer of item.correct.split(' → '))assert(encoding.includes(answer),`${a.id} ${lang} ${seed} ${answer}`);questions++;}stories++;
}
console.log(`PASS: ${stories} localized story editions; ${questions} post-story questions, no scored question before the ending, no answer feedback between questions, all answers in original story.`);
