(function () {
  const STORAGE_KEY = "portfolio-lang";
  const VIDEO_SRC = "vid/MOUNT%20RORAIMA%20_Heaven%20On%20Earth_1080p.mp4";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const translations = {
    es: {
      title: "Juan Carlos Acuña · Desarrollador Full-Stack y Backend Java",
      description:
        "Portafolio de Juan Carlos Acuña, desarrollador Full-Stack y Backend Java en Santiago, Chile. Cloud (GCP / AWS) e IA aplicada.",
      skip: "Saltar al contenido",
      brand: "Juan Carlos Acuña",
      navAbout: "Sobre mí",
      navExperience: "Experiencia",
      navSkills: "Stack",
      navProjects: "Proyectos",
      navContact: "Contacto",
      langGroup: "Idioma",
      menu: "Abrir menú",
      heroKicker: "Santiago, Chile",
      heroRole:
        "Desarrollador Full-Stack y Backend Java · Cloud (GCP / AWS) · IA aplicada",
      heroLocation: "Santiago, Chile · originario de Venezuela",
      ctaProjects: "Ver proyectos",
      ctaGithub: "GitHub",
      termTitle: "perfil.sistema",
      roraimaTitle: "Monte Roraima",
      roraimaText:
        "Un tributo visual al tepuy que abre este portafolio. El video se carga solo si decides reproducirlo.",
      roraimaPlay: "Reproducir video del Monte Roraima",
      roraimaPlayShort: "Reproducir video",
      aboutIndex: "01  /  Historia",
      aboutTitle: "Sobre mí",
      aboutP1:
        "Soy Juan Carlos Acuña. Tengo un título en Informática y una especialización Full-Stack Java de CodingDojo, a través de Talento Digital en Chile. Evolucioné hacia el desarrollo de software con foco en cloud en Santiago, Chile, con más de 6 años de experiencia trabajando con Google Cloud Platform (GCP) y experiencia previa en AWS.",
      aboutP2:
        "Me interesa construir servicios backend sólidos, productos web de punta a punta y sistemas que se puedan operar con claridad en entornos reales.",
      quote:
        "\"It's about the quality of the worry, I said. I have happier worries now than I used to.\"",
      quoteCite: "— David Gilmour",
      portraitAlt: "Retrato de Juan Carlos Acuña",
      flagsAlt: "Banderas de Chile y Venezuela",
      flagsCaption: "Chile y Venezuela",
      roraimaAlt: "Monte Roraima sobre un mar de nubes",
      roraimaCaption: "Monte Roraima, Venezuela",
      moaiAlt: "Moái en Chile",
      moaiCaption: "Moái, Chile",
      beyondTitle: "Más allá del código",
      beyondLinuxTitle: "Linux y homelab",
      beyondLinuxText:
        "Infraestructura Linux, self-hosting y un homelab para operar servicios con control propio.",
      beyondPrintTitle: "Impresión 3D",
      beyondPrintText:
        "Diseño y fabricación de piezas como práctica constante de prototipado.",
      beyondRaceTitle: "Sim racing",
      beyondRaceText: "Sim racing como práctica fuera del teclado.",
      expIndex: "02  /  Enfoque",
      expTitle: "Experiencia y focos",
      expLead:
        "Tres pilares de trabajo: cloud y backend, producto full-stack e IA aplicada.",
      pillar1Title: "Cloud y backend",
      pillar1Text:
        "Más de 6 años trabajando en Google Cloud Platform (GCP) y experiencia previa en AWS. Construyo servicios backend y APIs REST en Java y Spring, CI/CD automatizado con GitHub Actions y entornos Linux.",
      pillar2Title: "Producto full-stack y Micro SaaS",
      pillar2Text:
        "Desarrollo web de punta a punta con backends Java/Spring y frontends Angular, entornos estructurados (NPE/producción) y una arquitectura de software pragmática.",
      pillar3Title: "IA aplicada y Spec-Driven Development (SDD)",
      pillar3Text:
        "Integro herramientas de IA en el ciclo de software mediante Spec-Driven Development y construyo capacidades de IA aplicada en sistemas Java (Spring AI / LangChain4j, RAG, agentes y uso de herramientas).",
      skillsIndex: "03  /  Stack",
      skillsTitle: "Tecnologías",
      skillFilterLabel: "Filtrar tecnologías",
      filterAll: "Todas",
      filterBackend: "Backend",
      filterFrontend: "Frontend",
      filterCloud: "Cloud y DevOps",
      filterAi: "IA y Game Dev",
      projectsIndex: "04  /  Trabajo",
      projectsTitle: "Proyectos destacados",
      p1Meta: "Java · Spring · Angular",
      p1Title: "Micro SaaS de Conciliación",
      p1Text:
        "Plataforma web de conciliación de punta a punta, con backend Java/Spring, frontend Angular y pipelines de CI/CD.",
      p1Link: "Ver repositorio base",
      p2Meta: "Godot 4 · Indie",
      p2Title: "Zone 88: Wings for Hire",
      p2Text:
        "Shoot 'em up indie 2.5D de desplazamiento lateral desarrollado en Godot 4: un sucesor espiritual moderno en HD de U.N. Squadron (SNES).",
      p3Meta: "Web app · En vivo",
      p3Title: "Quiniela Web App",
      p3Text:
        "Aplicación interactiva de pronósticos deportivos, conservada y jugable directamente en este sitio.",
      p3Link: "Abrir quiniela",
      p4Meta: "Proyecto temprano",
      p4Title: "Explorador de datos COVID-19",
      p4Text: "Proyecto web temprano, conservado del portafolio original.",
      p4Link: "Abrir explorador",
      p4Alt: "Captura del explorador de datos COVID-19",
      contactIndex: "05  /  Contacto",
      contactTitle: "Contacto",
      contactText:
        "El mejor punto de partida es GitHub y los proyectos publicados en este sitio.",
      contactGithub: "github.com/juanacuna",
      contactQuiniela: "Quiniela en vivo",
      footer: "Juan Carlos Acuña · Santiago, Chile",
      modalTitle: "Monte Roraima",
      modalClose: "Cerrar video",
      lightboxClose: "Cerrar imagen",
    },
    en: {
      title: "Juan Carlos Acuña · Full-Stack & Backend Java Developer",
      description:
        "Portfolio of Juan Carlos Acuña, a Full-Stack and Backend Java developer in Santiago, Chile. Cloud (GCP / AWS) and applied AI.",
      skip: "Skip to content",
      brand: "Juan Carlos Acuña",
      navAbout: "About",
      navExperience: "Experience",
      navSkills: "Stack",
      navProjects: "Projects",
      navContact: "Contact",
      langGroup: "Language",
      menu: "Open menu",
      heroKicker: "Santiago, Chile",
      heroRole:
        "Full-Stack & Backend Java Developer · Cloud (GCP / AWS) · Applied AI",
      heroLocation: "Santiago, Chile · originally from Venezuela",
      ctaProjects: "View projects",
      ctaGithub: "GitHub",
      termTitle: "system.profile",
      roraimaTitle: "Mount Roraima",
      roraimaText:
        "A visual tribute to the tepui that opens this portfolio. The video loads only if you choose to play it.",
      roraimaPlay: "Play the Mount Roraima video",
      roraimaPlayShort: "Play video",
      aboutIndex: "01  /  Story",
      aboutTitle: "About",
      aboutP1:
        "I am Juan Carlos Acuña. I hold a degree in Informatics and a Full-Stack Java specialization from CodingDojo through Talento Digital en Chile. I have grown into a cloud-focused software developer in Santiago, Chile, with 6+ years of experience working with Google Cloud Platform (GCP) and prior AWS experience.",
      aboutP2:
        "I care about solid backend services, end-to-end web products, and systems that can be operated clearly in real environments.",
      quote:
        "\"It's about the quality of the worry, I said. I have happier worries now than I used to.\"",
      quoteCite: "— David Gilmour",
      portraitAlt: "Portrait of Juan Carlos Acuña",
      flagsAlt: "Flags of Chile and Venezuela",
      flagsCaption: "Chile and Venezuela",
      roraimaAlt: "Mount Roraima above a sea of clouds",
      roraimaCaption: "Mount Roraima, Venezuela",
      moaiAlt: "Moai statue in Chile",
      moaiCaption: "Moai, Chile",
      beyondTitle: "Beyond code",
      beyondLinuxTitle: "Linux and homelab",
      beyondLinuxText:
        "Linux infrastructure, self-hosting, and a homelab for running services with direct control.",
      beyondPrintTitle: "3D printing",
      beyondPrintText:
        "Designing and fabricating parts as a steady prototyping practice.",
      beyondRaceTitle: "Sim racing",
      beyondRaceText: "Sim racing as a practice away from the keyboard.",
      expIndex: "02  /  Focus",
      expTitle: "Experience and focus areas",
      expLead:
        "Three working pillars: cloud and backend, full-stack product, and applied AI.",
      pillar1Title: "Cloud and backend engineering",
      pillar1Text:
        "6+ years working on Google Cloud Platform (GCP) and prior AWS experience. I build backend services and REST APIs in Java and Spring, automated CI/CD with GitHub Actions, and Linux environments.",
      pillar2Title: "Full-stack product and Micro SaaS",
      pillar2Text:
        "End-to-end web development with Java/Spring backends and Angular frontends, structured environments (NPE/production), and pragmatic software architecture.",
      pillar3Title: "Applied AI and Spec-Driven Development (SDD)",
      pillar3Text:
        "I integrate AI tools into the software lifecycle through Spec-Driven Development and build applied AI capabilities in Java systems (Spring AI / LangChain4j, RAG, agents and tool-use).",
      skillsIndex: "03  /  Stack",
      skillsTitle: "Tech stack",
      skillFilterLabel: "Filter technologies",
      filterAll: "All",
      filterBackend: "Backend",
      filterFrontend: "Frontend",
      filterCloud: "Cloud & DevOps",
      filterAi: "AI & Game Dev",
      projectsIndex: "04  /  Work",
      projectsTitle: "Featured projects",
      p1Meta: "Java · Spring · Angular",
      p1Title: "Bank Reconciliation Micro SaaS",
      p1Text:
        "End-to-end reconciliation web platform built with a Java/Spring backend, Angular frontend, and CI/CD pipelines.",
      p1Link: "View base repository",
      p2Meta: "Godot 4 · Indie",
      p2Title: "Zone 88: Wings for Hire",
      p2Text:
        "Indie 2.5D side-scrolling shoot 'em up developed in Godot 4 — a modern HD spiritual successor to U.N. Squadron (SNES).",
      p3Meta: "Web app · Live",
      p3Title: "Quiniela Web App",
      p3Text:
        "Interactive sports prediction web app, preserved and playable directly on this site.",
      p3Link: "Open quiniela",
      p4Meta: "Early project",
      p4Title: "COVID-19 Data Explorer",
      p4Text:
        "Early web development project preserved from the original portfolio.",
      p4Link: "Open explorer",
      p4Alt: "Screenshot of the COVID-19 data explorer",
      contactIndex: "05  /  Contact",
      contactTitle: "Contact",
      contactText:
        "The best starting point is GitHub and the live projects published on this site.",
      contactGithub: "github.com/juanacuna",
      contactQuiniela: "Live quiniela",
      footer: "Juan Carlos Acuña · Santiago, Chile",
      modalTitle: "Mount Roraima",
      modalClose: "Close video",
      lightboxClose: "Close image",
    },
  };

  const terminalCopy = {
    es: {
      location: "Santiago, CL",
      origin: "Venezuela",
      cloud: ["GCP (6+ años)", "AWS"],
      focus: ["Java/Spring", "IA aplicada", "SDD"],
      status: "Construyendo Micro SaaS y Zone 88",
      keys: {
        location: "ubicacion",
        origin: "origen",
        cloud: "cloud",
        focus: "foco",
        status: "estado",
      },
    },
    en: {
      location: "Santiago, CL",
      origin: "Venezuela",
      cloud: ["GCP (6+ yrs)", "AWS"],
      focus: ["Java/Spring", "Applied AI", "SDD"],
      status: "Building Micro SaaS & Zone 88",
      keys: {
        location: "location",
        origin: "origin",
        cloud: "cloud",
        focus: "focus",
        status: "status",
      },
    },
  };

  let currentLang = "es";

  function detectLanguage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "es" || stored === "en") return stored;
    } catch (err) {
      /* localStorage may be unavailable */
    }
    const browser = (navigator.language || navigator.userLanguage || "es").toLowerCase();
    return browser.startsWith("en") ? "en" : "es";
  }

  function renderTerminal(lang) {
    const node = document.getElementById("terminalBody");
    if (!node) return;
    const data = terminalCopy[lang] || terminalCopy.es;
    const k = data.keys;
    node.innerHTML =
      '<span class="t-punc">{</span>\n' +
      '  <span class="t-key">"' + k.location + '"</span><span class="t-punc">:</span> <span class="t-str">"' + data.location + '"</span><span class="t-punc">,</span>\n' +
      '  <span class="t-key">"' + k.origin + '"</span><span class="t-punc">:</span> <span class="t-str">"' + data.origin + '"</span><span class="t-punc">,</span>\n' +
      '  <span class="t-key">"' + k.cloud + '"</span><span class="t-punc">:</span> <span class="t-punc">[</span><span class="t-str">"' + data.cloud[0] + '"</span><span class="t-punc">, </span><span class="t-str">"' + data.cloud[1] + '"</span><span class="t-punc">]</span><span class="t-punc">,</span>\n' +
      '  <span class="t-key">"' + k.focus + '"</span><span class="t-punc">:</span> <span class="t-punc">[</span><span class="t-str">"' + data.focus[0] + '"</span><span class="t-punc">, </span><span class="t-str">"' + data.focus[1] + '"</span><span class="t-punc">, </span><span class="t-str">"' + data.focus[2] + '"</span><span class="t-punc">]</span><span class="t-punc">,</span>\n' +
      '  <span class="t-key">"' + k.status + '"</span><span class="t-punc">:</span> <span class="t-str">"' + data.status + '"</span>\n' +
      '<span class="t-punc">}</span>';
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.es;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.title;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.description);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const key = node.getAttribute("data-i18n-aria");
      if (dict[key]) node.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
      const key = node.getAttribute("data-i18n-alt");
      if (dict[key]) node.setAttribute("alt", dict[key]);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang-btn") === lang));
    });

    renderTerminal(lang);

    const lightbox = document.getElementById("lightbox");
    const captionKey = lightbox && lightbox.getAttribute("data-caption-key");
    if (captionKey && dict[captionKey]) {
      document.getElementById("lightboxTitle").textContent = dict[captionKey];
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* ignore */
    }

    document.documentElement.classList.add("i18n-ready");
  }

  function revealPage() {
    document.documentElement.classList.add("i18n-ready");
  }

  function setupNav() {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("siteNav");
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupScrollSpy() {
    const links = Array.from(document.querySelectorAll("[data-spy]"));
    const sections = links
      .map((link) => document.getElementById(link.getAttribute("data-spy")))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-spy") === entry.target.id);
          });
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));

    const hero = document.getElementById("top");
    if (hero) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0.45)) {
            links.forEach((link) => link.classList.remove("is-active"));
          }
        },
        { threshold: [0.45] }
      );
      heroObserver.observe(hero);
    }
  }

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    items.forEach((item) => observer.observe(item));
    window.setTimeout(() => {
      items.forEach((item) => item.classList.add("is-visible"));
    }, 1800);
  }

  function setupFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const chips = document.querySelectorAll(".skill-chip");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === btn)));
        chips.forEach((chip) => {
          const show = filter === "all" || chip.getAttribute("data-cat") === filter;
          chip.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function setupTicker() {
    const tags = Array.from(document.querySelectorAll("#focusTicker span"));
    if (!tags.length) return;
    if (reduceMotion) {
      tags[0].classList.add("is-live");
      return;
    }
    let index = 0;
    tags[0].classList.add("is-live");
    window.setInterval(() => {
      tags[index].classList.remove("is-live");
      index = (index + 1) % tags.length;
      tags[index].classList.add("is-live");
    }, 2200);
  }

  function setupSpotlight() {
    if (reduceMotion) return;
    const cards = document.querySelectorAll(".bento-card, .project-card, .skill-chip");
    window.addEventListener(
      "pointermove",
      (event) => {
        document.documentElement.style.setProperty("--mx", event.clientX + "px");
        document.documentElement.style.setProperty("--my", event.clientY + "px");
      },
      { passive: true }
    );
    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--cx", event.clientX - rect.left + "px");
        card.style.setProperty("--cy", event.clientY - rect.top + "px");
      });
    });
  }

  function setupCanvas() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;
    let running = true;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(46, Math.floor((width * height) / 28000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
      }));
    }

    function drawGrid() {
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      drawGrid();
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.fillStyle = "rgba(94, 224, 208, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.strokeStyle = "rgba(253, 112, 20," + (0.12 * (1 - dist / 120)) + ")";
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      raf = window.requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      running = document.visibilityState === "visible";
      if (running) frame();
      else window.cancelAnimationFrame(raf);
    });
  }

  function setupVideo() {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("roraimaVideo");
    const openBtn = document.getElementById("openVideo");
    const closeBtn = document.getElementById("closeVideo");
    const backdrop = document.getElementById("videoBackdrop");
    if (!modal || !video || !openBtn || !closeBtn || !backdrop) return;

    function openModal() {
      if (!video.getAttribute("src")) video.setAttribute("src", VIDEO_SRC);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
      const playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(() => {});
    }

    function closeModal() {
      video.pause();
      video.removeAttribute("src");
      video.load();
      modal.hidden = true;
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  function setupLightbox() {
    const lightbox = document.getElementById("lightbox");
    const image = document.getElementById("lightboxImage");
    const title = document.getElementById("lightboxTitle");
    const closeBtn = document.getElementById("closeLightbox");
    const backdrop = document.getElementById("lightboxBackdrop");
    if (!lightbox || !image || !title || !closeBtn || !backdrop) return;

    function openLightbox(tile) {
      const src = tile.getAttribute("data-lightbox");
      const captionKey = tile.getAttribute("data-caption-key");
      const dict = translations[currentLang] || translations.es;
      image.src = src;
      image.alt = tile.querySelector("img") ? tile.querySelector("img").alt : "";
      title.textContent = dict[captionKey] || "";
      lightbox.setAttribute("data-caption-key", captionKey || "");
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      image.removeAttribute("src");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-lightbox]").forEach((tile) => {
      tile.addEventListener("click", () => openLightbox(tile));
      tile.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(tile);
        }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    backdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    try {
      const lang = detectLanguage();
      applyLanguage(lang);

      document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang-btn")));
      });

      setupNav();
      setupScrollSpy();
      setupReveal();
      setupFilters();
      setupTicker();
      setupSpotlight();
      setupCanvas();
      setupVideo();
      setupLightbox();
    } catch (err) {
      revealPage();
    }
  });
})();
