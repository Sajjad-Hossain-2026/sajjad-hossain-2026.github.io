// Sajjad Hossain portfolio - theme, palette, clock, playground, mobile menu and copy button
const EMAIL = 'sajjadhossain022002@gmail.com';
const PAL = {
aurora: {
light: { bg: '#F8FAFD', surface: '#FFFFFF', ink: '#14171F', muted: '#4A4F57', line: '#DDE3EA', chip: '#EEF2F8', accent: '#0B57D0', onAccent: '#FFFFFF', spot: '#D93025', bandBg: '#131314', bandInk: '#E3E3E3', bandMuted: '#C4C7C5', bandDim: '#9AA0A6', bandLink: '#A8C7FA', bandLine: '#444746', photoBg: '#E9EEF6' },
dark: { bg: '#131314', surface: '#1E1F20', ink: '#F1F3F4', muted: '#BDC1C6', line: '#444746', chip: '#282A2C', accent: '#A8C7FA', onAccent: '#062E6F', spot: '#F28B82', bandBg: '#0E0E0F', bandInk: '#E3E3E3', bandMuted: '#C4C7C5', bandDim: '#9AA0A6', bandLink: '#A8C7FA', bandLine: '#444746', photoBg: '#1E1F20' }
}
};

let theme = 'dark';
let palette = 'aurora';
const root = document.getElementById('root');

function applyTheme() {
  const dark = theme === 'dark';
  const chosen = (PAL[palette] || PAL.aurora)[dark ? 'dark' : 'light'];
  const extra = dark
    ? { shadow: 'none', tickBg: chosen.ink, tickInk: chosen.bg, g1: '18%', g2: '10%', glow2c: chosen.accent }
    : { shadow: '0 1px 2px rgba(10, 29, 43, 0.06), 0 12px 32px rgba(10, 29, 43, 0.08)', tickBg: chosen.accent, tickInk: chosen.onAccent, g1: '26%', g2: '17%', glow2c: chosen.spot };
  const HUE = { aurora: '55deg' };
  extra.hue = HUE[palette] || '0deg';
  extra.grad = palette === 'aurora' ? (dark ? 'linear-gradient(90deg, #8ab4f8, #c58af9 55%, #f28b82)' : 'linear-gradient(90deg, #1a73e8, #9334e6 55%, #d93025)') : 'linear-gradient(90deg, ' + chosen.accent + ', ' + chosen.accent + ')';
  extra.head = palette === 'aurora' ? (dark ? 'linear-gradient(90deg, #ffffff, #d3e3fd)' : 'linear-gradient(90deg, #0b1b4a, #1f3a93)') : 'linear-gradient(90deg, ' + chosen.ink + ', ' + chosen.ink + ')';
  const v = Object.assign({ chip: chosen.bg }, chosen, extra);
  const map = {
    bg: 'bg', surface: 'surface', ink: 'ink', muted: 'muted', line: 'line', chip: 'chip',
    accent: 'accent', onAccent: 'onaccent', spot: 'spot', bandBg: 'bandbg', bandInk: 'bandink',
    bandMuted: 'bandmuted', bandDim: 'banddim', bandLink: 'bandlink', bandLine: 'bandline',
    photoBg: 'photobg', shadow: 'shadow', tickBg: 'tickbg', tickInk: 'tickink',
    g1: 'g1', g2: 'g2', glow2c: 'glow2c', grad: 'grad', hue: 'hue', head: 'head'
  };
  Object.keys(map).forEach(function (k) { root.style.setProperty('--' + map[k], v[k]); });
  document.querySelectorAll('.themeBtn').forEach(function (b) { b.textContent = dark ? 'Light mode' : 'Dark mode'; });
  document.querySelectorAll('.swb').forEach(function (b) {
    b.classList.toggle('on', b.dataset.palette === palette);
  });
  try { localStorage.setItem('portfolio-look', JSON.stringify({ theme: theme, palette: palette })); } catch (e) {}
}

try {
  const saved = JSON.parse(localStorage.getItem('portfolio-look') || 'null');
  if (saved && saved.theme) theme = saved.theme;
} catch (e) {}

document.querySelectorAll('.themeBtn').forEach(function (b) {
  b.addEventListener('click', function () { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); });
});
document.querySelectorAll('.swb').forEach(function (b) {
  b.addEventListener('click', function () { palette = b.dataset.palette; applyTheme(); });
});
applyTheme();

