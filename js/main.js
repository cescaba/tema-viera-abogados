/**
 * Mi Tema Abogados - JavaScript Principal
 *
 * @package MiTemaAbogados
 * @since 1.0.0
 */

(function() {
	'use strict';

	/**
	 * Cuando el DOM está completamente cargado
	 */
	document.addEventListener('DOMContentLoaded', function() {
		initializeTheme();
	});

	/**
	 * Inicializar funcionalidades del tema
	 */
	function initializeTheme() {
		// Suavizar scroll a anclas
		setupSmoothScroll();

		// Funcionalidad del formulario de contacto
		setupContactForm();
	}

	/**
	 * Configurar scroll suave para enlaces de ancla
	 */
	function setupSmoothScroll() {
		var links = document.querySelectorAll('a[href^="#"]');
		links.forEach(function(link) {
			link.addEventListener('click', function(e) {
				var href = this.getAttribute('href');
				if (href === '#') return;

				var target = document.querySelector(href);
				if (target) {
					e.preventDefault();
					target.scrollIntoView({
						behavior: 'smooth',
						block: 'start'
					});
				}
			});
		});
	}

	/**
	 * Procesar el formulario de contacto
	 */
	function setupContactForm() {
		var form = document.getElementById('contact-form');
		if (!form) return;

		form.addEventListener('submit', function(e) {
			e.preventDefault();

			// Obtener datos del formulario
			var formData = new FormData(form);
			var data = {
				action: 'process_contact_form',
				nonce: temaVieraAbogados.nonce,
				name: formData.get('contact_name'),
				email: formData.get('contact_email_form'),
				phone: formData.get('contact_phone'),
				message: formData.get('contact_message'),
				contact_nonce: formData.get('contact_nonce')
			};

			// Enviar por AJAX (opcional)
			// Si no hay backend AJAX, el formulario se envía normalmente
			// Para una funcionalidad completa, agregar un endpoint AJAX en el backend

			console.log('Formulario de contacto:', data);
			// Aquí se podría hacer un fetch a admin-ajax.php si lo requiere
		});
	}

	/**
	 * Función auxiliar para hacer peticiones AJAX
	 */
	window.miTemaAjax = function(data, callback) {
		fetch(temaVieraAbogados.ajaxUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded'
			},
			body: new URLSearchParams(data)
		})
			.then(response => response.json())
			.then(result => {
				if (callback && typeof callback === 'function') {
					callback(result);
				}
			})
			.catch(error => console.error('Error en AJAX:', error));
	};

	document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('is-active');
      siteNav.classList.toggle('is-active');
    });
  }
});

	document.addEventListener('DOMContentLoaded', function() {
	  const siteHeader = document.querySelector('.site-header');
	  if (!siteHeader) return;

	  window.addEventListener('scroll', function() {
	    if (window.scrollY > 50) {
	      siteHeader.classList.add('is-scrolled');
	    } else {
	      siteHeader.classList.remove('is-scrolled');
	    }
	  });
	});

	window.addEventListener('load', function() {
  const preloader = document.getElementById('preloader');
  
  if (preloader) {
    try {
      sessionStorage.setItem('viera_preloader', '1');
    } catch (e) {}

    setTimeout(function() {
      preloader.classList.add('is-hidden');
      setTimeout(function() {
        preloader.remove();
      }, 800);
    }, 2300);
  }
});

document.addEventListener('DOMContentLoaded', function() {
  const track = document.getElementById('awards-track');
  const nextBtn = document.getElementById('awards-next-btn');
  
  if (!track) return;

  const originalItems = track.querySelectorAll('.award-item');
  const totalItems = originalItems.length;
  const itemsPerView = 3;
  
  if (totalItems <= itemsPerView) {
    if(nextBtn) nextBtn.style.display = 'none';
    return;
  }

  for (let i = 0; i < itemsPerView; i++) {
    const clone = originalItems[i].cloneNode(true);
    track.appendChild(clone);
  }

  const allItems = track.querySelectorAll('.award-item');
  const maxIndex = totalItems;

  let currentIndex = 0;
  let intervalId;
  const timeDelay = 3000;
  let isJumping = false;

  function moveToIndex(index, instant) {
    currentIndex = index;
    let moveAmount = 0;
    for (let i = 0; i < currentIndex; i++) {
      moveAmount += allItems[i].getBoundingClientRect().width;
    }
    if (instant) {
      track.classList.add('no-transition');
    }
    track.style.transform = `translateX(-${moveAmount}px)`;
    if (instant) {
      track.offsetHeight;
      track.classList.remove('no-transition');
    }
  }

  track.addEventListener('transitionend', function() {
    if (currentIndex >= maxIndex) {
      isJumping = true;
      moveToIndex(0, true);
      isJumping = false;
    }
  });

  function slideNext() {
    if (isJumping) return;
    moveToIndex(currentIndex + 1);
  }

  function startAutoPlay() {
    intervalId = setInterval(slideNext, timeDelay);
  }

  function resetTimer() {
    clearInterval(intervalId);
    startAutoPlay();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      slideNext();
      resetTimer();
    });
  }

  window.addEventListener('resize', () => {
    moveToIndex(0, true);
  });

  startAutoPlay();
});

