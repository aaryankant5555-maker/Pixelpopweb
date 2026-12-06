// Mobile menu + footer year for the inner pages
(function(){
  var nav=document.querySelector('.nav'),b=document.querySelector('.burger');
  if(nav&&b){
    var set=function(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');};
    b.addEventListener('click',function(){set(!nav.classList.contains('open'));});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){set(false);b.focus();}});
    document.querySelectorAll('.m-menu a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
  }
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();

// ── Currency: ₹ INR / $ USD switch for international clients ──
(function(){
  var USD_RATE=88;       // ₹ per US$1. Update this one number when the rate moves.
  var ROUND_TO=10;       // USD prices are rounded to the nearest $10
  var KEY='pp-currency',cur='INR';
  try{cur=localStorage.getItem(KEY)||'INR';}catch(e){}
  var els=document.querySelectorAll('[data-inr]'),btns=document.querySelectorAll('.cur-toggle button');
  if(!els.length)return;
  function inr(n){return n%1000===0?(n/1000)+'K':n.toLocaleString('en-IN');}
  function usd(n){return (Math.round(n/USD_RATE/ROUND_TO)*ROUND_TO).toLocaleString('en-US');}
  function render(){
    var u=cur==='USD',sym=u?'$':'₹';
    for(var i=0;i<els.length;i++){var el=els[i],n=+el.getAttribute('data-inr'),v=u?usd(n):inr(n);
      el.innerHTML=el.hasAttribute('data-sup')?'<sup>'+sym+'</sup>'+v:sym+v;
      el.title=u?'About ₹'+n.toLocaleString('en-IN'):'';}
    for(var j=0;j<btns.length;j++)btns[j].setAttribute('aria-pressed',String(btns[j].getAttribute('data-cur')===cur));
    var notes=document.querySelectorAll('.cur-note');for(var k=0;k<notes.length;k++)notes[k].hidden=!u;
  }
  for(var b=0;b<btns.length;b++)btns[b].addEventListener('click',function(){cur=this.getAttribute('data-cur');try{localStorage.setItem(KEY,cur);}catch(e){}render();});
  render();
})();
