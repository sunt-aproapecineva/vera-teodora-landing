// Tot comportamentul paginii (meniu, animații, profiluri, formular, ofertă).
// Rulează o singură dată, după ce React a pus markup-ul în pagină.
// Salvarea înscrierii e în src/lib/inscriere.ts (window.trimiteInscrierea).
let started=false;
export function initLanding(){
if(started)return;started=true;
{
document.documentElement.classList.add('js');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* meniu */
const nav=document.getElementById('nav'),burger=document.getElementById('burger');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Închide meniul':'Deschide meniul')});
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}));

/* titluri care urcă din mască + rânduri care se „dezbat” */
const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}},{threshold:.35});
document.querySelectorAll('.rv-h').forEach(h=>io.observe(h));
document.querySelectorAll('#drafts li').forEach((li,i)=>{li.querySelector('s').style.transitionDelay=(i*.08+.25)+'s';li.querySelector('s').style.setProperty('--d',i);io.observe(li)});

/* programul: carduri care intră din dreapta + tabul activ */
const pcs=[...document.querySelectorAll('.pc')],pbt=[...document.querySelectorAll('#ptabs button')];
const rev=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');rev.unobserve(e.target)}},{threshold:.15});
const act=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const i=+e.target.dataset.i;pbt.forEach((b,k)=>b.classList.toggle('act',k===i))}},{threshold:.6});
pcs.forEach(c=>{rev.observe(c);act.observe(c)});
setTimeout(()=>pcs.forEach(c=>c.classList.add('in')),4000);
pbt.forEach(b=>b.addEventListener('click',()=>pcs[+b.dataset.t].scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})));

/* Teodora: scena cu marginea de sus ruptă, ca foaia din primul ecran */
{const ts=document.getElementById('tstage');let r=7,pts=['0% 100%'];
 for(let i=0;i<=40;i++){r=Math.max(1.5,Math.min(9,r+(Math.sin(i*2.3)*1.6+((i*37)%7-3)*.7)));pts.push(`${i*2.5}% ${r.toFixed(2)}%`)}
 pts.push('100% 100%');ts.style.setProperty('--rip',`polygon(${pts.join(',')})`);
 const tv=[ts,document.getElementById('vstage'),...document.querySelectorAll('.proofs figure')];
 if(RM)tv.forEach(x=>x.classList.add('in'));else tv.forEach(x=>rev.observe(x));}

/* profiluri: taburi cu progres automat + mesajul vocal */
const P=[
 {h:'Dacă te îndoiești de tine',p:'Pentru cine tace ca să nu greșească.',i:['Treci de blocajele din vorbire.','Știi ce să faci cu emoțiile și cu frica de judecată.','Îți spui părerea mai sigur pe tine.','Vocea ta începe să sune a încredere.','Nu mai lași pe altcineva să vorbească în locul tău.'],tag:'spus din prima',d:'0:12',s:3},
 {h:'Dacă ești mai tăcut din fire',p:'Pentru cine are idei bune și le spune acasă, după.',i:['Te faci ascultat fără să-ți schimbi felul de a fi.','Găsești repede cuvintele într-o discuție pe loc.','Intri în conversație și îți ții punctul de vedere.','Felul tău discret devine prezență.','Ideile bune nu mai rămân la tine.'],tag:'spus la ședință',d:'0:34',s:11},
 {h:'Dacă ești la facultate',p:'Pentru examene, prezentări și primul interviu.',i:['Vorbești clar la examen, la prezentare și la interviu.','Îți găsești și îți ordonezi ideile repede.','Îți argumentezi punctul de vedere.','Ieși în evidență acolo unde toți concurează.','Ești mai sigur în momentele care îți decid cariera.'],tag:'spus la interviu',d:'0:48',s:23},
 {h:'Dacă ai afacerea ta',p:'Pentru prezentări, negocieri și oamenii din echipă.',i:['O idee bună devine o idee care convinge.','Prezinți, convingi și negociezi.','Vorbești cu autoritate, fără să ridici tonul.','Porți discuțiile grele.','Oamenii te urmează când vorbești.'],tag:'spus la negociere',d:'1:05',s:37}
];
const tb=[...document.querySelectorAll('#tbar button')],slab=document.getElementById('slab'),prog=document.getElementById('prog');
const ph=document.getElementById('ph'),pp=document.getElementById('pp'),pi=document.getElementById('pi'),psw=document.getElementById('pswap');
const wave=document.getElementById('wave'),vtag=document.getElementById('vtag'),vdur=document.getElementById('vdur');
const NB=30;wave.innerHTML='<i></i>'.repeat(NB);const bars=[...wave.children];
const rnd=s=>()=>((s=Math.sin(s)*10000)-Math.floor(s));
let cur=0,el=0,auto=false,paused=false;
const setWave=k=>{const r=rnd(P[k].s+1);const hot=Math.floor(r()*NB*.6+NB*.2);bars.forEach((b,i)=>{const env=Math.sin(Math.PI*(i+.5)/NB);b.style.height=Math.round(14+env*70*(.35+.65*r()))+'%';b.style.transitionDelay=(RM?0:i*.022)+'s';b.classList.toggle('hot',i<=hot)})};
const show=(k,inst)=>{cur=k;el=0;slab.style.transform='translateX('+k*100+'%)';
 tb.forEach((b,i)=>{b.classList.toggle('act',i===k);b.setAttribute('aria-selected',i===k)});
 const fill=()=>{ph.textContent=P[k].h;pp.textContent=P[k].p;pi.innerHTML=P[k].i.map(t=>'<li>'+t+'</li>').join('');vtag.textContent=P[k].tag;vdur.textContent=P[k].d};
 setWave(k);
 if(inst||RM){fill();return}
 psw.classList.add('out');pi.classList.add('out');setTimeout(()=>{fill();psw.classList.remove('out');pi.classList.remove('out')},230)};
