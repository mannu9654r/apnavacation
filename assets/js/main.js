// == TOPBAR SLOGAN SLIDER ==
document.addEventListener("DOMContentLoaded", () => {
  const targetTextSpan = document.querySelector(".topbar-txt-slider");
  if (!targetTextSpan) return;
  const slogans = [
    "Experience the World Smart",
    "Dream It. Book It. Experience It Smoothly.",
    "Your Trusted Partner for Premium Asian Vacations.",
    "Specially Curated Unforgettable Journeys Just For You."
  ];
  let currentIdx = 0;
  function cycleSlogansText() {
    targetTextSpan.style.animation = "none";
    void targetTextSpan.offsetHeight; // reflow trigger
    currentIdx = (currentIdx + 1) % slogans.length;
    targetTextSpan.innerText = slogans[currentIdx];
    targetTextSpan.style.animation = "topbarFadeInText 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards";
  }
  setInterval(cycleSlogansText, 4500);
});
// == NAVBAR SCROLL GLASSMORPHISM ==
document.addEventListener("DOMContentLoaded", () => {
  const navbarElement = document.querySelector(".navbar");
  if (!navbarElement) return;
  function handleNavbarScrollGlow() {
    if (window.scrollY > 40) {
      navbarElement.classList.add("navbar-scrolled");
    } else {
      navbarElement.classList.remove("navbar-scrolled");
    }
  }
  handleNavbarScrollGlow();
  window.addEventListener("scroll", handleNavbarScrollGlow, { passive: true });
});
// == MOBILE SIDEBAR MENU + ACCORDION DROPDOWN ==
function toggleMenu(isOpen) {
  const bodyElement = document.body;
  if (isOpen) {
    bodyElement.classList.add("side-menu-open");
  } else {
    bodyElement.classList.remove("side-menu-open");
    const activeDropdowns = document.querySelectorAll(".side-menu-links .has-dropdown");
    activeDropdowns.forEach(dropdown => {
      dropdown.classList.remove("active");
      const innerSubMenu = dropdown.querySelector(".sub-menu");
      if (innerSubMenu) innerSubMenu.style.maxHeight = null;
    });
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const dropdownTriggerLink = document.querySelector(".side-menu-links .dropdown-trigger");
  if (!dropdownTriggerLink) return;
  dropdownTriggerLink.addEventListener("click", (event) => {
    event.preventDefault();
    const parentListItem = dropdownTriggerLink.closest(".has-dropdown");
    const targetSubMenuContainer = parentListItem.querySelector(".sub-menu");
    if (!parentListItem || !targetSubMenuContainer) return;
    const isCurrentlyActive = parentListItem.classList.contains("active");
    if (!isCurrentlyActive) {
      parentListItem.classList.add("active");
      targetSubMenuContainer.style.maxHeight = targetSubMenuContainer.scrollHeight + "px";
    } else {
      parentListItem.classList.remove("active");
      targetSubMenuContainer.style.maxHeight = null;
    }
  });
});
// == HERO IMAGE SLIDER (AUTO) ==
document.addEventListener("DOMContentLoaded", () => {
  const heroSlides = document.querySelectorAll(".hero-slider .slide");
  if (heroSlides.length === 0) return;
  let currentActiveIndex = 0;
  const autoSlideDuration = 5500;
  function rotateHeroBackgroundSlides() {
    heroSlides[currentActiveIndex].classList.remove("active");
    currentActiveIndex = (currentActiveIndex + 1) % heroSlides.length;
    heroSlides[currentActiveIndex].classList.add("active");
  }
  setInterval(rotateHeroBackgroundSlides, autoSlideDuration);
});
// == ABOUT SECTION - SCROLL REVEAL ==
document.addEventListener("DOMContentLoaded", function () {
  const aboutSection = document.querySelector(".about-section");
  if (!aboutSection) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          aboutSection.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  observer.observe(aboutSection);
});// == DESTINATION SHOWCASE REVEAL ==
document.addEventListener("DOMContentLoaded", () => {
  const revealItems = document.querySelectorAll(
    ".reveal-left, .reveal-right"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.20,
    rootMargin: "0px 0px -50px 0px"
  });
  revealItems.forEach((item) => {
    observer.observe(item);
  });
});
// == BALI & THAILAND SECTION - SCROLL REVEAL ==
document.addEventListener("DOMContentLoaded", function () {
  const leftPane = document.querySelector(".bt-left");
  const rightCards = document.querySelectorAll(".bali-thailand .img-box");
  const scrollCheck = () => {
    const viewBottom = (window.innerHeight / 5) * 4;
    if (leftPane) {
      const paneTop = leftPane.getBoundingClientRect().top;
      if (paneTop < viewBottom) leftPane.classList.add("reveal");
    }
    rightCards.forEach((card, idx) => {
      if (!card) return;
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < viewBottom) {
        setTimeout(() => card.classList.add("reveal"), idx * 120);
      }
    });
  };
  scrollCheck();
  window.addEventListener("scroll", scrollCheck, { passive: true });
});
// == UNFORGETTABLE CITIES SECTION - SCROLL REVEAL ==
document.addEventListener("DOMContentLoaded", function () {
  const citiesHeader = document.querySelector(".cities-section .section-title");
  const cityCards = document.querySelectorAll(".city-grid .city-card");
  const animateCitiesOnScroll = () => {
    const scrollTriggerPoint = (window.innerHeight / 5) * 4;
    if (citiesHeader) {
      const headerTopPosition = citiesHeader.getBoundingClientRect().top;
      if (headerTopPosition < scrollTriggerPoint) {
        citiesHeader.classList.add("reveal");
      }
    }
    cityCards.forEach((card, sequenceIndex) => {
      if (!card) return;
      const cardTopPosition = card.getBoundingClientRect().top;
      if (cardTopPosition < scrollTriggerPoint) {
        setTimeout(() => card.classList.add("reveal"), sequenceIndex * 120);
      }
    });
  };
  animateCitiesOnScroll();
  window.addEventListener("scroll", animateCitiesOnScroll, { passive: true });
});
// == FOOTER - SCROLL REVEAL ==
document.addEventListener("DOMContentLoaded", function () {
  const horizontalFooterBlocks = document.querySelectorAll(".footer-grid > div");
  const triggerFooterAnimations = () => {
    const viewThresholdHeight = (window.innerHeight / 6) * 5.4;
    horizontalFooterBlocks.forEach((block, index) => {
      if (!block) return;
      const distanceTop = block.getBoundingClientRect().top;
      if (distanceTop < viewThresholdHeight) {
        setTimeout(() => block.classList.add("reveal"), index * 100);
      }
    });
  };
  triggerFooterAnimations();
  window.addEventListener("scroll", triggerFooterAnimations, { passive: true });
});
// == NEWSLETTER SECTION - SCROLL REVEAL + FORM SUBMIT ==
document.addEventListener("DOMContentLoaded", () => {
  const newsletter = document.querySelector(".newsletter-section");
  function revealNewsletter() {
    if (!newsletter) return;
    const top = newsletter.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      newsletter.classList.add("reveal");
      window.removeEventListener("scroll", revealNewsletter);
    }
  }
  revealNewsletter();
  window.addEventListener("scroll", revealNewsletter, { passive: true });
});
document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.getElementById("newsletterForm");
  if (!newsletterForm) return;
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const emailField = document.getElementById("email");
    if (!emailField || emailField.value.trim() === "") {
      alert("Please enter your email.");
      return;
    }
    // ⚠️ Apna Google Apps Script / backend endpoint URL yahan daalo
    fetch("https://docs.google.com/spreadsheets/d/145CaQmZtAJeQMo880G2xwjdeLH61cdNnqjddGGxcn1U/edit?usp=sharing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailField.value.trim() })
    })
      .then(() => {
        alert("Thank you for subscribing!");
        newsletterForm.reset();
      })
      .catch(() => {
        alert("Something went wrong!");
      });
  });
});
// == TESTIMONIALS SLIDER ==
let currentCardIndex = 0;
const sliderLimit = 10;
const stepStrideWidth = 370; // card width (340px) + gap (30px)
let automatedTimerHook = null;
function updateSliderEngine() {
  const gridTrack = document.getElementById("testimonialGrid");
  const indicatorDots = document.querySelectorAll(".testimonials-section .dot");
  if (!gridTrack) return;
  const shiftDistanceValue = currentCardIndex * stepStrideWidth;
  gridTrack.style.transform = `translateX(-${shiftDistanceValue}px)`;
  indicatorDots.forEach((dot, dotIdx) => {
    dot.classList.toggle("active", dotIdx === currentCardIndex);
  });
}
function moveSlider(direction) {
  if (direction === 'next') {
    currentCardIndex = (currentCardIndex + 1) % sliderLimit;
  } else {
    currentCardIndex = (currentCardIndex - 1 + sliderLimit) % sliderLimit;
  }
  updateSliderEngine();
  resetAutomationLoopTimer();
}
function setDot(targetIndexId) {
  currentCardIndex = targetIndexId;
  updateSliderEngine();
  resetAutomationLoopTimer();
}
function launchAutomationTimer() {
  automatedTimerHook = setInterval(() => {
    currentCardIndex = (currentCardIndex + 1) % sliderLimit;
    updateSliderEngine();
  }, 4000);
}
function resetAutomationLoopTimer() {
  clearInterval(automatedTimerHook);
  launchAutomationTimer();
}
document.addEventListener("DOMContentLoaded", function () {
  const gridTrack = document.getElementById("testimonialGrid");
  if (gridTrack) launchAutomationTimer();
});
// == FAQ ACCORDION ==
document.addEventListener("DOMContentLoaded", function () {
  const faqQuestions = document.querySelectorAll(".faq-section .faq-question");
  const activeItem = document.querySelector(".faq-section .faq-item.active");
  if (activeItem) {
    const activeAnswer = activeItem.querySelector(".faq-answer");
    if (activeAnswer) {
      activeAnswer.style.maxHeight = activeAnswer.scrollHeight + "px";
    }
  }
  faqQuestions.forEach((questionButton) => {
    questionButton.addEventListener("click", function () {
      const currentItem = this.parentElement;
      const currentAnswer = currentItem.querySelector(".faq-answer");
      document.querySelectorAll(".faq-section .faq-item").forEach((item) => {
        if (item !== currentItem && item.classList.contains("active")) {
          item.classList.remove("active");
          const openAnswer = item.querySelector(".faq-answer");
          if (openAnswer) openAnswer.style.maxHeight = "0";
        }
      });
      if (currentItem.classList.contains("active")) {
        currentItem.classList.remove("active");
        currentAnswer.style.maxHeight = "0";
      } else {
        currentItem.classList.add("active");
        currentAnswer.style.maxHeight = currentAnswer.scrollHeight + "px";
      }
    });
  });
});
// == BLOG CARDS - SCROLL REVEAL ==
document.addEventListener("DOMContentLoaded", function () {
  const customBlogCards = document.querySelectorAll(".blog-grid .blog-card");
  const animateBlogsOnScroll = () => {
    const viewTriggerDepth = (window.innerHeight / 5) * 4.1;
    customBlogCards.forEach((card, loopSequenceId) => {
      if (!card) return;
      const cardTopDistance = card.getBoundingClientRect().top;
      if (cardTopDistance < viewTriggerDepth) {
        setTimeout(() => card.classList.add("reveal"), loopSequenceId * 120);
      }
    });
  };
  animateBlogsOnScroll();
  window.addEventListener("scroll", animateBlogsOnScroll);
});
// == SCROLL-TO-TOP PROGRESS CIRCLE ==
document.addEventListener("DOMContentLoaded", function () {
  const progressWidget = document.getElementById("progressScroll");
  const progressPathLine = document.getElementById("progressPath");
  if (!progressWidget || !progressPathLine) return;
  const totalPathCircumference = 283;
  const processWindowScrollMetrics = () => {
    const totalPageScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const currentScrollDepthPosition = window.scrollY;
    if (totalPageScrollHeight > 0) {
      const currentPercentageScrolled = currentScrollDepthPosition / totalPageScrollHeight;
      const targetDashOffset = totalPathCircumference - (currentPercentageScrolled * totalPathCircumference);
      progressPathLine.style.strokeDashoffset = targetDashOffset;
    }
    progressWidget.classList.toggle("show", currentScrollDepthPosition > 200);
  };
  window.addEventListener("scroll", processWindowScrollMetrics, { passive: true });
  processWindowScrollMetrics();
});
function scrollToTopEngine() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
//Home End//
document.addEventListener("DOMContentLoaded", () => {
  // == REVEAL FUNCTION ==
  function revealOnScroll(selector, className = "active", delay = 180, threshold = 0.25) {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add(className);
            obs.unobserve(entry.target);
          }, index * delay);
        }
      });
    }, {
      threshold: threshold
    });
    elements.forEach(el => observer.observe(el));
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // == REVEAL FUNCTION ==
  function revealOnScroll(selector, className = "active", delay = 180, threshold = 0.25) {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add(className);
            obs.unobserve(entry.target);
          }, index * delay);
        }
      });
    }, {
      threshold
    });
    elements.forEach(el => observer.observe(el));
  }
  // == TIMELINE ==
  revealOnScroll(".timeline-item", "show", 220, 0.25);
  // == CTA HERO ==
  revealOnScroll(".cta-content,.cta-features,.feature");
  // == CTA PARALLAX ==
  const ctaHero = document.querySelector(".cta-hero");
  const clouds = document.querySelectorAll(".cloud");
  if (ctaHero && clouds.length) {
    ctaHero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      clouds.forEach((cloud, index) => {
        const speed = (index + 1) * 5;
        cloud.style.transform =
          `translate(${x / speed}px, ${y / speed}px)`;
      });
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // == BUTTON RIPPLE ==
  document.querySelectorAll(".quote-btn,.package-btn")
    .forEach(btn => {
      btn.addEventListener("click", function (e) {
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        const rect = this.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";
        this.appendChild(ripple);
        setTimeout(() => {
          ripple.remove();
        }, 700);
      });
    });
}); document.addEventListener("DOMContentLoaded", () => {
  // == FEATURE FLOAT ==
  document.querySelectorAll(".feature")
    .forEach((card, index) => {
      card.animate(
        [
          {
            transform: "translateY(0px)"
          },
          {
            transform: "translateY(-8px)"
          },
          {
            transform: "translateY(0px)"
          }
        ],
        {
          duration: 3000 + index * 400,
          iterations: Infinity,
          easing: "ease-in-out"
        }
      );
    });
}); document.addEventListener("DOMContentLoaded", () => {
  // == HERO HEADING ==
  const heroHeading = document.querySelector(".cta-content h1");
  if (heroHeading) {
    heroHeading.animate(
      [
        {
          opacity: 0,
          transform: "translateY(50px) scale(.95)"
        },
        {
          opacity: 1,
          transform: "translateY(0) scale(1)"
        }
      ],
      {
        duration: 1200,
        easing: "ease-out",
        fill: "forwards"
      }
    );
  }
});
// == CTA PLANES ==
document.querySelectorAll(".cta-hero .plane").forEach((plane, index) => {
  plane.style.animationDelay = `${index * 2}s`;
});
// == INDEX PAGE JAVASCRIPT — END ==
// == ABOUT PAGE JAVASCRIPT — START ==
// == MISSION + DESTINATION ==
document.addEventListener("DOMContentLoaded", () => {
  // == COMMON REVEAL FUNCTION ==
  function revealElements(selector, delay = 200, threshold = 0.25) {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("active");
            obs.unobserve(entry.target);
          }, index * delay);
        }
      });
    }, {
      threshold
    });
    elements.forEach(el => observer.observe(el));
  }
  // == MISSION CARDS ==
  revealElements(
    ".mission-card",
    200
  );
  // == MADV DESTINATION ==
  revealElements(
    ".madv-destination-image, .madv-destination-content",
    250
  );
  // == DESTINATION CARD TILT ==
  const destinationCards =
    document.querySelectorAll(
      ".madv-destination-content"
    );
  destinationCards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect =
        card.getBoundingClientRect();
      const x =
        e.clientX - rect.left;
      const y =
        e.clientY - rect.top;
      const rotateY =
        ((x / rect.width) - 0.5) * 8;
      const rotateX =
        ((y / rect.height) - 0.5) * -8;
      card.style.transform =
        `
    perspective(900px)
    translateY(-10px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    `;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform =
        `
    perspective(900px)
    translateY(0)
    rotateX(0)
    rotateY(0)
    `;
    });
  });
  // == DESTINATION IMAGE DELAY ==
  const destinationImages =
    document.querySelectorAll(
      ".madv-destination-image img"
    );
  destinationImages.forEach((img, index) => {
    img.style.animationDelay =
      `${index * 0.4}s`;
  });
  // == WHO WE ARE ==
  const whoItems =
    document.querySelectorAll(
      ".feature-box, .who-right"
    );
  const whoObserver =
    new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("active");
          }, index * 180);
          whoObserver.unobserve(
            entry.target
          );
        }
      });
    }, {
      threshold: 0.2
    });
  whoItems.forEach(el => {
    whoObserver.observe(el);
  });
  // == ABOUT INTRO ==
  const introItems =
    document.querySelectorAll(
      ".intro-left, .intro-right"
    );
  const introObserver =
    new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("active");
          }, index * 250);
          introObserver.unobserve(
            entry.target
          );
        }
      });
    }, {
      threshold: 0.25
    });
  introItems.forEach(el => {
    introObserver.observe(el);
  });// == ABOUT HERO ==
  const hero =
    document.querySelector(
      ".about-hero-content"
    );
  const heroSection =
    document.querySelector(
      ".about-hero"
    );
  if (hero && heroSection) {
    const heroObserver =
      new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            hero.classList.add("active");
            heroObserver.unobserve(
              entry.target
            );
          }
        });
      }, {
        threshold: 0.3
      });
    heroObserver.observe(hero);
    // MOUSE PARALLAX
    heroSection.addEventListener(
      "mousemove",
      (e) => {
        const x =
          (e.clientX / window.innerWidth - 0.5) * 20;
        const y =
          (e.clientY / window.innerHeight - 0.5) * 20;
        hero.style.transform =
          `
      translate(
      ${x / 8}px,
      ${y / 8}px
      )
      `;
      }
    );
    heroSection.addEventListener(
      "mouseleave",
      () => {
        hero.style.transform =
          "translate(0,0)";
      }
    );
  }
  // == BUTTON GLOW ==
  document
    .querySelectorAll(
      ".about-btn-primary, .about-btn-outline"
    )
    .forEach(btn => {
      btn.addEventListener(
        "mouseenter",
        () => {
          btn.style.boxShadow =
            "0 0 30px rgba(255,255,255,.25)";
        }
      );
      btn.addEventListener(
        "mouseleave",
        () => {
          btn.style.boxShadow = "";
        }
      );
    });
  // == COMMON DATA REVEAL ==
  const revealObserver =
    new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          entry.target.classList.add("show");
          revealObserver.unobserve(
            entry.target
          );
        }
      });
    }, {
      threshold: 0.2
    });
  document
    .querySelectorAll("[data-reveal]")
    .forEach(el => {
      revealObserver.observe(el);
    });
});
// About us End
// == ABOUT PAGE JAVASCRIPT — END ==
// == CONTACT PAGE JAVASCRIPT — START ===
// == CONTACT PAGE JAVASCRIPT ==
document.addEventListener("DOMContentLoaded", () => {
  // == SCROLL REVEAL ANIMATION ==
  const revealElements = document.querySelectorAll(
    `
.contactpage-left,
.contactpage-right,
.contactpage-form-card,
.contactpage-package-card,
.contactpage-custom-package,
.contactpage-section-title,
.contactpage-map-box
`
  );
  revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all .8s ease";
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
    {
      threshold: 0.2
    });
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
  // == PACKAGE CARD STAGGER ==
  const packageCards = document.querySelectorAll(
    ".contactpage-package-card"
  );
  packageCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
  });
  // == HERO IMAGE PARALLAX ==
  const heroImage = document.querySelector(
    ".contactpage-right img"
  );
  if (heroImage) {
    document.addEventListener("mousemove", (e) => {
      let x = (window.innerWidth / 2 - e.clientX) / 40;
      let y = (window.innerHeight / 2 - e.clientY) / 40;
      heroImage.style.transform =
        `translate(${x}px,${y}px) scale(1.03)`;
    });
    heroImage.addEventListener("mouseleave", () => {
      heroImage.style.transform = "scale(1)";
    });
  }
  // == CONTACT ITEM ANIMATION ==
  const contactItems =
    document.querySelectorAll(".contactpage-item");
  contactItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
      item.style.transform = "translateX(12px)";
    });
    item.addEventListener("mouseleave", () => {
      item.style.transform = "translateX(0)";
    });
  });
  // == FORM SUBMIT ==
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function () {
      const button = contactForm.querySelector(".contactpage-send-btn");
      if (button) {
        button.innerHTML = `
        Sending...
        <i class="fa-solid fa-spinner fa-spin"></i>
      `;
        button.style.pointerEvents = "none";
      }
      // Form normally mail.php par submit hoga
      // mail.php email send karke thankyou.html par redirect karega
    });
  }
  // == PACKAGE IMAGE ZOOM EFFECT ==
  const packageImages =
    document.querySelectorAll(
      ".contactpage-package-img img"
    );
  packageImages.forEach(img => {
    img.addEventListener("mouseenter", () => {
      img.style.transform = "scale(1.12)";
    });
    img.addEventListener("mouseleave", () => {
      img.style.transform = "scale(1)";
    });
  });
  // == CUSTOM PACKAGE ICON ROTATE ==
  const customBox =
    document.querySelector(
      ".contactpage-custom-package"
    );
  if (customBox) {
    customBox.addEventListener("mouseenter", () => {
      customBox.querySelector("i")
        .style.transform =
        "rotate(360deg) scale(1.1)";
    });
    customBox.addEventListener("mouseleave", () => {
      customBox.querySelector("i")
        .style.transform =
        "rotate(0deg) scale(1)";
    });
  }
  // == SMOOTH SCROLL BUTTON ==
  const contactBtn =
    document.querySelector(".contactpage-btn");
  if (contactBtn) {
    contactBtn.addEventListener("click", (e) => {
      const form =
        document.querySelector(".contactpage-form-card");
      if (form) {
        e.preventDefault();
        form.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  }
});
// Contact Page ENd
// == BLOG PAGE HERO JAVASCRIPT ==
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".blogpage-blog-hero");
  if (!hero) return;
  // == MOUSE PARALLAX ==
  const background =
    hero.querySelector(".blogpage-hero-bg-wrapper img");
  const content =
    hero.querySelector(".blogpage-hero-content");
  const tags =
    hero.querySelectorAll(".blogpage-country-tag");
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const mouseX =
      (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY =
      (e.clientY - rect.top) / rect.height - 0.5;
    // Background movement
    if (background) {
      background.style.transform =
        `scale(1.12)
                 translate(${mouseX * -12}px,
                            ${mouseY * -12}px)`;
    }
    // Content slight movement
    if (content) {
      content.style.transform =
        `translate(${mouseX * 5}px,
                            ${mouseY * 5}px)`;
    }
    // Country tags
    tags.forEach((tag, index) => {
      const direction =
        index === 0 ? -1 : 1;
      tag.style.transform =
        `translate(${mouseX * 12 * direction}px,
                            ${mouseY * 8}px)`;
    });
  });
  // == RESET PARALLAX ==
  hero.addEventListener("mouseleave", () => {
    if (background) {
      background.style.transform =
        "scale(1.08)";
    }
    if (content) {
      content.style.transform =
        "translate(0, 0)";
    }
    tags.forEach((tag) => {
      tag.style.transform =
        "translate(0, 0)";
    });
  });
  // == PLANE INTERACTION ==
  const plane =
    hero.querySelector(".blogpage-hero-line i");
  if (plane) {
    plane.addEventListener("mouseenter", () => {
      plane.style.animationPlayState = "paused";
      plane.style.transform =
        "scale(1.3) rotate(8deg)";
    });
    plane.addEventListener("mouseleave", () => {
      plane.style.animationPlayState = "running";
      plane.style.transform =
        "scale(1) rotate(0)";
    });
  }
  // == SEARCH FORM ==
  const searchForm =
    hero.querySelector(".blogpage-blog-search");
  const searchInput =
    hero.querySelector(".blogpage-blog-search input");
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value =
        searchInput.value.trim();
      if (!value) {
        searchInput.focus();
        searchInput.classList.add(
          "blogpage-search-error"
        );
        setTimeout(() => {
          searchInput.classList.remove(
            "blogpage-search-error"
          );
        }, 600);
        return;
      }
      // Search event
      console.log(
        "Searching blogs for:",
        value
      );
    });
  }
  // == SCROLL EFFECT ==
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const currentScroll =
      window.scrollY;
    if (currentScroll > lastScroll) {
      hero.classList.add(
        "blogpage-scrolling-down"
      );
    } else {
      hero.classList.remove(
        "blogpage-scrolling-down"
      );
    }
    lastScroll = currentScroll;
  });
  // == INTERSECTION OBSERVER ==
  const observer =
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hero.classList.add(
              "blogpage-hero-visible"
            );
          }
        });
      },
      {
        threshold: 0.25
      }
    );
  observer.observe(hero);
});
// == BLOGPAGE FEATURED BLOG JAVASCRIPT ==
document.addEventListener("DOMContentLoaded", () => {
  // == FEATURED SLIDER ==
  const sliderTrack =
    document.querySelector(
      ".blogpage-slider-track"
    );
  const sliderImages =
    document.querySelectorAll(
      ".blogpage-slider-track img"
    );
  if (sliderTrack && sliderImages.length > 1) {
    let currentSlide = 0;
    const totalSlides =
      sliderImages.length;
    function moveSlider() {
      currentSlide++;
      if (currentSlide >= totalSlides) {
        currentSlide = 0;
      }
      sliderTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;
    }
    // Automatic slider
    let sliderInterval =
      setInterval(moveSlider, 4000);
    // Pause slider when mouse enters
    const featuredImage =
      document.querySelector(
        ".blogpage-featured-image"
      );
    if (featuredImage) {
      featuredImage.addEventListener(
        "mouseenter",
        () => {
          clearInterval(
            sliderInterval
          );
        }
      );
      featuredImage.addEventListener(
        "mouseleave",
        () => {
          sliderInterval =
            setInterval(
              moveSlider,
              4000
            );
        }
      );
    }
  }
  // == SCROLL REVEAL ==
  const featuredPost =
    document.querySelector(
      ".blogpage-featured-post"
    );
  const sidebarBoxes =
    document.querySelectorAll(
      ".blogpage-sidebar-box"
    );
  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          // Featured card
          if (
            entry.target.classList.contains(
              "blogpage-featured-post"
            )
          ) {
            setTimeout(() => {
              entry.target.classList.add(
                "blogpage-show"
              );
            }, 150);
          }
          // Sidebar
          if (
            entry.target.classList.contains(
              "blogpage-sidebar-box"
            )
          ) {
            const index =
              [...sidebarBoxes]
                .indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add(
                "blogpage-show"
              );
            }, 200 + (index * 150));
          }
          observer.unobserve(
            entry.target
          );
        });
      },
      {
        threshold: 0.15
      }
    );
  if (featuredPost) {
    revealObserver.observe(featuredPost);
  }
  sidebarBoxes.forEach((box) => {
    revealObserver.observe(box);
  });
  // == SIDEBAR SEARCH ==
  const sidebarSearch =
    document.querySelector(
      ".blogpage-sidebar-search"
    );
  const sidebarInput =
    document.querySelector(
      ".blogpage-sidebar-search input"
    );
  if (sidebarSearch && sidebarInput) {
    sidebarSearch.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        const searchValue =
          sidebarInput.value.trim();
        if (!searchValue) {
          sidebarInput.focus();
          sidebarInput.classList.add(
            "blogpage-input-shake"
          );
          setTimeout(() => {
            sidebarInput.classList.remove(
              "blogpage-input-shake"
            );
          }, 500);
          return;
        }
        console.log(
          "Blog search:",
          searchValue
        );
      }
    );
  }
  // == CATEGORY HOVER ==
  const categoryLinks =
    document.querySelectorAll(
      ".blogpage-category-list li a"
    );
  categoryLinks.forEach((link) => {
    link.addEventListener(
      "mouseenter",
      () => {
        link.style.letterSpacing =
          "0.3px";
      }
    );
    link.addEventListener(
      "mouseleave",
      () => {
        link.style.letterSpacing =
          "";
      }
    );
  });
  // == FEATURED CARD IMAGE MOUSE PARALLAX ==
  const featuredCard =
    document.querySelector(
      ".blogpage-featured-post"
    );
  if (featuredCard) {
    featuredCard.addEventListener(
      "mousemove",
      (event) => {
        const rect =
          featuredCard.getBoundingClientRect();
        const x =
          (event.clientX - rect.left)
          / rect.width
          - 0.5;
        const y =
          (event.clientY - rect.top)
          / rect.height
          - 0.5;
        const currentImage =
          featuredCard.querySelector(
            ".blogpage-slider-track img"
          );
        if (currentImage) {
          currentImage.style.transform =
            `scale(1.06)
                         translate(${x * 8}px,
                                   ${y * 8}px)`;
        }
      }
    );
    featuredCard.addEventListener(
      "mouseleave",
      () => {
        const currentImage =
          featuredCard.querySelector(
            ".blogpage-slider-track img"
          );
        if (currentImage) {
          currentImage.style.transform =
            "scale(1) translate(0, 0)";
        }
      }
    );
  }
});
// == BLOGPAGE LATEST ARTICLES JAVASCRIPT ==
document.addEventListener("DOMContentLoaded", () => {
  // == ELEMENTS ==
  const section =
    document.querySelector(
      ".blogpage-latest-blog"
    );
  const sectionHead =
    document.querySelector(
      ".blogpage-section-head"
    );
  const cards =
    document.querySelectorAll(
      ".blogpage-blog-card"
    );
  const loadMore =
    document.querySelector(
      ".blogpage-load-more"
    );
  if (!section) return;
  // == SCROLL REVEAL ==
  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          // Section heading
          if (
            entry.target.classList.contains(
              "blogpage-section-head"
            )
          ) {
            entry.target.classList.add(
              "blogpage-visible"
            );
          }
          // Blog cards
          if (
            entry.target.classList.contains(
              "blogpage-blog-card"
            )
          ) {
            const index =
              [...cards]
                .indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add(
                "blogpage-visible"
              );
            }, index * 130);
          }
          // Load more
          if (
            entry.target.classList.contains(
              "blogpage-load-more"
            )
          ) {
            setTimeout(() => {
              entry.target.classList.add(
                "blogpage-visible"
              );
            }, 400);
          }
          observer.unobserve(
            entry.target
          );
        });
      },
      {
        threshold: 0.15
      }
    );
  if (sectionHead) {
    revealObserver.observe(sectionHead);
  }
  cards.forEach((card) => {
    revealObserver.observe(card);
  });
  if (loadMore) {
    revealObserver.observe(loadMore);
  }
  // == 3D CARD TILT ==
  cards.forEach((card) => {
    card.addEventListener(
      "mousemove",
      (event) => {
        // Disable tilt on small screens
        if (window.innerWidth <= 768) {
          return;
        }
        const rect =
          card.getBoundingClientRect();
        const x =
          event.clientX -
          rect.left;
        const y =
          event.clientY -
          rect.top;
        const centerX =
          rect.width / 2;
        const centerY =
          rect.height / 2;
        const rotateX =
          ((y - centerY) /
            centerY) * -3;
        const rotateY =
          ((x - centerX) /
            centerX) * 3;
        card.style.transform =
          `translateY(-8px)
                     perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     scale(1.01)`;
      }
    );
    card.addEventListener(
      "mouseleave",
      () => {
        if (window.innerWidth <= 768) {
          return;
        }
        card.style.transform =
          "translateY(0) perspective(1000px) rotateX(0) rotateY(0) scale(1)";
      }
    );
  });
  // == IMAGE PARALLAX ==
  cards.forEach((card) => {
    const image =
      card.querySelector(
        ".blogpage-blog-thumb img"
      );
    if (!image) return;
    card.addEventListener(
      "mousemove",
      (event) => {
        if (window.innerWidth <= 768) {
          return;
        }
        const rect =
          card.getBoundingClientRect();
        const x =
          (event.clientX -
            rect.left) /
          rect.width -
          .5;
        const y =
          (event.clientY -
            rect.top) /
          rect.height -
          .5;
        image.style.transform =
          `scale(1.10)
                     translate(${x * 7}px,
                               ${y * 7}px)`;
      }
    );
    card.addEventListener(
      "mouseleave",
      () => {
        image.style.transform =
          "scale(1) translate(0,0)";
      }
    );
  });
  // == READ MORE BUTTON ==
  const readButtons =
    document.querySelectorAll(
      ".blogpage-read-btn"
    );
  readButtons.forEach((button) => {
    button.addEventListener(
      "mouseenter",
      () => {
        const icon =
          button.querySelector("i");
        if (icon) {
          icon.style.transform =
            "translateX(6px)";
        }
      }
    );
    button.addEventListener(
      "mouseleave",
      () => {
        const icon =
          button.querySelector("i");
        if (icon) {
          icon.style.transform =
            "translateX(0)";
        }
      }
    );
  });
  // == LOAD MORE BUTTON ==
  const loadMoreButton =
    document.querySelector(
      ".blogpage-load-more .blogpage-btn"
    );
  if (loadMoreButton) {
    loadMoreButton.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        loadMoreButton.classList.add(
          "blogpage-loading"
        );
        const originalText =
          loadMoreButton.textContent;
        loadMoreButton.textContent =
          "Loading...";
        setTimeout(() => {
          loadMoreButton.textContent =
            originalText;
          loadMoreButton.classList.remove(
            "blogpage-loading"
          );
        }, 1200);
      }
    );
  }
  // == BADGE HOVER ==
  const badges =
    document.querySelectorAll(
      ".blogpage-blog-badge"
    );
  badges.forEach((badge) => {
    badge.addEventListener(
      "mouseenter",
      () => {
        badge.style.letterSpacing =
          "1.5px";
      }
    );
    badge.addEventListener(
      "mouseleave",
      () => {
        badge.style.letterSpacing =
          "1px";
      }
    );
  });
  // == RESIZE RESET ==
  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth <= 768) {
        cards.forEach((card) => {
          card.style.transform =
            "";
        });
      }
    }
  );
});
// == POPULAR POSTS + TAGS JAVASCRIPT ==
document.addEventListener("DOMContentLoaded", () => {
  // == ELEMENTS ==
  const popularBox =
    document.querySelector(
      ".blogpage-sidebar-box"
    );
  const tagsBox =
    document.querySelector(
      ".blogpage-sidebar-box-alt"
    );
  const popularPosts =
    document.querySelectorAll(
      ".blogpage-popular-post"
    );
  const tags =
    document.querySelectorAll(
      ".blogpage-tag-link"
    );
  // == SCROLL REVEAL ==
  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          // Popular posts box
          if (
            entry.target.classList.contains(
              "blogpage-sidebar-box"
            )
          ) {
            entry.target.classList.add(
              "blogpage-popular-visible"
            );
          }
          // Tags box
          if (
            entry.target.classList.contains(
              "blogpage-sidebar-box-alt"
            )
          ) {
            entry.target.classList.add(
              "blogpage-popular-visible"
            );
          }
          // Individual posts
          if (
            entry.target.classList.contains(
              "blogpage-popular-post"
            )
          ) {
            const index =
              [...popularPosts]
                .indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add(
                "blogpage-post-visible"
              );
            }, index * 180);
          }
          observer.unobserve(
            entry.target
          );
        });
      },
      {
        threshold: 0.15
      }
    );
  if (popularBox) {
    revealObserver.observe(
      popularBox
    );
  }
  if (tagsBox) {
    revealObserver.observe(
      tagsBox
    );
  }
  popularPosts.forEach((post) => {
    revealObserver.observe(post);
  });
  // == POPULAR POST 3D HOVER ==
  popularPosts.forEach((post) => {
    post.addEventListener(
      "mousemove",
      (event) => {
        if (window.innerWidth <= 768) {
          return;
        }
        const rect =
          post.getBoundingClientRect();
        const x =
          (event.clientX -
            rect.left) /
          rect.width -
          .5;
        const y =
          (event.clientY -
            rect.top) /
          rect.height -
          .5;
        const image =
          post.querySelector(
            ".blogpage-post-image"
          );
        post.style.transform =
          `translateX(5px)
                     perspective(800px)
                     rotateY(${x * 3}deg)
                     rotateX(${y * -3}deg)`;
        if (image) {
          image.style.transform =
            `scale(1.08)
                         translate(${x * 4}px,
                                   ${y * 4}px)`;
        }
      }
    );
    post.addEventListener(
      "mouseleave",
      () => {
        if (window.innerWidth <= 768) {
          return;
        }
        post.style.transform =
          "";
        const image =
          post.querySelector(
            ".blogpage-post-image"
          );
        if (image) {
          image.style.transform =
            "";
        }
      }
    );
  });
  // == TAG HOVER EFFECT ==
  tags.forEach((tag) => {
    tag.addEventListener(
      "mouseenter",
      () => {
        tag.style.letterSpacing =
          "0.5px";
      }
    );
    tag.addEventListener(
      "mouseleave",
      () => {
        tag.style.letterSpacing =
          "";
      }
    );
  });
  // == TAG CLICK ==
  tags.forEach((tag) => {
    tag.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        tags.forEach((item) => {
          item.classList.remove(
            "blogpage-active-tag"
          );
        });
        tag.classList.add(
          "blogpage-active-tag"
        );
      }
    );
  });
  // == RESIZE RESET ==
  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth <= 768) {
        popularPosts.forEach((post) => {
          post.style.transform = "";
          const image =
            post.querySelector(
              ".blogpage-post-image"
            );
          if (image) {
            image.style.transform = "";
          }
        });
      }
    }
  );
});
// Blogs End
// == THAILAND PAGE JAVASCRIPT — START ==
document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(
    ".thailandpage-slider-container"
  );
  const track = document.querySelector(
    ".thailandpage-slider-track"
  );
  if (!container || !track) {
    return;
  }
  // == SETTINGS ==
  let position = 0;
  let speed = 0.50;
  let animationFrame;
  let isPaused = false;
  let lastTime = performance.now();
  // == GET FIRST SET WIDTH ==
  function getLoopWidth() {
    const cards =
      track.querySelectorAll(
        ".thailandpage-highlight-thumb"
      );
    if (cards.length < 2) {
      return 0;
    }
    const half =
      Math.floor(cards.length / 2);
    let width = 0;
    for (let i = 0; i < half; i++) {
      width +=
        cards[i].offsetWidth;
      if (i < half - 1) {
        width +=
          parseFloat(
            getComputedStyle(track).gap
          );
      }
    }
    return width;
  }
  // == AUTOMATIC SLIDER ==
  function moveSlider(currentTime) {
    const delta =
      currentTime - lastTime;
    lastTime = currentTime;
    if (!isPaused) {
      position -=
        speed * (delta / 16.67);
    }
    const loopWidth =
      getLoopWidth();
    if (
      loopWidth > 0 &&
      Math.abs(position) >= loopWidth
    ) {
      position += loopWidth;
    }
    track.style.transform =
      `translate3d(${position}px, 0, 0)`;
    animationFrame =
      requestAnimationFrame(
        moveSlider
      );
  }
  // == START ==
  animationFrame =
    requestAnimationFrame(
      moveSlider
    );
  // == PAUSE WHEN MOUSE ENTERS SLIDER ==
  container.addEventListener(
    "mouseenter",
    function () {
      isPaused = true;
      container.classList.add(
        "is-hovering"
      );
    }
  );
  // == RESUME WHEN MOUSE LEAVES SLIDER ==
  container.addEventListener(
    "mouseleave",
    function () {
      isPaused = false;
      container.classList.remove(
        "is-hovering"
      );
      lastTime =
        performance.now();
    }
  );
  // == CARD HOVER ==
  const cards =
    track.querySelectorAll(
      ".thailandpage-highlight-thumb"
    );
  cards.forEach(function (card) {
    card.addEventListener(
      "mouseenter",
      function () {
        card.classList.add(
          "is-hovering-card"
        );
      }
    );
    card.addEventListener(
      "mouseleave",
      function () {
        card.classList.remove(
          "is-hovering-card"
        );
      }
    );
  });
  // == TOUCH SUPPORT ==
  container.addEventListener(
    "touchstart",
    function () {
      isPaused = true;
    },
    {
      passive: true
    }
  );
  container.addEventListener(
    "touchend",
    function () {
      setTimeout(function () {
        isPaused = false;
        lastTime =
          performance.now();
      }, 1000);
    },
    {
      passive: true
    }
  );
  // == RESIZE ==
  window.addEventListener(
    "resize",
    function () {
      lastTime =
        performance.now();
    }
  );
});
// == THAILAND PAGE WHAT'S INCLUDED ANIMATION ==
document.addEventListener("DOMContentLoaded", function () {
  const section =
    document.querySelector(
      ".thailandpage-included"
    );
  if (!section) {
    return;
  }
  const heading =
    section.querySelector(
      ".thailandpage-section-head"
    );
  const cards =
    section.querySelectorAll(
      ".thailandpage-inc-item"
    );
  // == INTERSECTION OBSERVER ==
  const observer =
    new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          // Heading
          if (heading) {
            heading.classList.add(
              "thailandpage-show"
            );
          }
          // Cards
          cards.forEach(function (card, index) {
            setTimeout(function () {
              card.classList.add(
                "thailandpage-show"
              );
            }, index * 120);
          });
          observer.unobserve(
            entry.target
          );
        });
      },
      {
        threshold: 0.15
      }
    );
  observer.observe(section);
  // == CARD HOVER ==
  cards.forEach(function (card) {
    card.addEventListener(
      "mouseenter",
      function () {
        card.style.transitionDelay =
          "0s";
      }
    );
    card.addEventListener(
      "mouseleave",
      function () {
        card.style.transitionDelay =
          "0s";
      }
    );
  });
});
// == WHY VISIT THAILAND SLIDER ==
document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector(
    ".thailandpage-why-visit"
  );
  if (!section) return;
  const cards = section.querySelectorAll(
    ".thailandpage-stack-card"
  );
  const nextButton = section.querySelector(
    ".thailandpage-next-btn"
  );
  const prevButton = section.querySelector(
    ".thailandpage-prev-btn"
  );
  if (!cards.length || !nextButton || !prevButton) {
    console.log(
      "Why Visit slider elements missing"
    );
    return;
  }
  let currentIndex = 0;
  let changing = false;
  // == UPDATE SLIDER ==
  function updateSlider() {
    cards.forEach(function (card) {
      card.classList.remove(
        "thailandpage-front",
        "thailandpage-second",
        "thailandpage-third",
        "thailandpage-fourth"
      );
    });
    const total = cards.length;
    // FRONT
    cards[currentIndex].classList.add(
      "thailandpage-front"
    );
    // SECOND
    const secondIndex =
      (currentIndex + 1) % total;
    cards[secondIndex].classList.add(
      "thailandpage-second"
    );
    // THIRD
    const thirdIndex =
      (currentIndex + 2) % total;
    cards[thirdIndex].classList.add(
      "thailandpage-third"
    );
    // FOURTH
    const fourthIndex =
      (currentIndex + 3) % total;
    cards[fourthIndex].classList.add(
      "thailandpage-fourth"
    );
  }
  // == NEXT ==
  function nextSlide() {
    if (changing) return;
    changing = true;
    currentIndex =
      (currentIndex + 1) % cards.length;
    updateSlider();
    setTimeout(function () {
      changing = false;
    }, 650);
  }
  // == PREVIOUS ==
  function previousSlide() {
    if (changing) return;
    changing = true;
    currentIndex =
      (currentIndex - 1 + cards.length)
      % cards.length;
    updateSlider();
    setTimeout(function () {
      changing = false;
    }, 650);
  }
  // == NEXT BUTTON ==
  nextButton.onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();
    nextSlide();
  };
  // == PREVIOUS BUTTON ==
  prevButton.onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();
    previousSlide();
  };
  // == INITIAL ==
  updateSlider();
});
// == THAILAND ATTRACTIONS SLIDERS ==
document.addEventListener("DOMContentLoaded", function () {
  const attractionCards =
    document.querySelectorAll(
      ".thailandpage-card"
    );
  attractionCards.forEach(function (card, cardIndex) {
    const slider =
      card.querySelector(
        ".thailandpage-slider"
      );
    if (!slider) return;
    const images =
      slider.querySelectorAll("img");
    const dots =
      slider.querySelectorAll(
        ".thailandpage-dots span"
      );
    if (!images.length) return;
    let currentIndex = 0;
    let interval = null;
    // == SHOW IMAGE ==
    function showImage(index) {
      currentIndex =
        (index + images.length)
        % images.length;
      // IMAGES
      images.forEach(function (image, i) {
        image.classList.toggle(
          "thailandpage-active",
          i === currentIndex
        );
      });
      // DOTS
      dots.forEach(function (dot, i) {
        dot.classList.toggle(
          "thailandpage-active",
          i === currentIndex
        );
      });
    }
    // == NEXT IMAGE ==
    function nextImage() {
      showImage(
        currentIndex + 1
      );
    }
    // == AUTO SLIDER ==
    function startSlider() {
      stopSlider();
      interval = setInterval(
        nextImage,
        3500
      );
    }
    function stopSlider() {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    }
    // == DOT CLICK ==
    dots.forEach(function (dot, index) {
      dot.addEventListener(
        "click",
        function (event) {
          event.preventDefault();
          event.stopPropagation();
          showImage(index);
          startSlider();
        }
      );
    });
    // == HOVER PAUSE ==
    card.addEventListener(
      "mouseenter",
      function () {
        stopSlider();
      }
    );
    card.addEventListener(
      "mouseleave",
      function () {
        startSlider();
      }
    );
    // == TOUCH / MOBILE ==
    let touchStartX = 0;
    let touchEndX = 0;
    slider.addEventListener(
      "touchstart",
      function (event) {
        touchStartX =
          event.changedTouches[0].screenX;
      },
      { passive: true }
    );
    slider.addEventListener(
      "touchend",
      function (event) {
        touchEndX =
          event.changedTouches[0].screenX;
        const difference =
          touchStartX - touchEndX;
        if (Math.abs(difference) > 40) {
          if (difference > 0) {
            nextImage();
          } else {
            showImage(
              currentIndex - 1
            );
          }
          startSlider();
        }
      },
      { passive: true }
    );
    // == INITIAL ==
    showImage(0);
    startSlider();
  });
  // == SECTION SCROLL REVEAL ==
  const attractionSection =
    document.querySelector(
      ".thailandpage-attractions"
    );
  if (attractionSection) {
    const observer =
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add(
                "thailandpage-visible"
              );
              observer.unobserve(
                entry.target
              );
            }
          });
        },
        {
          threshold: 0.15
        }
      );
    observer.observe(
      attractionSection
    );
  }
});
// == THAILAND HERO SLIDER ==
document.addEventListener("DOMContentLoaded", function () {
  const hero =
    document.querySelector(
      ".thailandpage-hero"
    );
  if (!hero) return;
  const slides =
    hero.querySelectorAll(
      ".thailandpage-slide"
    );
  const prevBtn =
    hero.querySelector(
      ".thailandpage-prev-btn"
    );
  const nextBtn =
    hero.querySelector(
      ".thailandpage-next-btn"
    );
  if (!slides.length) return;
  let currentSlide = 0;
  let autoSlide = null;
  let isAnimating = false;
  // == SHOW SLIDE ==
  function showSlide(index) {
    if (isAnimating) return;
    isAnimating = true;
    currentSlide =
      (index + slides.length)
      % slides.length;
    slides.forEach(
      function (slide, i) {
        slide.classList.toggle(
          "thailandpage-active",
          i === currentSlide
        );
      }
    );
    setTimeout(function () {
      isAnimating = false;
    }, 1200);
  }
  // == NEXT ==
  function nextSlide() {
    showSlide(
      currentSlide + 1
    );
  }
  // == PREVIOUS ==
  function previousSlide() {
    showSlide(
      currentSlide - 1
    );
  }
  // == BUTTONS ==
  if (nextBtn) {
    nextBtn.addEventListener(
      "click",
      function () {
        nextSlide();
        restartAutoSlide();
      }
    );
  }
  if (prevBtn) {
    prevBtn.addEventListener(
      "click",
      function () {
        previousSlide();
        restartAutoSlide();
      }
    );
  }
  // == AUTO SLIDER ==
  function startAutoSlide() {
    stopAutoSlide();
    autoSlide =
      setInterval(
        nextSlide,
        5000
      );
  }
  function stopAutoSlide() {
    if (autoSlide) {
      clearInterval(autoSlide);
      autoSlide = null;
    }
  }
  function restartAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }
  // == PAUSE WHEN MOUSE IS OVER HERO ==
  hero.addEventListener(
    "mouseenter",
    function () {
      stopAutoSlide();
    }
  );
  hero.addEventListener(
    "mouseleave",
    function () {
      startAutoSlide();
    }
  );
  // == KEYBOARD CONTROL ==
  document.addEventListener(
    "keydown",
    function (event) {
      if (event.key === "ArrowRight") {
        nextSlide();
        restartAutoSlide();
      }
      if (event.key === "ArrowLeft") {
        previousSlide();
        restartAutoSlide();
      }
    }
  );
  // == MOBILE SWIPE ==
  let touchStartX = 0;
  let touchEndX = 0;
  hero.addEventListener(
    "touchstart",
    function (event) {
      touchStartX =
        event.changedTouches[0].screenX;
    },
    { passive: true }
  );
  hero.addEventListener(
    "touchend",
    function (event) {
      touchEndX =
        event.changedTouches[0].screenX;
      const distance =
        touchStartX - touchEndX;
      // Swipe left
      if (distance > 50) {
        nextSlide();
        restartAutoSlide();
      }
      // Swipe right
      else if (distance < -50) {
        previousSlide();
        restartAutoSlide();
      }
    },
    { passive: true }
  );
  // == INITIAL SLIDE ==
  showSlide(0);
  startAutoSlide();
});
// Thailand End
// == BALI PAGE DESTINATION HIGHLIGHTS SLIDER ==
document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(
    ".balipage-highlights-slider-container"
  );
  const track = document.querySelector(
    ".balipage-highlights-slider-track"
  );
  if (!container || !track) {
    return;
  }
  // == AUTO SLIDER SETTINGS ==
  let position = 0;
  let speed = 0.5;
  let isPaused = false;
  let animationFrame;
  // == GET FIRST SET WIDTH ==
  function getLoopWidth() {
    const cards = track.querySelectorAll(
      ".balipage-highlight-thumb"
    );
    const totalCards = cards.length;
    if (totalCards < 2) {
      return 0;
    }
    const halfCards = Math.floor(
      totalCards / 2
    );
    let width = 0;
    for (let i = 0; i < halfCards; i++) {
      width +=
        cards[i].offsetWidth;
    }
    const styles =
      window.getComputedStyle(track);
    const gap =
      parseFloat(styles.columnGap) || 0;
    width +=
      gap * (halfCards - 1);
    return width;
  }
  // == AUTO SCROLL ==
  function moveSlider() {
    if (!isPaused) {
      position -= speed;
      const loopWidth =
        getLoopWidth();
      if (
        loopWidth > 0 &&
        Math.abs(position) >= loopWidth
      ) {
        position += loopWidth;
      }
      track.style.transform =
        `translate3d(${position}px, 0, 0)`;
    }
    animationFrame =
      requestAnimationFrame(moveSlider);
  }
  moveSlider();
  // == HOVER EFFECT ==
  const cards =
    track.querySelectorAll(
      ".balipage-highlight-thumb"
    );
  cards.forEach(function (card) {
    card.addEventListener(
      "mouseenter",
      function () {
        isPaused = true;
        container.classList.add(
          "is-hovering"
        );
        card.classList.add(
          "is-hovering-card"
        );
      }
    );
    card.addEventListener(
      "mouseleave",
      function () {
        isPaused = false;
        container.classList.remove(
          "is-hovering"
        );
        card.classList.remove(
          "is-hovering-card"
        );
      }
    );
  });
  // == TOUCH / MOBILE ==
  let touchStartX = 0;
  let touchStartY = 0;
  container.addEventListener(
    "touchstart",
    function (event) {
      touchStartX =
        event.touches[0].clientX;
      touchStartY =
        event.touches[0].clientY;
      isPaused = true;
    },
    {
      passive: true
    }
  );
  container.addEventListener(
    "touchmove",
    function (event) {
      const currentX =
        event.touches[0].clientX;
      const currentY =
        event.touches[0].clientY;
      const differenceX =
        currentX - touchStartX;
      const differenceY =
        currentY - touchStartY;
      // Horizontal swipe
      if (
        Math.abs(differenceX) >
        Math.abs(differenceY)
      ) {
        position +=
          differenceX * 0.15;
        touchStartX =
          currentX;
        track.style.transform =
          `translate3d(${position}px, 0, 0)`;
      }
    },
    {
      passive: true
    }
  );
  container.addEventListener(
    "touchend",
    function () {
      setTimeout(
        function () {
          isPaused = false;
        },
        800
      );
    },
    {
      passive: true
    }
  );
  // == MOUSE DRAG ==
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPosition = 0;
  container.addEventListener(
    "mousedown",
    function (event) {
      isDragging = true;
      isPaused = true;
      dragStartX =
        event.clientX;
      dragStartPosition =
        position;
      container.style.cursor =
        "grabbing";
    }
  );
  document.addEventListener(
    "mousemove",
    function (event) {
      if (!isDragging) {
        return;
      }
      const difference =
        event.clientX -
        dragStartX;
      position =
        dragStartPosition +
        difference;
      track.style.transform =
        `translate3d(${position}px, 0, 0)`;
    }
  );
  document.addEventListener(
    "mouseup",
    function () {
      if (!isDragging) {
        return;
      }
      isDragging = false;
      isPaused = false;
      container.style.cursor =
        "";
    }
  );
  // == PAGE VISIBILITY ==
  document.addEventListener(
    "visibilitychange",
    function () {
      if (document.hidden) {
        isPaused = true;
      } else {
        isPaused = false;
      }
    }
  );
  // == RESIZE ==
  window.addEventListener(
    "resize",
    function () {
      const loopWidth =
        getLoopWidth();
      if (
        loopWidth > 0 &&
        Math.abs(position) >= loopWidth
      ) {
        position =
          position % loopWidth;
      }
    }
  );
});
// == BALI PAGE WHAT'S INCLUDED ANIMATION ==
document.addEventListener("DOMContentLoaded", function () {
  const section =
    document.querySelector(
      ".balipage-included"
    );
  const items =
    document.querySelectorAll(
      ".balipage-inc-item"
    );
  // == SAFETY CHECK ==
  if (!section || !items.length) {
    return;
  }
  // == SCROLL REVEAL ==
  const observer =
    new IntersectionObserver(
      function (entries) {
        entries.forEach(
          function (entry) {
            if (
              entry.isIntersecting
            ) {
              items.forEach(
                function (item) {
                  item.classList.add(
                    "balipage-inc-visible"
                  );
                }
              );
              observer.unobserve(
                entry.target
              );
            }
          }
        );
      },
      {
        threshold: 0.18
      }
    );
  observer.observe(section);
  // == HOVER INTERACTION ==
  items.forEach(
    function (item) {
      item.addEventListener(
        "mouseenter",
        function () {
          item.classList.add(
            "balipage-inc-hover"
          );
        }
      );
      item.addEventListener(
        "mouseleave",
        function () {
          item.classList.remove(
            "balipage-inc-hover"
          );
        }
      );
    }
  );
  // == MOBILE TAP EFFECT ==
  items.forEach(
    function (item) {
      item.addEventListener(
        "touchstart",
        function () {
          item.classList.add(
            "balipage-inc-hover"
          );
        },
        {
          passive: true
        }
      );
      item.addEventListener(
        "touchend",
        function () {
          setTimeout(
            function () {
              item.classList.remove(
                "balipage-inc-hover"
              );
            },
            300
          );
        },
        {
          passive: true
        }
      );
    }
  );
  // == PAGE VISIBILITY ==
  document.addEventListener(
    "visibilitychange",
    function () {
      if (document.hidden) {
        items.forEach(
          function (item) {
            item.style.transition =
              "none";
          }
        );
      } else {
        items.forEach(
          function (item) {
            item.style.transition = "";
          }
        );
      }
    }
  );
});
// == BALI PAGE - WHY VISIT ==
document.addEventListener("DOMContentLoaded", function () {
  const section =
    document.querySelector(".balipage-why-visit");
  const text =
    document.querySelector(".balipage-why-text");
  const slider =
    document.querySelector(
      ".balipage-why-slider-container"
    );
  const stats =
    document.querySelector(
      ".balipage-why-linear-stats"
    );
  const cards =
    document.querySelectorAll(
      ".balipage-stack-card"
    );
  const prevBtn =
    document.querySelector(
      ".balipage-stack-prev-btn"
    );
  const nextBtn =
    document.querySelector(
      ".balipage-stack-next-btn"
    );
  if (!section || !cards.length) {
    return;
  }
  // == SCROLL ANIMATION ==
  const observer =
    new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (text) {
              text.classList.add(
                "balipage-why-visible"
              );
            }
            if (slider) {
              slider.classList.add(
                "balipage-why-visible"
              );
            }
            if (stats) {
              stats.classList.add(
                "balipage-why-visible"
              );
            }
            observer.unobserve(
              entry.target
            );
          }
        });
      },
      {
        threshold: 0.2
      }
    );
  observer.observe(section);
  // == SLIDER ==
  let currentIndex = 0;
  let autoSlide;
  function updateSlider() {
    cards.forEach(function (card, index) {
      const position =
        (index - currentIndex + cards.length)
        % cards.length;
      card.setAttribute(
        "data-index",
        position
      );
      if (position === 0) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });
  }
  // == NEXT ==
  function nextSlide() {
    currentIndex =
      (currentIndex + 1) % cards.length;
    updateSlider();
    restartAutoSlide();
  }
  // == PREVIOUS ==
  function previousSlide() {
    currentIndex =
      (currentIndex - 1 + cards.length)
      % cards.length;
    updateSlider();
    restartAutoSlide();
  }
  // == BUTTONS ==
  if (nextBtn) {
    nextBtn.addEventListener(
      "click",
      nextSlide
    );
  }
  if (prevBtn) {
    prevBtn.addEventListener(
      "click",
      previousSlide
    );
  }
  // == AUTO SLIDE ==
  function startAutoSlide() {
    clearInterval(autoSlide);
    autoSlide =
      setInterval(
        nextSlide,
        4000
      );
  }
  function restartAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }
  startAutoSlide();
  // == PAUSE WHEN HOVERING ==
  if (slider) {
    slider.addEventListener(
      "mouseenter",
      function () {
        clearInterval(autoSlide);
      }
    );
    slider.addEventListener(
      "mouseleave",
      function () {
        startAutoSlide();
      }
    );
  }
  // == KEYBOARD ==
  document.addEventListener(
    "keydown",
    function (event) {
      if (event.key === "ArrowRight") {
        nextSlide();
      }
      if (event.key === "ArrowLeft") {
        previousSlide();
      }
    }
  );
  // == INITIAL ==
  updateSlider();
});
// == BALI - EXPLORE ATTRACTIONS IMAGE SLIDER + ANIMATION ==
document.addEventListener("DOMContentLoaded", function () {
  // == SECTION ELEMENTS ==
  const section =
    document.querySelector(".balipage-attractions");
  const title =
    document.querySelector(".balipage-section-title");
  const cards =
    document.querySelectorAll(
      ".balipage-attraction-card"
    );
  if (!section || !cards.length) {
    return;
  }
  // == SECTION SCROLL ANIMATION ==
  const attractionObserver =
    new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (title) {
              title.classList.add(
                "balipage-attraction-visible"
              );
            }
            cards.forEach(function (card) {
              card.classList.add(
                "balipage-attraction-visible"
              );
            });
            attractionObserver.unobserve(
              entry.target
            );
          }
        });
      },
      {
        threshold: 0.15
      }
    );
  attractionObserver.observe(section);
  // == INITIALIZE EACH CARD SLIDER ==
  cards.forEach(function (card) {
    const slides =
      card.querySelectorAll(
        ".balipage-card-slide"
      );
    const dots =
      card.querySelectorAll(
        ".balipage-card-dots span"
      );
    if (!slides.length) {
      return;
    }
    let currentIndex = 0;
    let sliderTimer = null;
    let isHovered = false;
    // == CHANGE SLIDE ==
    function showSlide(index) {
      if (
        index < 0 ||
        index >= slides.length
      ) {
        return;
      }
      slides.forEach(function (slide) {
        slide.classList.remove(
          "active"
        );
      });
      dots.forEach(function (dot) {
        dot.classList.remove(
          "active"
        );
      });
      slides[index].classList.add(
        "active"
      );
      if (dots[index]) {
        dots[index].classList.add(
          "active"
        );
      }
      currentIndex = index;
    }
    // == NEXT SLIDE ==
    function nextSlide() {
      let nextIndex =
        currentIndex + 1;
      if (
        nextIndex >= slides.length
      ) {
        nextIndex = 0;
      }
      showSlide(nextIndex);
    }
    // == START AUTO SLIDER ==
    function startSlider() {
      stopSlider();
      sliderTimer =
        setInterval(
          function () {
            if (!isHovered) {
              nextSlide();
            }
          },
          3500
        );
    }
    // == STOP AUTO SLIDER ==
    function stopSlider() {
      if (sliderTimer) {
        clearInterval(
          sliderTimer
        );
        sliderTimer = null;
      }
    }
    // == DOT CLICK ==
    dots.forEach(function (dot, index) {
      dot.addEventListener(
        "click",
        function (event) {
          event.stopPropagation();
          showSlide(index);
          startSlider();
        }
      );
    });
    // == CARD HOVER ==
    card.addEventListener(
      "mouseenter",
      function () {
        isHovered = true;
      }
    );
    card.addEventListener(
      "mouseleave",
      function () {
        isHovered = false;
      }
    );
    // == TOUCH SUPPORT ==
    let touchStartX = 0;
    let touchEndX = 0;
    card.addEventListener(
      "touchstart",
      function (event) {
        touchStartX =
          event.changedTouches[0].screenX;
      },
      {
        passive: true
      }
    );
    card.addEventListener(
      "touchend",
      function (event) {
        touchEndX =
          event.changedTouches[0].screenX;
        const difference =
          touchStartX - touchEndX;
        // Swipe left
        if (difference > 50) {
          nextSlide();
        }
        // Swipe right
        if (difference < -50) {
          let previousIndex =
            currentIndex - 1;
          if (previousIndex < 0) {
            previousIndex =
              slides.length - 1;
          }
          showSlide(
            previousIndex
          );
        }
      },
      {
        passive: true
      }
    );
    // == INITIAL SLIDE ==
    showSlide(0);
    startSlider();
  });
});
// == BALI PAGE HERO SLIDER ==
document.addEventListener("DOMContentLoaded", function () {
  const hero =
    document.querySelector(".balipage-hero");
  const slides =
    document.querySelectorAll(
      ".balipage-slide"
    );
  const prevBtn =
    document.querySelector(
      ".balipage-hero-prev-btn"
    );
  const nextBtn =
    document.querySelector(
      ".balipage-hero-next-btn"
    );
  // Stop if hero does not exist
  if (!hero || !slides.length) {
    return;
  }
  let currentSlide = 0;
  let sliderTimer = null;
  let isPaused = false;
  // == SHOW SLIDE ==
  function showSlide(index) {
    if (index < 0) {
      index = slides.length - 1;
    }
    if (index >= slides.length) {
      index = 0;
    }
    slides.forEach(function (slide) {
      slide.classList.remove("active");
    });
    slides[index].classList.add("active");
    currentSlide = index;
  }
  // == NEXT ==
  function nextSlide() {
    showSlide(
      currentSlide + 1
    );
  }
  // == PREVIOUS ==
  function previousSlide() {
    showSlide(
      currentSlide - 1
    );
  }
  // == AUTO SLIDER ==
  function startSlider() {
    stopSlider();
    sliderTimer =
      setInterval(function () {
        if (!isPaused) {
          nextSlide();
        }
      }, 5000);
  }
  // == STOP SLIDER ==
  function stopSlider() {
    if (sliderTimer) {
      clearInterval(
        sliderTimer
      );
      sliderTimer = null;
    }
  }
  // == NEXT BUTTON ==
  if (nextBtn) {
    nextBtn.addEventListener(
      "click",
      function () {
        nextSlide();
        startSlider();
      }
    );
  }
  // == PREVIOUS BUTTON ==
  if (prevBtn) {
    prevBtn.addEventListener(
      "click",
      function () {
        previousSlide();
        startSlider();
      }
    );
  }
  // == PAUSE ON HOVER ==
  hero.addEventListener(
    "mouseenter",
    function () {
      isPaused = true;
    }
  );
  hero.addEventListener(
    "mouseleave",
    function () {
      isPaused = false;
    }
  );
  // == TOUCH SWIPE ==
  let touchStartX = 0;
  let touchEndX = 0;
  hero.addEventListener(
    "touchstart",
    function (event) {
      touchStartX =
        event.changedTouches[0].screenX;
    },
    {
      passive: true
    }
  );
  hero.addEventListener(
    "touchend",
    function (event) {
      touchEndX =
        event.changedTouches[0].screenX;
      const swipeDistance =
        touchStartX - touchEndX;
      // Swipe left
      if (swipeDistance > 50) {
        nextSlide();
        startSlider();
      }
      // Swipe right
      if (swipeDistance < -50) {
        previousSlide();
        startSlider();
      }
    },
    {
      passive: true
    }
  );
  // == INITIALIZE ==
  showSlide(0);
  startSlider();
});
// == BALI HERO SLIDER ==
document.addEventListener("DOMContentLoaded", function () {
  const hero = document.querySelector(".balipage-hero");
  if (!hero) return;
  const slides = hero.querySelectorAll(
    ".balipage-slide"
  );
  const nextBtn = hero.querySelector(
    ".balipage-hero-next-btn"
  );
  const prevBtn = hero.querySelector(
    ".balipage-hero-prev-btn"
  );
  if (slides.length <= 0) return;
  let currentIndex = 0;
  let autoSlider;
  // == SHOW SLIDE ==
  function showSlide(index) {
    slides.forEach(function (slide) {
      slide.classList.remove("active");
    });
    if (index >= slides.length) {
      index = 0;
    }
    if (index < 0) {
      index = slides.length - 1;
    }
    slides[index].classList.add("active");
    currentIndex = index;
  }
  // == NEXT ==
  function nextSlide() {
    showSlide(currentIndex + 1);
    restartAutoSlider();
  }
  // == PREVIOUS ==
  function previousSlide() {
    showSlide(currentIndex - 1);
    restartAutoSlider();
  }
  // == AUTO SLIDER ==
  function startAutoSlider() {
    clearInterval(autoSlider);
    autoSlider = setInterval(function () {
      showSlide(currentIndex + 1);
    }, 5000);
  }
  function restartAutoSlider() {
    clearInterval(autoSlider);
    startAutoSlider();
  }
  // ==BUTTONS ==
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      previousSlide();
    });
  }
  // == TOUCH SWIPE ==
  let touchStartX = 0;
  hero.addEventListener(
    "touchstart",
    function (e) {
      touchStartX =
        e.changedTouches[0].screenX;
    },
    {
      passive: true
    }
  );
  hero.addEventListener(
    "touchend",
    function (e) {
      const touchEndX =
        e.changedTouches[0].screenX;
      const difference =
        touchStartX - touchEndX;
      if (difference > 50) {
        nextSlide();
      }
      else if (difference < -50) {
        previousSlide();
      }
    },
    {
      passive: true
    }
  );
  // == INITIALIZE ==
  showSlide(0);
  startAutoSlider();
});
// == TRAVEL GET QUOTE POPUP ==
document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("travelquotePopup");
  const closeBtn = document.getElementById("travelquoteClose");
  const overlay = popup
    ? popup.querySelector(".travelquote-overlay")
    : null;
  const whatsappBtn =
    document.getElementById("travelquoteWhatsapp");
  if (!popup) {
    return;
  }
  // == WHATSAPP NUMBER ==
  const whatsappNumber = "919718137357";
  // == OPEN POPUP ==
  function openTravelQuote() {
    popup.classList.add("active");
    document.body.classList.add("travelquote-open");
  }
  // == CLOSE POPUP ==
  function closeTravelQuote() {
    popup.classList.remove("active");
    document.body.classList.remove("travelquote-open");
  }
  // == WHATSAPP ==
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", function (event) {
      event.preventDefault();
      const message =
        "Hello MADV Travels! 👋\n\n" +
        "I would like to get a travel quote.\n\n" +
        "Destination: Bali / Thailand\n" +
        "Please share the best package and price for me.\n\n" +
        "Thank you!";
      const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);
      window.open(
        whatsappURL,
        "_blank",
        "noopener"
      );
    });
  }
  // == CLOSE BUTTON ==
  if (closeBtn) {
    closeBtn.addEventListener(
      "click",
      closeTravelQuote
    );
    // == BALI PAGE JAVASCRIPT — END ==
  }
  // == CLICK OUTSIDE ==
  if (overlay) {
    overlay.addEventListener(
      "click",
      closeTravelQuote
    );
  }
  // == ESC KEY ==
  document.addEventListener(
    "keydown",
    function (event) {
      if (
        event.key === "Escape" &&
        popup.classList.contains("active")
      ) {
        closeTravelQuote();
      }
    }
  );
  // == AUTO OPEN ==
  setTimeout(function () {
    openTravelQuote();
  }, 4000);
});
// ==== THANK YOU PAGE JAVASCRIPT ====
document.addEventListener("DOMContentLoaded", function () {
  const thankYouSection = document.querySelector(".thankyou-section");
  const thankYouContainer = document.querySelector(".thankyou-container");
  // Run only on Thank You page
  if (!thankYouSection || !thankYouContainer) {
    return;
  }
  // == PAGE LOAD ANIMATION ==
  thankYouContainer.style.opacity = "0";
  thankYouContainer.style.transform = "translateY(30px) scale(0.98)";
  thankYouContainer.style.transition =
    "opacity 0.7s ease, transform 0.7s ease";
  requestAnimationFrame(function () {
    setTimeout(function () {
      thankYouContainer.style.opacity = "1";
      thankYouContainer.style.transform = "translateY(0) scale(1)";
    }, 100);
  });
  // == SUCCESS ICON ANIMATION ==
  const thankYouIcon = document.querySelector(".thankyou-icon");
  if (thankYouIcon) {
    thankYouIcon.style.opacity = "0";
    thankYouIcon.style.transform = "scale(0.5)";
    thankYouIcon.style.transition =
      "opacity 0.6s ease, transform 0.6s cubic-bezier(.17,.67,.35,1.4)";
    setTimeout(function () {
      thankYouIcon.style.opacity = "1";
      thankYouIcon.style.transform = "scale(1)";
    }, 250);
  }
  // == CONTENT ANIMATION ==
  const thankYouContent = document.querySelector(".thankyou-content");
  if (thankYouContent) {
    thankYouContent.style.opacity = "0";
    thankYouContent.style.transform = "translateY(20px)";
    thankYouContent.style.transition =
      "opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s";
    setTimeout(function () {
      thankYouContent.style.opacity = "1";
      thankYouContent.style.transform = "translateY(0)";
    }, 150);
  }
  // == BUTTON CLICK EFFECT ==
  const buttons = document.querySelectorAll(".thankyou-actions a");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      button.style.transform = "scale(0.97)";
      setTimeout(function () {
        button.style.transform = "";
      }, 150);
    });
  });
  // == BACK TO HOME ==
  const homeButton = document.querySelector(".thankyou-home-btn");
  if (homeButton) {
    homeButton.addEventListener("click", function () {
      // Smooth transition before leaving page
      thankYouContainer.style.opacity = "0";
      thankYouContainer.style.transform =
        "translateY(-15px) scale(0.98)";
    });
  }
  // == WHATSAPP BUTTON ==
  const whatsappButton =
    document.querySelector(".thankyou-whatsapp-btn");
  if (whatsappButton) {
    whatsappButton.addEventListener("click", function () {
      // Small visual feedback
      whatsappButton.style.transform = "scale(0.97)";
      setTimeout(function () {
        whatsappButton.style.transform = "";
      }, 150);
    });
  }
  // == SCROLL TO TOP ==
  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
});
