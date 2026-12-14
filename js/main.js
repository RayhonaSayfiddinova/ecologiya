const $=i=>document.getElementById(i),Q=s=>[...document.querySelectorAll(s)];
const ic=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I={scan:ic('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>'),map:ic('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),coin:ic('<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.4 18.1M7 6h1v4"/>'),chart:ic('<path d="M3 3v18h18M7 16v-5M12 16V7M17 16v-3"/>'),cam:ic('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>'),brain:ic('<path d="M12 5a3 3 0 1 0-5.9 1A4 4 0 0 0 6 14a3 3 0 0 0 6 1zM12 5a3 3 0 1 1 5.9 1A4 4 0 0 1 18 14a3 3 0 0 1-6 1zM12 5v13"/>'),rec:ic('<path d="M7 19H4l3-5M17 19h3l-3-5M12 3l3 5M9 3 6 8M4 19l8 0"/>'),build:ic('<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18zM10 6h4M10 10h4M10 14h4"/>'),corp:ic('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),mega:ic('<path d="m3 11 18-5v12L3 14zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>')};
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
/* data */
const PROBS=[['Chiqindi hajmi oʻsmoqda',70,'Shahar hayoti kengayishi bilan chiqindi ham koʻpayadi, poligonlar toʻladi.'],['Qayta ishlashda ishtirok past',30,'Koʻpchilik chiqindini ajratishga undovchi sabab va qulay imkoniyat topa olmaydi.'],['Notoʻgʻri saralash',55,'Aralash tashlangan chiqindining katta qismi qayta ishlashga yaroqsiz boʻlib qoladi.'],['Maʼlumot yetishmaydi',60,'Qaysi chiqindi qayerga topshirilishi haqida qulay, bir joyda maʼlumot yoʻq.']];
$('probs').innerHTML=PROBS.map((p,i)=>`<button class="card pc rv" style="--v:${p[1]}%;transition-delay:${i*.12}s" aria-expanded="false"><div><span class="pill">namunaviy</span><h3>${p[0]}</h3></div><div><div class="mt"><b></b></div><small class="mut">Indeks: ${p[1]}/100</small><div class="d"><p style="margin:10px 0 0">${p[2]}</p></div></div></button>`).join('');
const FE=[['scan','AI Chiqindi Skaneri','Chiqindini suratga olasiz, AI toifasini aniqlaydi.','Prototipda aniqlash simulyatsiya qilinadi. Haqiqiy model keyingi bosqichda ulanadi.'],['map','Aqlli qayta ishlash xaritasi','Eng yaqin qabul punktlarini topasiz.','Punktlar roʻyxati hamkor markazlar bilan toʻldiriladi.'],['coin','EcoPoints mukofotlari','Tasdiqlangan faoliyat uchun ball olasiz.','Ballar hamkor chegirmalariga almashtiriladi (hamkorlar hali tasdiqlanmagan).'],['chart','Taʼsir paneli','Hissangizni koʻrasiz.','Kilogramm, ball va faoliyat bitta panelda jamlanadi.']];
$('feats').innerHTML=FE.map((f,i)=>`<button class="card fc rv" style="transition-delay:${i*.1}s" aria-expanded="false">${I[f[0]]}<h3>${f[1]}</h3><span class="mut" style="font-size:.9rem">${f[2]}</span><div class="d">${f[3]}</div></button>`).join('');
const ST=[['cam','01','Skanerlash','Chiqindi rasmini oling.'],['brain','02','Aniqlash','AI chiqindi toifasini aniqlaydi.'],['map','03','Topshirish','Mos qabul punktini toping.'],['coin','04','Mukofot','Tasdiqlangandan soʻng EcoPoints oling.']];
$('steps').innerHTML=ST.map(s=>`<div class="sc1"><div class="n">${I[s[0]]}</div><small>QADAM ${s[1]}</small><h3>${s[2]}</h3><p class="mut">${s[3]}</p></div>`).join('');
const BZ=[['rec','Qayta ishlash kompaniyalari bilan hamkorlik','Tayyor saralangan xomashyo oqimi.'],['chart','Tashkilotlar uchun premium analitika','Hudud va faoliyat boʻyicha hisobotlar.'],['corp','Korporativ barqarorlik dasturlari','Xodimlar uchun ekologik challenjlar.'],['mega','Homiylikdagi ekologik kampaniyalar','Aksiyalar va xabardorlik loyihalari.']];
$('bz').innerHTML=BZ.map((b,i)=>`<div class="card rv" style="transition-delay:${i*.1}s">${I[b[0]]}<h3>${b[1]}</h3><p class="mut" style="font-size:.9rem;margin:0">${b[2]}</p></div>`).join('');
const RM=[['1-bosqich','MVP ishlab chiqish','Skaner, xarita va ball tizimining birinchi versiyasi.'],['2-bosqich','Pilot ishga tushirish','Bitta mahalla yoki maktabda sinov.'],['3-bosqich','Qayta ishlash markazlari bilan hamkorlik','Punktlar va tasdiqlash jarayoni.'],['4-bosqich','Oʻzbekiston boʻylab kengayish','Viloyatlarga bosqichma-bosqich.'],['5-bosqich','Markaziy Osiyoga chiqish','Qoʻshni mamlakatlar bozori.']];
$('rm').innerHTML=RM.map((r,i)=>`<div class="ph rv" style="transition-delay:${i*.2}s"><b>${r[0].toUpperCase()}</b><h3>${r[1]}</h3><p class="mut" style="font-size:.9rem">${r[2]}</p></div>`).join('');
const CH=[['Haftalik challenj: 5 ta plastik topshirish',60],['Mahalla tozalash aksiyasi',35],['Maktab makulatura tanlovi',80]];
$('chs').innerHTML=CH.map(c=>`<div class="ch"><div style="display:flex;justify-content:space-between;font-size:.9rem"><span>${c[0]}</span><b>${c[1]}%</b></div><div class="mt"><b style="width:${c[1]}%"></b></div></div>`).join('');
/* demo */
const CATS={pl:{n:'Plastik',p:12,kg:.3,t:['Qopqogʻini ajrating va chayib tashlang.','Iloji boricha ezib hajmini kamaytiring.','Plastik uchun moʻljallangan konteynerga topshiring.']},qo:{n:'Qogʻoz',p:8,kg:.5,t:['Quruq va toza boʻlishi kerak.','Yogʻli yoki ivigan qogʻozni qoʻshmang.','Karton qutilarni yoyib topshiring.']},sh:{n:'Shisha',p:10,kg:.6,t:['Qopqogʻini ajrating va chayib oling.','Sinmagan holda ehtiyotkorlik bilan topshiring.','Oynani (deraza shishasini) aralashtirmang.']},me:{n:'Metall',p:18,kg:.2,t:['Bankalarni chayib quriting.','Hajmini kamaytirish uchun ezib qoʻyish mumkin.','Metall uchun moʻljallangan konteynerga topshiring.']}};
const S={kg:{pl:4.2,qo:6.8,sh:3.1,me:1.9},pts:340,act:17,scans:0};
$('smp').innerHTML='<small class="mut" style="width:100%">Namunalar:</small>'+Object.keys(CATS).map(k=>`<button data-c="${k}">${CATS[k].n}</button>`).join('');
let cur=null;
function run(k,src,seed){
const dz=$('dz');dz.classList.add('sn');cur=null;
$('res').innerHTML='<div class="empty">Tahlil qilinmoqda… <br>(simulyatsiya)</div>';
setTimeout(()=>{dz.classList.remove('sn');cur=k;const c=CATS[k],cf=88+(seed%9);
$('res').innerHTML=`<span class="pill">DEMO SIMULATSIYA · haqiqiy AI emas</span><h3>${c.n}</h3><div class="mut">Ishonch: ${cf}% (namunaviy)</div><ul>${c.t.map(x=>`<li>${x}</li>`).join('')}</ul><p style="margin:0 0 14px"><b>Qabul punkti:</b> <span class="mut">namunaviy punkt (demo, haqiqiy manzil emas)</span></p><button class="btn" id="ok">Topshirdim, tasdiqlash (+${c.p} ball)</button>`;
$('ok').onclick=()=>{S.kg[k]+=c.kg;S.pts+=c.p;S.act++;S.scans++;cur=null;$('ok').disabled=true;toast('+'+c.p+' EcoPoints qoʻshildi (demo)');upd()}},1700)}
$('smp').onclick=e=>{const k=e.target.dataset.c;if(!k)return;$('dz').style.backgroundImage='';$('dzt').innerHTML=`<b style="font-size:1.6rem">${CATS[k].n}</b><br><small class="mut">namuna tanlandi</small>`;run(k,0,k.charCodeAt(0))};
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),dz=$('dz');dz.style.backgroundImage=`linear-gradient(rgba(5,46,34,.25),rgba(5,46,34,.25)),url(${u})`;$('dzt').textContent='';const h=[...f.name].reduce((a,c)=>a+c.charCodeAt(0),0)+f.size;run(Object.keys(CATS)[h%4],u,h)};
/* dashboard */
function tween(el,to,d){const f=parseFloat(el.dataset.v||0);el.dataset.v=to;const t0=performance.now();(function s(t){const k=Math.min(1,(t-t0)/1000),e=1-Math.pow(1-k,3);el.textContent=(f+(to-f)*e).toFixed(d);if(k<1)requestAnimationFrame(s)})(t0)}
let seen=false;
function upd(){
if(seen){const sum=Object.values(S.kg).reduce((a,b)=>a+b,0);tween($('k1'),sum,1);tween($('k2'),S.pts,0);tween($('k3'),S.act,0);tween($('k4'),128+S.scans,0)}
const mx=Math.max(...Object.values(S.kg));
$('bars').innerHTML=Object.keys(CATS).map(k=>`<div><i data-h="${S.kg[k]/mx*100}%" style="height:${seen?S.kg[k]/mx*100:0}%"></i><b>${S.kg[k].toFixed(1)}</b><br>${CATS[k].n}</div>`).join('');
if(!seen)return;
const pc=Math.min(1,S.pts/1000);$('tr').style.width=(100-pc*100)+'%';$('trt').textContent=`${S.pts} / 1000 ball: daraxt ${Math.round(pc*100)}% oʻsgan (demo)`;
const U=[['Aziza',980],['Bekzod',860],['Malika',720],['Jasur',610],['Siz',S.pts]].sort((a,b)=>b[1]-a[1]);
$('lb').innerHTML=U.map((u,i)=>`<li class="${u[0]=='Siz'?'me':''}"><span class="r">${i+1}</span><span class="av">${u[0][0]}</span>${u[0]}<span class="p">${u[1]}</span></li>`).join('');
const B=[['Birinchi skan',S.scans>=1],['3 ta topshirish',S.scans>=3],['500 ball',S.pts>=500],['Yashil mahalla',S.act>=25]];
$('bd').innerHTML=B.map(b=>`<span class="${b[1]?'on':''}">${b[1]?'★ ':''}${b[0]}</span>`).join('')}
upd();
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.id=='dash'){seen=true;upd();setTimeout(()=>{$('bars').querySelectorAll('i').forEach(i=>i.style.height=i.dataset.h)},50)}}}),{threshold:.2});
Q('.rv,#dash,.ph').forEach(e=>io.observe(e));
const act=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)Q('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{threshold:.5});
Q('.sec').forEach(s=>act.observe(s));
Q('.pc,.fc').forEach(c=>c.onclick=()=>c.setAttribute('aria-expanded',c.getAttribute('aria-expanded')!='true'));
/* nav */
let ly=0;addEventListener('scroll',()=>{const y=scrollY,n=$('nav');n.classList.toggle('sc',y>40);n.classList.toggle('hd',y>ly&&y>300);ly=y;const h=document.querySelector('.hero .col .img');if(h&&y<900)h.style.transform=`translateY(${y*.06}px)`},{passive:true});
$('bg').onclick=()=>$('menu').classList.toggle('o');$('menu').onclick=e=>{if(e.target.tagName=='A')$('menu').classList.remove('o')};
/* intro */
document.documentElement.classList.add('lock');
setTimeout(()=>$('load').classList.add('off'),1100);
function enter(ev,pm){const r=ev.currentTarget.getBoundingClientRect(),i=$('intro');i.style.setProperty('--x',r.left+r.width/2+'px');i.style.setProperty('--y',r.top+r.height/2+'px');i.classList.add('go');stopP=true;
setTimeout(()=>{i.style.display='none';document.documentElement.classList.remove('lock');if(pm)pmOn()},1150)}
$('enter').onclick=e=>enter(e,0);$('enterPm').onclick=e=>enter(e,1);
let stopP=false;const cv=$('cv'),cx=cv.getContext('2d');let P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:46},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:1+Math.random()*2.5,s:.2+Math.random()*.6,a:Math.random()*6}))}
rs();addEventListener('resize',rs);
(function dr(){if(stopP)return;cx.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.y-=p.s;p.a+=.01;p.x+=Math.sin(p.a)*.4;if(p.y<-5){p.y=cv.height+5;p.x=Math.random()*cv.width}cx.beginPath();cx.fillStyle='rgba(110,231,183,'+(.25+.4*Math.abs(Math.sin(p.a)))+')';cx.arc(p.x,p.y,p.r,0,7);cx.fill()});requestAnimationFrame(dr)})();
/* cursor */
let mx=0,my=0,rx=0,ry=0;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;$('dot').style.transform=`translate(${mx}px,${my}px)`;$('ring').classList.toggle('h',!!e.target.closest('a,button,label,[aria-expanded]'))});
(function lp(){rx+=(mx-rx)*.15;ry+=(my-ry)*.15;$('ring').style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(lp)})();
/* modal + misc */
const dlg=$('dlg');Q('[data-m]').forEach(b=>b.onclick=()=>{$('dh').textContent=b.dataset.m;dlg.showModal()});
$('dc').onclick=()=>dlg.close();$('df').onsubmit=e=>{e.preventDefault();dlg.close();$('de').value='';toast('Rahmat! Demo: soʻrov saqlanmadi, lekin ishlash tartibi shunday.')};
Q('[data-t]').forEach(b=>b.onclick=()=>toast('Tez orada!'));
/* presentation */
const SC=[['Muammo','problem'],['Yechim','solution'],['Qanday ishlaydi','how'],['Jonli demo','demo'],['Biznes model','biz'],['Kelajak','road']];let si=0;
function go(i){si=(i+SC.length)%SC.length;const c=$('cur');c.classList.add('on');setTimeout(()=>{$(SC[si][1]).scrollIntoView({behavior:'instant'});$('pt').textContent=`${si+1}/${SC.length} · ${SC[si][0]}`;setTimeout(()=>c.classList.remove('on'),150)},470)}
function pmOn(){document.body.classList.add('pm');try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}go(0)}
function pmOff(){document.body.classList.remove('pm');try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}}
$('pmBtn').onclick=e=>{e.preventDefault();$('menu').classList.remove('o');pmOn()};
$('pn').onclick=()=>go(si+1);$('pp').onclick=()=>go(si-1);$('px').onclick=pmOff;
$('pf').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>toast('Toʻliq ekran bu yerda ruxsat etilmagan'))}catch(e){}};
addEventListener('keydown',e=>{if(!document.body.classList.contains('pm')||dlg.open)return;if(e.key=='ArrowRight'||e.key=='PageDown'){e.preventDefault();go(si+1)}else if(e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();go(si-1)}else if(e.key=='Escape')pmOff()});
