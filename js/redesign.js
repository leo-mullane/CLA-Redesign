/* CLA Global redesign prototype v2: behaviour for the components added in v2 */
(function(){
  // ---- option switcher (components still awaiting a decision)
  var state={};
  function apply(group,val){
    state[group]=val;
    document.querySelectorAll('.optv[data-opt="'+group+'"]').forEach(function(el){el.hidden=el.dataset.val!==val;});
    document.querySelectorAll('[data-optset="'+group+'"]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.val===val?'true':'false');});
    try{sessionStorage.setItem('cla-opt-'+group,val);}catch(e){}
    document.dispatchEvent(new Event('cla:resize'));
  }
  var groups={};
  document.querySelectorAll('.optv[data-opt]').forEach(function(el){ if(!groups[el.dataset.opt]) groups[el.dataset.opt]=el.dataset.val; });
  Object.keys(groups).forEach(function(g){
    var v=groups[g];
    try{var s=sessionStorage.getItem('cla-opt-'+g); if(s && document.querySelector('.optv[data-opt="'+g+'"][data-val="'+s+'"]')) v=s;}catch(e){}
    apply(g,v);
  });
  document.querySelectorAll('[data-optset]').forEach(function(b){ b.addEventListener('click',function(){apply(b.dataset.optset,b.dataset.val);}); });
  var ob=document.querySelector('[data-optbtn]'), op=document.querySelector('[data-optpanel]');
  if(ob&&op){
    ob.addEventListener('click',function(e){e.stopPropagation();var o=!op.hidden;op.hidden=o;ob.setAttribute('aria-expanded',o?'false':'true');});
    document.addEventListener('click',function(e){ if(!op.hidden && !op.contains(e.target) && e.target!==ob){op.hidden=true;ob.setAttribute('aria-expanded','false');} });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'){op.hidden=true;ob.setAttribute('aria-expanded','false');} });
  }

  // ---- F1 dropdowns line up with the tab they drop from
  function place(h){
    h.querySelectorAll('[data-menu]').forEach(function(btn){
      var p=h.querySelector('.xdd[data-panel="'+btn.dataset.menu+'"]'); if(!p) return;
      var hr=h.getBoundingClientRect(), br=btn.getBoundingClientRect();
      var left=br.left-hr.left+14, max=hr.width-p.offsetWidth-10;
      p.style.left=Math.max(10,Math.min(left,max>10?max:left))+'px';
    });
  }
  document.querySelectorAll('.xh[data-header]').forEach(function(h){
    place(h);
    h.querySelectorAll('[data-menu]').forEach(function(b){b.addEventListener('click',function(){setTimeout(function(){place(h);},0);});});
  });
  window.addEventListener('resize',function(){document.querySelectorAll('.xh[data-header]').forEach(place);});
  document.addEventListener('cla:resize',function(){document.querySelectorAll('.xh[data-header]').forEach(place);});
  document.addEventListener('click',function(e){
    document.querySelectorAll('.xh[data-header]').forEach(function(h){
      if(h.contains(e.target)) return;
      h.querySelectorAll('[data-menu][aria-expanded="true"]').forEach(function(b){ if(!b.closest('[data-static]')){b.setAttribute('aria-expanded','false'); var p=h.querySelector('[data-panel="'+b.dataset.menu+'"]'); if(p) p.hidden=true;} });
    });
  });

  // ---- F5 cookie banner
  document.querySelectorAll('[data-cookie-close]').forEach(function(b){ b.addEventListener('click',function(){ var c=b.closest('[data-cookie]'); if(c && c.classList.contains('fixed')) c.hidden=true; }); });

  // ---- C13 stats counter: numbers count up when the section comes into view
  function fmt(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');}
  function run(el){
    var to=+el.dataset.count, suf=el.dataset.suffix||'', t0=null, dur=1600;
    function step(t){ if(!t0) t0=t; var k=Math.min(1,(t-t0)/dur); k=1-Math.pow(1-k,3); el.textContent=fmt(Math.round(to*k))+suf; if(k<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var counters=document.querySelectorAll('[data-count]');
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(e.target); io.unobserve(e.target);} }); },{threshold:.4});
    counters.forEach(function(c){ c.textContent='0'+(c.dataset.suffix||''); io.observe(c); });
  }

  // ---- C12 full-width video plays in place (YouTube)
  document.querySelectorAll('[data-xplay]').forEach(function(b){
    b.addEventListener('click',function(){
      var v=b.closest('[data-yt]'); if(!v) return;
      v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+v.dataset.yt+'?autoplay=1&rel=0" title="CLA Global video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  });

  // ---- C30 campaign film carousel
  document.querySelectorAll('.xc30').forEach(function(sec){
    var films=JSON.parse(sec.dataset.films||'[]'), cur=0;
    function go(i){
      cur=(i+films.length)%films.length; var f=films[cur];
      sec.querySelector('[data-ftitle]').textContent=f[0];
      sec.querySelector('[data-ftop]').textContent=f[1];
      sec.querySelector('[data-fbody]').textContent=f[2];
      sec.querySelector('[data-fimg]').src='img/films/'+f[3]+'.jpg';
      sec.querySelector('[data-fcnt]').textContent='Film '+String(cur+1).padStart(2,'0')+' of '+String(films.length).padStart(2,'0');
      sec.querySelectorAll('[data-xfilm]').forEach(function(b){ if(+b.dataset.xfilm===cur) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); });
    }
    sec.querySelectorAll('[data-xfilm]').forEach(function(b){ b.addEventListener('click',function(){go(+b.dataset.xfilm);}); });
    var p=sec.querySelector('[data-fprev]'),n=sec.querySelector('[data-fnext]');
    if(p) p.addEventListener('click',function(){go(cur-1);});
    if(n) n.addEventListener('click',function(){go(cur+1);});
    var pl=sec.querySelector('[data-xfilmplay]');
    if(pl) pl.addEventListener('click',function(){
      var m=document.querySelector('.vmodal'); if(!m) return;
      m.querySelector('.slot').innerHTML='<div class="msg">The film “'+films[cur][0]+'” plays here in the design system’s video player.<br>On the live site the films are hosted on CLA Global’s video CDN, which this prototype doesn’t connect to.</div>';
      m.hidden=false; m.querySelector('.x').focus();
    });
  });

  // ---- F1 dropdowns open on hover (desktop), click still works for keyboard and touch
  var canHover=window.matchMedia('(hover:hover)').matches;
  document.querySelectorAll('.xh[data-header]').forEach(function(h){
    var timer=null;
    function openP(key){
      clearTimeout(timer);
      if(document.body.classList.contains('mobile')) return;
      h.querySelectorAll('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded',b.dataset.menu===key?'true':'false');});
      h.querySelectorAll('[data-panel]').forEach(function(p){p.hidden=p.dataset.panel!==key;});
      var s=h.querySelector('[data-search]'); if(s) s.setAttribute('aria-expanded','false');
      place(h);
    }
    function closeSoon(){
      if(h.closest('[data-static]')) return;
      clearTimeout(timer);
      timer=setTimeout(function(){
        h.querySelectorAll('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded','false');});
        h.querySelectorAll('.xdd').forEach(function(p){p.hidden=true;});
      },180);
    }
    h.querySelectorAll('[data-menu]').forEach(function(btn){
      var li=btn.parentElement, key=btn.dataset.menu, panel=h.querySelector('.xdd[data-panel="'+key+'"]');
      li.addEventListener('mouseenter',function(){ if(canHover) openP(key); });
      li.addEventListener('mouseleave',function(){ if(canHover) closeSoon(); });
      if(panel){ panel.addEventListener('mouseenter',function(){clearTimeout(timer);}); panel.addEventListener('mouseleave',function(){ if(canHover) closeSoon(); }); }
      // a click on a tab that hover has already opened keeps it open
      btn.addEventListener('click',function(e){ if(canHover && panel && !panel.hidden && btn.dataset.hovered==='1'){ e.stopImmediatePropagation(); } btn.dataset.hovered='0'; },true);
      li.addEventListener('mouseenter',function(){ btn.dataset.hovered='1'; });
    });
  });

  // ---- 'Show component labels' persists across pages
  var lab=document.getElementById('labels');
  if(lab){
    var on=false; try{on=localStorage.getItem('cla-labels')==='1';}catch(e){}
    lab.checked=on; document.body.classList.toggle('labels',on);
    lab.addEventListener('change',function(){ try{localStorage.setItem('cla-labels',lab.checked?'1':'0');}catch(e){} });
  }

  // ---- C22 Network / Alliance tabs switch the list in place
  document.querySelectorAll('[data-xtabs]').forEach(function(sec){
    function show(k){
      sec.querySelectorAll('[data-xtab]').forEach(function(b){b.setAttribute('aria-selected',b.dataset.xtab===k?'true':'false');});
      sec.querySelectorAll('[data-xpanel]').forEach(function(p){p.hidden=p.dataset.xpanel!==k;});
      var frame=sec.closest('.mock')||document;
      frame.querySelectorAll('[data-xtabshow]').forEach(function(s){s.hidden=s.dataset.xtabshow!==k;});
    }
    sec.querySelectorAll('[data-xtab]').forEach(function(b){ b.addEventListener('click',function(){show(b.dataset.xtab);}); });
    if(location.hash==='#alliance' && sec.querySelector('[data-xpanel="alliance"]')) show('alliance');
  });
})();
