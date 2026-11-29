// Sajjad Hossain portfolio - theme, palette, clock, playground, mobile menu and copy button
const EMAIL = 'sajjadhossain022002@gmail.com';
const PAL = {
midnight: {
light: { bg: '#F3F7F9', surface: '#FFFFFF', ink: '#0A1D2B', muted: '#4A6070', line: '#DAE5EB', accent: '#0B7A68', onAccent: '#FFFFFF', spot: '#E07B00', bandBg: '#0B3D36', bandInk: '#F3F7F9', bandMuted: '#CFE5DF', bandDim: '#8DB8AE', bandLink: '#8CF0D6', bandLine: '#1F5E54', photoBg: '#E1ECEF' },
dark: { bg: '#060C1C', surface: '#0C1630', ink: '#E8EEF9', muted: '#9FB0CF', line: '#1B2A4D', accent: '#4DD4B4', onAccent: '#060C1C', spot: '#FFB84D', bandBg: '#040813', bandInk: '#E8EEF9', bandMuted: '#BFCBE3', bandDim: '#7F90B3', bandLink: '#7BE8CE', bandLine: '#1B2A4D', photoBg: '#0C1630' }
},
cobalt: {
light: { bg: '#EEF1F9', surface: '#FFFFFF', ink: '#0E1530', muted: '#4C5675', line: '#D3D9EA', accent: '#2B4BFF', onAccent: '#FFFFFF', spot: '#FF6A13', bandBg: '#0E1530', bandInk: '#EEF1F9', bandMuted: '#C3CBE6', bandDim: '#8E99BE', bandLink: '#A9B8FF', bandLine: '#26305A', photoBg: '#DCE2F2' },
dark: { bg: '#0A0F24', surface: '#121A38', ink: '#E9EDFB', muted: '#A5AFCF', line: '#26305A', accent: '#9DB0FF', onAccent: '#0A0F24', spot: '#FF8A45', bandBg: '#060A1A', bandInk: '#E9EDFB', bandMuted: '#C3CBE6', bandDim: '#8E99BE', bandLink: '#A9B8FF', bandLine: '#26305A', photoBg: '#1B2550' }
},
forest: {
light: { bg: '#EDF3EF', surface: '#FFFFFF', ink: '#0F2A23', muted: '#46605A', line: '#D0DDD5', accent: '#0B6E55', onAccent: '#FFFFFF', spot: '#E8590C', bandBg: '#0F2A23', bandInk: '#EDF3EF', bandMuted: '#C9D8D1', bandDim: '#8FA89F', bandLink: '#8EE0C4', bandLine: '#2A4A40', photoBg: '#D9E5DE' },
dark: { bg: '#08160F', surface: '#102219', ink: '#E6F1EA', muted: '#A1B8AC', line: '#22402F', accent: '#6FD9B4', onAccent: '#08160F', spot: '#FF9248', bandBg: '#050E09', bandInk: '#E6F1EA', bandMuted: '#C2D6CA', bandDim: '#86A090', bandLink: '#8EE0C4', bandLine: '#22402F', photoBg: '#17301F' }
},
plum: {
light: { bg: '#F4F0F7', surface: '#FFFFFF', ink: '#231433', muted: '#5E4D70', line: '#DDD3E6', accent: '#6B3FA0', onAccent: '#FFFFFF', spot: '#E69500', bandBg: '#231433', bandInk: '#F4F0F7', bandMuted: '#D6CAE4', bandDim: '#A090B8', bandLink: '#D2B8F5', bandLine: '#3E2A58', photoBg: '#E4DAEE' },
dark: { bg: '#140C1F', surface: '#1E1330', ink: '#F0EAF7', muted: '#B8A9CC', line: '#382652', accent: '#C9A8F5', onAccent: '#140C1F', spot: '#FFB020', bandBg: '#0C0614', bandInk: '#F0EAF7', bandMuted: '#D0C2E2', bandDim: '#9888B2', bandLink: '#D2B8F5', bandLine: '#382652', photoBg: '#2A1C42' }
},
ember: {
light: { bg: '#F2F1EF', surface: '#FFFFFF', ink: '#1F1A17', muted: '#655C55', line: '#DAD6D1', accent: '#C2410C', onAccent: '#FFFFFF', spot: '#0E7490', bandBg: '#1F1A17', bandInk: '#F2F1EF', bandMuted: '#D8D2CC', bandDim: '#A39A92', bandLink: '#FFB48A', bandLine: '#3B332D', photoBg: '#E3E0DB' },
dark: { bg: '#14110F', surface: '#1E1A17', ink: '#F3EFEA', muted: '#B5ABA2', line: '#3A332D', accent: '#FF9A66', onAccent: '#14110F', spot: '#4FC3DC', bandBg: '#0C0A09', bandInk: '#F3EFEA', bandMuted: '#D4CCC4', bandDim: '#9C9289', bandLink: '#FFB48A', bandLine: '#3A332D', photoBg: '#2B2520' }
}
};

let theme = 'dark';
let palette = 'midnight';
const root = document.getElementById('root');

function applyTheme() {
  const dark = theme === 'dark';
  const chosen = (PAL[palette] || PAL.midnight)[dark ? 'dark' : 'light'];
  const extra = dark
    ? { shadow: 'none', tickBg: chosen.ink, tickInk: chosen.bg, g1: '18%', g2: '10%', glow2c: chosen.accent }
    : { shadow: '0 1px 2px rgba(10, 29, 43, 0.06), 0 12px 32px rgba(10, 29, 43, 0.08)', tickBg: chosen.accent, tickInk: chosen.onAccent, g1: '26%', g2: '22%', glow2c: chosen.spot };
  const v = Object.assign({ chip: chosen.bg }, chosen, extra);
  const map = {
    bg: 'bg', surface: 'surface', ink: 'ink', muted: 'muted', line: 'line', chip: 'chip',
    accent: 'accent', onAccent: 'onaccent', spot: 'spot', bandBg: 'bandbg', bandInk: 'bandink',
    bandMuted: 'bandmuted', bandDim: 'banddim', bandLink: 'bandlink', bandLine: 'bandline',
    photoBg: 'photobg', shadow: 'shadow', tickBg: 'tickbg', tickInk: 'tickink',
    g1: 'g1', g2: 'g2', glow2c: 'glow2c'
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
  if (saved && PAL[saved.palette]) palette = saved.palette;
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

