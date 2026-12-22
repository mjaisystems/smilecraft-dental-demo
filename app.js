// Motion system: GSAP + ScrollTrigger + Lenis (one ticker), fail-visible, reduced-motion safe.
(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Language toggle (key headings)
 const langs=['en','hi','gu'];let li=0;
 const btn=document.querySelector('.lang');
 if(btn)btn.addEventListener('click',()=>{li=(li+1)%3;const L=langs[li];
  document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[L]||el.dataset.en});
  btn.textContent=L==='en'?'EN|हि|ગુ':L==='hi'?'हिन्दी':'ગુજરાતી';});
 // Appointment -> WhatsApp
 const form=document.querySelector('form.book');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
  const msg=`Hi SmileCraft, I am ${d.get('name')}. I want ${d.get('service')} appointment, preferred ${d.get('time')}.`;
  open('https://wa.me/919999999999?text='+encodeURIComponent(msg),'_blank')});
 if(reduced||!window.gsap)return;
 gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis){const lenis=new Lenis({duration:1.15,smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
 // Hero entrance timeline (copy only, never hide LCP image in CSS)
 gsap.timeline({defaults:{ease:'power3.out'}})
  .from('.hero .badge',{y:24,autoAlpha:0,duration:.6})
  .from('.hero h1',{y:44,autoAlpha:0,duration:.85},'-=.35')
  .from('.hero p',{y:30,autoAlpha:0,duration:.7},'-=.5')
  .from('.hero .cta-row',{y:24,autoAlpha:0,duration:.6},'-=.45')
  .from('.float-card',{y:26,autoAlpha:0,stagger:.15,duration:.6},'-=.3');
 // Parallax hero image (desktop)
 if(innerWidth>860)gsap.to('.hero-img img',{yPercent:10,ease:'none',
  scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 // Scroll reveals, batched
 ScrollTrigger.batch('.reveal',{start:'top 88%',onEnter:els=>
  gsap.fromTo(els,{y:46,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,stagger:.1,ease:'power3.out',overwrite:true})});
 // Animated counters
 document.querySelectorAll('[data-count]').forEach(el=>{
  const end=parseFloat(el.dataset.count),dec=el.dataset.dec?1:0;
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>{
   gsap.fromTo(el,{innerText:0},{innerText:end,duration:1.6,ease:'power2.out',
    snap:dec?{innerText:.1}:{innerText:1},
    onUpdate:function(){el.innerText=Number(el.innerText).toFixed(dec)+(el.dataset.suffix||'')}});}});});
 // Magnetic primary CTA (desktop)
 if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.btn.magnetic').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
   gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.28,duration:.4})});
  b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.5,ease:'elastic.out(1,.45)'}));});
 addEventListener('load',()=>ScrollTrigger.refresh());
})();
// Dentist signature: rotating tooth scroll progress + sparkle cursor trail + smile slider
(function(){
 const tooth=document.createElement('div');tooth.id='tooth-progress';
 tooth.innerHTML=`<svg viewBox="0 0 24 24"><path fill="#fff" stroke="#0b6e63" stroke-width="1.2" d="M7 3C4 3 2.5 5 2.8 8c.2 2 .9 3.2 1.3 5 .4 2 .7 7 2.4 7 1.5 0 1.3-4.5 2.5-6 .6-.8 3.4-.8 4 0 1.2 1.5 1 6 2.5 6 1.7 0 2-5 2.4-7 .4-1.8 1.1-3 1.3-5C19.5 5 18 3 15 3c-2 0-2.6.7-4 .7S9 3 7 3z"/></svg><small>0%</small>`;
 document.body.appendChild(tooth);
 const svg=tooth.querySelector('svg'),label=tooth.querySelector('small');
 const body=svg.querySelector('path');
 const lerp=(a,b,t)=>Math.round(a+(b-a)*t);
 const update=()=>{const h=document.documentElement;
  const p=Math.min(1,Math.max(0,h.scrollTop/(h.scrollHeight-h.clientHeight||1)));
  svg.style.transform=`rotate(${p*720}deg) scale(${1+p*.45})`;
  // WHITENING metaphor: yellow -> sparkling white as you scroll
  body.setAttribute('fill',`rgb(${lerp(232,255,p)},${lerp(199,255,p)},${lerp(102,255,p)})`);
  label.innerHTML='Whitening<br>'+Math.round(p*100)+'%'+(p>.97?' ✨':'')};
 addEventListener('scroll',update,{passive:true});update();
 if(matchMedia('(hover:hover)').matches){let last=0;
  addEventListener('mousemove',e=>{const now=Date.now();if(now-last<90)return;last=now;
   const s=document.createElement('div');s.className='sparkle';s.textContent='✦';
   s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);
   setTimeout(()=>s.remove(),820)})}
 document.querySelectorAll('.smile-slider').forEach(sl=>{
  const after=sl.querySelector('.after'),handle=sl.querySelector('.smile-handle');
  const move=x=>{const r=sl.getBoundingClientRect();
   const p=Math.min(96,Math.max(4,(x-r.left)/r.width*100));
   after.style.clipPath=`inset(0 0 0 ${p}%)`;handle.style.left=p+'%'};
  let down=false;
  sl.addEventListener('pointerdown',e=>{down=true;sl.setPointerCapture(e.pointerId);move(e.clientX)});
  sl.addEventListener('pointermove',e=>{if(down)move(e.clientX)});
  sl.addEventListener('pointerup',()=>down=false)});
})();

