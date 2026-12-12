/* Initia Risk storyboard v2: rough-cut player, music card, reference clips, shot index, lightbox. */
/* load only what the first screen needs, reveal the page, then warm the rest in the background */
{
const first=['../v1/assets/01a.jpg','../v1/assets/01.mp4','/_brand/logo-mark-dark.svg','/_brand/logo-wordmark-dark.svg'];
const total=first.length;let done=0,revealed=false;
const bar=document.getElementById('ldbar'),txt=document.getElementById('ldtxt'),pct=document.getElementById('ldpct');
const tick=()=>{done++;const p=Math.round(done/total*100);bar.style.width=p+'%';pct.textContent=p+'%';txt.textContent='Loading · '+done+' of '+total};
const grab=async u=>{try{const r=await fetch(u,{priority:'low'});await r.blob()}catch(e){}};
const background=()=>{
  const rest=[];
  document.querySelectorAll('.shot[data-src]').forEach(el=>{const v=el.dataset.src;if(!first.includes(v)&&!rest.includes(v))rest.push(v)});
  let k=0;const w=async()=>{while(k<rest.length)await grab(rest[k++])};
  w();w();
};
const finish=()=>{if(revealed)return;revealed=true;document.body.classList.add('ready');document.getElementById('loader').classList.add('done');window.dispatchEvent(new Event('assets-ready'));setTimeout(background,400)};
txt.textContent='Loading · 0 of '+total;
Promise.all(first.map(u=>grab(u).then(tick))).then(finish);
setTimeout(finish,3000);
}

{
const $=id=>document.getElementById(id);
const fmt=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const shots=[...document.querySelectorAll('.shot')].map(el=>{
  const say=el.querySelector('.vo').textContent.trim();
  const clip=parseFloat(el.dataset.clip);
  let dur=Math.max(say.split(/\s+/).length/2.6+0.7,clip);
  if(el.dataset.hold)dur=Math.max(dur,parseFloat(el.dataset.hold));
  const rate=el.dataset.once?1:Math.min(1,Math.max(.6,clip/dur));
  return{el,src:el.dataset.src,say,dur,clip,rate,once:!!el.dataset.once,done:!!el.dataset.done,label:el.dataset.label,tag:el.dataset.tag};
});
let acc=0;shots.forEach(s=>{s.start=acc;acc+=s.dur});
const TOTAL=acc;
const turnAt=(shots.find(s=>s.label==='Shot 09')||shots[0]).start;
const LIFT=50;
const MUSIC_IN=Math.max(0,LIFT-turnAt);
const TRACK_LEN=170.75;
$('ttot').textContent=fmt(TOTAL);

/* rough cut */
const audio=new Audio('../v1/assets/music-express-check-in.mp3');audio.preload='none';
const warmAudio=()=>{if(audio.preload!=='auto'){audio.preload='auto';try{audio.load()}catch(e){}}};
addEventListener('assets-ready',()=>setTimeout(warmAudio,200),{once:true});
let musicOn=true;
const track=$('track');
track.innerHTML=shots.map((s,i)=>`<button class="tick${s.done?' d':''}" type="button" data-i="${i}" style="flex-grow:${s.dur.toFixed(2)}" aria-label="Jump to ${s.label}"><i></i></button>`).join('');
const fills=[...track.querySelectorAll('i')];
const vids=[$('va'),$('vb')];
let front=0,cur=-1,playing=false,t=0,last=0,raf=0;
function setInfo(i){const s=shots[i];$('pnum').textContent=s.label;$('pvo').textContent=s.say;const g=$('ptag');g.textContent=s.tag;g.className='ptag'+(s.done?' done':'')}
function load(v,i){if(v.dataset.i!==String(i)){v.src=shots[i].src;v.dataset.i=i;}v.loop=false;v.playbackRate=shots[i].rate;v.defaultPlaybackRate=shots[i].rate}
function show(i,off){
  cur=i;setInfo(i);
  const curV=vids[front],nextV=vids[1-front];
  const useV=curV.dataset.i===String(i)?curV:nextV;
  load(useV,i);
  try{useV.currentTime=Math.min(off*shots[i].rate,shots[i].clip-.05)}catch(e){}
  if(playing)useV.play().catch(()=>{});
  useV.classList.add('on');
  const other=useV===vids[0]?vids[1]:vids[0];
  other.classList.remove('on');
  front=vids.indexOf(useV);
  if(i+1<shots.length){const n=i+1;setTimeout(()=>{if(cur!==i)return;const pv=vids[1-front];pv.pause();load(pv,n);try{pv.currentTime=0}catch(e){}},300)}
}
function syncAudio(){
  const want=MUSIC_IN+t;
  if(Math.abs(audio.currentTime-want)>.3)try{audio.currentTime=want}catch(e){}
  audio.volume=musicOn?Math.max(0,Math.min(1,t/0.8,(TOTAL-t)/2.5))*.9:0;
}
function paint(){shots.forEach((s,i)=>{fills[i].style.width=(t>=s.start+s.dur?100:t<=s.start?0:(t-s.start)/s.dur*100)+'%'});$('tnow').textContent=fmt(t);paintWave(MUSIC_IN+t,playing)}
function idx(x){const i=shots.findIndex(s=>x<s.start+s.dur);return i<0?shots.length-1:i}
function loop(now){
  if(!playing)return;
  t+=(now-last)/1000;last=now;
  if(t>=TOTAL){t=TOTAL;paint();stop();return}
  const i=idx(t);if(i!==cur)show(i,t-shots[i].start);
  syncAudio();paint();raf=requestAnimationFrame(loop);
}
const PLAY='<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z"/>',PAUSE='<rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/>';
function setBtn(){const b=$('big');b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor">'+(playing?PAUSE:PLAY)+'</svg>';b.classList.toggle('pause',playing);b.setAttribute('aria-label',playing?'Pause the rough cut':'Play the rough cut');b.closest('.screen').classList.toggle('playing',playing)}
function play(){
  stopSolo();
  if(t>=TOTAL)t=0;
  playing=true;setBtn();
  const i=idx(t);show(i,t-shots[i].start);
  try{audio.currentTime=MUSIC_IN+t}catch(e){}
  syncAudio();audio.play().catch(()=>{});
  last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
}
function stop(){playing=false;setBtn();audio.pause();vids.forEach(v=>v.pause());cancelAnimationFrame(raf);paint()}
function seek(i,go){t=shots[i].start;show(i,0);paint();if(playing){try{audio.currentTime=MUSIC_IN+t}catch(e){}}else if(go)play()}
const toggle=()=>playing?stop():play();
$('big').onclick=e=>{e.stopPropagation();toggle()};
document.querySelector('#player .screen').addEventListener('click',toggle);
document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body&&!document.getElementById('lb').hidden===false){const r=$('player').getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){e.preventDefault();toggle()}}});
$('mute').onclick=()=>{musicOn=!musicOn;$('ml').textContent=musicOn?'Music on':'Music off';$('mute').setAttribute('aria-label',musicOn?'Mute music':'Unmute music');syncAudio()};
track.onclick=e=>{const b=e.target.closest('.tick');if(b)seek(+b.dataset.i,true)};
shots.forEach((s,i)=>{s.el.querySelector('.from').onclick=()=>{seek(i,true);$('player').scrollIntoView({behavior:'smooth',block:'center'})}});
load(vids[0],0);