document.addEventListener('DOMContentLoaded', function() {
  var slideElements = document.querySelectorAll('.slide-element');
  if (!slideElements.length) return;

  var section = document.querySelector('.animated-text-section');
  if (!section) return;

  slideElements.forEach(function(el) {
    el.style.transition = 'none';
  });

  var ticking = false;

  function updateSlides() {
    var rect = section.getBoundingClientRect();
    var windowH = window.innerHeight;
    var startPoint = windowH;
    var endPoint = windowH * 0.25;
    var progress = (startPoint - rect.top) / (startPoint - endPoint);
    progress = Math.max(0, Math.min(1, progress));

    slideElements.forEach(function(el) {
      if (el.classList.contains('slide-left')) {
        el.style.transform = 'translateX(' + (-150 * (1 - progress)) + 'px)';
      } else {
        el.style.transform = 'translateX(' + (150 * (1 - progress)) + 'px)';
      }
      el.style.opacity = progress;
    });

    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(updateSlides);
      ticking = true;
    }
  });

  updateSlides();
});

document.addEventListener('DOMContentLoaded', function() {
  var sectoresWrapper = document.querySelector('.sectores-wrapper');
  var sectoresList = document.getElementById('sectores-list');
  var sectorHeaders = document.querySelectorAll('.sector-header');
  var mainImage = document.getElementById('experiencia-img-main');

  if (!sectorHeaders.length || !mainImage) return;

  var currentOpen = document.querySelector('.sector-item.is-open');
  var isAnimating = false;

  /* ==========================================
     Indicadores de scroll (degradado + botones)
     ========================================== */
  function updateIndicators() {
    if (!sectoresWrapper || !sectoresList) return;
    var maxScroll = sectoresList.scrollHeight - sectoresList.clientHeight;
    sectoresWrapper.classList.toggle('can-scroll-up', sectoresList.scrollTop > 2);
    sectoresWrapper.classList.toggle('can-scroll-down', sectoresList.scrollTop < maxScroll - 2);
  }

  if (sectoresWrapper && sectoresList) {
    // Al hacer clic en las flechas, scroll suave del acordeón (~700ms, easeOutCubic)
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var scrollRaf = null;

    function smoothScrollBy(delta) {
      if (prefersReducedMotion) {
        sectoresList.scrollTop += delta;
        return;
      }
      if (scrollRaf) cancelAnimationFrame(scrollRaf);

      var start = sectoresList.scrollTop;
      var change = delta;
      var startTime = null;
      var duration = 700;

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function step(ts) {
        if (startTime === null) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        sectoresList.scrollTop = start + change * easeOutCubic(progress);
        if (progress < 1) {
          scrollRaf = requestAnimationFrame(step);
        } else {
          scrollRaf = null;
        }
      }

      scrollRaf = requestAnimationFrame(step);
    }

    var btnUp = sectoresWrapper.querySelector('.sectores-scroll-btn.is-up');
    var btnDown = sectoresWrapper.querySelector('.sectores-scroll-btn.is-down');
    var scrollStep = 260;

    if (btnDown) {
      btnDown.addEventListener('click', function() {
        smoothScrollBy(scrollStep);
      });
    }
    if (btnUp) {
      btnUp.addEventListener('click', function() {
        smoothScrollBy(-scrollStep);
      });
    }

    // Actualizar al scrollear, al redimensionar y al abrir/cerrar sectores
    sectoresList.addEventListener('scroll', updateIndicators, { passive: true });
    window.addEventListener('resize', updateIndicators);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(updateIndicators);
      ro.observe(sectoresList);
      document.querySelectorAll('.sector-item').forEach(function(item) {
        ro.observe(item);
      });
    }
    updateIndicators();
  }

  if (currentOpen) {
    var firstBody = currentOpen.querySelector('.sector-body');
    if (firstBody) firstBody.style.height = 'auto';
  }

  function updateImage(newImageUrl) {
    if (!newImageUrl || mainImage.src === newImageUrl) return;
    mainImage.src = newImageUrl;
  }

  function animateBody(body, open, callback) {
    var content = body.querySelector('.sector-body-content');

    if (open) {
      body.style.height = 'auto';
      var target = body.offsetHeight;
      body.style.height = '0';
      if (content) {
        content.style.transition = 'none';
        content.style.opacity = '0';
      }
      body.offsetHeight;
      body.style.transition = 'height 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      body.style.height = target + 'px';
      if (content) {
        content.style.transition = 'opacity 0.3s ease 0.2s';
        content.style.opacity = '1';
      }
    } else {
      if (content) {
        content.style.transition = 'opacity 0.2s ease';
        content.style.opacity = '0';
      }
      body.style.height = body.offsetHeight + 'px';
      body.offsetHeight;
      body.style.transition = 'height 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      body.style.height = '0';
    }

    body.addEventListener('transitionend', function onEnd(e) {
      if (e.propertyName !== 'height') return;
      body.removeEventListener('transitionend', onEnd);
      if (open) {
        body.style.height = 'auto';
        if (content) {
          content.style.transition = '';
          content.style.opacity = '';
        }
      }
      body.style.transition = '';
      if (callback) callback();
    });
  }

  sectorHeaders.forEach(function(header) {

    header.addEventListener('mouseenter', function() {
      if (isAnimating) return;
      var anyOpen = document.querySelector('.sector-item.is-open');
      if (anyOpen) return;
      updateImage(this.parentElement.getAttribute('data-image'));
    });

    header.addEventListener('click', function() {
      if (isAnimating) return;

      var li = this.parentElement;
      var isOpen = li.classList.contains('is-open');
      var body = li.querySelector('.sector-body');

      if (isOpen) {
        isAnimating = true;
        li.classList.remove('is-open');
        currentOpen = null;
        animateBody(body, false, function() {
          isAnimating = false;
        });
        return;
      }

      var prevItem = currentOpen;

      if (prevItem) {
        isAnimating = true;
        var prevBody = prevItem.querySelector('.sector-body');
        prevItem.classList.remove('is-open');
        li.classList.add('is-open');
        currentOpen = li;
        updateImage(li.getAttribute('data-image'));

        var pending = 2;
        var onDone = function() {
          pending -= 1;
          if (pending === 0) isAnimating = false;
        };
        animateBody(prevBody, false, onDone);
        animateBody(body, true, onDone);
      } else {
        isAnimating = true;
        li.classList.add('is-open');
        currentOpen = li;
        updateImage(li.getAttribute('data-image'));
        animateBody(body, true, function() {
          isAnimating = false;
        });
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const sectionClientes = document.getElementById('clientes');
  if (!sectionClientes) return;

  let expanded = false;
  let logosAnimated = false;

  function expandAndAnimate() {
    if (expanded) return;
    expanded = true;
    sectionClientes.classList.remove('is-collapsed');

    setTimeout(() => {
      if (logosAnimated) return;
      logosAnimated = true;

      const wrappers = Array.from(sectionClientes.querySelectorAll('.cliente-logo-wrapper'));

      // Agrupa los logos por fila según su posición vertical.
      const rows = [];
      wrappers.forEach((wrapper) => {
        const top = Math.round(wrapper.offsetTop);
        let row = rows.find((r) => r.top === top);
        if (!row) {
          row = { top, items: [] };
          rows.push(row);
        }
        row.items.push(wrapper);
      });

      // Anima fila por fila, de arriba hacia abajo.
      rows.forEach((row, rowIndex) => {
        setTimeout(() => {
          row.items.forEach((item) => item.classList.add('is-visible'));
        }, rowIndex * 320);
      });
    }, 1000);
  }

  const rect = sectionClientes.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  if (rect.top < windowHeight * 0.60 && rect.bottom > 0) {
    expandAndAnimate();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !expanded) {
        expandAndAnimate();
      }
    });
  }, {
    root: null,
    rootMargin: '0px',
    threshold: 0.40
  });

  observer.observe(sectionClientes);
});

