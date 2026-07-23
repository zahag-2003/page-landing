/* ==========================================================================
   script.js — منطق الصفحة
   لا حاجة لتعديل هذا الملف عند تغيير عميل — كل المحتوى يُقرأ من config.js
   ========================================================================== */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  if (!CFG) { console.error("SITE_CONFIG غير موجود — تأكد من تحميل config.js قبل script.js"); return; }

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ------------------------------------------------------------------
     1) تطبيق الألوان والخطوط والـ SEO من config.js
     ------------------------------------------------------------------ */
  function applyTheme() {
    const root = document.documentElement.style;
    Object.entries(CFG.colors).forEach(([key, value]) => {
      const cssVar = "--color-" + key.replace(/([A-Z])/g, "-$1").toLowerCase();
      root.setProperty(cssVar, value);
    });
    root.setProperty("--font-display", CFG.fonts.display);
    root.setProperty("--font-body", CFG.fonts.body);

    const fontsLink = $("#google-fonts-link");
    if (fontsLink && CFG.fonts.googleFontsURL) fontsLink.href = CFG.fonts.googleFontsURL;

    document.documentElement.lang = CFG.meta.lang || "ar";
    document.documentElement.dir = CFG.meta.dir || "rtl";
    document.title = CFG.meta.pageTitle;

    setMeta('meta[name="description"]', "content", CFG.meta.description);
    setMeta('meta[name="keywords"]', "content", CFG.meta.keywords);
    setMeta('meta[name="author"]', "content", CFG.meta.author);
    setMeta('meta[name="theme-color"]', "content", CFG.meta.themeColor);
    setMeta('meta[property="og:title"]', "content", CFG.meta.pageTitle);
    setMeta('meta[property="og:description"]', "content", CFG.meta.description);
    setMeta('meta[property="og:image"]', "content", CFG.meta.ogImage);
    setMeta('meta[property="og:url"]', "content", CFG.meta.siteURL);
    const canonical = $('link[rel="canonical"]'); if (canonical) canonical.href = CFG.meta.siteURL;
    const favicon = $('link[rel="icon"]'); if (favicon && CFG.meta.favicon) favicon.href = CFG.meta.favicon;
  }
  function setMeta(sel, attr, val) { const el = $(sel); if (el && val) el.setAttribute(attr, val); }

  function icon(name, cls) {
    return `<svg class="icon ${cls || ""}"><use href="#icon-${name}"></use></svg>`;
  }

  /* ------------------------------------------------------------------
     2) الهيدر / الشعار
     ------------------------------------------------------------------ */
  function renderBrand(target, size) {
    if (CFG.brand.logoImage) {
      target.innerHTML = `<img src="${CFG.brand.logoImage}" alt="${CFG.brand.name}" style="height:${size || 38}px">`;
    } else {
      target.textContent = CFG.brand.logoText || CFG.brand.name;
    }
  }
  renderBrand($("#brand-logo"));
  renderBrand($("#footer-logo"), 34);

  /* ------------------------------------------------------------------
     3) HERO
     ------------------------------------------------------------------ */
  function renderHero() {
    $("#hero-eyebrow").textContent = CFG.hero.eyebrow;

    let title = CFG.hero.title;
    if (CFG.hero.highlight && title.includes(CFG.hero.highlight)) {
      title = title.replace(CFG.hero.highlight, `<span class="highlight">${CFG.hero.highlight}</span>`);
    }
    $("#hero-title").innerHTML = title;
    $("#hero-subtitle").textContent = CFG.hero.subtitle;

    $("#hero-actions").innerHTML = `
      <a href="${CFG.hero.primaryCTA.href}" class="btn btn-primary btn-lg" style="width:auto">${CFG.hero.primaryCTA.text} ${icon("arrow")}</a>
      <a href="${CFG.hero.secondaryCTA.href}" class="btn btn-secondary">${CFG.hero.secondaryCTA.text}</a>`;

    $("#hero-stats").innerHTML = CFG.hero.stats.map(s => `
      <div class="stat"><b>${s.number}</b><span>${s.label}</span></div>`).join("");

    $("#hero-visual").innerHTML = `
      <div class="visual-card">
        <img src="${CFG.hero.image}" alt="${CFG.brand.name}" loading="lazy" width="560" height="480">
      </div>
      <div class="float-badge">${icon("award")} شهادة معتمدة</div>`;
  }

  /* ------------------------------------------------------------------
     4) ABOUT
     ------------------------------------------------------------------ */
  function renderAbout() {
    $("#about-eyebrow").textContent = CFG.about.eyebrow;
    $("#about-title").textContent = CFG.about.title;
    $("#about-paragraphs").innerHTML = CFG.about.paragraphs.map(p => `<p>${p}</p>`).join("");
    $("#about-visual").innerHTML = `<img src="${CFG.about.image}" alt="${CFG.about.title}" loading="lazy" width="520" height="420">`;
  }

  /* ------------------------------------------------------------------
     5) BENEFITS
     ------------------------------------------------------------------ */
  function renderBenefits() {
    $("#benefits-eyebrow").textContent = CFG.benefits.eyebrow;
    $("#benefits-title").textContent = CFG.benefits.title;
    $("#benefits-grid").innerHTML = CFG.benefits.items.map(b => `
      <div class="benefit-card reveal">
        <div class="icon-wrap">${icon(b.icon)}</div>
        <h3>${b.title}</h3>
        <p>${b.text}</p>
      </div>`).join("");
  }

  /* ------------------------------------------------------------------
     6) COURSES — Learning Path
     ------------------------------------------------------------------ */
  function renderCourses() {
    $("#courses-eyebrow").textContent = CFG.courses.eyebrow;
    $("#courses-title").textContent = CFG.courses.title;
    const wrap = $("#learning-path");
    wrap.innerHTML = `<div class="path-progress" id="path-progress"></div>` + CFG.courses.items.map((c, i) => `
      <div class="path-step reveal" data-index="${i}">
        <div class="path-node">${String(i + 1).padStart(2, "0")}</div>
        <div class="path-card"><h3>${c.title}</h3><p>${c.text}</p></div>
      </div>`).join("");
  }

  /* ------------------------------------------------------------------
     7) INSTRUCTOR
     ------------------------------------------------------------------ */
  function renderInstructor() {
    $("#instructor-eyebrow").textContent = CFG.instructor.eyebrow;
    $("#instructor-name").textContent = CFG.instructor.name;
    $("#instructor-title").textContent = CFG.instructor.title;
    $("#instructor-bio").textContent = CFG.instructor.bio;
    $("#instructor-highlights").innerHTML = CFG.instructor.highlights.map(h => `<span>${h}</span>`).join("");
    $("#instructor-visual").innerHTML = `<img src="${CFG.instructor.image}" alt="${CFG.instructor.name}" loading="lazy" width="460" height="520">`;
  }

  /* ------------------------------------------------------------------
     8) TESTIMONIALS SLIDER
     ------------------------------------------------------------------ */
  function renderTestimonials() {
    $("#testimonials-eyebrow").textContent = CFG.testimonials.eyebrow;
    $("#testimonials-title").textContent = CFG.testimonials.title;

    const track = $("#testimonial-track");
    track.innerHTML = CFG.testimonials.items.map(t => `
      <div class="testimonial-card">
        ${icon("quote", "icon-quote")}
        <div class="testimonial-stars">${icon("star")}${icon("star")}${icon("star")}${icon("star")}${icon("star")}</div>
        <p>${t.text}</p>
        <div class="testimonial-person">
          <img src="${t.avatar}" alt="${t.name}" loading="lazy" width="46" height="46">
          <div><b>${t.name}</b><span>${t.role}</span></div>
        </div>
      </div>`).join("");

    const dotsWrap = $("#testimonial-dots");
    dotsWrap.innerHTML = CFG.testimonials.items.map((_, i) => `<button aria-label="عرض الرأي ${i + 1}" data-i="${i}"></button>`).join("");

    let current = 0;
    const dots = $$("button", dotsWrap);
    function goTo(i) {
      current = (i + CFG.testimonials.items.length) % CFG.testimonials.items.length;
      track.style.transform = `translateX(${current * 100}%)`; // RTL: يتحرك بنفس اتجاه القراءة
      dots.forEach((d, idx) => d.classList.toggle("active", idx === current));
    }
    $("#testimonial-prev").addEventListener("click", () => goTo(current - 1));
    $("#testimonial-next").addEventListener("click", () => goTo(current + 1));
    dots.forEach(d => d.addEventListener("click", () => goTo(Number(d.dataset.i))));
    goTo(0);

    // تبديل تلقائي كل 6 ثوانٍ، يتوقف عند تفاعل المستخدم
    let auto = setInterval(() => goTo(current + 1), 6000);
    const slider = $(".testimonial-slider");
    slider.addEventListener("mouseenter", () => clearInterval(auto));
    slider.addEventListener("mouseleave", () => { auto = setInterval(() => goTo(current + 1), 6000); });
  }

  /* ------------------------------------------------------------------
     9) FAQ ACCORDION
     ------------------------------------------------------------------ */
  function renderFAQ() {
    $("#faq-eyebrow").textContent = CFG.faq.eyebrow;
    $("#faq-title").textContent = CFG.faq.title;
    $("#faq-list").innerHTML = CFG.faq.items.map((f, i) => `
      <div class="faq-item reveal" data-i="${i}">
        <button class="faq-question" aria-expanded="false">
          <span>${f.q}</span>${icon("plus", "icon-plus")}
        </button>
        <div class="faq-answer"><p>${f.a}</p></div>
      </div>`).join("");

    $$(".faq-item").forEach(item => {
      const btn = $(".faq-question", item);
      const answer = $(".faq-answer", item);
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        $$(".faq-item.open").forEach(other => {
          other.classList.remove("open");
          $(".faq-answer", other).style.maxHeight = null;
          $(".faq-question", other).setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + 40 + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     10) REGISTRATION FORM
     ------------------------------------------------------------------ */
  function renderForm() {
    $("#form-eyebrow").textContent = CFG.form.eyebrow;
    $("#form-title").textContent = CFG.form.title;
    $("#form-subtitle").textContent = CFG.form.subtitle;
    $(".btn-text", $("#form-submit")).textContent = CFG.form.submitText;

    const stateSelect = $("#state");
    stateSelect.innerHTML = `<option value="" disabled selected>اختر الولاية / المدينة</option>` +
      CFG.form.states.map(s => `<option value="${s}">${s}</option>`).join("");

    const form = $("#register-form");
    const submitBtn = $("#form-submit");
    const status = $("#form-status");
    let isSubmitting = false;

    const validators = {
      firstName: v => v.trim().length >= 2 ? "" : "الاسم مطلوب (حرفان على الأقل)",
      lastName: v => v.trim().length >= 2 ? "" : "اللقب مطلوب (حرفان على الأقل)",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "بريد إلكتروني غير صحيح",
      phone: v => /^[0-9+\s-]{8,15}$/.test(v) ? "" : "رقم هاتف غير صحيح",
      state: v => v ? "" : "الرجاء اختيار الولاية"
    };

    function showFieldError(name, msg) {
      const field = form.elements[name];
      const errorEl = $(`[data-error-for="${name}"]`, form);
      if (field) field.classList.toggle("invalid", !!msg);
      if (errorEl) errorEl.textContent = msg;
    }

    function validateForm(data) {
      let valid = true;
      Object.entries(validators).forEach(([name, fn]) => {
        const msg = fn(data[name] || "");
        showFieldError(name, msg);
        if (msg) valid = false;
      });
      return valid;
    }

    // تحقق فوري أثناء الكتابة بعد أول محاولة إرسال
    let attempted = false;
    form.addEventListener("input", (e) => {
      if (!attempted || !validators[e.target.name]) return;
      showFieldError(e.target.name, validators[e.target.name](e.target.value));
    });

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (isSubmitting) return; // منع الإرسال المتكرر

      attempted = true;
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Honeypot: إذا تم تعبئته فهو على الأغلب بوت — نتجاهل الإرسال بصمت
      if (data.website) return;

      if (!validateForm(data)) {
        status.textContent = "الرجاء تصحيح الحقول المظللة.";
        status.className = "form-status error";
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
      $(".btn-text", submitBtn).textContent = CFG.form.submittingText;
      status.textContent = "";
      status.className = "form-status";

      try {
        if (!CFG.form.scriptURL || CFG.form.scriptURL.includes("REPLACE_WITH_YOUR_DEPLOYMENT_ID")) {
          throw new Error("scriptURL غير مضبوط");
        }

        // Google Apps Script Web Apps لا ترجع رؤوس CORS، لذلك نستخدم no-cors
        // (لا يمكننا قراءة الاستجابة، لكن الطلب يصل ويُنفذ فعليًا في الطرف الآخر)
        await fetch(CFG.form.scriptURL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ ...data, source: CFG.brand.name, submittedAt: new Date().toISOString() })
        });

        status.textContent = CFG.form.successMessage;
        status.className = "form-status success";
        form.reset();
      } catch (err) {
        console.error("Form submit error:", err);
        status.textContent = CFG.form.errorMessage;
        status.className = "form-status error";
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.classList.remove("is-loading");
        $(".btn-text", submitBtn).textContent = CFG.form.submitText;
      }
    });
  }

  /* ------------------------------------------------------------------
     11) FOOTER
     ------------------------------------------------------------------ */
  function renderFooter() {
    $("#footer-about").textContent = CFG.footer.about;
    $("#footer-social").innerHTML = CFG.footer.social.map(s => `
      <a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.icon}">${icon(s.icon)}</a>`).join("");
    $("#footer-contact-list").innerHTML = `
      <li>${icon("phone")}<a href="tel:${CFG.footer.phone.replace(/\s/g, "")}">${CFG.footer.phone}</a></li>
      <li>${icon("mail")}<a href="mailto:${CFG.footer.email}">${CFG.footer.email}</a></li>
      <li>${icon("pin")}<span>${CFG.footer.address}</span></li>`;
    $("#footer-copyright").textContent = CFG.footer.copyright.replace("{year}", new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     12) تفاعلات عامة: هيدر عند التمرير، قائمة الجوال، الزر العائم
     ------------------------------------------------------------------ */
  function initInteractions() {
    const header = $("#site-header");
    const scrollCTA = $("#scroll-cta");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
      scrollCTA.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });

    const navToggle = $("#nav-toggle");
    const mainNav = $("#main-nav");
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });
    $$("#main-nav a").forEach(a => a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }));
  }

  /* ------------------------------------------------------------------
     13) Scroll Reveal + تقدم مسار الدورة (Learning Path)
     ------------------------------------------------------------------ */
  function initScrollEffects() {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    $$(".reveal").forEach(el => revealObserver.observe(el));

    const steps = $$(".path-step");
    const progress = $("#path-progress");
    if (steps.length && progress) {
      const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
        const activeCount = $$(".path-step.active").length;
        progress.style.height = (activeCount / steps.length) * 100 + "%";
      }, { threshold: 0.5 });
      steps.forEach(s => stepObserver.observe(s));
    }
  }

  /* ------------------------------------------------------------------
     تشغيل كل شيء
     ------------------------------------------------------------------ */
  function init() {
    applyTheme();
    renderHero();
    renderAbout();
    renderBenefits();
    renderCourses();
    renderInstructor();
    renderTestimonials();
    renderFAQ();
    renderForm();
    renderFooter();
    initInteractions();
    initScrollEffects();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

