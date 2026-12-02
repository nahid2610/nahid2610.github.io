document.getElementById('year').textContent=new Date().getFullYear();
const root=document.documentElement;
const toggle=document.getElementById('themeToggle');
const label=document.getElementById('themeLabel');
const icon=document.getElementById('themeIcon');
function setTheme(theme){
  root.dataset.theme=theme;
  const light=theme==='light';
  label.textContent=light?'Dark mode':'Light mode';
  icon.textContent=light?'☀':'☾';
  toggle.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
  toggle.setAttribute('aria-pressed',String(light));
}
let savedTheme=null;
try{savedTheme=localStorage.getItem('nahid-portfolio-theme')}catch(e){}
setTheme(savedTheme==='dark'?'dark':'light');
toggle.addEventListener('click',()=>{
  const next=root.dataset.theme==='dark'?'light':'dark';
  setTheme(next);
  try{localStorage.setItem('nahid-portfolio-theme',next)}catch(e){}
});
