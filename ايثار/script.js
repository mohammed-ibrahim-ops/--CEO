/**
 * ETHAR — Landing interactions
 * Vanilla JS: loader, particles, typing, scroll reveal, counters, i18n, form validation
 */

(function () {
  "use strict";

  /* ---------- Translations ---------- */
  const STRINGS = {
    en: {
      hero_eyebrow: "Strategic Innovation Partner",
      hero_tagline: "Building the Future of Business Innovation",
      hero_desc:
        "Tech partner + venture builder + consulting firm — transforming traditional operations into scalable, innovation-driven ventures.",
      cta_start: "Start a conversation",
      cta_process: "See our process",
      scroll: "Scroll",
      about_title: "Who we are",
      about_lead:
        "ETHAR is not a traditional software house. We fuse business intelligence, venture building, and digital transformation into one operating system for enterprise evolution.",
      about_c1_t: "Hybrid DNA",
      about_c1_d:
        "We combine boardroom strategy with product velocity — consulting depth meets startup execution.",
      about_c2_t: "Deep operations",
      about_c2_d:
        "We solve root causes in processes, data, and governance — not surface symptoms.",
      about_c3_t: "Venture mindset",
      about_c3_d:
        "From ERP to AI to new ventures — we build what scales inside and beyond the enterprise.",
      about_quote:
        "“Transforming companies from traditional operations into scalable innovation-driven ventures.”",
      services_title: "Capabilities",
      services_lead:
        "End-to-end stack for intelligence, platforms, automation, and venture creation.",
      s1_t: "Digital Transformation",
      s1_d:
        "Operating models, platforms, and change programs engineered for measurable outcomes.",
      s2_t: "ERP / CRM Systems",
      s2_d:
        "Unified data, workflows, and customer intelligence across the enterprise stack.",
      s3_t: "Business Intelligence",
      s3_d:
        "Decision-grade analytics, KPI systems, and executive-ready insight layers.",
      s4_t: "Data Analytics",
      s4_d:
        "Pipelines, warehouses, and visualization that turn noise into narrative.",
      s5_t: "AI Solutions",
      s5_d:
        "Applied ML, copilots, and intelligent automation grounded in your domain.",
      s6_t: "Automation Systems",
      s6_d:
        "Process orchestration and RPA where humans focus on judgment, machines on throughput.",
      s7_t: "Venture Building",
      s7_d:
        "Corporate startups from discovery to spin-out — venture studio rigor, enterprise assets.",
      s8_t: "Startup Consulting",
      s8_d:
        "Product-market fit, GTM, and funding narratives for intrapreneurial teams.",
      s9_t: "Corporate Innovation",
      s9_d:
        "Innovation systems, portfolios, and governance that compound learning.",
      venture_title: "Corporate Venture Building",
      venture_lead:
        "A disciplined journey from signal to scale — designed for enterprise constraints and startup speed.",
      v1_t: "Discover",
      v1_d:
        "Market scans, internal audits, and opportunity mapping aligned to strategic bets.",
      v2_t: "Design",
      v2_d:
        "Business model, architecture, and venture thesis — prototype the future cheaply.",
      v3_t: "Build",
      v3_d:
        "Product squads, data foundations, and integrations with core systems.",
      v4_t: "Launch",
      v4_d:
        "Controlled rollout, pilots, and feedback loops with executive sponsorship.",
      v5_t: "Scale",
      v5_d:
        "Growth engines, funding pathways, and optional spin-out structures.",
      why_title: "Why ETHAR",
      why_lead:
        "We are built for leaders who want velocity without chaos — and depth without bureaucracy.",
      w1_t: "Business + Technology",
      w1_d:
        "One team speaks KPIs and Kubernetes — strategy and delivery never drift apart.",
      w2_t: "Venture partner, not vendor",
      w2_d: "We co-own outcomes with you — not ticket throughput.",
      w3_t: "Deep problem solving",
      w3_d:
        "Operating models, data truth, and incentives — fixed at the root.",
      w4_t: "Data-driven decisions",
      w4_d:
        "Every initiative ships with measurable hypotheses and live dashboards.",
      w5_t: "Scalable innovation",
      w5_d:
        "Systems that compound: platforms, ventures, and culture — not one-off projects.",
      stat_projects: "Projects",
      stat_startups: "Startups",
      stat_clients: "Clients",
      stat_growth: "Growth YoY",
      cases_title: "Case studies",
      cases_lead:
        "Illustrative outcomes — representative of how we operate alongside ambitious enterprises.",
      case1_t: "Unified ERP Transformation",
      case1_d:
        "Consolidated finance and supply onto one cloud core — 34% faster close, single source of truth.",
      case_more: "View narrative",
      case2_t: "Executive AI Command Center",
      case2_d:
        "Real-time KPI mesh + NL queries for leadership — decisions in minutes, not weeks.",
      case3_t: "Spin-out from a Fortune 500",
      case3_d:
        "0→1 B2B SaaS incubated inside the group — independent brand, shared infrastructure.",
      team_title: "Leadership",
      team_lead:
        "Operators, builders, and strategists — one partnership bench.",
      role_ceo: "Chief Executive Officer",
      bio_ceo: "Venture portfolios & enterprise transformation.",
      role_strat: "Business Strategist",
      bio_strat: "Growth models & strategic bets.",
      role_data: "Lead Data Analyst",
      bio_data: "Measurement architecture & insight design.",
      role_eng: "Principal Software Engineer",
      bio_eng: "Platforms, integrations, and reliability.",
      role_innov: "Innovation Consultant",
      bio_innov: "Innovation systems & venture design.",
      contact_title: "Let’s architect what’s next",
      contact_lead:
        "Tell us about your mandate — we respond within two business days.",
      form_name: "Full name",
      form_email: "Work email",
      form_company: "Company",
      form_message: "How can we help?",
      form_submit: "Send message",
      form_success: "Thank you — we’ll be in touch shortly.",
      map_label: "Global HQ — map integration placeholder",
      footer_tag: "Next-generation innovation company.",
      domain_suggestions: "Premium domain ideas",
      footer_copy: "© 2026 ETHAR. All rights reserved.",
      typing_lines: [
        "Venture building × Enterprise transformation × Applied AI",
        "From legacy operations to innovation-driven ventures",
        "McKinsey-grade clarity — startup-grade velocity",
      ],
    },
    ar: {
      hero_eyebrow: "شريك استراتيجي للابتكار",
      hero_tagline: "نبني مستقبل ابتكار الأعمال",
      hero_desc:
        "شريك تقني + منشئ مشاريع + استشارات — نحوّل العمليات التقليدية إلى مشاريع مبتكرة قابلة للنمو.",
      cta_start: "ابدأ محادثة",
      cta_process: "اكتشف منهجيتنا",
      scroll: "مرّر",
      about_title: "من نحن",
      about_lead:
        "إيثار ليست شركة برمجيات تقليدية. ندمج ذكاء الأعمال وبناء المشاريع والتحول الرقمي في نظام واحد لتطور المؤسسة.",
      about_c1_t: "حمض نووي هجين",
      about_c1_d:
        "ندمج استراتيجية مجلس الإدارة مع سرعة المنتج — عمق الاستشارات يلتقي بتنفيذ الشركات الناشئة.",
      about_c2_t: "عمليات عميقة",
      about_c2_d:
        "نعالج الجذور في العمليات والبيانات والحوكمة — لا الأعراض السطحية.",
      about_c3_t: "عقلية المشاريع",
      about_c3_d:
        "من ERP إلى الذكاء الاصطناعي إلى مشاريع جديدة — نبني ما يتوسع داخل المؤسسة وخارجها.",
      about_quote:
        "«تحويل الشركات من العمليات التقليدية إلى مشاريع مبتكرة قابلة للتوسع»",
      services_title: "قدراتنا",
      services_lead:
        "مجموعة متكاملة للذكاء والمنصات والأتمتة وإنشاء المشاريع.",
      s1_t: "التحول الرقمي",
      s1_d:
        "نماذج تشغيل ومنصات وبرامج تغيير مصممة لنتائج قابلة للقياس.",
      s2_t: "أنظمة ERP / CRM",
      s2_d:
        "بيانات موحّدة وسير عمل وذكاء عملاء عبر المكدس المؤسسي.",
      s3_t: "ذكاء الأعمال",
      s3_d:
        "تحليلات قرارية وأنظمة مؤشرات وطبقات رؤى للقيادة.",
      s4_t: "تحليلات البيانات",
      s4_d:
        "خطوط أنابيب ومستودعات وتصور يحوّل الضجيج إلى قصة.",
      s5_t: "حلول الذكاء الاصطناعي",
      s5_d:
        "تعلم آلي تطبيقي ومساعدين ذكين وأتمتة ذكية ضمن مجالكم.",
      s6_t: "أنظمة الأتمتة",
      s6_d:
        "تنسيق العمليات والأتمتة حيث يركز البشر على الحكم والآلات على الإنتاجية.",
      s7_t: "بناء المشاريع",
      s7_d:
        "شركات ناشئة داخل المؤسسة من الاكتشاف إلى الاستقلال — بصرامة الاستوديو ومع أصول المؤسسة.",
      s8_t: "استشارات الشركات الناشئة",
      s8_d:
        "ملاءمة المنتج للسوق والذهاب للسوق وسرد التمويل للفرق الداخلية.",
      s9_t: "الابتكار المؤسسي",
      s9_d:
        "أنظمة ابتكار وحوكمة وتعلّم مركّب.",
      venture_title: "بناء المشاريع المؤسسية",
      venture_lead:
        "رحلة منضبطة من الإشارة إلى النمو — مصممة لقيود المؤسسة وسرعة الشركة الناشئة.",
      v1_t: "اكتشاف",
      v1_d:
        "مسح السوق وتدقيق داخلي وخرائط فرص متوافقة مع الرهانات الاستراتيجية.",
      v2_t: "تصميم",
      v2_d:
        "نموذج الأعمال والهيكلة وأطروحة المشروع — ننمذج المستقبل بتكلفة منخفضة.",
      v3_t: "بناء",
      v3_d:
        "فرق منتج وأسس بيانات وتكامل مع الأنظمة الأساسية.",
      v4_t: "إطلاق",
      v4_d:
        "طرح منضبط وتجارب وحلقات تغذية راجعة مع رعاية تنفيذية.",
      v5_t: "توسّع",
      v5_d:
        "محركات نمو ومسارات تمويل وهياكل استقلال اختيارية.",
      why_title: "لماذا إيثار",
      why_lead:
        "نُبنى لقادة يريدون السرعة دون فوضى — والعمق دون بيروقراطية.",
      w1_t: "أعمال + تقنية",
      w1_d:
        "فريق واحد يتحدث مؤشرات الأداء وكوبرنيتيس — الاستراتيجية والتنفيذ لا ينفصلان.",
      w2_t: "شريك مشاريع لا مورّد",
      w2_d: "نشارككم النتائج — لا عدد التذاكر.",
      w3_t: "حلول عميقة",
      w3_d:
        "نماذج تشغيل وحقيقة بيانات وحوافز — عند الجذر.",
      w4_t: "قرارات مبنية على البيانات",
      w4_d:
        "كل مبادرة تطلق بفرضيات قابلة للقياس ولوحات مباشرة.",
      w5_t: "ابتكار قابل للتوسع",
      w5_d:
        "أنظمة تراكمية: منصات ومشاريع وثقافة — ليست مشاريع لمرة واحدة.",
      stat_projects: "مشاريع",
      stat_startups: "شركات ناشئة",
      stat_clients: "عملاء",
      stat_growth: "نمو سنوي",
      cases_title: "دراسات حالة",
      cases_lead:
        "نتائج توضيحية — تمثل كيف نعمل مع المؤسسات الطموحة.",
      case1_t: "تحول ERP موحّد",
      case1_d:
        "دمج المالية والتوريد على نواة سحابية واحدة — إغلاق أسرع بـ 34% ومصدر حقيقة واحد.",
      case_more: "عرض السرد",
      case2_t: "مركز قيادة بالذكاء الاصطناعي",
      case2_d:
        "شبكة مؤشرات لحظية واستعلامات طبيعية للقيادة — قرارات في دقائق لا أسابيع.",
      case3_t: "انفصال من شركة فورتشن 500",
      case3_d:
        "SaaS B2B من الصفر داخل المجموعة — علامة مستقلة وبنية مشتركة.",
      team_title: "القيادة",
      team_lead:
        "مشغّلون وبناة واستراتيجيون — مقعد شراكة واحد.",
      role_ceo: "الرئيس التنفيذي",
      bio_ceo: "محافظ مشاريع وتحول مؤسسي.",
      role_strat: "استراتيجية أعمال",
      bio_strat: "نماذج نمو ورهانات استراتيجية.",
      role_data: "محلل بيانات رئيسي",
      bio_data: "هندسة القياس وتصميم الرؤى.",
      role_eng: "مهندسة برمجيات رئيسية",
      bio_eng: "منصات وتكامل وموثوقية.",
      role_innov: "استشاري ابتكار",
      bio_innov: "أنظمة ابتكار وتصميم مشاريع.",
      contact_title: "لنصمّم ما هو قادم",
      contact_lead:
        "صف لنا تكليفكم — نرد خلال يومي عمل.",
      form_name: "الاسم الكامل",
      form_email: "البريد المهني",
      form_company: "الشركة",
      form_message: "كيف يمكننا المساعدة؟",
      form_submit: "إرسال الرسالة",
      form_success: "شكرًا لكم — سنتواصل قريبًا.",
      map_label: "المقر العالمي — placeholder للخريطة",
      footer_tag: "شركة ابتكار للجيل القادم.",
      domain_suggestions: "أفكار نطاقات مميزة",
      footer_copy: "© 2026 إيثار ETHAR. جميع الحقوق محفوظة.",
      typing_lines: [
        "بناء المشاريع × التحول المؤسسي × الذكاء الاصطناعي التطبيقي",
        "من العمليات التراثية إلى المشاريع المبتكرة",
        "وضوح مستشار عالمي — سرعة شركة ناشئة",
      ],
    },
  };

  let currentLang = localStorage.getItem("ethar-lang") || "en";

  function applyLang(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    localStorage.setItem("ethar-lang", currentLang);
    document.documentElement.lang = currentLang === "ar" ? "ar" : "en";
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    const dict = STRINGS[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
    });

    /* Refresh typing animation with new lines */
    if (typeof window.__restartTyping === "function") {
      window.__restartTyping();
    }
  }

  /* ---------- Loader ---------- */
  function initLoader() {
    const loader = document.getElementById("page-loader");
    const body = document.body;
    body.classList.add("is-loading");

    window.addEventListener("load", function () {
      setTimeout(function () {
        if (loader) loader.classList.add("is-hidden");
        body.classList.remove("is-loading");
      }, 1100);
    });
  }

  /* ---------- Scroll progress & header ---------- */
  function initScrollUi() {
    const fill = document.querySelector(".scroll-progress__fill");
    const bar = document.querySelector(".scroll-progress");
    const header = document.querySelector(".header");
    const backTop = document.getElementById("back-top");

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      if (fill) fill.style.width = pct + "%";
      if (bar) bar.setAttribute("aria-valuenow", String(pct));

      if (header) header.classList.toggle("is-scrolled", scrollTop > 40);
      if (backTop) backTop.classList.toggle("is-visible", scrollTop > 480);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    const toggle = document.querySelector(".nav__toggle");
    const menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      const open = !toggle.classList.contains("is-open");
      toggle.classList.toggle("is-open", open);
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });

    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.classList.remove("is-open");
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Hero particles (canvas, HiDPI-safe) ---------- */
  function initHeroParticles() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles = [];
    const COUNT = 50;

    function Particle() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.a = Math.random() * 0.5 + 0.15;
    }

    Particle.prototype.step = function () {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    };

    Particle.prototype.draw = function () {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(174, 183, 132, " + this.a + ")";
      ctx.fill();
    };

    function resize() {
      dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initParts() {
      particles = [];
      for (let i = 0; i < COUNT; i++) particles.push(new Particle());
    }

    let loopStarted = false;

    function loop() {
      if (w < 32 || h < 32) {
        requestAnimationFrame(loop);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.step();
        p.draw();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.strokeStyle = "rgba(95, 149, 152, " + (0.12 * (1 - d / 100)) + ")";
            ctx.lineWidth = 0.55;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(loop);
    }

    function kick() {
      resize();
      if (w < 48 || h < 48) {
        requestAnimationFrame(kick);
        return;
      }
      initParts();
      if (!loopStarted) {
        loopStarted = true;
        loop();
      }
    }

    kick();
    window.addEventListener(
      "resize",
      function () {
        resize();
        if (w >= 48 && h >= 48) initParts();
      },
      { passive: true }
    );
  }

  /* ---------- Typing effect ---------- */
  function initTyping() {
    const el = document.getElementById("typing-text");
    if (!el) return;

    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let tid = null;

    function tick() {
      const lines = STRINGS[currentLang].typing_lines;
      const line = lines[lineIndex % lines.length];

      if (!deleting) {
        charIndex++;
        el.textContent = line.slice(0, charIndex);
        if (charIndex >= line.length) {
          deleting = true;
          tid = setTimeout(tick, 2200);
          return;
        }
      } else {
        charIndex--;
        el.textContent = line.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          lineIndex++;
          tid = setTimeout(tick, 400);
          return;
        }
      }

      const delay = deleting ? 28 : 42;
      tid = setTimeout(tick, delay);
    }

    window.__restartTyping = function () {
      if (tid) clearTimeout(tid);
      lineIndex = 0;
      charIndex = 0;
      deleting = false;
      el.textContent = "";
      tick();
    };

    tick();
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Animated counters ---------- */
  function initCounters() {
    const stats = document.querySelector(".stats");
    if (!stats) return;

    const items = stats.querySelectorAll(".stats__value");
    let started = false;

    function animateValue(el, target, suffix) {
      const duration = 1800;
      const start = performance.now();
      const from = 0;

      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(from + (target - from) * eased);
        el.textContent = val + (suffix || "");
        if (t < 1) requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || started) return;
          started = true;
          items.forEach(function (el) {
            const target = parseInt(el.getAttribute("data-target"), 10);
            const suffix = el.getAttribute("data-suffix") || "";
            if (!isNaN(target)) animateValue(el, target, suffix);
          });
        });
      },
      { threshold: 0.35 }
    );

    io.observe(stats);
  }

  /* ---------- Cursor glow ---------- */
  function initCursor() {
    const glow = document.getElementById("cursor-glow");
    if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    glow.classList.add("is-active");

    let mx = 0;
    let my = 0;
    let lx = 0;
    let ly = 0;

    window.addEventListener(
      "mousemove",
      function (e) {
        mx = e.clientX;
        my = e.clientY;
      },
      { passive: true }
    );

    function smooth() {
      lx += (mx - lx) * 0.08;
      ly += (my - ly) * 0.08;
      glow.style.transform = "translate(" + lx + "px, " + ly + "px)";
      requestAnimationFrame(smooth);
    }

    smooth();

    /* subtle parallax on hero content */
    const heroContent = document.querySelector(".hero__content");
    window.addEventListener(
      "mousemove",
      function (e) {
        if (!heroContent) return;
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        heroContent.style.transform =
          "translate(" + dx * 8 + "px, " + dy * 6 + "px)";
      },
      { passive: true }
    );
  }

  /* ---------- Form ---------- */
  function initForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameIn = document.getElementById("name");
    const emailIn = document.getElementById("email");
    const msgIn = document.getElementById("message");
    const errName = document.getElementById("err-name");
    const errEmail = document.getElementById("err-email");
    const errMsg = document.getElementById("err-message");
    const success = document.getElementById("form-success");

    function validate() {
      let ok = true;
      errName.textContent = "";
      errEmail.textContent = "";
      errMsg.textContent = "";

      if (!nameIn.value.trim() || nameIn.value.trim().length < 2) {
        errName.textContent = currentLang === "ar" ? "يرجى إدخال اسم صالح" : "Please enter a valid name";
        ok = false;
      }

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(emailIn.value.trim())) {
        errEmail.textContent = currentLang === "ar" ? "بريد غير صالح" : "Invalid email address";
        ok = false;
      }

      if (!msgIn.value.trim() || msgIn.value.trim().length < 10) {
        errMsg.textContent =
          currentLang === "ar" ? "الرسالة قصيرة جدًا (10 أحرف على الأقل)" : "Message too short (min 10 characters)";
        ok = false;
      }

      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      success.hidden = true;
      if (!validate()) return;
      success.hidden = false;
      form.reset();
    });
  }

  /* ---------- Case study buttons ---------- */
  function initCaseButtons() {
    document.querySelectorAll(".case-card__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const card = btn.closest(".case-card");
        const title = card ? card.querySelector("h3") : null;
        const t = title ? title.textContent : "Case";
        if (currentLang === "ar") {
          alert("دراسة الحالة: " + t + " — تواصل معنا للحصول على التفاصيل الكاملة.");
        } else {
          alert("Case narrative: " + t + " — contact us for the full breakdown.");
        }
      });
    });
  }

  /* ---------- Lang toggle ---------- */
  function initLang() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
    applyLang(currentLang);
  }

  /* ---------- Boot ---------- */
  function boot() {
    initLoader();
    initScrollUi();
    initNav();
    initHeroParticles();
    initTyping();
    initReveal();
    initCounters();
    initCursor();
    initForm();
    initCaseButtons();
    initLang();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
