function initHomeCarousel() {
  const botaoNext = document.querySelector(".botaoNext");
  const botaoPrev = document.querySelector(".botaoPrev");
  const slides = document.querySelectorAll(".slide");
  const bullets = document.querySelectorAll(".bullets li");
  const imgsNext = document.querySelectorAll(".imgNext");

  if (!botaoNext || !botaoPrev || !slides.length || !bullets.length) {
    return;
  }

  let indiceAtual = 0;
  let slideTransitioning = false;

  function trocarSlide(proximoIndice) {
    if (slideTransitioning || proximoIndice === indiceAtual) {
      return;
    }

    slideTransitioning = true;

    bullets[indiceAtual].classList.remove("active");
    slides[indiceAtual].classList.remove("active");

    indiceAtual = proximoIndice;

    slides[indiceAtual].classList.add("active");
    bullets[indiceAtual].classList.add("active");

    setTimeout(() => {
      slideTransitioning = false;
    }, 980);
  }

  function passarSlide() {
    const proximoIndice = indiceAtual === slides.length - 1 ? 0 : indiceAtual + 1;
    trocarSlide(proximoIndice);
  }

  function voltarSlide() {
    const proximoIndice = indiceAtual === 0 ? slides.length - 1 : indiceAtual - 1;
    trocarSlide(proximoIndice);
  }

  botaoNext.addEventListener("click", passarSlide);
  botaoPrev.addEventListener("click", voltarSlide);

  imgsNext.forEach((imgNext) => {
    imgNext.addEventListener("click", passarSlide);
  });

  bullets.forEach((bullet, index) => {
    bullet.addEventListener("click", () => {
      trocarSlide(index);
    });
  });
}

function initHomeAnimations() {
  if (!window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  if (document.querySelector(".marquee-inner")) {
    gsap.to("textPath", {
      attr: { startOffset: "-20%" },
      scrollTrigger: {
        trigger: ".marquee-inner",
        start: "top 70%",
        end: "bottom top",
        scrub: 2,
      },
    });
  }

  const linhaPath = document.querySelector(".linhaVetorial svg path");

  if (linhaPath && document.querySelector(".secao2") && document.querySelector(".secao3")) {
    const linhaComprimento = linhaPath.getTotalLength();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".secao2",
        start: "20% 60%",
        endTrigger: ".secao3",
        end: "top bottom",
        scrub: 1.4,
        invalidateOnRefresh: true,
      },
    });

    gsap.set(linhaPath, {
      strokeDasharray: linhaComprimento,
      strokeDashoffset: linhaComprimento,
    });

    timeline.fromTo(
      linhaPath,
      {
        strokeDashoffset: linhaComprimento,
      },
      {
        strokeDashoffset: 0,
        duration: 5,
      }
    );

    gsap.to(".secao3", {
      backgroundColor: "rgba(255, 255, 255, 1)",
      ease: "none",
      scrollTrigger: {
        trigger: ".secao3",
        start: "top bottom",
        end: "top 24%",
        scrub: 1.35,
        invalidateOnRefresh: true,
      },
    });
  }

  gsap.utils.toArray(".beneficioCard").forEach((card) => {
    const badge = card.querySelector(".beneficioCard__badge");
    const titulo = card.querySelector("h3");
    const texto = card.querySelector("p");

    if (!badge || !titulo || !texto) {
      return;
    }

    const timelineCard = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 92%",
        end: "top 56%",
        scrub: 0.9,
        invalidateOnRefresh: true,
      },
    });

    timelineCard
      .fromTo(
        card,
        {
          y: 82,
          opacity: 0.18,
        },
        {
          y: 0,
          opacity: 1,
          ease: "none",
        },
        0
      )
      .from(
        badge,
        {
          scale: 0.55,
          rotate: -16,
          opacity: 0,
          y: 18,
          ease: "none",
        },
        0.26
      )
      .from(
        titulo,
        {
          y: 30,
          opacity: 0,
          ease: "none",
        },
        0.48
      )
      .from(
        texto,
        {
          y: 24,
          opacity: 0,
          ease: "none",
        },
        0.68
      );
  });
}

function initComparePage() {
  const comparePage = document.querySelector(".compare-page");

  if (!comparePage) {
    return;
  }

  const cards = {
    signature: {
      name: "Disney Signature",
      accent: "#ff6d93",
      pageClass: "is-signature",
      character: "signature",
    },
    starwars: {
      name: "Star Wars Signature",
      accent: "#7aa7ff",
      pageClass: "is-starwars",
      character: "starwars",
    },
    infinite: {
      name: "Disney Infinite",
      accent: "#e4c06d",
      pageClass: "is-infinite",
      character: "infinite",
    },
  };

  const selectButtons = document.querySelectorAll("[data-select-card]");
  const compareColumns = document.querySelectorAll("[data-card-key]");
  const characterImages = document.querySelectorAll("[data-character-key]");

  if (!selectButtons.length || !compareColumns.length) {
    return;
  }

  function setActiveCard(cardKey) {
    const activeCard = cards[cardKey];

    if (!activeCard) {
      return;
    }

    comparePage.style.setProperty("--compare-accent", activeCard.accent);
    comparePage.classList.remove("is-signature", "is-starwars", "is-infinite");
    comparePage.classList.add(activeCard.pageClass);

    selectButtons.forEach((button) => {
      const isActive = button.dataset.selectCard === cardKey;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    compareColumns.forEach((column) => {
      column.classList.toggle("is-selected", column.dataset.cardKey === cardKey);
    });

    characterImages.forEach((image) => {
      image.classList.toggle("is-active", image.dataset.characterKey === activeCard.character);
    });
  }

  selectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveCard(button.dataset.selectCard);
    });
  });

  setActiveCard(comparePage.dataset.defaultCard || "signature");
}

function initMobileMenu() {
  const menuToggleButtons = document.querySelectorAll(".menuHamburguer");
  const mobileMenus = document.querySelectorAll(".mobileMenu");

  if (!menuToggleButtons.length || !mobileMenus.length) {
    return;
  }

  function closeMenus() {
    mobileMenus.forEach((menu) => {
      menu.hidden = true;
    });

    menuToggleButtons.forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });

    document.body.classList.remove("menu-open");
  }

  menuToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";

      closeMenus();

      if (expanded) {
        return;
      }

      mobileMenus.forEach((menu) => {
        menu.hidden = false;
      });

      menuToggleButtons.forEach((toggle) => {
        toggle.setAttribute("aria-expanded", "true");
      });

      document.body.classList.add("menu-open");
    });
  });

  document.querySelectorAll("[data-mobile-menu-close], .mobileMenu__nav a").forEach((element) => {
    element.addEventListener("click", closeMenus);
  });
}

function initPrimaryCtas() {
  const ctaUrl =
    "https://vendaonline.bradescard.com.br/?canal=531&origem=913&tpopto=3&ptovda=https://vendaonline.bradescard.com.br/?canal=531&origem=913&tpopto=3&ptovda=1";

  document.querySelectorAll(".botaoPrimario").forEach((cta) => {
    if (cta.classList.contains("compareCardSelector")) {
      return;
    }

    if (cta.tagName === "A") {
      cta.href = ctaUrl;
      return;
    }

    cta.addEventListener("click", () => {
      window.location.href = ctaUrl;
    });
  });
}

initHomeCarousel();
initHomeAnimations();
initComparePage();
initMobileMenu();
initPrimaryCtas();