tb.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;prog.style.transform='scaleX(0)';show(i)}));
const tbar=document.getElementById('tbar');tbar.addEventListener('pointerenter',()=>paused=true);tbar.addEventListener('pointerleave',()=>paused=false);
let pvis=false;new IntersectionObserver(es=>{pvis=es[0].isIntersecting},{threshold:.2}).observe(document.getElementById('profiluri'));
let lt=performance.now();
const tick=t=>{const dt=Math.min(50,t-lt);lt=t;if(auto&&pvis&&!paused){el+=dt;if(el>=4200)show((cur+1)%4);prog.style.transform='scaleX('+(el/4200)+')'}requestAnimationFrame(tick)};
show(0,true);requestAnimationFrame(tick);
const pfr=document.getElementById('pfr'),vm=document.getElementById('vm'),pimg=document.getElementById('pimg');
if(!RM){pfr.addEventListener('pointermove',e=>{const r=pfr.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 vm.style.transform='translate('+x*28+'px,'+y*28+'px) rotateX('+(-y*8)+'deg) rotateY('+(x*8)+'deg)';pimg.style.transform='translate('+(-x*20)+'px,'+(-y*12)+'px)'});
 pfr.addEventListener('pointerleave',()=>{vm.style.transform='';pimg.style.transform=''})}

/* banda cu companiile */
const C=[['BCR','c1'],['Raiffeisen Bank','c2'],['Vodafone','c4'],['Banca Transilvania','c2'],['SIGNAL IDUNA','c3'],['Black Sea Oil & Gas','c4'],['OMV Petrom','c1'],['Globalworth','c2'],['Orange','c1'],['Electromontaj','c4'],['ROMGAZ','c3']];
document.getElementById('track').innerHTML=[0,1,2].map(()=>C.map(([n,c])=>'<div class="cell '+c+'">'+n+'</div>').join('')).join('');