document.addEventListener('DOMContentLoaded', function() {
  const section = document.getElementById('clientes');
  const btn = document.getElementById('clientes-btn-cargar');
  if (!section || !btn) return;

  btn.addEventListener('click', function() {
    section.classList.add('is-expanded');

    const belowFold = Array.from(section.querySelectorAll('.cliente-logo-wrapper.is-below-fold'));
    const perRow = 3;

    belowFold.forEach(function(wrapper, i) {
      const row = Math.floor(i / perRow);
      wrapper.style.animationDelay = (row * 220) + 'ms';
      wrapper.classList.add('is-revealed');
    });
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const track = document.getElementById('equipo-track');
  
  if (!track) return;

  const cards = track.querySelectorAll('.miembro-card');
  const totalCards = cards.length;
  
  if (totalCards === 0) return;

  let currentStep = 0;

  function getCardsPerView() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function canSlide() {
    return totalCards > getCardsPerView();
  }

  function setupClones() {
    track.querySelectorAll('.miembro-card.is-clone').forEach(function(c) { c.remove(); });
    if (!canSlide()) return;

    const cardsPerView = getCardsPerView();
    const originals = track.querySelectorAll('.miembro-card:not(.is-clone)');
    for (let i = 0; i < cardsPerView && i < originals.length; i++) {
      const clone = originals[i].cloneNode(true);
      clone.classList.add('is-clone');
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }
  }

  function updateSliderPosition() {
    const firstCard = track.querySelector('.miembro-card');
    const cardWidth = firstCard ? firstCard.offsetWidth : 0;
    const gap = 20;
    const moveAmount = (cardWidth + gap) * currentStep;

    track.style.transform = `translateX(-${moveAmount}px)`;
  }

  function renderSlider() {
    if (!canSlide()) {
      track.style.transition = 'none';
      track.style.transform = `translateX(0)`;
      currentStep = 0;
      return;
    }

    if (currentStep >= totalCards) currentStep = totalCards - 1;
    updateSliderPosition();
  }

  setupClones();
  renderSlider();

  let autoplay = null;
  const AUTOPLAY_DELAY = 3500;
  const TRANSITION_MS = 400;

  function stopAutoplay() {
    if (autoplay) {
      clearInterval(autoplay);
      autoplay = null;
    }
  }

  function goToNext() {
    if (!canSlide()) return;

    currentStep++;
    updateSliderPosition();

    // Avanzamos de a una tarjeta y, al alcanzar las clonadas (idénticas al
    // inicio), volvemos al paso 0 sin animación: bucle continuo, sin saltos
    // hacia atrás. Funciona con cantidad par o impar de abogados.
    if (currentStep >= totalCards) {
      setTimeout(function() {
        track.style.transition = 'none';
        currentStep = 0;
        updateSliderPosition();
        void track.offsetWidth;
        track.style.transition = '';
      }, TRANSITION_MS);
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (!canSlide()) return;
    autoplay = setInterval(goToNext, AUTOPLAY_DELAY);
  }

  startAutoplay();

  const sliderViewport = document.getElementById('equipo-slider-viewport');
  if (sliderViewport) {
    sliderViewport.addEventListener('mouseenter', stopAutoplay);
    sliderViewport.addEventListener('mouseleave', startAutoplay);
  }

  window.addEventListener('resize', () => {
    setTimeout(function() {
      setupClones();
      renderSlider();
    }, 100);
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const kpiSection = document.getElementById('kpis');
  if (!kpiSection) return;

  const counters = document.querySelectorAll('.kpi-counter');
  const speed = 200;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const inc = target / speed;

      const updateCount = () => {
        count += inc;
        if (count < target) {
          counter.innerText = Math.ceil(count).toLocaleString('en-US');
          setTimeout(updateCount, 15);
        } else {
          counter.innerText = target.toLocaleString('en-US');
        }
      };

      updateCount();
    });
  };

  const kpiObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const kpiObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, kpiObserverOptions);

  kpiObserver.observe(kpiSection);
});


document.addEventListener('DOMContentLoaded', function() {
  const btnCargarMas = document.getElementById('btn-cargar-noticias');
  const noticiasContainer = document.getElementById('noticias-container');
  
  if (!btnCargarMas || !noticiasContainer) return;

  btnCargarMas.addEventListener('click', function() {
    const hiddenBlocks = noticiasContainer.querySelectorAll('.noticias-block.d-none');
    
    if (hiddenBlocks.length > 0) {
      hiddenBlocks[0].style.opacity = '0';
      hiddenBlocks[0].classList.remove('d-none');
      
      setTimeout(() => {
        hiddenBlocks[0].style.transition = 'opacity 0.5s ease';
        hiddenBlocks[0].style.opacity = '1';
      }, 50);

      if (hiddenBlocks.length === 1) {
        btnCargarMas.style.display = 'none';
      }
    }
  });
});

// Animacion fade-in escalonada para grilla de equipo
document.addEventListener('DOMContentLoaded', function() {
  var cards = document.querySelectorAll('.equipo-grid-card[data-animate]');
  if (!cards.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var card = entry.target;
        setTimeout(function() {
          card.classList.add('is-visible');
        }, Array.from(card.parentNode.children).indexOf(card) * 100);
        observer.unobserve(card);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px 60px 0px',
    threshold: 0.1
  });

  cards.forEach(function(card) {
    observer.observe(card);
  });
});

