'use strict';
(() => {
 const labels={bn:['MindWeave','গল্পে গল্পে মনের অনুশীলন','⌂ মূল পাতা','🌐 ভাষা বদলান','নিজের সময়ে, নিজের আনন্দে।','লোড হচ্ছে…'],en:['MindWeave','Remember. Explore. Connect.','⌂ Home','🌐 Change language','Play at your own pace.','Loading…'],hi:['MindWeave','कहानियों के साथ मानसिक अभ्यास','⌂ मुख्य पृष्ठ','🌐 भाषा बदलें','अपनी गति से, अपने आनंद के लिए खेलें।','लोड हो रहा है…']};
 const $=id=>document.getElementById(id);
 const script=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src+'?v=2.5';const t=setTimeout(()=>{s.remove();reject(new Error('Script load timed out: '+src))},12000);s.onload=()=>{clearTimeout(t);resolve()};s.onerror=()=>{clearTimeout(t);reject(new Error('Unable to load '+src))};document.head.append(s)});
 let loading=false; $('home').onclick=()=>location.reload();
 async function choose(lang){if(loading||!Object.hasOwn(labels,lang))return;loading=true;document.querySelectorAll('[data-lang]').forEach(b=>b.disabled=true);$('language-status').textContent=labels[lang][5];window.MONER_LANGUAGE=lang;document.documentElement.lang=lang;const [name,tag,home,change,footer]=labels[lang];$('brand-name').textContent=name;$('brand-tag').textContent=tag;$('home').textContent=home;$('admin-link').textContent={bn:'🔒 গবেষক লগইন',en:'🔒 Admin sign-in',hi:'🔒 व्यवस्थापक लॉगिन'}[lang];$('language-change').textContent=change;$('footer-text').textContent=footer;document.title='MindWeave — '+tag;const suffix=lang==='bn'?'':'-'+lang;
 try{await Promise.all([script('onboarding.js'),script('games'+suffix+'.js')]);await script('app'+suffix+'.js');}catch(e){const status=$('language-status');if(status){status.textContent='Unable to load. Reload and try again. / আবার চেষ্টা করুন। / फिर कोशिश करें।';const retry=document.createElement('button');retry.textContent='Reload / আবার / फिर से';retry.onclick=()=>location.reload();status.after(retry);}console.error(e);}}
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.lang)));
 if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(console.warn);
})();
