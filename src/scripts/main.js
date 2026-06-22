(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shell = document.querySelector("[data-site-shell]");
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var menuPanel = document.querySelector("[data-menu-panel]");
  var productTrack = document.querySelector("[data-product-track]");
  var productPrev = document.querySelector("[data-carousel-prev]");
  var productNext = document.querySelector("[data-carousel-next]");
  var parallaxItems = document.querySelectorAll("[data-parallax]");
  var technicalSection = document.querySelector("[data-section='technical']");
  var sequenceItems = document.querySelectorAll("[data-sequence-item]");
  var testimonialQuote = document.querySelector("[data-testimonial-quote]");
  var testimonialAuthor = document.querySelector("[data-testimonial-author]");
  var testimonialPrev = document.querySelector("[data-testimonial-prev]");
  var testimonialNext = document.querySelector("[data-testimonial-next]");
  var newsletterForm = document.querySelector("[data-newsletter-form]");
  var newsletterMessage = document.querySelector("[data-newsletter-message]");

  var testimonials = [
    {
      quote: '"The shell handled a full week of wet commutes without looking like technical gear at the office."',
      author: "Marcus V. / Creative Director"
    },
    {
      quote: '"The cargo pant is structured enough for travel days and clean enough for dinner after landing."',
      author: "Arman K. / Photographer"
    },
    {
      quote: '"The hoodie has real weight. It feels built, not decorated, and it keeps its shape after washing."',
      author: "Drew L. / Product Designer"
    }
  ];

  function setupReveals() {
    var items = document.querySelectorAll(".is-reveal:not([data-sequence-item])");

    if (!items.length || reduceMotion) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function setupMenu() {
    if (!shell || !menuToggle || !menuPanel) {
      return;
    }

    function setOpen(isOpen) {
      shell.classList.toggle("is-menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    menuToggle.addEventListener("click", function () {
      setOpen(!shell.classList.contains("is-menu-open"));
    });

    menuPanel.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });
  }

  function renderProducts() {
    if (!productTrack || !window.NORDLINE_PRODUCTS) {
      return;
    }

    productTrack.innerHTML = window.NORDLINE_PRODUCTS.map(function (product) {
      var swatches = product.colors.map(function (color) {
        return '<span class="swatch" style="--swatch-color: ' + color + '" aria-hidden="true"></span>';
      }).join("");

      return [
        '<article class="product-card is-reveal">',
          '<p class="utility-label product-card__label">' + product.label + '</p>',
          '<a class="product-card__image" href="#' + product.id + '">',
            '<img src="' + product.image + '" alt="' + product.alt + '">',
          '</a>',
          '<button class="quick-add" type="button" aria-label="Quick add ' + product.name + '" data-quick-add>+</button>',
          '<div class="product-card__info">',
            '<h3>' + product.name + '</h3>',
            '<span>' + product.price + '</span>',
          '</div>',
          '<div class="product-card__swatches" aria-label="Available colors">' + swatches + '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function setupProductCarousel() {
    if (!productTrack || !productPrev || !productNext) {
      return;
    }

    function updateCarouselButtons() {
      var canScroll = productTrack.scrollWidth > productTrack.clientWidth + 1;
      productPrev.hidden = !canScroll;
      productNext.hidden = !canScroll;
    }

    function scrollByCard(direction) {
      var firstCard = productTrack.querySelector(".product-card");
      var cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 320;
      var gap = 0;
      productTrack.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }

    productPrev.addEventListener("click", function () {
      scrollByCard(-1);
    });

    productNext.addEventListener("click", function () {
      scrollByCard(1);
    });

    productTrack.addEventListener("click", function (event) {
      var button = event.target.closest("[data-quick-add]");
      if (!button) {
        return;
      }

      button.classList.add("is-added");
      button.textContent = "OK";

      window.setTimeout(function () {
        button.classList.remove("is-added");
        button.textContent = "+";
      }, 1200);
    });

    updateCarouselButtons();
    window.addEventListener("resize", updateCarouselButtons);
  }

  function setupParallax() {
    if (!parallaxItems.length || reduceMotion) {
      return;
    }

    var ticking = false;

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    }

    function update() {
      parallaxItems.forEach(function (item) {
        var speed = parseFloat(item.getAttribute("data-parallax")) || 0;
        var base = item.getAttribute("data-parallax-base") || "";
        var rect = item.getBoundingClientRect();
        var center = rect.top + rect.height / 2;
        var distance = center - window.innerHeight / 2;
        var offset = clamp(distance * speed * -1, -34, 34);

        item.style.transform = base + " translate3d(0, " + offset.toFixed(2) + "px, 0)";
      });

      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  }

  function setupTechnicalSequence() {
    if (!technicalSection || !sequenceItems.length) {
      return;
    }

    if (reduceMotion) {
      sequenceItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var ticking = false;

    function update() {
      if (window.matchMedia("(max-width: 767px)").matches) {
        sequenceItems.forEach(function (item) {
          item.classList.add("is-visible");
        });
        ticking = false;
        return;
      }

      var rect = technicalSection.getBoundingClientRect();
      var viewport = window.innerHeight;
      var total = rect.height + viewport * 0.35;
      var progress = (viewport * 0.72 - rect.top) / total;
      var visibleCount = Math.floor(progress * (sequenceItems.length + 2));

      sequenceItems.forEach(function (item, index) {
        item.classList.toggle("is-visible", index < visibleCount);
      });

      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  }

  function setupTestimonials() {
    if (!testimonialQuote || !testimonialAuthor || !testimonialPrev || !testimonialNext) {
      return;
    }

    var activeIndex = 0;

    function render(index) {
      activeIndex = (index + testimonials.length) % testimonials.length;
      testimonialQuote.textContent = testimonials[activeIndex].quote;
      testimonialAuthor.textContent = testimonials[activeIndex].author;
    }

    testimonialPrev.addEventListener("click", function () {
      render(activeIndex - 1);
    });

    testimonialNext.addEventListener("click", function () {
      render(activeIndex + 1);
    });

    render(activeIndex);
  }

  function setupNewsletter() {
    if (!newsletterForm || !newsletterMessage) {
      return;
    }

    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();
      newsletterMessage.textContent = "Thanks. You are on the field list.";
      newsletterForm.reset();
    });
  }

  renderProducts();
  setupReveals();
  setupMenu();
  setupProductCarousel();
  setupParallax();
  setupTechnicalSequence();
  setupTestimonials();
  setupNewsletter();
})();