// Animacion generica de aparicion al scroll para elementos .reveal
document.addEventListener('DOMContentLoaded', function() {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function(el) {
      el.classList.add('is-visible');
    });
    return;
  }

  var revealObserver = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);

        setTimeout(function() {
          el.classList.add('is-visible');
        }, delay);

        obs.unobserve(el);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.15
  });

  revealEls.forEach(function(el) {
    revealObserver.observe(el);
  });
});

// Calendario y formulario de reserva (Agendar Cita)
document.addEventListener('DOMContentLoaded', function() {
  var calendar = document.getElementById('cita-calendar');
  if (!calendar) return;

  var monthLabel = document.getElementById('calendar-month');
  var daysContainer = document.getElementById('calendar-days');
  var slotsFecha = document.getElementById('calendar-slots-fecha');
  var slotsList = document.getElementById('calendar-slots-list');
  var form = document.getElementById('booking-form');
  var messageEl = document.getElementById('booking-message');
  var selectServicio = document.getElementById('booking-servicio');
  var selectTrigger = selectServicio ? selectServicio.querySelector('.booking-select-trigger') : null;
  var selectValue = selectServicio ? selectServicio.querySelector('.booking-select-value') : null;
  var selectInput = selectServicio ? selectServicio.querySelector('input[name="servicio"]') : null;

  var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  var MESES_CORTO = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];

  var now = new Date();
  var currentYear = now.getFullYear();
  var currentMonth = now.getMonth();
  var selectedDate = null;
  var selectedSlot = null;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toISO(y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); }

  function postAjax(data, cb) {
    fetch(miTemaAbogados.ajaxUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data)
    })
      .then(function(r) { return r.json(); })
      .then(cb)
      .catch(function() { cb({ success: false, data: { mensaje: 'Error de conexión.' } }); });
  }

  function renderMonth() {
    monthLabel.textContent = MESES[currentMonth] + ' ' + currentYear;

    var firstDay = new Date(currentYear, currentMonth, 1).getDay();
    var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    var today = new Date();
    var todayISO = toISO(today.getFullYear(), today.getMonth(), today.getDate());

    daysContainer.innerHTML = '';

    var i;
    for (i = 0; i < firstDay; i++) {
      var empty = document.createElement('span');
      empty.className = 'calendar-day is-empty';
      daysContainer.appendChild(empty);
    }

    for (var d = 1; d <= daysInMonth; d++) {
      var iso = toISO(currentYear, currentMonth, d);
      var cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'calendar-day';
      cell.textContent = d;
      cell.setAttribute('data-date', iso);

      if (iso < todayISO) {
        cell.classList.add('is-past');
      } else {
        cell.addEventListener('click', function() {
          selectDate(this.getAttribute('data-date'));
        });
      }

      if (iso === selectedDate) cell.classList.add('is-selected');
      daysContainer.appendChild(cell);
    }
  }

  function selectDate(date) {
    selectedDate = date;
    selectedSlot = null;
    renderMonth();
    updateSlotsLabel();
    fetchSlots(date);
  }

  function updateSlotsLabel() {
    if (!selectedDate) {
      slotsFecha.textContent = '';
      return;
    }
    var parts = selectedDate.split('-');
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    slotsFecha.textContent = d + ' ' + MESES_CORTO[m];
  }

  function fetchSlots(date) {
    slotsList.innerHTML = '';
    postAjax({ action: 'tema_viera_citas_slots', nonce: miTemaAbogados.nonce, fecha: date }, function(result) {
      if (result && result.success) {
        renderSlots(result.data.slots);
      }
    });
  }

  function renderSlots(slots) {
    slotsList.innerHTML = '';
    slots.forEach(function(slot) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'calendar-slot';
      btn.textContent = slot.hora;
      if (slot.ocupado) {
        btn.classList.add('is-disabled');
        btn.disabled = true;
      } else {
        btn.addEventListener('click', function() {
          selectedSlot = slot.hora;
          renderSlots(slots);
        });
      }
      if (slot.hora === selectedSlot) btn.classList.add('is-selected');
      slotsList.appendChild(btn);
    });
  }

  function showMessage(texto, tipo) {
    messageEl.textContent = texto;
    messageEl.className = 'booking-message ' + (tipo === 'success' ? 'is-success' : 'is-error');
    messageEl.hidden = false;
  }

  calendar.querySelectorAll('.calendar-nav').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var dir = parseInt(this.getAttribute('data-dir'), 10);
      currentMonth += dir;
      if (currentMonth < 0) { currentMonth = 11; currentYear--; }
      if (currentMonth > 11) { currentMonth = 0; currentYear++; }
      renderMonth();
    });
  });

  if (selectServicio && selectTrigger) {
    var toggleSelect = function(open) {
      var next = (typeof open === 'boolean') ? open : !selectServicio.classList.contains('is-open');
      selectServicio.classList.toggle('is-open', next);
      selectTrigger.setAttribute('aria-expanded', next ? 'true' : 'false');
    };

    selectTrigger.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleSelect();
    });

    selectServicio.querySelectorAll('.booking-select-option').forEach(function(option) {
      option.addEventListener('click', function() {
        var value = option.getAttribute('data-value') || '';
        if (selectInput) selectInput.value = value;
        if (selectValue) selectValue.textContent = option.textContent;

        selectServicio.querySelectorAll('.booking-select-option').forEach(function(o) {
          o.classList.toggle('is-selected', o === option);
        });

        selectTrigger.classList.toggle('has-value', value !== '');
        toggleSelect(false);
      });
    });

    document.addEventListener('click', function(e) {
      if (!selectServicio.contains(e.target)) {
        toggleSelect(false);
      }
    });
  }

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      showMessage('', 'error');
      messageEl.hidden = true;

      var nombre = (form.querySelector('input[name="nombre"]') || {}).value || '';
      var whatsapp = (form.querySelector('input[name="whatsapp"]') || {}).value || '';
      var email = (form.querySelector('input[name="email"]') || {}).value || '';
      var servicio = selectInput ? selectInput.value : '';

      if (!selectedDate) { showMessage('Selecciona un día en el calendario.', 'error'); return; }
      if (!selectedSlot) { showMessage('Selecciona un horario disponible.', 'error'); return; }
      if (!nombre.trim()) { showMessage('Ingresa tu nombre.', 'error'); return; }
      if (!email.trim()) { showMessage('Ingresa tu correo electrónico.', 'error'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { showMessage('Ingresa un correo electrónico válido.', 'error'); return; }

      var submitBtn = form.querySelector('.booking-submit');
      var span = submitBtn ? submitBtn.querySelector('span') : null;
      var originalText = span ? span.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; if (span) span.textContent = '…'; }

      postAjax({
        action: 'tema_viera_citas_book',
        nonce: miTemaAbogados.nonce,
        nombre: nombre.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        servicio: servicio.trim(),
        fecha: selectedDate,
        hora: selectedSlot
      }, function(result) {
        if (submitBtn) { submitBtn.disabled = false; if (span) span.textContent = originalText; }

        if (result && result.success) {
          showMessage(result.data.mensaje, 'success');

          var numero = result.data.whatsapp_numero || '';
          var waMsg = form.getAttribute('data-wa-msg') || '';
          if (numero && waMsg) {
            var datos = {
              '{nombre}': nombre.trim(),
              '{whatsapp}': whatsapp.trim(),
              '{email}': email.trim(),
              '{servicio}': servicio.trim(),
              '{fecha}': selectedDate,
              '{hora}': selectedSlot
            };
            var texto = waMsg;
            Object.keys(datos).forEach(function(k) { texto = texto.split(k).join(datos[k]); });
            window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
          }

          selectedSlot = null;
          fetchSlots(selectedDate);
        } else {
          var msg = (result && result.data && result.data.mensaje) ? result.data.mensaje : 'Ocurrió un error.';
          showMessage(msg, 'error');
        }
      });
    });
  }

  renderMonth();
});

