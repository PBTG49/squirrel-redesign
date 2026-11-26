(()=>{
const B=window.SQUIRREL_BRAND||{},$=s=>document.querySelector(s),H=document.documentElement;
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
const S=(b,e)=>L==='bn'?b:e,esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TN={dark:['ডার্ক','Dark'],white:['সাদা','White'],colourful:['রঙিন','Colourful']},nm=k=>TN[k][L==='bn'?0:1];
const P={'#/':'M4 19.5V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2.5ZM4 19.5A2 2 0 0 0 6 21h14','#/c':'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z','#/n':'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0','#/saved':'M6 3h12v18l-6-4-6 4Z','#/me':'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0','#/admin':'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z','#/login':'M10 17l5-5-5-5M15 12H3M15 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4'};
const ico=p=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='${p}'/%3E%3C/svg%3E")`;
const tab=()=>{const k=location.hash.slice(2).split('/')[0];return 'c r p e rm join newc u'.split(' ').includes(k)?'#/c':['','i','add','make','mkq','ei'].includes(k)?'#/':'#/'+k};
const logoImg=()=>{const u=(B.logo||{})[H.dataset.theme];return u?`<img src="${esc2(u)}" alt="">`:'🐿️'};
function setTheme(x,a){if(!TN[x])x='colourful';if(a){H.classList.add('tt');setTimeout(()=>H.classList.remove('tt'),400)}H.dataset.theme=x;ls('theme',x);brand()}
function brand(){const l=$('header .logo');if(l)l.innerHTML=`<span class="lg">${logoImg()}</span><span>${esc2(B.name||'Squirrel Education')}</span>`}
function head(){const h=$('header');if($('#hc')||!h)return;const d=document.createElement('div');d.id='hc';d.innerHTML='<button class="hb" id="hl"></button><button class="hb" id="ht" aria-haspopup="true">◐</button>';h.appendChild(d);$('#hl').onclick=()=>$('#lg')&&$('#lg').click();$('#ht').onclick=e=>{e.stopPropagation();menu()}}
function menu(){const o=$('#thm');if(o){o.remove();return}const m=document.createElement('div');m.id='thm';m.innerHTML=Object.keys(TN).map(k=>`<button class="ghost${H.dataset.theme===k?' on':''}" data-th="${k}"><i class="sw sw-${k}"></i>${nm(k)}</button>`).join('')+`<button class="ghost" data-th="guide">${S('কুইক গাইড','Quick guide')}</button>`;document.body.appendChild(m);m.onclick=e=>{const b=e.target.closest('[data-th]');if(!b)return;const k=b.dataset.th;m.remove();k==='guide'?onboard():setTheme(k,1)}}
document.addEventListener('click',e=>{if(!e.target.closest('#thm'))$('#thm')&&$('#thm').remove()});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#thm')&&$('#thm').remove()});
function pnudge(){let b=$('#pn');const ok=typeof user!=='undefined'&&user&&cur();const id=ok?'pn_'+user.id:'';if(ok&&location.hash==='#/me')ls(id,'1');const show=ok&&!ls(id)&&ls('ob')==='1';if(!show){b&&b.remove();return}if(b)return;b=document.createElement('div');b.id='pn';b.innerHTML=`<span>${S('প্রোফাইল সাজাও: নাম, ইউজারনেম, অ্যাভাটার।','Finish your profile: name, username, avatar.')}</span><a href="#/me">${S('ঠিক করো','Set up')}</a><button class="ghost" id="pnx">${S('পরে','Later')}</button>`;$('main').before(b);$('#pnx').onclick=()=>{ls(id,'1');b.remove()}}
function skin(){const n=$('#nav');if(!n)return;no.disconnect();head();brand();
n.querySelectorAll('a').forEach(a=>{const h=a.getAttribute('href');if(P[h])a.style.setProperty('--i',ico(P[h]));a.classList.toggle('cur',h===tab());
if(h==='#/n'){a.setAttribute('aria-label',t('notif'));a.innerHTML=S('নোটিশ','Alerts')+(unread?`<b class="bdg">${unread}</b>`:'')}
if(h==='#/saved')a.textContent=t('savd')});
const hl=$('#hl');if(hl){hl.textContent=L==='bn'?'EN':'বাং';hl.setAttribute('aria-label',S('ভাষা','Language'))}
$('#ht').setAttribute('aria-label',S('থিম','Theme'));pnudge();no.observe(n,{childList:true})}
const no=new MutationObserver(skin);
new MutationObserver(()=>requestAnimationFrame(()=>document.querySelectorAll('#list,#pl,#rq,#uq').forEach(e=>e.classList.toggle('sk',e.textContent.trim()==='…')))).observe($('#app'),{childList:true,subtree:true});
addEventListener('hashchange',()=>{const a=$('#app');a.classList.remove('in');void a.offsetWidth;a.classList.add('in');scrollTo(0,0);pnudge()});
const G=[[P['#/'],'লাইব্রেরি','Library','গাইড, নোট, ফ্ল্যাশকার্ড, কুইজ আর আগের প্রশ্নপত্র। "যাচাইকৃত" মানে বিশ্বস্ত ব্যক্তিরা দেখে নিশ্চিত করেছেন। "যাচাই হয়নি" মানে কমিউনিটির তৈরি।','Guides, notes, flashcards, quizzes and past papers. Verified means trusted reviewers checked it. Unverified is made by the community.'],
['M4 8h12v12H4zM8 4h12v12','ফ্ল্যাশকার্ড ও কুইজ','Flashcards and quizzes','কার্ড উল্টাও, যেটা জানো সেটা চিহ্নিত করো। লগইন থাকলে তোমার অগ্রগতি মনে রাখা হয়।','Flip cards and mark what you know. When you are logged in, your progress is remembered.'],
[P['#/c'],'কমিউনিটি','Community','কমিউনিটিতে যোগ দাও, পোস্ট করো, প্রশ্ন করে সেরা উত্তর বেছে নাও। উত্তরে উত্তর দাও, ভোট দাও, @ইউজারনেম দিয়ে কাউকে ডাকো।','Join communities, post, and ask questions to pick a best answer. Reply in threads, vote, and mention people with @username.'],
[P['#/admin'],'নিরাপদ থাকো','Stay safe','রিপোর্ট ও ব্লক করা যায়। এক ডিভাইসে একাধিক অ্যাকাউন্ট রেখে পাল্টাতে পারো। প্রাইভেট কমিউনিটিতে শুধু আমন্ত্রিতরা ঢোকে।','Report content and block users. Keep several accounts on one device and switch between them. Private communities are invite-only.']];
function onboard(){if($('#ob'))return;const o=document.createElement('div');o.id='ob';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);
const ST=['w','g0','g1','g2','g3','l','t','s'],li=ST.indexOf('l');let i=0;
const done=go=>{ls('ob','1');o.classList.add('out');setTimeout(()=>{o.remove();if(go)location.hash=go;pnudge()},220)};
const draw=()=>{const s=ST[i],g=s[0]==='g'?G[+s[1]]:null,last=i===ST.length-1,lock=B.requireConsent&&s==='l';let h='';
if(s==='w')h=`<span class="lg lgb">${logoImg()}</span><h1>${esc2(B.name||'Squirrel Education')}</h1><p>${t('tag')}</p><div class="lt">${['bn','en'].map(x=>`<button class="ghost${L===x?' on':''}" data-l="${x}">${x==='bn'?'বাংলা':'English'}</button>`).join('')}</div>`;
else if(g)h=`<i class="gi" style="--i:${ico(g[0])}"></i><h1>${g[L==='bn'?1:2]}</h1><p>${g[L==='bn'?3:4]}</p>`;
else if(s==='l'){const bl=k=>((B[k]||{})[L]||[]).map(x=>`<li>${esc2(x)}</li>`).join(''),lk=k=>(B.links||{})[k]?`<a href="${esc2(B.links[k])}" target="_blank" rel="noopener">${S('পুরো লেখা পড়ো','Read the full text')}</a>`:`<small class="m">${S('পুরো লেখার লিংক এখনও দেওয়া হয়নি','Full document link not set yet')}</small>`;
h=`<h1>${S('গোপনীয়তা ও শর্তাবলি','Privacy and Terms')}</h1>`+['privacy','terms'].map(k=>`<details${k==='privacy'?' open':''}><summary>${k==='privacy'?S('গোপনীয়তার সারকথা','Privacy summary'):S('শর্তাবলির সারকথা','Terms summary')}</summary><ul>${bl(k)}</ul>${lk(k)}</details>`).join('')+(lock?`<label class="ck"><input type="checkbox" id="ag">${S('আমি পড়েছি ও রাজি','I have read and agree')}</label>`:'')}
else if(s==='t')h=`<h1>${S('একটি থিম বেছে নাও','Pick a look')}</h1><div class="tg">${Object.keys(TN).map(k=>`<button class="ghost${H.dataset.theme===k?' on':''}" data-th="${k}"><i class="sw sw-${k}"></i>${nm(k)}</button>`).join('')}</div>`;
else h=`<h1>${S('শুরু করা যাক','Ready when you are')}</h1><p>${S('অ্যাকাউন্ট ছাড়াই লাইব্রেরি ঘুরে দেখা যায়। পোস্ট বা সংরক্ষণ করতে অ্যাকাউন্ট লাগে।','You can browse without an account. Posting and saving need one.')}</p>`;
const btn=last?`<button id="lgn">${S('লগইন বা নতুন অ্যাকাউন্ট','Log in or sign up')}</button><button class="ghost" id="gst">${S('অতিথি হিসেবে চালিয়ে যাও','Continue as guest')}</button>`:`<button id="nx">${S('এগিয়ে যাও','Next')}</button>`+(lock?'':`<button class="ghost" id="sk">${g?S('গাইড বাদ দাও','Skip guide'):S('বাদ দাও','Skip')}</button>`)+(i>0?`<button class="ghost" id="bk">${S('পিছনে','Back')}</button>`:'');
o.innerHTML=`<div class="obi"><div class="dots">${ST.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>${h}<div class="obb">${btn}</div></div>`;
const on=(q,f)=>{const e=o.querySelector(q);if(e)e.onclick=f};
o.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(L!==b.dataset.l)$('#lg')&&$('#lg').click();draw()});
o.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.th,1);draw()});
on('#nx',()=>{i++;draw()});on('#bk',()=>{i--;draw()});on('#sk',()=>{i=g?li:s==='w'?(B.requireConsent?li:ST.length-1):i+1;draw()});
on('#lgn',()=>done('#/login'));on('#gst',()=>done());
if(lock){const c=$('#ag'),n=$('#nx');n.disabled=!c.checked;c.onchange=()=>{n.disabled=!c.checked}}
const f=o.querySelector('#nx,#lgn');f&&f.focus({preventScroll:true})};draw()}
setTheme(ls('theme')||H.dataset.theme,0);skin();if(ls('ob')!=='1')onboard();
})();
