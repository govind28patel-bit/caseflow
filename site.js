{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const ARW='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h12M10 4l5 5-5 5"/></svg>';
/* review rows */
const R=[
['It told people to delay a loan','One screen said "Shift Car EMI". The line below it warned that this may affect your credit score.','Loans and cards are locked. The app only moves bills a landlord or utility could agree to.','There are fewer ways out of a bad month.','a1','b1','Suggestion to shift the car EMI','Car EMI locked to its date'],
['The forecast was a picture','A UX researcher blocked it: nobody can test a drag that does not exist.','Dragging works by touch, mouse and arrow keys. The balance recalculates for every day.','A live forecast can be wrong. It has to say what it assumes.','a2','b2','Static projected expenses timeline','What if chart with draggable bills'],
['Three screens, three dates','Netflix was due on 25 May, 29 May and 23 May. Salary was ₹50,000 in one place and ₹70,000 in another.','One ledger feeds every screen, so a change in one place shows everywhere.','No number can be placed by hand to look good.',0,0],
['Home looked backwards','It opened on a bank balance and a donut of past spending.','It opens on what is safe to spend and the day you run short.','Category spending is gone. People who budget by category will miss it.','a4','b4','Balance donut from version 1','Safe to spend card'],
['Every brand shouted','Cards used each brand\'s colour. The Usage and Cost buttons showed no numbers.','Cards rank subscriptions by what an hour of use costs. Black, white and lime only.','Brands are slower to spot without their colours.','a5','b5','Multicolour subscription cards','Subscriptions sorted by cost per hour']];
const T=(r)=>`<table>${r.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table>`;
const rows=$('#rows');rows.innerHTML=R.map((r,i)=>`<div class="r"><div class="in"><button class="q" aria-expanded="false" id="q${i}" aria-controls="d${i}"><span class="no">${i+1}</span><span>${r[0]}</span><span class="sp"></span><span class="ar">${ARW}</span></button><div class="bd" id="d${i}"><div><dl><div><dt>Found</dt><dd>${r[1]}</dd></div><div><dt>Changed</dt><dd>${r[2]}</dd></div><div><dt>What it cost</dt><dd>${r[3]}</dd></div></dl></div></div></div></div>`).join('')+'<aside class="fl" id="fl"></aside>';
const fl=$('#fl'),rs=$$('.r',rows);let cur=-1;
function place(){if(innerWidth>1000){if(fl.parentNode!==rows)rows.append(fl);const r=rs[cur],y=Math.max(-30,Math.min(r.offsetTop-20,rows.offsetHeight-fl.offsetHeight+50));fl.style.transform=`translateY(${y}px)`}else{const b=$('.bd>div',rs[cur]);if(fl.parentNode!==b)b.append(fl)}}
function open(i){if(i===cur)return;cur=i;rs.forEach((r,j)=>{r.classList.toggle('on',i===j);$('.q',r).setAttribute('aria-expanded',i===j)});const r=R[i];
 fl.innerHTML=`<div class="sw"><figure><figcaption>Version 1</figcaption>${r[4]?`<img src="img/${r[4]}.webp" alt="${r[6]}">`:T([['Home, Netflix','25 May'],['Transactions, Netflix','29 May'],['Netflix detail','23 May']])}</figure><figure><figcaption>Version 2</figcaption>${r[5]?`<img src="img/${r[5]}.webp" alt="${r[7]}">`:T([['Home, calendar, detail','29 May']])}</figure></div>`;
 $$('img',fl).forEach(m=>m.onload=place);place();setTimeout(place,520)}
rs.forEach((r,i)=>$('.q',r).addEventListener('click',()=>open(i)));open(0);addEventListener('resize',place);
/* compare */
const ab=$('#ab'),abr=$('#abr');abr.addEventListener('input',()=>ab.style.setProperty('--x',abr.value+'%'));
/* prototype */
const TK=[['short','Find the day Arjun runs short','Slide along the chart on Home'],['rent','Move rent past payday','Open What if and drag Rent to 16 May or later'],['locked','Try to move the car EMI','It should refuse, and say why'],['apply','Confirm the plan','Review it, then save'],['pause','Pause what he barely uses','Subscriptions, dearest hour first']];
const tk=$('#tk');tk.innerHTML=TK.map(t=>`<li data-t="${t[0]}"><i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg></i><span>${t[1]}<small>${t[2]}</small></span></li>`).join('');
const app=mountProto($('#app'),{on(e){if(e==='fix')e='rent';$(`[data-t="${e}"]`,tk)?.classList.add('ok')}});
$('#rs').addEventListener('click',()=>{app.reset();$$('.ok',tk).forEach(x=>x.classList.remove('ok'))});
$('#late').addEventListener('click',()=>{app.late();$('#dev').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})});
const dev=$('#dev'),fit=()=>{const w=dev.parentNode.clientWidth-2*parseFloat(getComputedStyle(dev.parentNode).paddingLeft);dev.style.setProperty('--z',Math.min(1,w/414,innerWidth>820?Math.max(.74,(innerHeight-40)/868):1))};fit();addEventListener('resize',fit);
/* quotes */
const Q=[['We can\'t usability-test a drag interaction that doesn\'t exist.','UX researcher, version 1 review','Dragging now works and recalculates the month.'],['Electricity bill and rent came in the same week. I thought I had enough.','User interview','Home names the exact day and amount you run short.'],['In mobile app its hard to drag with small part of the screen.','Student, version 1 feedback','What if takes the full screen, with 44 px handles.'],['To see I have to click each and every dates to check.','Business owner, version 1 feedback','Every row prints its amount and date.'],['I barely watch some of them, but I keep thinking I\'ll use them.','User interview','Subscriptions show what each hour of use costs.']];
let qi=0;const qb=$('#qb'),ch=d=>`<button data-q="${d}" aria-label="${d<0?'Previous':'Next'} quote"><span style="display:grid;${d<0?'transform:scaleX(-1)':''}">${ARW}</span></button>`;
function quote(){const q=Q[qi];qb.innerHTML=`<div class="sw2"><blockquote>“${q[0]}”</blockquote></div><div class="ft"><p><b>${q[1]}</b>${q[2]}</p><div class="bs">${ch(-1)}${ch(1)}</div></div>`}
quote();qb.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;qi=(qi+ +b.dataset.q+Q.length)%Q.length;quote();$(`[data-q="${b.dataset.q}"]`,qb).focus()});
/* extruded wordmark */
const W='cashflow',wm=$('#wm');wm.innerHTML=[...W].map((c,i)=>{const k=(i-(W.length-1)/2)/W.length,sh=[];for(let j=1;j<=26;j++){const m=j/26,L=k=>Math.round(k);sh.push(`${(k*j*.0075).toFixed(4)}em ${(j*.0085).toFixed(4)}em 0 rgb(${L(158-42*m)},${L(186-50*m)},${L(38-22*m)})`)}return `<span style="--n:${i};--y:${(Math.sin(i*1.05)*1.5).toFixed(2)};--r:${(Math.cos(i*1.05)*2.4).toFixed(2)};text-shadow:${sh.join()}">${c}</span>`}).join('');
/* reveal + count */
const count=n=>{const to=+n.dataset.n,p=n.dataset.p||'',f=to%1?1:0,t0=performance.now();if(calm)return;(function s(t){const k=Math.min(1,Math.max(0,(t-t0)/1300)),v=to*(1-Math.pow(1-k,4));n.textContent=p+v.toFixed(f);if(k<1)requestAnimationFrame(s)})(t0)};
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('on');$$('[data-n]',e.target).forEach(count);seen.unobserve(e.target)}),{threshold:.12});
$$('.rv,.wm').forEach(n=>seen.observe(n));}