// Scroll-spy: resalta en el navbar la sección que está en pantalla
document.addEventListener('DOMContentLoaded', function() {
  var nav = document.getElementById('site-nav');
  if (!nav) return;

  var items = [];
  nav.querySelectorAll('li').forEach(function(li) {
    var link = li.querySelector('a');
    if (!link) return;
    items.push({ li: li, href: link.getAttribute('href') || '' });
  });

  var anchorItems = [];
  items.forEach(function(item) {
    if (item.href.indexOf('#') === 0) {
      var id = item.href.slice(1);
      var section = document.getElementById(id);
      if (section) {
        anchorItems.push({ li: item.li, section: section });
      }
    }
  });

  if (!anchorItems.length) return;

  var homeItems = items.filter(function(item) {
    return item.href.indexOf('#') !== 0;
  });

  function clearActive() {
    items.forEach(function(item) {
      item.li.classList.remove('current-menu-item');
    });
  }

  function activate(li) {
    clearActive();
    if (li) li.classList.add('current-menu-item');
  }

  var OFFSET = 120;

  function update() {
    var scrollPos = window.scrollY + OFFSET;
    var active = null;

    anchorItems.forEach(function(item) {
      var top = item.section.offsetTop;
      var bottom = top + item.section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        active = item.li;
      }
    });

    if (active) {
      activate(active);
    } else if (scrollPos < anchorItems[0].section.offsetTop && homeItems.length) {
      activate(homeItems[0].li);
    } else {
      activate(null);
    }
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
});

