/* Shared theme handling. Runs in <head> so the page never flashes the wrong theme.
   The choice is stored once and used by both the landing page and the dashboard. */
(function(){
  var KEY='fds01-theme',root=document.documentElement,saved=null;
  try{saved=localStorage.getItem(KEY)}catch(e){}
  var theme=saved||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');
  root.dataset.theme=theme;
  window.toggleTheme=function(){
    theme=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=theme;
    try{localStorage.setItem(KEY,theme)}catch(e){}
    document.dispatchEvent(new CustomEvent('themechange',{detail:theme}));
  };
})();
