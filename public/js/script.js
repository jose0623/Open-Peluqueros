// Beneficios (Mobile/Desktop)
var swiperBeneficios = new Swiper(".mySwiperBeneficios", {
  slidesPerView: 1,
  spaceBetween: 20,
  navigation: {
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom",
  },
  pagination: {
    el: ".swiper-pagination-bene",
    type: "progressbar",
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      enabled: true, 
      slidesPerView: 4,
      spaceBetween: 100,
    }
  },
});

// Galería
var swiperGaleria = new Swiper(".mySwiperGaleria", {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  pagination: {
    el: ".galeria-pagination",
    type: "progressbar",
  },
  navigation: {
    nextEl: ".swiper-button-next-galeria",
    prevEl: ".swiper-button-prev-galeria",
  },
  on: {
    init: function () {
      updateGaleriaFraction(this);
    },
    slideChange: function () {
      updateGaleriaFraction(this);
    }
  }
});

function updateGaleriaFraction(swiper) {
  const currentEl = document.querySelector('.current-slide');
  if(currentEl) {
    let current = swiper.realIndex + 1;
    currentEl.textContent = current < 10 ? '0' + current : current;
  }
}

// Pasos slider eliminado (reemplazado por CSS Grid estático)

// Scroll Animations
(function() {
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-fade");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1, 
        rootMargin: "0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
    
    // Fallback: If observer not supported or fails, show all
    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add("active"));
    }
})();