// Blog: filtros por categoría y "cargar más artículos"
document.addEventListener('DOMContentLoaded', function() {
  var filtersWrap = document.getElementById('blog-filters');
  var featuredWrap = document.getElementById('blog-featured');
  var grid = document.getElementById('blog-grid');
  var action = document.getElementById('blog-action');
  var btn = document.getElementById('blog-btn-cargar');

  if (!filtersWrap || !featuredWrap || !grid) return;

  var activeFilter = filtersWrap.querySelector('.blog-filter.is-active');
  var currentCat = activeFilter ? (activeFilter.getAttribute('data-cat') || '') : '';
  var offset = 6;

  function postAjax(data, cb) {
    fetch(miTemaAbogados.ajaxUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data)
    })
      .then(function(r) { return r.json(); })
      .then(cb)
      .catch(function() { cb({ success: false }); });
  }

  function setLoading(loading) {
    if (btn) btn.classList.toggle('is-loading', !!loading);
  }

  function updateButton(hasMore) {
    if (action) action.hidden = !hasMore;
  }

  function revealNewCards(nodes) {
    nodes.forEach(function(n, i) {
      n.style.opacity = '0';
      n.style.transform = 'translateY(12px)';
      n.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(function() {
        n.style.opacity = '1';
        n.style.transform = 'translateY(0)';
      }, i * 80);
    });
  }

  function applyFilter(cat) {
    currentCat = cat;
    offset = 6;
    if (btn) btn.setAttribute('data-cat', cat);

    filtersWrap.querySelectorAll('.blog-filter').forEach(function(f) {
      f.classList.toggle('is-active', f.getAttribute('data-cat') === cat);
    });

    setLoading(true);
    postAjax({ action: 'tema_viera_blog_load', nonce: miTemaAbogados.nonce, categoria: cat, mode: 'filter', offset: 0, pll_lang: (typeof miTemaAbogados !== 'undefined' && miTemaAbogados.lang) ? miTemaAbogados.lang : '' }, function(res) {
      setLoading(false);
      if (!res || !res.success) return;

      if (!res.data.featured && !res.data.grid) {
        featuredWrap.innerHTML = '';
        grid.innerHTML = '<div class="blog-empty"><p>No hay noticias publicadas todavía.</p></div>';
      } else {
        featuredWrap.innerHTML = res.data.featured;
        grid.innerHTML = res.data.grid;
      }
      updateButton(res.data.has_more);
    });
  }

  filtersWrap.addEventListener('click', function(e) {
    var target = e.target.closest ? e.target.closest('.blog-filter') : null;
    if (!target || !filtersWrap.contains(target)) return;
    var cat = target.getAttribute('data-cat') || '';
    if (cat === currentCat) return;
    applyFilter(cat);
  });

  if (btn && action) {
    btn.addEventListener('click', function() {
      setLoading(true);
      postAjax({ action: 'tema_viera_blog_load', nonce: miTemaAbogados.nonce, categoria: currentCat, mode: 'load', offset: offset, pll_lang: (typeof miTemaAbogados !== 'undefined' && miTemaAbogados.lang) ? miTemaAbogados.lang : '' }, function(res) {
        setLoading(false);
        if (!res || !res.success) return;

        var before = grid.children.length;
        grid.insertAdjacentHTML('beforeend', res.data.grid);
        var newNodes = Array.prototype.slice.call(grid.children).slice(before);
        offset += (res.data.count || 0);
        revealNewCards(newNodes);
        updateButton(res.data.has_more);
      });
    });
  }
});