/* v3 hero: un singur ceas pentru litere, iconițe și culoarea panoului */
{const hero=document.getElementById('sus'),its=[...hero.querySelectorAll('.it')],icos=its.map(x=>x.querySelector('.ico')),chs=its.map(x=>[...x.querySelectorAll('.ch')]),uls=its.map(x=>x.querySelector('.ul path')),lys=[...hero.querySelectorAll('.ly')],rez=document.getElementById('rez');
 const figs=document.getElementById('figs'),fv=figs.querySelector('.fv'),ft=figs.querySelector('.ft');
 const SL=2300,N=its.length,XF=800,oc=x=>1-Math.pow(1-x,3),ox=x=>x===1?1:1-Math.pow(2,-10*x),ic=x=>x*x*x,cl=x=>Math.max(0,Math.min(1,x));
 const navEl=document.getElementById('nav');
 const onS=()=>navEl.classList.toggle('show',scrollY>hero.offsetHeight*.6);addEventListener('scroll',onS,{passive:true});onS();
 requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.add('on')));
 if(RM){its.forEach((x,i)=>x.style.opacity=i===0?1:0);lys.forEach((l,i)=>l.style.opacity=i===0?1:0);fv.style.transform=ft.style.transform='none'}
 else{
  const clk=document.documentElement.animate([{opacity:1},{opacity:1}],{duration:1e9});
  document.addEventListener('visibilitychange',()=>document.hidden?clk.pause():clk.play());
  let hvis=true;new IntersectionObserver(e=>{hvis=e[0].isIntersecting},{threshold:0}).observe(hero);
  let px=0,py=0,sx=0,sy=0;
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5});
  hero.addEventListener('pointerleave',()=>{px=py=0});
  const t0=performance.now();
  const frame=()=>{requestAnimationFrame(frame);if(!hvis)return;const t=(clk.currentTime||0)+SL*.0;
   const k=Math.floor(t/SL),i=k%N,lt=t-k*SL;
   its.forEach((x,j)=>{
    if(j!==i){if(x.style.opacity!=='0')x.style.opacity=0;return}
    x.style.opacity=1;
    const cs=chs[j],L=cs.length;
    cs.forEach((c,n)=>{let o,y,r,b,sc;
     const ein=ox(cl((lt-120-n*42)/620));
     const lo=lt-(SL-520)-n*26,eout=ic(cl(lo/360));
     o=ein*(1-eout);y=.55*(1-ein)-.28*eout;r=10*(1-ein);b=9*(1-ein)+7*eout;sc=.9+.1*ein;
     c.style.opacity=o;c.style.transform=`translateY(${y}em) rotate(${r}deg) scale(${sc})`;c.style.filter=b>.08?`blur(${b}px)`:'none'});
    const ie=oc(cl(lt/560)),io=ic(cl((lt-(SL-460))/380)),bob=Math.sin(t/620)*.028,rot=Math.sin(t/900)*3;
    icos[j].style.opacity=1-io;icos[j].style.filter=io>.02?`blur(${8*io}px)`:'none';
    icos[j].style.transform=`translateY(${bob-.18*io}em) scale(${.6+.4*ox(ie)}) rotate(${-18*(1-ie)+rot}deg)`;
    const ud=oc(cl((lt-120-L*42-180)/520)),uo=cl((lt-(SL-520))/300);
    uls[j].style.strokeDashoffset=1-ud;uls[j].style.opacity=1-uo});
   let a=i,bb=i,m=0;
   if(lt>SL-XF/2){bb=(i+1)%N;m=(lt-(SL-XF/2))/XF}else if(lt<XF/2){a=(i+N-1)%N;m=(lt+XF/2)/XF}
   m=m*m*(3-2*m);
   const dx=Math.sin(t/5200)*2.2,dy=Math.cos(t/6100)*1.6;
   lys.forEach((l,j)=>{l.style.opacity=j===a&&j===bb?1:j===a?1-m*.55:j===bb?m:0;l.style.zIndex=j===bb?2:1;l.style.transform=`translate(${dx}%,${dy}%) scale(1.08)`});
   rez.classList.toggle('flash',i===N-1&&lt>500&&lt<1600);
   sx+=(px-sx)*.06;sy+=(py-sy)*.06;
   const rise=ox(cl((performance.now()-t0-250)/1400)),rise2=ox(cl((performance.now()-t0-420)/1400)),br=Math.sin(t/1800);
   fv.style.transform=`translate(${sx*-14}px,${40*(1-rise)+sy*-6+br*2}px)`;
   ft.style.transform=`translate(${sx*-26}px,${40*(1-rise2)+sy*-10-br*2}px)`};
  requestAnimationFrame(frame)}}

