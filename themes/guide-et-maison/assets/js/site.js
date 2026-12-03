/* Guide et Maison : elements dynamiques legers (aucune bibliotheque, aucun traceur).
   - Apparitions au defilement (.reveal)
   - Carrousels par rubrique ([data-carousel])
   - Barre de progression de lecture (.reading-progress)
   - Bouton retour en haut (.back-to-top)
   Tout est desactive ou simplifie si l'utilisateur demande moins d'animations. */
(function () {
    'use strict';
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 1. Apparitions au defilement */
    var reveals = document.querySelectorAll('.reveal');
    if (!reduceMotion && 'IntersectionObserver' in window && reveals.length) {
        document.documentElement.classList.add('js-reveal');
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        reveals.forEach(function (el) { io.observe(el); });
    }

    /* 2. Carrousels : fleches visibles seulement si le contenu deborde */
    document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
        var track = carousel.querySelector('[data-carousel-track]');
        var prev = carousel.querySelector('[data-carousel-prev]');
        var next = carousel.querySelector('[data-carousel-next]');
        if (!track || !prev || !next) return;

        function update() {
            var overflow = track.scrollWidth - track.clientWidth > 4;
            prev.hidden = !overflow;
            next.hidden = !overflow;
            if (!overflow) return;
            prev.disabled = track.scrollLeft <= 4;
            next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        }
        function step(direction) {
            var item = track.querySelector('.carousel-item');
            var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
            var distance = item ? item.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
            track.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
        prev.addEventListener('click', function () { step(-1); });
        next.addEventListener('click', function () { step(1); });
        track.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        update();
    });

    /* 3. Barre de progression de lecture (pages article) et 4. bouton retour en haut */
    var progress = document.querySelector('.reading-progress span');
    var article = document.querySelector('.article-content');
    var backToTop = document.querySelector('.back-to-top');
    var ticking = false;

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        if (progress && article) {
            var rect = article.getBoundingClientRect();
            var start = rect.top + y - window.innerHeight * 0.3;
            var total = Math.max(1, article.offsetHeight - window.innerHeight * 0.4);
            var ratio = Math.min(1, Math.max(0, (y - start) / total));
            progress.style.transform = 'scaleX(' + ratio + ')';
        }
        if (backToTop) {
            backToTop.classList.toggle('is-visible', y > 700);
        }
        ticking = false;
    }
    if (progress || backToTop) {
        window.addEventListener('scroll', function () {
            if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
        }, { passive: true });
        onScroll();
    }
    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            var target = document.getElementById('main-content');
            if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
        });
    }
})();