// Búsqueda: panel + recientes + populares + resultados vivos (AJAX)
document.addEventListener('DOMContentLoaded', function() {
  var toggle = document.getElementById('search-toggle');
  var panel = document.getElementById('search-panel');
  var backdrop = document.getElementById('search-backdrop');
  var form = document.getElementById('search-form');
  var input = document.getElementById('search-input');
  var recent = document.getElementById('search-recent');
  var recentList = document.getElementById('search-recent-list');
  var clearBtn = document.getElementById('search-clear');
  var closeBtn = document.getElementById('search-close');
  var initial = document.getElementById('search-initial');
  var results = document.getElementById('search-results');
  var countEl = document.getElementById('search-count');
  var groupsEl = document.getElementById('search-groups');
  var emptyEl = document.getElementById('search-empty');
  var popularWrap = document.getElementById('search-popular');

  if (!toggle || !panel || !form || !input) return;

  var MAX_RECENT = 6;
  var debounce = null;
  var lastQuery = '';

  function lang() {
    if (typeof miTemaAbogados !== 'undefined' && miTemaAbogados && miTemaAbogados.lang) {
      return miTemaAbogados.lang;
    }
    return 'es';
  }

  function key() {
    return 'viera_recent_searches_' + lang();
  }

  function load() {
    try {
      var list = JSON.parse(localStorage.getItem(key()));
      if (!Array.isArray(list)) return [];
      return list.filter(function(t) { return typeof t === 'string' && t.trim() !== ''; }).slice(0, MAX_RECENT);
    } catch (e) {
      return [];
    }
  }

  function save(list) {
    try {
      localStorage.setItem(key(), JSON.stringify(list.slice(0, MAX_RECENT)));
    } catch (e) {}
  }

  function remember(term) {
    term = (term || '').trim();
    if (term.length < 2) return;
    var lowered = term.toLowerCase();
    var list = load().filter(function(t) { return t.toLowerCase() !== lowered; });
    list.unshift(term);
    save(list);
  }

  function removeOne(term) {
    var lowered = (term || '').toLowerCase();
    save(load().filter(function(t) { return t.toLowerCase() !== lowered; }));
    renderRecent();
  }

  var CLOCK_SVG = '<svg class="search-recent-clock" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="7.5" cy="7.5" r="6.9" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><path d="M7.5 4v3.5l2.2 1.4" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" stroke-linecap="round"/></svg>';

  function renderRecent() {
    if (!recent || !recentList) return;
    var list = load();
    recentList.innerHTML = '';
    if (!list.length) {
      recent.hidden = true;
      return;
    }
    recent.hidden = false;
    list.forEach(function(term) {
      var row = document.createElement('div');
      row.className = 'search-recent-row';

      var go = document.createElement('button');
      go.type = 'button';
      go.className = 'search-recent-go';
      go.innerHTML = CLOCK_SVG;
      var label = document.createElement('span');
      label.textContent = term;
      go.appendChild(label);
      go.setAttribute('aria-label', term);
      go.addEventListener('click', function() {
        input.value = term;
        doLiveSearch(term);
        input.focus();
      });

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'search-recent-del';
      del.textContent = '✕';
      del.setAttribute('aria-label', 'Eliminar');
      del.addEventListener('click', function() {
        removeOne(term);
        input.focus();
      });

      row.appendChild(go);
      row.appendChild(del);
      recentList.appendChild(row);
    });
  }

  function showInitial() {
    if (initial) initial.hidden = false;
    if (results) results.hidden = true;
  }

  function showResults() {
    if (initial) initial.hidden = true;
    if (results) results.hidden = false;
  }

  function iconFor(groupKey) {
    if (groupKey === 'servicios') {
      return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="5" width="12" height="8" stroke="currentColor" stroke-width="1.3"/><path d="M6 5V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="1.2"/></svg>';
    }
    return '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 3h12M1 7h12M1 11h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  }

  function renderGroups(data) {
    if (!groupsEl || !countEl || !emptyEl) return;
    groupsEl.innerHTML = '';
    var total = data.total || 0;
    var q = data.query || '';
    if (!total) {
      countEl.textContent = '';
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    countEl.textContent = total + ' resultado' + (total === 1 ? '' : 's') + ' para \u201C' + q + '\u201D';
    (data.groups || []).forEach(function(g) {
      var wrap = document.createElement('div');
      wrap.className = 'search-group';
      var label = document.createElement('p');
      label.className = 'search-group-label';
      label.textContent = (g.label || '').toUpperCase() + ' · ' + (g.items || []).length;
      wrap.appendChild(label);
      (g.items || []).forEach(function(item) {
        var a = document.createElement('a');
        a.className = 'search-result-card';
        a.href = item.url || '#';
        var icon = document.createElement('span');
        icon.className = 'search-result-icon';
        icon.innerHTML = iconFor(g.key);
        var txt = document.createElement('span');
        txt.className = 'search-result-text';
        var t = document.createElement('span');
        t.className = 'search-result-title';
        t.textContent = item.title || '';
        var s = document.createElement('span');
        s.className = 'search-result-sub';
        s.textContent = item.subtitle || '';
        txt.appendChild(t);
        txt.appendChild(s);
        var arrow = document.createElement('span');
        arrow.className = 'search-result-arrow';
        arrow.textContent = '›';
        arrow.setAttribute('aria-hidden', 'true');
        a.appendChild(icon);
        a.appendChild(txt);
        a.appendChild(arrow);
        a.addEventListener('click', function() {
          remember(q || input.value);
        });
        wrap.appendChild(a);
      });
      groupsEl.appendChild(wrap);
    });
  }

  function doLiveSearch(q) {
    q = (q || '').trim();
    lastQuery = q;
    if (q.length < 2) {
      showInitial();
      return;
    }
    showResults();
    if (countEl) countEl.textContent = 'Buscando…';
    if (groupsEl) groupsEl.innerHTML = '';
    if (emptyEl) emptyEl.hidden = true;
    var ajaxUrl = (typeof miTemaAbogados !== 'undefined' && miTemaAbogados.ajaxUrl) ? miTemaAbogados.ajaxUrl : '/wp-admin/admin-ajax.php';
    var nonce = (typeof miTemaAbogados !== 'undefined' && miTemaAbogados.nonce) ? miTemaAbogados.nonce : '';
    fetch(ajaxUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ action: 'tema_viera_search', nonce: nonce, q: q, pll_lang: lang() })
    })
      .then(function(r) { return r.json(); })
      .then(function(res) {
        if (q !== lastQuery) return;
        if (res && res.success) {
          renderGroups(res.data);
        }
      })
      .catch(function() {
        if (emptyEl) emptyEl.hidden = false;
      });
  }

  function position() {
    var header = document.querySelector('.site-header');
    if (header) {
      panel.style.top = header.offsetHeight + 'px';
    }
  }

  function isOpen() {
    return document.body.classList.contains('search-open');
  }

  function open() {
    position();
    renderRecent();
    input.value = '';
    lastQuery = '';
    showInitial();
    document.body.classList.add('search-open');
    toggle.setAttribute('aria-expanded', 'true');
    setTimeout(function() { input.focus(); }, 80);
  }

  function close() {
    document.body.classList.remove('search-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function() {
    if (isOpen()) {
      close();
    } else {
      open();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', close);
  }

  if (backdrop) {
    backdrop.addEventListener('click', close);
  }

  document.addEventListener('keydown', function(e) {
    if ((e.key === 'Escape' || e.keyCode === 27) && isOpen()) {
      close();
    }
  });

  window.addEventListener('resize', function() {
    if (isOpen()) position();
  });

  input.addEventListener('input', function() {
    clearTimeout(debounce);
    debounce = setTimeout(function() {
      doLiveSearch(input.value);
    }, 250);
  });

  if (popularWrap) {
    popularWrap.addEventListener('click', function(e) {
      var btn = e.target.closest ? e.target.closest('.search-pill') : null;
      if (!btn || !popularWrap.contains(btn)) return;
      var term = btn.getAttribute('data-term') || btn.textContent;
      input.value = term;
      doLiveSearch(term);
      input.focus();
    });
  }

  form.addEventListener('submit', function(e) {
    // El overlay muestra resultados vivos: nunca navegar a /?s=.
    e.preventDefault();
    var q = input.value.trim();
    remember(q);
    renderRecent();
    doLiveSearch(q);
    input.focus();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      try {
        localStorage.removeItem(key());
      } catch (e) {}
      renderRecent();
      input.focus();
    });
  }
});