/* finalul: „Vino” intră literă cu literă când ajungi la el */
{const f=document.getElementById('final');
 if(RM)f.classList.add('in');else new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){f.classList.add('in');o.disconnect()}},{threshold:.35}).observe(f)}
/* v4: ciorna, butonul de DM care copiază TEODORA, bara de jos */
{if(/ciorna/.test(location.search+location.hash))document.documentElement.classList.add('ciorna');
 const toast=document.getElementById('toast');let tt;
 const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3800)};
 document.querySelectorAll('.js-form').forEach(a=>a.addEventListener('click',()=>{
}));
 const mb=document.getElementById('mbar'),hero=document.getElementById('sus'),fin=document.getElementById('final');
 let finVis=false;new IntersectionObserver(e=>{finVis=e[0].isIntersecting;upd()},{threshold:.05}).observe(fin);
 const upd=()=>mb.classList.toggle('show',scrollY>hero.offsetHeight*.8&&!finVis);
 addEventListener('scroll',upd,{passive:true});upd();}
}

/* formularul de înscriere + pagina de mulțumire
   Lovable: înlocuiește window.trimiteInscrierea cu insertul în baza de date (vezi LOVABLE.md). */

{const fm=document.getElementById('fm'),f=document.getElementById('fmf'),er=document.getElementById('fme'),go=document.getElementById('fmg'),ty=document.getElementById('multumim');
 const sum=()=>{const t=f.querySelector('input[name=tarif]:checked');document.getElementById('fmsum').textContent=t?((window.__pret&&window.__pret[t.value])||t.value)+' €':'—'};f.addEventListener('change',sum);
 const open=(t,pl)=>{er.textContent='';if(t){const r=f.querySelector('input[name=tarif][value="'+t+'"]');if(r)r.checked=true}
  const q=f.querySelector('input[name=plata][value="'+(pl||'avans')+'"]');if(q)q.checked=true;sum();
  if(typeof fm.showModal==='function'){fm.showModal()}else{fm.setAttribute('open','')}
  document.documentElement.classList.add('lock');setTimeout(()=>f.querySelector('input[name=nume]').focus({preventScroll:true}),60)};
 const close=()=>{fm.close?fm.close():fm.removeAttribute('open')};
 fm.addEventListener('close',()=>document.documentElement.classList.remove('lock'));
 fm.addEventListener('click',e=>{if(e.target===fm)close()});
 document.getElementById('fmx').addEventListener('click',close);
 document.querySelectorAll('.js-form').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open(a.dataset.tarif,a.dataset.plata)}));
 const showTy=(nume,tarif,plata)=>{document.getElementById('tyn').textContent=nume?', '+nume:'';
  document.getElementById('tyr').textContent='27–28 februarie · Chișinău'+(tarif?(tarif==='449'?' · ambele zile, ':' · sâmbătă, ')+((window.__pret&&window.__pret[tarif])||tarif)+' €':'')+(plata==='integral'?' · plătești toată suma':plata==='avans'?' · avans 100 €':'');
  ty.classList.add('on');ty.setAttribute('aria-hidden','false');document.documentElement.classList.add('lock');
  if(location.hash!=='#multumim')history.pushState(null,'','#multumim');ty.querySelector('#tyb').focus({preventScroll:true})};
 const hideTy=()=>{ty.classList.remove('on');ty.setAttribute('aria-hidden','true');document.documentElement.classList.remove('lock')};
 document.getElementById('tyb').addEventListener('click',()=>{hideTy();if(location.hash==='#multumim')history.replaceState(null,'',location.pathname+location.search)});
 addEventListener('popstate',()=>{if(location.hash!=='#multumim')hideTy()});
 if(location.hash==='#multumim')showTy('','');
 if(location.hash==='#inscriere')open();
 const bad=(el,m)=>{el.setAttribute('aria-invalid','true');er.textContent=m;el.focus();return true};
 f.addEventListener('input',e=>{e.target.removeAttribute&&e.target.removeAttribute('aria-invalid');er.textContent=''});
 f.addEventListener('submit',async e=>{e.preventDefault();
  const d=Object.fromEntries(new FormData(f));d.nume=(d.nume||'').trim();d.telefon=(d.telefon||'').trim();d.email=(d.email||'').trim();d.instagram=(d.instagram||'').trim();
  if(d.nume.length<3&&bad(f.nume,'Scrie-ți numele și prenumele.'))return;
  if(d.telefon.replace(/\D/g,'').length<8&&bad(f.telefon,'Verifică numărul de telefon.'))return;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)&&bad(f.email,'Verifică emailul.'))return;
  if(!d.tarif){er.textContent='Alege tariful.';return}
  d.trimis_la=new Date().toISOString();d.sursa=location.href;
  go.disabled=true;go.textContent='Se trimite…';
  try{const ok=await window.trimiteInscrierea(d);if(ok===false)throw 0;
   close();f.reset();showTy(d.nume.split(/\s+/)[0],d.tarif,d.plata)}
  catch(x){er.textContent='Nu s-a trimis. Mai încearcă o dată.'}
  finally{go.disabled=false;go.textContent='Trimit înscrierea'}});
}

