(function(){
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ano ---------- */
  document.getElementById('ano').textContent = new Date().getFullYear();

  /* ---------- nav sticky + menu ---------- */
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  burger.addEventListener('click', function(){
    var open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#menu a').forEach(function(a){
    a.addEventListener('click', function(){
      document.body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded','false');
    });
  });

  /* ---------- reveal ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold:.14, rootMargin:'0px 0px -8% 0px' });
  document.querySelectorAll('.rv, .rv-mask').forEach(function(el, i){
    el.style.transitionDelay = (Math.min(i % 5, 4) * 70) + 'ms';
    io.observe(el);
  });

  /* ---------- processo (linha de progresso) ---------- */
  var proc = document.getElementById('process');
  if(proc){
    new IntersectionObserver(function(e,o){
      if(e[0].isIntersecting){ proc.classList.add('in'); o.disconnect(); }
    }, { threshold:.3 }).observe(proc);
  }

  /* ---------- contadores ---------- */
  var counters = document.querySelectorAll('[data-count]');
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      cio.unobserve(e.target);
      var el = e.target, end = parseInt(el.dataset.count,10), suf = el.dataset.suffix || '';
      if(reduce){ el.textContent = end + suf; return; }
      var t0 = performance.now(), dur = 1600;
      (function tick(now){
        var p = Math.min((now - t0)/dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suf;
        if(p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold:.5 });
  counters.forEach(function(c){ cio.observe(c); });

  /* ---------- parallax + nav state (um único rAF) ---------- */
  var pxEls = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking = false;
  function frame(){
    ticking = false;
    var y = window.scrollY;
    nav.classList.toggle('is-stuck', y > 40);
    if(reduce) return;
    var vh = window.innerHeight;
    for(var i=0;i<pxEls.length;i++){
      var el = pxEls[i], r = el.parentElement.getBoundingClientRect();
      if(r.bottom < -200 || r.top > vh + 200) continue;
      var mid = r.top + r.height/2 - vh/2;
      el.style.transform = 'translate3d(0,' + (-mid * parseFloat(el.dataset.parallax)).toFixed(2) + 'px,0)';
    }
  }
  function onScroll(){ if(!ticking){ ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive:true });
  window.addEventListener('resize', onScroll, { passive:true });
  frame();

  /* ---------- filtros do portfólio ---------- */
  var tiles = [].slice.call(document.querySelectorAll('.tile'));
  document.querySelectorAll('.filters button').forEach(function(btn){
    btn.addEventListener('click', function(){
      document.querySelectorAll('.filters button').forEach(function(b){ b.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.dataset.filter;
      tiles.forEach(function(t){
        t.classList.toggle('hide', !(f === 'all' || t.dataset.cat === f));
      });
      requestAnimationFrame(onScroll);
    });
  });

  /* ---------- cursor "ver" ---------- */
  var cur = document.querySelector('.cursor');
  if(cur && window.matchMedia('(hover:hover)').matches){
    var cx = 0, cy = 0, tx = 0, ty = 0, raf = null;
    function loop(){
      cx += (tx - cx) * .18; cy += (ty - cy) * .18;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%) scale(' + (cur.classList.contains('on') ? 1 : 0) + ')';
      raf = requestAnimationFrame(loop);
    }
    document.addEventListener('mousemove', function(e){
      tx = e.clientX; ty = e.clientY;
      if(!raf) loop();
    }, { passive:true });
    tiles.forEach(function(t){
      t.addEventListener('mouseenter', function(){ cur.classList.add('on'); });
      t.addEventListener('mouseleave', function(){ cur.classList.remove('on'); });
    });
  }

  /* ---------- depoimentos ---------- */
  var quotes = [].slice.call(document.querySelectorAll('.quote'));
  var dots = [].slice.call(document.querySelectorAll('#qdots button'));
  var qi = 0, qTimer = null;
  function showQuote(n){
    qi = (n + quotes.length) % quotes.length;
    quotes.forEach(function(q,i){ q.classList.toggle('on', i === qi); });
    dots.forEach(function(d,i){ d.classList.toggle('on', i === qi); });
  }
  function autoQuote(){
    clearInterval(qTimer);
    if(!reduce) qTimer = setInterval(function(){ showQuote(qi + 1); }, 6000);
  }
  dots.forEach(function(d,i){ d.addEventListener('click', function(){ showQuote(i); autoQuote(); }); });
  autoQuote();

  /* ---------- FAQ ---------- */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
    q.setAttribute('aria-expanded','false');
    q.addEventListener('click', function(){
      var open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(o){
        o.classList.remove('open');
        o.querySelector('.faq-a').style.height = '0px';
        o.querySelector('.faq-q').setAttribute('aria-expanded','false');
      });
      if(!open){
        item.classList.add('open');
        a.style.height = a.firstElementChild.offsetHeight + 'px';
        q.setAttribute('aria-expanded','true');
      }
    });
  });
  window.addEventListener('resize', function(){
    var open = document.querySelector('.faq-item.open');
    if(open){ var a = open.querySelector('.faq-a'); a.style.height = a.firstElementChild.offsetHeight + 'px'; }
  });

  /* ---------- select com label flutuante ---------- */
  var sel = document.getElementById('tipo');
  sel.addEventListener('change', function(){ sel.classList.toggle('filled', !!sel.value); });

  /* ---------- formulário → WhatsApp ---------- */
  var WHATS = '5547900000000'; /* TROQUE pelo número real, com DDI+DDD */
  document.getElementById('form').addEventListener('submit', function(e){
    e.preventDefault();
    var f = e.target, ok = document.getElementById('formOk');
    if(!f.nome.value.trim() || !f.fone.value.trim() || !f.tipo.value){
      ok.textContent = 'Preencha nome, WhatsApp e tipo de ensaio.';
      return;
    }
    var txt = 'Olá, Lueyne! Me chamo ' + f.nome.value.trim() +
      '.\nTenho interesse em: ' + f.tipo.value +
      (f.data.value.trim() ? '\nData pretendida: ' + f.data.value.trim() : '') +
      (f.msg.value.trim() ? '\n\n' + f.msg.value.trim() : '') +
      '\n\nMeu contato: ' + f.fone.value.trim();
    ok.textContent = 'Abrindo o WhatsApp…';
    window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });
})();