// Single post: copiar enlace en "Compartir"
document.addEventListener('DOMContentLoaded', function() {
  var copyBtns = document.querySelectorAll('.sp-share-btn[data-copy]');
  if (!copyBtns.length) return;

  function mark(btn) {
    btn.classList.add('is-copied');
    setTimeout(function() { btn.classList.remove('is-copied'); }, 2000);
  }

  copyBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var url = btn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function() { mark(btn); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        mark(btn);
      }
    });
  });
});


/* =============================================
   POPUP DETALLE DE SERVICIO
   ============================================= */
(function() {
  var dataEl = document.getElementById('tema-viera-servicios-data');
  var overlay = document.getElementById('modal-servicio-overlay');
  if ( !dataEl || !overlay ) { return; }

  var servicios = [];
  try {
    servicios = JSON.parse( dataEl.textContent );
  } catch ( e ) {
    servicios = [];
  }

  var dialog        = overlay.querySelector('.modal-servicio');
  var btnCerrar     = document.getElementById('modal-servicio-cerrar');
  var tituloEl      = document.getElementById('modal-servicio-titulo');
  var descripcionEl = document.getElementById('modal-servicio-descripcion');
  var listaEl       = document.getElementById('modal-servicio-lista');
  var agendaBtn     = document.getElementById('modal-servicio-agenda');
  var lastFocus     = null;

  function findServicio( titulo ) {
    for ( var i = 0; i < servicios.length; i++ ) {
      if ( servicios[i].titulo === titulo ) { return servicios[i]; }
    }
    return null;
  }

  function openModal( servicio ) {
    if ( !servicio ) { return; }
    lastFocus = document.activeElement;

    tituloEl.textContent      = servicio.titulo || '';
    descripcionEl.textContent = servicio.descripcion || '';

    listaEl.innerHTML = '';
    ( servicio.detalles || [] ).forEach(function( texto ) {
      var li = document.createElement('li');
      var span = document.createElement('span');
      span.className = 'modal-servicio-item-texto';
      span.textContent = texto;
      li.appendChild(span);
      listaEl.appendChild(li);
    });

    agendaBtn.setAttribute('data-service', servicio.titulo || '');

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-servicio-abierto');
    if ( btnCerrar ) { btnCerrar.focus(); }
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-servicio-abierto');
    if ( lastFocus && typeof lastFocus.focus === 'function' ) { lastFocus.focus(); }
  }

  document.querySelectorAll('.btn-ver-servicios').forEach(function( btn ) {
    btn.addEventListener('click', function() {
      openModal( findServicio( btn.getAttribute('data-service') || '' ) );
    });
  });

  if ( btnCerrar ) {
    btnCerrar.addEventListener('click', closeModal);
  }

  overlay.addEventListener('click', function( e ) {
    if ( dialog && !dialog.contains( e.target ) ) { closeModal(); }
  });

  document.addEventListener('keydown', function( e ) {
    if ( ( e.key === 'Escape' || e.keyCode === 27 ) && overlay.classList.contains('is-open') ) { closeModal(); }
  });

  if ( agendaBtn ) {
    agendaBtn.addEventListener('click', function( e ) {
      e.preventDefault();
      var servicio = agendaBtn.getAttribute('data-service') || '';
      closeModal();

      var target = document.getElementById('agendar-cita');
      if ( target ) { target.scrollIntoView({ behavior: 'smooth' }); }

      if ( servicio ) {
        var select = document.getElementById('booking-servicio');
        if ( select ) {
          var opciones = select.querySelectorAll('.booking-select-option');
          for ( var i = 0; i < opciones.length; i++ ) {
            if ( opciones[i].getAttribute('data-value') === servicio ) {
              opciones[i].click();
              break;
            }
          }
        }
      }
    });
  }
})();
})();