/* oferta pentru primii veniți: se arată doar când PROMO e completat
   start = momentul lansării (ISO), ore = cât ține, pret = prețurile promo */
const PROMO={locuri:15,ore:48,start:'2026-12-15T20:22:00+02:00',pret:{329:299,449:399}};
{const box=document.getElementById('promo');
 if(PROMO.start&&PROMO.pret[329]&&PROMO.pret[449]){
  const end=new Date(PROMO.start).getTime()+PROMO.ore*3600e3,swapped=[],dH=document.getElementById('cdH'),dM=document.getElementById('cdM'),dS=document.getElementById('cdS'),dP=document.getElementById('cdP');
  const put=(el,v)=>{v=String(v).padStart(2,'0');if(el.textContent!==v){el.textContent=v;el.classList.remove('tk');void el.offsetWidth;el.classList.add('tk')}};
  const tick=()=>{const ms=end-Date.now();if(ms<=0){box.hidden=true;document.getElementById('pbar').hidden=true;document.documentElement.classList.remove('hasbar');window.__pret=null;document.querySelectorAll('.sum[data-p]').forEach(e=>e.textContent=e.dataset.p+' €');swapped.forEach(([e,t])=>e.innerHTML=t);return}
   const h=Math.floor(ms/3600e3),m=Math.floor(ms%3600e3/6e4),x=Math.floor(ms%6e4/1e3);put(dH,h);put(dM,m);put(dS,x);put(document.getElementById('pbH'),h);put(document.getElementById('pbM'),m);put(document.getElementById('pbS'),x);dP.style.width=(ms/(PROMO.ore*3600e3)*100).toFixed(2)+'%';setTimeout(tick,1000)};
  if(end>Date.now()){document.getElementById('prT').textContent='Preț special pentru primele '+PROMO.locuri+' locuri';box.hidden=false;
   const pb=document.getElementById('pbar');document.getElementById('pbP').textContent=PROMO.pret[329]+' €';document.getElementById('pbO').textContent='329 €';document.getElementById('pbL').textContent=PROMO.locuri;pb.hidden=false;document.documentElement.classList.add('hasbar');
   window.__pret=PROMO.pret;document.querySelectorAll('.sum[data-p]').forEach(e=>{e.innerHTML='<s>'+e.dataset.p+' €</s>'+PROMO.pret[e.dataset.p]+' €'});
   document.querySelectorAll('.vst b,#mbar span,.fm .tf em,#intrebari details p').forEach(e=>{const t=e.innerHTML,n=t.replace(/329 €/g,PROMO.pret[329]+' €').replace(/449 €/g,PROMO.pret[449]+' €');if(n!==t){swapped.push([e,null]);swapped[swapped.length-1]=[e,t];e.innerHTML=n}});tick()}}}

/* capturi: mărire la clic */
{const lb=document.getElementById('lb'),li=document.getElementById('lbi');
 document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>{li.src=b.dataset.full;li.alt=b.querySelector('img').alt;lb.showModal?lb.showModal():lb.setAttribute('open','')}));
 lb.addEventListener('click',()=>lb.close?lb.close():lb.removeAttribute('open'));}
}