/* music card: waveform of the whole track, brighter where the film uses it */
const wave=$('wave');
const W=wave.dataset.w.split(',').map(Number);
wave.innerHTML=W.map(v=>`<i style="height:${Math.max(8,v*100).toFixed(0)}%"></i>`).join('');
const bars=[...wave.children];
function paintWave(pos,on){bars.forEach((b,k)=>{const at=(k+.5)/bars.length*TRACK_LEN;b.className=(on&&at<=pos)?'p':(at>=MUSIC_IN&&at<=MUSIC_IN+TOTAL?'u':'')})}
const solo=new Audio('../v1/assets/music-express-check-in.mp3');solo.preload='none';
let soloOn=false,sraf=0;
function soloTick(){if(!soloOn)return;paintWave(solo.currentTime,true);sraf=requestAnimationFrame(soloTick)}
function stopSolo(){if(!soloOn)return;soloOn=false;solo.pause();$('mplayi').innerHTML=PLAY;$('mplay').setAttribute('aria-label','Play the music');cancelAnimationFrame(sraf);paintWave(0,false)}
function startSolo(at){if(playing)stop();soloOn=true;try{solo.currentTime=at}catch(e){}solo.play().catch(()=>{});$('mplayi').innerHTML=PAUSE;$('mplay').setAttribute('aria-label','Pause the music');soloTick()}
$('mplay').onclick=()=>soloOn?stopSolo():startSolo(solo.currentTime>0?solo.currentTime:MUSIC_IN);
wave.onclick=e=>{const r=wave.getBoundingClientRect();startSolo((e.clientX-r.left)/r.width*TRACK_LEN)};
solo.onended=stopSolo;
paint();

/* reference clips play when on screen */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clips=[...document.querySelectorAll('.clip video')];
if(reduce){clips.forEach(v=>{v.controls=true})}
else if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.3});
  clips.forEach(v=>io.observe(v));
}

/* index highlights the shot in view */
const chips=[...document.querySelectorAll('#chips a')];
if('IntersectionObserver' in window){
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;chips.forEach(c=>c.classList.toggle('cur',c.getAttribute('href')==='#'+id))}}),{rootMargin:'-40% 0px -55% 0px'});
  shots.forEach(s=>so.observe(s.el));
}

/* lightbox */
const lb=$('lb');
document.addEventListener('click',e=>{const z=e.target.closest('.zoom');if(!z)return;const im=z.querySelector('img');$('lbi').src=im.src;$('lbi').alt=im.alt;$('lbc').textContent=z.parentElement.querySelector('figcaption').textContent;lb.hidden=false;$('lbx').focus()});
const closeLb=()=>{lb.hidden=true};
$('lbx').onclick=closeLb;lb.onclick=e=>{if(e.target===lb)closeLb()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)closeLb()});
}