// Mobile menu: close after choosing a link or tapping outside
const mnav = document.querySelector('.mnav');
if (mnav) {
  mnav.querySelectorAll('[data-close]').forEach(function (a) {
    a.addEventListener('click', function () { mnav.removeAttribute('open'); });
  });
  document.addEventListener('click', function (e) {
    if (!mnav.contains(e.target)) mnav.removeAttribute('open');
  });
}

// Responsive playground
const widths = { phone: '300px', tablet: '520px', desktop: '100%' };
const labels = { phone: '300 px', tablet: '520 px', desktop: 'full width' };
function setDevice(d) {
  document.getElementById('frame').style.width = widths[d];
  document.getElementById('frameLabel').textContent = labels[d];
  document.querySelectorAll('[data-device]').forEach(function (b) {
    b.classList.toggle('on', b.dataset.device === d);
  });
}
document.querySelectorAll('[data-device]').forEach(function (b) {
  b.addEventListener('click', function () { setDevice(b.dataset.device); });
});
setDevice('desktop');

// Dhaka clock
function tick() {
  let t = '';
  try {
    t = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit' });
  } catch (e) {}
  document.getElementById('clock').textContent = t;
}
tick();
setInterval(tick, 30000);

// About animation
var ABC=['#2f9bff','#ff8a2b','#8a5cf5','#ffb02e','#ff5d73','#2fc4b2','#1f6fd6'],ABT=0,ABD=false;
function abLayout(){var s=document.getElementById('about'),k=document.getElementById('kidw'),dr=document.getElementById('kdr');if(!s||!k||!dr)return;var tx=s.querySelector('.ab-text'),st=s.querySelector('.ab-stage'),sr=st.getBoundingClientRect(),tr=tx.getBoundingClientRect(),w=k.offsetWidth||190,vw=sr.width,wide=window.innerWidth>=1180,x0=-w-30,x1=Math.max(24,Math.min(vw-w-24,tr.left-sr.left+Math.min(tr.width*0.38,300)-w*0.4));if(vw<700)x1=(vw-w)/2;if(wide){x0=s.querySelector('.ab-photo').getBoundingClientRect().right-sr.left-w*0.92;x1=tr.right-sr.left-w}k.style.setProperty('--f0',1);k.style.setProperty('--fs',wide?-1:1);k.style.setProperty('--sl',wide?'-11%':'10%');k.style.setProperty('--f1',1);dr.style.setProperty('--bx',wide?'17%':'99%');k.style.setProperty('--x0',x0+'px');k.style.setProperty('--x1',x1+'px');k.style.setProperty('--x2',(vw+40)+'px');st.style.setProperty('--sx',(wide?Math.max(0,x1-100):0)+'px');dr.innerHTML='';var kr=dr.getBoundingClientRect(),ox=kr.left+(x1-x0),oy=kr.top;for(var i=0;i<30;i++){var e=document.createElement('i');e.style.setProperty('--c',ABC[i%ABC.length]);e.style.setProperty('--r',Math.round(Math.random()*360)+'deg');e.style.setProperty('--dx',Math.round(tr.left+Math.random()*tr.width-ox)+'px');e.style.setProperty('--dy',Math.round(tr.top+Math.random()*tr.height-oy)+'px');e.style.setProperty('--d',(Math.random()*0.35).toFixed(2)+'s');dr.appendChild(e)}}
var ABD2=0;function abPlay(){var H=document.documentElement;ABD=true;clearTimeout(ABD2);H.classList.remove('ab-done');ABD2=setTimeout(function(){H.classList.add('ab-done')},11600);H.classList.remove('ab-go');H.classList.add('ab-js');abLayout();void H.offsetWidth;H.classList.add('ab-go')}
function abInit(){if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var s=document.getElementById('about');if(!s)return;var b=document.getElementById('abReplay');if(b)b.addEventListener('click',abPlay);document.querySelectorAll('a[href="#about"]').forEach(function(a){a.addEventListener('click',function(){setTimeout(abPlay,350)})});window.addEventListener('resize',function(){clearTimeout(ABT);ABT=setTimeout(abLayout,200)});if(!('IntersectionObserver' in window)){abPlay();return}document.documentElement.classList.add('ab-js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!ABD&&e.isIntersecting&&(e.intersectionRatio>=0.3||e.intersectionRect.height>=window.innerHeight*0.45)){abPlay();io.disconnect()}})},{threshold:[0,0.15,0.3,0.5]});io.observe(s)}
abInit();

