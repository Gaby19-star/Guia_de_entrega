 const slides = document.querySelectorAll('.slide');
    const dotsEl = document.getElementById('dots');
    const counter = document.getElementById('counter');
    const labelEl = document.getElementById('slideLabel');
    let current = 0;


    slides.forEach(function(_, i) {
      var d = document.createElement('button');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Ir al slide ' + (i + 1));
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      d.addEventListener('click', function() { go(i); });
      dotsEl.appendChild(d);
    });

    function go(n) {
      slides[current].classList.remove('active');
      dotsEl.children[current].classList.remove('active');
      dotsEl.children[current].setAttribute('aria-selected', 'false');

      current = (n + slides.length) % slides.length;

      slides[current].classList.add('active');
      dotsEl.children[current].classList.add('active');
      dotsEl.children[current].setAttribute('aria-selected', 'true');

      counter.textContent = (current + 1) + ' / ' + slides.length;
      labelEl.textContent = slides[current].dataset.label || '';
    }

    document.getElementById('next').addEventListener('click', function() { go(current + 1); });
    document.getElementById('prev').addEventListener('click', function() { go(current - 1); });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowRight') go(current + 1);
      if (e.key === 'ArrowLeft')  go(current - 1);
    });

    
    
    var touchStartX = 0;
    document.addEventListener('touchstart', function(e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    document.addEventListener('touchend', function(e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) go(current + 1);
        else go(current - 1);
      }
    }, { passive: true });