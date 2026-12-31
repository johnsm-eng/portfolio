(function(){
  // Project filters on the home page
  var chips=document.querySelectorAll('.chip');
  var tiles=document.querySelectorAll('.tile');
  var count=document.querySelector('.count');
  chips.forEach(function(c){
    c.addEventListener('click',function(){
      chips.forEach(function(o){o.setAttribute('aria-pressed','false')});
      c.setAttribute('aria-pressed','true');
      var f=c.dataset.filter, n=0;
      tiles.forEach(function(t){
        var show=f==='All'||t.dataset.tags.split(',').indexOf(f)>-1;
        t.hidden=!show; if(show)n++;
      });
      if(count)count.textContent=n+(n===1?' project':' projects');
    });
  });

  // Highlight the section in view on project pages
  var links=document.querySelectorAll('.side a');
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a)a.classList.add('on')}
      });
    },{rootMargin:'-30% 0px -60% 0px'});
    document.querySelectorAll('.content section').forEach(function(s){io.observe(s)});
  }

  // Gallery lightbox
  var lb=document.querySelector('.lb'); if(!lb)return;
  var items=[].slice.call(document.querySelectorAll('.gal button'));
  var img=lb.querySelector('img'), cap=lb.querySelector('figcaption'), i=0, last=null;
  function show(k){i=(k+items.length)%items.length;var b=items[i];img.src=b.dataset.src;img.alt=b.dataset.cap;cap.textContent=b.dataset.cap+'  ('+(i+1)+' of '+items.length+')'}
  function open(k){last=document.activeElement;show(k);lb.classList.add('open');lb.querySelector('.x').focus()}
  function close(){lb.classList.remove('open');if(last)last.focus()}
  items.forEach(function(b,k){b.addEventListener('click',function(){open(k)})});
  lb.querySelector('.x').addEventListener('click',close);
  lb.querySelector('.pv').addEventListener('click',function(){show(i-1)});
  lb.querySelector('.nx').addEventListener('click',function(){show(i+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  lb.addEventListener('keydown',function(e){
    if(e.key==='Escape')close();
    if(e.key==='ArrowLeft')show(i-1);
    if(e.key==='ArrowRight')show(i+1);
    if(e.key==='Tab'){var f=lb.querySelectorAll('button'),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
  if(items.length<2){lb.querySelector('.pv').hidden=true;lb.querySelector('.nx').hidden=true}
})();

/* keep section links clear of the sticky header, whatever its height */
(function () {
  var top = document.querySelector('.top'), root = document.documentElement;
  if (!top) return;
  function set() { root.style.setProperty('--hdr', top.offsetHeight + 'px'); }
  set();
  if (window.ResizeObserver) new ResizeObserver(set).observe(top); else addEventListener('resize', set);
  function land() {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nav && nav.type !== 'navigate') return;
  var moved = false;
  ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(function (n) { addEventListener(n, function () { moved = true; }, { once: true, passive: true }); });
  land();
  addEventListener('load', function () { if (!moved) land(); });
})();