// v3: clinic doors entrance, tooth dividers, tap-the-tooth, chair slots
(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced && /index\.html$|\/$/.test(location.pathname)){
  const d=document.createElement('div');d.className='clinic-doors';
  d.innerHTML='<div class="door l">🦷 Smile</div><div class="door r">Craft ✨</div>';
  document.body.appendChild(d);
  setTimeout(()=>d.classList.add('open'),450);
  setTimeout(()=>d.remove(),1700);}
 const toothSvg='<svg viewBox="0 0 24 24"><path class="tooth-body" d="M7 3C4 3 2.5 5 2.8 8c.2 2 .9 3.2 1.3 5 .4 2 .7 7 2.4 7 1.5 0 1.3-4.5 2.5-6 .6-.8 3.4-.8 4 0 1.2 1.5 1 6 2.5 6 1.7 0 2-5 2.4-7 .4-1.8 1.1-3 1.3-5C19.5 5 18 3 15 3c-2 0-2.6.7-4 .7S9 3 7 3z"/></svg>';
 document.querySelectorAll('section').forEach((sec,i)=>{
  if(i===0)return;const div=document.createElement('div');
  div.className='tooth-divider';div.innerHTML=toothSvg.repeat(7);
  sec.parentNode.insertBefore(div,sec);});
 const result=document.getElementById('tapResult');
 document.querySelectorAll('.zone').forEach(z=>z.addEventListener('click',()=>{
  document.querySelectorAll('.zone').forEach(x=>x.classList.remove('sel'));
  z.classList.add('sel');
  result.innerHTML=`<h3>🦷 ${z.dataset.t}</h3><p class="price">${z.dataset.p}</p><p>${z.dataset.d}</p>
   <a target="_blank" href="https://wa.me/919999999999?text=${encodeURIComponent('Hi SmileCraft, I have '+z.dataset.t+'. Please book my visit.')}">Book for this on WhatsApp →</a>`;}));
 document.querySelectorAll('.slot').forEach(sl=>sl.addEventListener('click',()=>{
  document.querySelectorAll('.slot').forEach(x=>x.classList.remove('sel'));
  sl.classList.add('sel');
  const sel=document.querySelector('form.book select[name=time]');
  if(sel){sel.innerHTML=`<option>${sl.textContent}</option>`;}}));
})();

// v4 advertisement: rotating problem headlines, problem cards, pain meter, EMI calculator
(function(){
 const lines=['Raat bhar daant dard ne jagaya?','Smile chhupate ho photos mein?','Khana ek side se kha rahe ho?','Painless treatment. Price pehle. Satellite mein.'];
 const r=document.getElementById('rotator');let i=0;
 if(r&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{
  r.classList.add('out');setTimeout(()=>{i=(i+1)%lines.length;r.textContent=lines[i];r.classList.remove('out')},360)},2800);
 document.querySelectorAll('.prob').forEach(card=>card.addEventListener('click',()=>{
  const zone=document.querySelector('.zone.'+card.dataset.go);
  document.querySelector('.tap-tooth-sec').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>zone&&zone.click(),650)}));
 const pr=document.getElementById('painRange'),pres=document.getElementById('painResult');
 const painMsg=v=>v<=3?['😌 Halka dard','Cleaning ₹999 + checkup. Abhi rokna asaan hai.']:
  v<=6?['😣 Medium dard','Cavity likely hai. Filling ₹999+ ya RCT ₹4,999+ — X-ray se confirm hoga.']:
  v<=8?['😖 Tez dard','Wait mat karo — infection badh sakta hai. Aaj hi slot lo, painless RCT ₹4,999+.']:
  ['😱 Emergency level','Abhi WhatsApp karo. Same-day pain relief pehle, treatment plan baad mein.'];
 const updPain=()=>{if(!pr)return;const[t,d]=painMsg(+pr.value);
  pres.innerHTML=`<h3>${t} (${pr.value}/10)</h3><p>${d}</p><a target="_blank" href="https://wa.me/919999999999?text=${encodeURIComponent('Hi SmileCraft, mera dard level '+pr.value+'/10 hai. Slot chahiye.')}">Is dard ke liye slot lo →</a>`};
 if(pr){pr.addEventListener('input',updPain);updPain()}
 const ct=document.getElementById('calcTreat'),cm=document.getElementById('calcMonths'),cr=document.getElementById('calcResult');
 const updCalc=()=>{if(!ct)return;const total=+ct.value,m=+cm.value,emi=Math.round(total/m);
  cr.innerHTML=`<h3>₹${emi.toLocaleString('en-IN')}/mahina × ${m}</h3><p>Total ₹${total.toLocaleString('en-IN')} · 0% EMI options available (demo). Price treatment se pehle confirm.</p>`};
 if(ct){ct.addEventListener('change',updCalc);cm.addEventListener('change',updCalc);updCalc()}
})();

// v4.1 mobile menu
(function(){
 const burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu'),back=document.getElementById('menuBackdrop');
 if(!burger||!menu)return;
 const set=open=>{menu.classList.toggle('open',open);back&&back.classList.toggle('open',open);
  menu.setAttribute('aria-hidden',String(!open));burger.setAttribute('aria-expanded',String(open));
  document.body.style.overflow=open?'hidden':''};
 burger.addEventListener('click',()=>set(true));
 menu.querySelector('.menu-close').addEventListener('click',()=>set(false));
 back&&back.addEventListener('click',()=>set(false));
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
 addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
})();
