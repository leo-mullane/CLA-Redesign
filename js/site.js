(function(){
  var body=document.body; body.classList.add('js');
  var secs=[].slice.call(document.querySelectorAll('[data-comp]'));
  var ids=secs.map(function(s){return s.id;});
  var navLinks=[].slice.call(document.querySelectorAll('[data-nav]'));
  var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

  // View: today / compare / proposed
  function setView(v){
    body.classList.remove('view-a','view-ab','view-b'); body.classList.add('view-'+v);
    document.querySelectorAll('[data-view]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.view===v?'true':'false');});
    store.set('cmap-view',v);
  }
  function setLayout(l){
    body.classList.remove('lay-side','lay-stack'); body.classList.add('lay-'+l);
    document.querySelectorAll('[data-layout]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.layout===l?'true':'false');});
    store.set('cmap-layout',l);
  }
  document.querySelectorAll('[data-view]').forEach(function(b){b.addEventListener('click',function(){setView(b.dataset.view);});});
  document.querySelectorAll('[data-layout]').forEach(function(b){b.addEventListener('click',function(){setLayout(b.dataset.layout);});});
  setView(store.get('cmap-view')||'ab'); setLayout(store.get('cmap-layout')||'side');


  // Annotations toggle
  var at=document.querySelector('[data-annos]');
  function setAnnos(on){body.classList.toggle('annos-on',on);at.setAttribute('aria-pressed',on?'true':'false');store.set('cmap-annos',on?'1':'0');}
  at.addEventListener('click',function(){setAnnos(!body.classList.contains('annos-on'));});
  setAnnos(store.get('cmap-annos')!=='0');
  // Link markers on images with their notes
  function hl(key,on){
    document.querySelectorAll('[data-pin="'+key+'"],[data-note="'+key+'"]').forEach(function(el){el.classList.toggle('hl',on);});
  }
  ['mouseover','mouseout','focusin','focusout'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var t=e.target.closest&&e.target.closest('[data-pin],[data-note]'); if(!t) return;
      hl(t.dataset.pin||t.dataset.note, ev==='mouseover'||ev==='focusin');
    });
  });

  // Routing
  function show(id,focus){
    if(ids.indexOf(id)<0) id='overview';
    secs.forEach(function(s){s.classList.toggle('on',s.id===id);});
    navLinks.forEach(function(a){if(a.dataset.nav===id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
    var cur=document.querySelector('.nav [aria-current="true"]');
    if(cur&&cur.scrollIntoView) cur.scrollIntoView({block:'nearest'});
    window.scrollTo(0,0);
    var s=document.getElementById(id); var h=s&&s.querySelector('h1,h2');
    document.title=(id==='overview'?'':(h?h.textContent.replace(/^(\w\d+)/,'$1 ')+' · ':''))+'CLA Global component mapping';
    if(focus){var m=document.getElementById('main'); m.focus({preventScroll:true});}
    body.classList.remove('menu-open'); document.querySelector('[data-menu]').setAttribute('aria-expanded','false');
  }
  function route(focus){show((location.hash||'#overview').slice(1),focus);}
  window.addEventListener('hashchange',function(){route(true);});
  route(false);
  function step(d){
    var cur=(location.hash||'#overview').slice(1); var i=ids.indexOf(cur); if(i<0)i=0;
    var n=Math.max(0,Math.min(ids.length-1,i+d)); if(n!==i) location.hash='#'+ids[n];
  }

  // Mobile menu
  var mb=document.querySelector('[data-menu]');
  mb.addEventListener('click',function(){var o=!body.classList.contains('menu-open');body.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o?'true':'false');});

  // Filter
  var f=document.querySelector('[data-filter]');
  f.addEventListener('input',function(){
    var q=f.value.trim().toLowerCase();
    document.querySelectorAll('.nav .grp').forEach(function(g){
      var any=false;
      g.querySelectorAll('li').forEach(function(li){var m=!q||li.textContent.toLowerCase().indexOf(q)>-1;li.hidden=!m;if(m)any=true;});
      g.hidden=!any;
    });
  });

  // Lightbox
  var lb=document.querySelector('[data-lb]'),li=lb.querySelector('[data-lbimg]'),cap=lb.querySelector('[data-lbcap]'),fit=lb.querySelector('[data-lbfit]'),last=null;
  function openLb(btn){
    last=btn; li.src=btn.dataset.zoom; li.alt=btn.querySelector('img').alt;
    var fig=btn.closest('figure'); var fc=fig.querySelector('figcaption'); var wrap=lb.querySelector('[data-lbwrap]');
    wrap.querySelectorAll('.pin').forEach(function(p){p.remove();});
    btn.parentNode.querySelectorAll('.pin').forEach(function(p){wrap.appendChild(p.cloneNode(true));}); var pane=btn.closest('.pane');
    cap.textContent=(pane?pane.querySelector('h3').textContent:'')+(fc?' · '+fc.textContent:'');
    lb.classList.remove('actual'); fit.setAttribute('aria-pressed','false'); fit.textContent='Actual size';
    lb.hidden=false; document.documentElement.style.overflow='hidden'; lb.querySelector('[data-lbclose]').focus();
  }
  function closeLb(){lb.hidden=true; document.documentElement.style.overflow=''; li.removeAttribute('src'); if(last)last.focus();}
  document.addEventListener('click',function(e){var z=e.target.closest('[data-zoom]'); if(z){openLb(z);}});
  lb.querySelector('[data-lbclose]').addEventListener('click',closeLb);
  fit.addEventListener('click',function(){var a=lb.classList.toggle('actual');fit.setAttribute('aria-pressed',a?'true':'false');fit.textContent=a?'Fit to screen':'Actual size';});
  lb.querySelector('[data-lbstage]').addEventListener('click',function(e){if(e.target===e.currentTarget||!lb.classList.contains('actual'))closeLb();});

  // Keyboard
  document.addEventListener('keydown',function(e){
    if(!lb.hidden){ if(e.key==='Escape')closeLb(); return; }
    var t=e.target.tagName; if(t==='INPUT'||t==='TEXTAREA'||e.altKey||e.ctrlKey||e.metaKey) return;
    if(e.key==='ArrowRight'){step(1);e.preventDefault();}
    else if(e.key==='ArrowLeft'){step(-1);e.preventDefault();}
    else if(e.key==='a'||e.key==='A')setAnnos(!body.classList.contains('annos-on'));
    else if(e.key==='1')setView('a'); else if(e.key==='2')setView('ab'); else if(e.key==='3')setView('b');
    else if(e.key==='Escape'&&body.classList.contains('menu-open')){body.classList.remove('menu-open');mb.setAttribute('aria-expanded','false');}
  });
})();
