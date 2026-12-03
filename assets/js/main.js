(function(){
var h=document.getElementById('siteHeader'),t=document.getElementById('navToggle'),n=document.getElementById('mainNav');
function scroll(){ if(!h)return; h.classList.toggle('is-solid', window.scrollY>40 || !document.querySelector('.hero')); }
window.addEventListener('scroll',scroll,{passive:true}); scroll();
if(t&&n){ t.addEventListener('click',function(){ n.classList.toggle('is-open'); t.classList.toggle('is-open'); });
  n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('is-open');t.classList.remove('is-open');});}); }
try{ if(location.pathname.endsWith('/index.html')){ history.replaceState(null,'',location.pathname.replace(/index\.html$/,'')+location.search+location.hash); } }catch(e){}
})();