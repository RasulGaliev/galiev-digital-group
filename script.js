var nav = document.getElementById('siteNav');
var burger = document.getElementById('burgerBtn');
burger.addEventListener('click', function(){
  var open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
nav.querySelectorAll('.nav-links a').forEach(function(a){
  a.addEventListener('click', function(){
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var revealEls = document.querySelectorAll('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach(function(el){ el.classList.add('in-view'); });
} else {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function(el){ io.observe(el); });
}

// Nav shadow once the page scrolls past the top sentinel
var navSentinel = document.getElementById('navSentinel');
if ('IntersectionObserver' in window) {
  var navIO = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      nav.classList.toggle('scrolled', !entry.isIntersecting);
    });
  }, { rootMargin: '-' + (76) + 'px 0px 0px 0px', threshold: 0 });
  navIO.observe(navSentinel);
}

// Subtle cursor-tilt on service cards (pointer devices only, respects reduced motion)
if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.svc-card').forEach(function(card){
    var raf = null;
    card.addEventListener('pointermove', function(e){
      if (raf) return;
      raf = requestAnimationFrame(function(){
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rx = (py - 0.5) * -7;
        var ry = (px - 0.5) * 7;
        card.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-3px)';
        raf = null;
      });
    });
    card.addEventListener('pointerleave', function(){
      card.style.transform = '';
    });
  });
}

// Ripple feedback on primary CTA buttons
if (!reduceMotion) {
  document.querySelectorAll('.btn').forEach(function(btn){
    btn.addEventListener('click', function(e){
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var span = document.createElement('span');
      span.className = 'ripple';
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - rect.left - size / 2) + 'px';
      span.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(span);
      span.addEventListener('animationend', function(){ span.remove(); });
    });
  });
}
