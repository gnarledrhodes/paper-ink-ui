// 只供演示：切换深浅，切换「目录与正文」的单栏视图。
const root = document.documentElement, mode = document.getElementById('mode');
const read = () => { try { return localStorage.getItem('paper-theme'); } catch { return null; } };
const save = v => { try { localStorage.setItem('paper-theme', v); } catch {} };
if (read()) root.dataset.theme = read();
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark'
  : matchMedia('(prefers-color-scheme:dark)').matches;
const label = () => { mode.textContent = dark() ? '日读' : '夜读'; };
label();
mode.addEventListener('click', () => {
  root.dataset.theme = dark() ? 'light' : 'dark'; save(root.dataset.theme); label();
});
document.querySelectorAll('main a[href="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const split = a.closest('.t-split');
  if (split) split.dataset.view = a.classList.contains('back') ? 'list' : 'detail';
}));
document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
