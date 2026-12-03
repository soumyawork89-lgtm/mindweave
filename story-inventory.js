'use strict';
// Every family has exactly 18 inventory slots (six companions × three meeting times).
const MW_EDITION_COUNT=18;
function mwInventory(arcs,tier){return arcs.filter(a=>a.tier===tier).flatMap(a=>Array.from({length:MW_EDITION_COUNT},(_,i)=>({id:a.id+'--'+String(i+1).padStart(2,'0'),arc:a.id,tier,seed:1001+i,edition:i+1})));}
function mwInvShuffle(a,r){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function mwInventoryState(arcs,tier,random=Math.random){let families=arcs.filter(a=>a.tier===tier),deck={};for(let a of families)deck[a.id]=mwInvShuffle(Array.from({length:MW_EDITION_COUNT},(_,i)=>i+1),random);return {deck,completed:[],schema:1};}
function mwStage(arcs,tier,state){const inventory=mwInventory(arcs,tier);let completed=new Set(state.completed),stage=Math.min(MW_EDITION_COUNT-1,Math.floor(completed.size/20));let items=inventory.filter(x=>x.edition===state.deck[x.arc]?.[stage]);return {stage:stage+1,completed:completed.size,stageDone:items.filter(x=>completed.has(x.id)).length,items,finished:completed.size===inventory.length,total:inventory.length};}
function mwComplete(arcs,tier,state,id){const s=mwStage(arcs,tier,state);if(!s.items.some(x=>x.id===id)||state.completed.includes(id))return false;state.completed.push(id);return true;}
if(typeof module!=='undefined')module.exports={MW_EDITION_COUNT,mwInventory,mwInventoryState,mwStage,mwComplete};
