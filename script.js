// Sajjad Hossain portfolio - theme, palette, clock, playground, mobile menu and copy button
const EMAIL = 'sajjadhossain022002@gmail.com';
const PAL = {
aurora: {
light: { bg: '#FAF6EE', surface: '#FFFFFF', ink: '#0B2A33', muted: '#46606A', line: '#E6DDCA', chip: '#F1EAD9', accent: '#0E7490', onAccent: '#FFFFFF', spot: '#D97706', bandBg: '#F7F2E6', bandInk: '#0B2A33', bandMuted: '#46606A', bandDim: '#6B8790', bandLink: '#0E7490', bandLine: '#E6DDCA', photoBg: '#EEE5D0' },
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
    ? { dk: '1', gop: '0.22', gblend: 'screen', gfx: 'brightness(1)', dots: 'none', shadow: 'none', tickBg: chosen.ink, tickInk: chosen.bg, g1: '18%', g2: '10%', glow2c: chosen.accent }
    : { dk: '0', gop: '0.42', gblend: 'multiply', gfx: 'invert(1) grayscale(1) contrast(1.15)', dots: 'radial-gradient(circle at 1px 1px, rgba(14, 116, 144, 0.10) 1.2px, transparent 1.7px)', shadow: '0 1px 2px rgba(16, 40, 90, 0.07), 0 14px 36px rgba(16, 40, 90, 0.11)', tickBg: 'linear-gradient(90deg, #0B2A33, #0E7490 75%, #0891B2)', tickInk: chosen.onAccent, g1: '26%', g2: '17%', glow2c: chosen.spot };
  const HUE = { aurora: '55deg' };
  extra.hue = HUE[palette] || '0deg';
  extra.grad = palette === 'aurora' ? (dark ? 'linear-gradient(90deg, #8ab4f8, #c58af9 55%, #f28b82)' : 'linear-gradient(90deg, #0e7490, #0f766e 50%, #d97706)') : 'linear-gradient(90deg, ' + chosen.accent + ', ' + chosen.accent + ')';
  extra.head = palette === 'aurora' ? (dark ? 'linear-gradient(90deg, #ffffff, #d3e3fd)' : 'linear-gradient(90deg, #0b2a33, #134e5e)') : 'linear-gradient(90deg, ' + chosen.ink + ', ' + chosen.ink + ')';
  const v = Object.assign({ chip: chosen.bg }, chosen, extra);
  const map = {
    bg: 'bg', surface: 'surface', ink: 'ink', muted: 'muted', line: 'line', chip: 'chip',
    accent: 'accent', onAccent: 'onaccent', spot: 'spot', bandBg: 'bandbg', bandInk: 'bandink',
    bandMuted: 'bandmuted', bandDim: 'banddim', bandLink: 'bandlink', bandLine: 'bandline',
    photoBg: 'photobg', shadow: 'shadow', tickBg: 'tickbg', tickInk: 'tickink',
    g1: 'g1', g2: 'g2', glow2c: 'glow2c', dots: 'dots', dk: 'dk', gop: 'gop', gblend: 'gblend', gfx: 'gfx', grad: 'grad', hue: 'hue', head: 'head'
  };
  Object.keys(map).forEach(function (k) { root.style.setProperty('--' + map[k], v[k]); });
  document.querySelectorAll('.themeBtn').forEach(function (b) { var t = dark ? 'Switch to light mode' : 'Switch to dark mode'; b.setAttribute('aria-label', t); b.title = t; });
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
var gcs = document.getElementById('gc-send');
var gfm = document.querySelector('.gf');
if (gcs && gfm) gcs.addEventListener('click', function () {
  function g(id) { var e = document.getElementById(id); return e ? e.value : ''; }
  var n = g('gc-n'), em = g('gc-e'), m = g('gc-m');
  if (!m.trim()) { var t = document.getElementById('gc-m'); if (t) t.focus(); return; }
  var w = window.open('https://mail.google.com/mail/?view=cm&fs=1&to=sajjadhossain022002@gmail.com&su=' + encodeURIComponent('Portfolio message from ' + (n || 'a visitor')) + '&body=' + encodeURIComponent(m + '\n\n' + n + (em ? ' | ' + em : '')), '_blank', 'noopener');
  var note = document.querySelector('.gc-note');
  if (note) {
    if (!note.dataset.o) note.dataset.o = note.textContent;
    note.textContent = w ? note.dataset.o : 'Your browser blocked the Gmail tab. You can email me at sajjadhossain022002@gmail.com instead.';
  }
  gfm.dataset.s = 'busy';
  gfMorph();
  setTimeout(function () {
    gfm.dataset.s = '';
    ['gc-n', 'gc-e', 'gc-m'].forEach(function (i) { var e = document.getElementById(i); if (e) e.value = ''; });
  }, 1150);
});
var gfb = document.getElementById('gf-back');
function gfMorph() {
  if (!gfm) return;
  gfm.style.setProperty('--dx', ((gfm.offsetWidth - 56) / 2) + 'px');
  gfm.style.setProperty('--dy', ((gfm.offsetHeight - 56) / 2) + 'px');
  gfm.classList.remove('morph'); void gfm.offsetWidth; gfm.classList.add('morph');
  setTimeout(function () { gfm.classList.remove('morph'); }, 1900);
}
if (gfb && gfm) gfb.addEventListener('click', function () { gfMorph(); setTimeout(function () { gfm.dataset.s = ''; ['gc-n','gc-e','gc-m'].forEach(function (i) { var e = document.getElementById(i); if (e) e.value = ''; }); }, 1150); });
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
const widths = { phone: '240px', tablet: '400px', desktop: '100%' };
const labels = { phone: '240 px', tablet: '400 px', desktop: 'full width' };
const shots = { phone: 'img/play-phone.jpg', tablet: 'img/play-tablet.jpg', desktop: 'img/play-desktop.jpg' };
Object.keys(shots).forEach(function (k) { new Image().src = shots[k]; });
function setDevice(d) {
  document.getElementById('frame').style.width = widths[d];
  document.getElementById('frameLabel').textContent = labels[d];
  document.getElementById('frameImg').src = shots[d];
  document.querySelectorAll('[data-device]').forEach(function (b) {
    b.classList.toggle('on', b.dataset.device === d);
  });
}
document.querySelectorAll('[data-device]').forEach(function (b) {
  b.addEventListener('click', function () { setDevice(b.dataset.device); });
});
if (document.getElementById('frame')) setDevice('desktop');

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
function earthSpin(){var c=document.getElementById('ecv'),im=document.getElementById('eimg');if(!c||!im)return;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var go=function(){try{var N=240,W=im.naturalWidth,H=im.naturalHeight;if(!W)return;var s=document.createElement('canvas');s.width=W;s.height=H;var sx=s.getContext('2d');sx.drawImage(im,0,0);var src=sx.getImageData(0,0,W,H).data;c.width=N;c.height=N;var ctx=c.getContext('2d'),out=ctx.createImageData(N,N),od=out.data,R=N/2*0.95,X=new Float32Array(N*N),Y=new Float32Array(N*N),Z=new Float32Array(N*N),A=new Float32Array(N*N),i,j,k;for(j=0;j<N;j++)for(i=0;i<N;i++){k=j*N+i;var x=(i+0.5-N/2)/R,y=(j+0.5-N/2)/R,r2=x*x+y*y;X[k]=x;Y[k]=y;Z[k]=r2<1?Math.sqrt(1-r2):0;var rr=Math.sqrt(r2);A[k]=rr>=1?0:Math.min(1,(1-rr)*R)}var cx=255/512*W,cy=251/512*H,rd=226/512*W,vis=true,last=0,t0=-1;if(window.IntersectionObserver){new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c)}var draw=function(t){requestAnimationFrame(draw);if(t0<0)t0=t;if(!vis||t-last<30)return;last=t;var th=-(t-t0)*0.00007,co=Math.cos(th),si=Math.sin(th);for(var q=0;q<N*N;q++){var a=A[q];var o=q*4;if(a<=0){od[o+3]=0;continue}var z=Z[q],xp=X[q]*co+z*si;var px=Math.round(cx+xp*rd),py=Math.round(cy+Y[q]*rd);if(px<0)px=0;if(py<0)py=0;if(px>=W)px=W-1;if(py>=H)py=H-1;var p=(py*W+px)*4,l=0.22+0.78*Math.pow(z,0.7);od[o]=src[p]*l;od[o+1]=src[p+1]*l;od[o+2]=src[p+2]*l;od[o+3]=a*255}ctx.putImageData(out,0,0)};c.parentNode.classList.add('on');requestAnimationFrame(draw)}catch(e){}};if(im.complete&&im.naturalWidth)go();else im.addEventListener('load',go)}
earthSpin();
function uniInit(){var im=document.getElementById('uniimg');if(!im)return;var q=document.querySelectorAll('[data-un-s]');var i;for(i=0;i<q.length;i++)q[i].addEventListener('click',function(){for(var j=0;j<q.length;j++)q[j].setAttribute('aria-pressed',q[j]===this);var k=this.getAttribute('data-un-s');im.style.opacity=.25;setTimeout(function(){var pth='img/uni-'+k+'.jpg';im.src=(window.STMAP&&window.STMAP[pth])||pth;im.style.opacity=1},120)})}
function stInit(){var im=document.getElementById('stimg');if(!im)return;var cur='elig',md='dark-';var go=function(){im.style.opacity=.25;setTimeout(function(){var pth='img/st-'+md+cur+'.jpg';im.src=(window.STMAP&&window.STMAP[pth])||pth;im.style.opacity=1},120)};var q=document.querySelectorAll('[data-st-s]'),m=document.querySelectorAll('[data-st-m]');var i;for(i=0;i<q.length;i++)q[i].addEventListener('click',function(){for(var j=0;j<q.length;j++)q[j].setAttribute('aria-pressed',q[j]===this);cur=this.getAttribute('data-st-s');go()});for(i=0;i<m.length;i++)m[i].addEventListener('click',function(){for(var j=0;j<m.length;j++)m[j].setAttribute('aria-pressed',m[j]===this);md=this.getAttribute('data-st-m');go()})}
stInit();
uniInit();



// Dhaka watch clock
(function(){var wc=document.getElementById('wc');if(!wc||wc.__w)return;wc.__w=1;
var base=null;function $(i){return document.getElementById(i);}
var fmt;try{fmt=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dhaka',hour:'numeric',minute:'2-digit',hour12:true,weekday:'long',month:'short',day:'numeric'});}catch(e){fmt=null;}
function parts(d){var p={};(fmt||new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true,weekday:'long',month:'short',day:'numeric'})).formatToParts(d).forEach(function(x){p[x.type]=x.value;});return p;}
function rot(el,deg){if(el)el.style.transform='rotate('+deg+'deg)';}
function setTxt(i,v){var e=$(i);if(e&&e.textContent!==v)e.textContent=v;}
function tick(){var n=Date.now(),hrs=n/3600000+6;
 var A={s:Math.floor(n/1000)*6,m:n/60000*6,h:hrs/12*360,d:hrs/24*360,t:Math.floor(n/100)*36};
 if(!base){base={};for(var k in A)base[k]=Math.floor(A[k]/360)*360;}
 rot($('wcS'),A.s-base.s);rot($('wcM'),A.m-base.m);rot($('wcH'),A.h-base.h);rot($('wcH24'),A.d-base.d);
 var p=parts(new Date(n));
 setTxt('wcTime',p.hour+':'+p.minute);setTxt('wcAp',(p.dayPeriod||'').toUpperCase());
 setTxt('wcDate',(p.weekday+', '+p.month).toUpperCase());setTxt('wcDay',p.day);}
tick();setInterval(tick,100);
(function spin(){var e=$('wcMs');if(e)e.style.transform='rotate('+((Date.now()%1000)*0.36)+'deg)';requestAnimationFrame(spin);})();
if(window.matchMedia&&window.matchMedia('(hover:hover)').matches){wc.addEventListener('pointermove',function(e){var b=wc.getBoundingClientRect();wc.style.setProperty('--mx',((e.clientX-b.left)/b.width*100)+'%');wc.style.setProperty('--my',((e.clientY-b.top)/b.width*100)+'%');});wc.addEventListener('pointerleave',function(){wc.style.removeProperty('--mx');wc.style.removeProperty('--my');});}
})();
