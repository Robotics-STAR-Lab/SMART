const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const hero = $('.camera video');
const camera = $('.camera');
const clock = $('#memory-clock');
const map = $('.memory canvas').getContext('2d');
// One 5× stream stores the 1920×1080 camera and a 432×406 map side by side.
// Each layout frames the camera independently, without cropping or delaying the map.
const framing = [
  [0,50], [4.6,50], [5.9,54], [6.39,54],
  [6.4,25], [7.25,31], [8.2,48], [9.4,68], [10.35,72],
  [11.4,63], [12.4,55], [13.3,65], [14.5,76], [15.4,65], [16.79,62],
  [16.8,44], [17.8,49], [19.25,50], [20.8,50]
];
function drawFrame(seconds) {
  // The decoded first frame can arrive while the 5.68 s poster is still visible.
  if (hero.paused && !hero.played.length && !hero.currentTime) return;
  map.drawImage(hero,1920,0,432,406,0,0,432,406);
  const elapsed = Math.floor(seconds * 5);
  const text = Math.floor(elapsed / 60) + ':' + String(elapsed % 60).padStart(2,'0');
  if (clock.textContent !== text) clock.textContent = text;
  // Track the robot across the narrow crops on portrait screens.
  const i = framing.findIndex(([time])=>time>seconds);
  if (i>0) {
    const [a,x] = framing[i-1], [b,y] = framing[i];
    camera.style.setProperty('--focus', (x+(y-x)*(seconds-a)/(b-a)).toFixed(2)+'%');
  }
  camera.style.setProperty('--vertical',seconds>=6.4 && seconds<16.8 ? '100%' : '31%');
}
if (hero.requestVideoFrameCallback) {
  hero.requestVideoFrameCallback(function onFrame(_, frame) {
    drawFrame(frame.mediaTime);
    hero.requestVideoFrameCallback(onFrame);
  });
} else {
  function drawWhilePlaying() {
    if (hero.readyState>=2) drawFrame(hero.currentTime);
    if (!hero.paused) requestAnimationFrame(drawWhilePlaying);
  }
  hero.addEventListener('play',drawWhilePlaying);
  hero.addEventListener('seeked',()=>drawFrame(hero.currentTime));
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const players = all('.movie-row').map(row => ({
  row, video:row.querySelector('video'), cues:[...row.querySelectorAll('[data-time]')]
}));
const videos = [hero,...players.map(p=>p.video)];
const held = new Set();
const automaticPauses = new WeakSet();
let pending = false;

function pause(v) {
  if(v.paused) return;
  automaticPauses.add(v);
  v.pause();
}
function start(v) {
  held.delete(v);
  videos.filter(other=>other!==v).forEach(pause);
  v.play().catch(error=>{
    if(error.name==='NotAllowedError') {
      held.add(v);
      if(v===hero) labelHero();
    }
  });
}
function labelHero() {
  const paused=hero.paused;
  $('#toggle use').setAttribute('href',paused?'#play':'#pause');
  $('#toggle').setAttribute('aria-label',paused?'Play':'Pause');
}
$('#toggle').onclick=()=>{ if(hero.paused) start(hero); else hero.pause() };
videos.forEach(v=>{
  v.addEventListener('play',()=>{
    if(v.paused) return;
    held.delete(v);
    videos.filter(other=>other!==v).forEach(pause);
    if(v===hero)labelHero();
  });
  v.addEventListener('pause',()=>{
    if(!automaticPauses.delete(v) && !v.ended && v.paused)held.add(v);
    if(v===hero)labelHero();
  });
});

// Only the silent cover starts automatically.
function updateViewport() {
  pending=false;
  if(document.fullscreenElement || videos.some(v=>v.webkitDisplayingFullscreen))return;
  if(document.hidden){videos.forEach(pause);return}
  function visibility(v) {
    const rect=v.getBoundingClientRect();
    const height=Math.max(0,Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top));
    return height/Math.min(innerHeight,rect.height);
  }
  videos.forEach(v=>{if(!v.paused && visibility(v)<.15) pause(v)});
  if(reduced.matches || held.has(hero) || videos.some(v=>!v.paused))return;
  if(visibility($('header'))>=.52) start(hero);
}
function queueViewport() {
  if(pending)return;
  pending=true;
  requestAnimationFrame(updateViewport);
}
addEventListener('scroll',queueViewport,{passive:true});
addEventListener('resize',queueViewport);
document.addEventListener('visibilitychange',updateViewport);
document.addEventListener('fullscreenchange',queueViewport);

function mark(p) {
  const t=p.video.currentTime;
  p.cues.forEach((btn,i)=>{
    const active=t>=Number(btn.dataset.time) && (!p.cues[i+1]||t<Number(p.cues[i+1].dataset.time));
    btn.setAttribute('aria-current',active);
  });
}
function show(p,at) {
  p.video.currentTime=at;
  mark(p);
  start(p.video);
}
players.forEach(p=>{
  const v=p.video;
  v.defaultPlaybackRate=Number(v.dataset.rate);
  v.playbackRate=v.defaultPlaybackRate;
  v.addEventListener('timeupdate',()=>mark(p));
  p.cues.forEach(btn=>{
    btn.onclick=()=>{
      show(p,Number(btn.dataset.time));
      const r=v.getBoundingClientRect();
      if(r.top<0||r.bottom>innerHeight) v.scrollIntoView({block:'center',behavior:'instant'});
    };
  });
});
$('#watch').onclick=event=>{
  event.preventDefault();
  players[0].row.scrollIntoView({block:'start',behavior:'instant'});
  show(players[0],0);
};
labelHero();
updateViewport();
$('#copy').onclick=async()=>{
  const node=$('pre');
  try{
    await navigator.clipboard.writeText(node.textContent);
  }catch{
    const r=document.createRange();r.selectNodeContents(node);
    const selection=getSelection();selection.removeAllRanges();selection.addRange(r);
    if(!document.execCommand('copy')) {
      $('#copy').textContent='Text selected · press Ctrl/Cmd + C';return;
    }
    selection.removeAllRanges();
  }
  $('#copy').textContent='Copied';
  setTimeout(()=>$('#copy').textContent='Copy BibTeX',2000);
};
