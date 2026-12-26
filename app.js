(function () {
  "use strict";

  const CATEGORY_NAMES = {
    info: "Інформація та підтримка",
    family: "Сім’ї та діти",
    care: "Догляд і проживання",
    crisis: "Криза та адаптація"
  };

  const SERVICES = [
    {
      n: 1, c: "info", t: "Інформування",
      d: "Інформація про соціальний захист, надавачів послуг, умови отримання, тарифи, медичну, правову, адміністративну та іншу допомогу.",
      w: "вразливі групи; особи/сім’ї у складних життєвих обставинах.",
      p: "вдома/за місцем перебування, у приміщенні надавача, онлайн, телефоном.",
      s: "одноразово або екстрено."
    },
    {
      n: 2, c: "info", t: "Консультування",
      d: "Допомога в аналізі життєвої ситуації, визначенні проблем і шляхів їх вирішення, складанні плану виходу зі складної ситуації; психологічне консультування; інформація про соціально безпечну поведінку.",
      w: "особи/сім’ї у складних життєвих обставинах.",
      p: "вдома, у приміщенні надавача, онлайн/телефоном.",
      s: "одноразово, тимчасово або екстрено."
    },
    {
      n: 3, c: "info", t: "Посередництво",
      d: "Допомога у врегулюванні конфліктів і встановленні контактів з іншими сторонами для вирішення питань життєдіяльності або примирення.",
      w: "особи/сім’ї у складних життєвих обставинах.",
      p: "у приміщенні надавача або за погодженим місцем.",
      s: "тимчасово."
    },
    {
      n: 4, c: "info", t: "Представництво інтересів",
      d: "Переговори від імені отримувача за його дорученням, допомога з документами, реєстрацією місця проживання, пошуком рідних, доступом до ресурсів і послуг, технічними засобами реабілітації.",
      w: "особи/сім’ї у складних життєвих обставинах.",
      p: "у приміщенні надавача або за місцем перебування отримувача.",
      s: "одноразово або тимчасово."
    },
    {
      n: 5, c: "info", t: "Соціальна профілактика",
      d: "Навчання й просвіта, лекції, бесіди, акції, інформаційні матеріали, простір безпеки та розвитку, консультування, інформування про здоровий спосіб життя, профілактику хвороб, протиправної поведінки, дискримінації та толерантне ставлення до вразливих груп.",
      w: "вразливі групи; особи/сім’ї у складних життєвих обставинах.",
      p: "у приміщенні надавача, за місцем перебування, онлайн/телефоном.",
      s: "одноразово або тимчасово."
    },
    {
      n: 6, c: "info", t: "Медіація",
      d: "Позасудова добровільна конфіденційна процедура за участі медіатора для попередження або врегулювання конфлікту/спору шляхом переговорів.",
      w: "вразливі групи; особи/сім’ї у складних життєвих обставинах.",
      p: "у приміщенні надавача або за погодженим місцем.",
      s: "тимчасово."
    },
    {
      n: 7, c: "info", t: "Переклад жестовою мовою",
      d: "Переклад жестовою та словесною мовою під час відвідування адміністративних органів, соціальних, медичних, освітніх та інших установ, купівлі товарів, робіт і послуг.",
      w: "особи з порушеннями слуху та мовлення.",
      p: "за місцем перебування, проживання та в приміщенні надавача.",
      s: "тимчасово або постійно."
    },
    {
      n: 8, c: "family", t: "Соціальний супровід сімей/осіб у складних життєвих обставинах",
      d: "Консультування, регулярні зустрічі/відвідування, моніторинг завдань, розвиток соціальних навичок, навичок виховання дітей і управління домогосподарством, психологічна підтримка.",
      w: "сім’ї у складних життєвих обставинах.",
      p: "вдома, у приміщенні надавача, за місцем перебування.",
      s: "тимчасово."
    },
    {
      n: 9, c: "family", t: "Соціальний супровід сімей, у яких виховуються діти-сироти і діти, позбавлені батьківського піклування",
      d: "Підтримка клімату в сім’ї, адаптація дитини, умови для розвитку й виховання, захист прав дитини, навчання, родинні зв’язки, підготовка до самостійного життя.",
      w: "сім’ї, у яких виховуються діти-сироти та діти, позбавлені батьківського піклування.",
      p: "вдома, у приміщенні надавача, за місцем перебування.",
      s: "постійно або тимчасово."
    },
    {
      n: 10, c: "family", t: "Догляд та виховання дітей в умовах, наближених до сімейних",
      d: "Проживання, харчування, одяг, взуття, інвентар, дозвілля, навички самообслуговування, виховання, розвиток здібностей, сприяння освітнім, медичним, реабілітаційним і соціальним послугам.",
      w: "діти-сироти та діти, позбавлені батьківського піклування; діти й молодь з інвалідністю; діти, щодо батьків яких ще не прийнято рішення про позбавлення батьківських прав.",
      p: "стаціонарно в приміщенні надавача.",
      s: "постійно або тимчасово."
    },
    {
      n: 11, c: "family", t: "Супровід під час інклюзивного навчання",
      d: "Допомога в пересуванні, самообслуговуванні, комунікації, харчуванні, орієнтації у просторі та безпеці дітей у закладах дошкільної й загальної середньої освіти.",
      w: "діти з особливими освітніми потребами, зокрема діти з інвалідністю.",
      p: "за місцем перебування дитини, зокрема в закладі освіти.",
      s: "тимчасово або постійно."
    },
    {
      n: 12, c: "care", t: "Підтримане проживання осіб похилого віку та осіб з інвалідністю",
      d: "Проживання, консультування, навички самообслуговування, розпорядок дня, медичний патронаж, допомога в господарстві, представництво інтересів, взаємодія зі службами.",
      w: "громадяни похилого віку; особи з інвалідністю.",
      p: "вдома/за місцем перебування або стаціонарно.",
      s: "постійно або тимчасово."
    },
    {
      n: 13, c: "care", t: "Догляд вдома",
      d: "Самообслуговування, гігієна, годування, пересування, господарство, продукти, ліки, приготування їжі, прибирання, комунальні платежі, прання, дрібний ремонт одягу, виклик лікаря/служб, технічні засоби реабілітації, психологічна підтримка, інформування, представництво інтересів.",
      w: "особи похилого віку; діти й особи з інвалідністю; особи з тяжкими захворюваннями; особи з психічними та поведінковими порушеннями.",
      p: "за місцем проживання/перебування.",
      s: "постійно або тимчасово."
    },
    {
      n: 14, c: "care", t: "Денний догляд",
      d: "Денне перебування, харчування, самообслуговування, гігієна, прийом ліків, годування, спостереження за здоров’ям, реабілітаційні послуги, навички самообслуговування, психологічна підтримка, соціально-трудова адаптація, денна зайнятість.",
      w: "особи похилого віку; особи з інвалідністю; особи з тяжкими захворюваннями; особи з психічними та поведінковими порушеннями.",
      p: "напівстаціонарно в приміщенні надавача.",
      s: "постійно або тимчасово."
    },
    {
      n: 15, c: "care", t: "Надання притулку",
      d: "Ліжко-місце, комунально-побутові послуги, інвентар, одяг, взуття, харчування, умови для гігієни, збереження речей, взаємодія з іншими службами.",
      w: "бездомні особи; постраждалі від домашнього насильства; люди/сім’ї, які втратили житло через пожежу, стихійне лихо, катастрофу, бойові дії, терористичний акт, окупацію чи збройний конфлікт.",
      p: "стаціонарно в приміщенні надавача.",
      s: "постійно, тимчасово, одноразово або екстрено."
    },
    {
      n: 16, c: "care", t: "Натуральна допомога",
      d: "Продукти, засоби гігієни й догляду, одяг, взуття, предмети першої необхідності, харчування, паливо, пошиття/ремонт одягу та взуття, перукарські послуги, прання, ремонтні роботи, обробіток ділянки, косіння трави, дрова, прибирання.",
      w: "малозабезпечені особи; громадяни похилого віку; особи з інвалідністю; люди з тяжкими/невиліковними хворобами або потребою паліативної допомоги; постраждалі від пожежі, лиха, катастрофи, бойових дій тощо; бездомні особи; особи після відбування покарання; біженці/шукачі притулку.",
      p: "вдома/за місцем перебування або поза приміщенням надавача.",
      s: "тимчасово, постійно або одноразово."
    },
    {
      n: 17, c: "care", t: "Фізичний супровід осіб з інвалідністю",
      d: "Допомога при переміщенні у громадських місцях і транспорті, відвідуванні органів влади, установ, закладів освіти, медичних, соціальних і реабілітаційних послуг, купівлі товарів і послуг, заповненні бланків, написанні заяв, читанні інформації.",
      w: "особи з інвалідністю, зокрема з порушеннями зору, опорно-рухового апарату, інтелектуальними, психічними та поведінковими порушеннями.",
      p: "за місцем перебування та поза приміщенням надавача.",
      s: "тимчасово, постійно або одноразово."
    },
    {
      n: 18, c: "crisis", t: "Екстрене (кризове) втручання",
      d: "Перша психологічна допомога, консультування, інформування, представництво інтересів, допомога в отриманні правової, медичної допомоги, притулку тощо.",
      w: "постраждалі від домашнього насильства, торгівлі людьми, пожежі, стихійного лиха, катастрофи, бойових дій, терористичного акта, збройного конфлікту, окупації.",
      p: "за місцем проживання/перебування, у приміщенні надавача, поза ним.",
      s: "екстрено або одноразово."
    },
    {
      n: 19, c: "crisis", t: "Соціальна адаптація",
      d: "Соціальні навички, представництво інтересів, корекція психологічного стану, психологічна підтримка, посередництво, консультування, документи, працевлаштування, родинні зв’язки, клуби за інтересами й активного довголіття, денна зайнятість, групи самодопомоги.",
      w: "особи похилого віку; діти й дорослі з інвалідністю; люди з інтернатних закладів; учасники бойових дій; особи після відбування покарання.",
      p: "вдома, у приміщенні надавача, на робочому місці.",
      s: "постійно або тимчасово."
    },
    {
      n: 20, c: "crisis", t: "Соціальна інтеграція та реінтеграція",
      d: "Документи, реєстрація, житло, працевлаштування, психологічна підтримка, родинні зв’язки, групи самодопомоги, переклад, вивчення державної мови, зв’язки з національно-культурними організаціями.",
      w: "внутрішньо переміщені особи; постраждалі від торгівлі людьми; бездомні особи; біженці; шукачі притулку; національні меншини; люди з інтернатних закладів.",
      p: "у приміщенні надавача або за місцем проживання/перебування.",
      s: "тимчасово."
    }
  ];

  // Utility toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  // Accessibility font-size toggle
  const sizeToggle = document.getElementById("text-size-toggle");
  function applyLargeText(on) {
    document.documentElement.classList.toggle("large-text", on);
    if (sizeToggle) sizeToggle.setAttribute("aria-pressed", String(on));
  }
  try {
    applyLargeText(localStorage.getItem("tc-large-text") === "1");
  } catch (e) {}
  if (sizeToggle) {
    sizeToggle.addEventListener("click", () => {
      const next = !document.documentElement.classList.contains("large-text");
      applyLargeText(next);
      try { localStorage.setItem("tc-large-text", next ? "1" : "0"); } catch (e) {}
      showToast(next ? "Увімкнено збільшений шрифт" : "Повернуто стандартний шрифт");
    });
  }

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav link on scroll
  const navLinks = Array.from(document.querySelectorAll("#site-nav a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Render Services Catalog
  const searchInput = document.getElementById("service-search");
  const countEl = document.getElementById("service-count");
  const listEl = document.getElementById("services-list");
  const filterBtns = Array.from(document.querySelectorAll("#service-filters .pill-btn"));
  let activeCategory = "all";

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderServices() {
    if (!listEl || !countEl) return;
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = SERVICES.filter((s) => {
      if (activeCategory !== "all" && s.c !== activeCategory) return false;
      if (!q) return true;
      return (s.t + " " + s.d + " " + s.w + " " + s.p + " " + s.s).toLowerCase().includes(q);
    });

    countEl.textContent = "Показано: " + filtered.length + " із " + SERVICES.length;

    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="empty-state">За вашим запитом послуг не знайдено. Спробуйте інше слово або оберіть «Усі (20)».</div>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (s) =>
          '<details class="service-item"' + (q ? " open" : "") + ">" +
          "<summary>" +
            '<span class="service-left">' +
              '<span class="service-num">' + s.n + "</span>" +
              "<span>" + escapeHtml(s.t) + "</span>" +
            "</span>" +
            '<span class="service-cat">' + escapeHtml(CATEGORY_NAMES[s.c]) + "</span>" +
          "</summary>" +
          '<div class="service-body">' +
            "<p>" + escapeHtml(s.d) + "</p>" +
            '<div class="service-meta">' +
              "<div><strong>Для кого</strong>" + escapeHtml(s.w) + "</div>" +
              "<div><strong>Де надається</strong>" + escapeHtml(s.p) + "</div>" +
              "<div><strong>Строк</strong>" + escapeHtml(s.s) + "</div>" +
            "</div>" +
          "</div>" +
          "</details>"
      )
      .join("");
  }

  if (searchInput) searchInput.addEventListener("input", renderServices);
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderServices();
    });
  });
  renderServices();

  // Copy IBAN
  const copyIbanBtn = document.getElementById("copy-iban-btn");
  const ibanEl = document.getElementById("iban-value");
  if (copyIbanBtn && ibanEl) {
    copyIbanBtn.addEventListener("click", async () => {
      const text = ibanEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast("IBAN скопійовано: " + text);
    });
  }

  // Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.classList.add("is-open");
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove("is-open");
  }

  document.querySelectorAll(".gallery-card").forEach((card) => {
    const open = () => openLightbox(card.dataset.full, card.dataset.caption);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Dynamic News Loader (news.json)
  const newsGrid = document.getElementById("news-grid");
  function isSafeUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) || /^assets\/[a-zA-Z0-9._\-\/]+$/.test(trimmed);
  }
  function renderNewsText(item) {
    const raw = String(item.text || "");
    const linkText = item.linkText ? String(item.linkText) : "";
    const linkUrl = item.linkUrl && /^https?:\/\//i.test(String(item.linkUrl).trim()) ? String(item.linkUrl).trim() : "";
    if (linkText && linkUrl && raw.includes(linkText)) {
      const idx = raw.indexOf(linkText);
      return (
        escapeHtml(raw.slice(0, idx)) +
        '<a href="' + escapeHtml(linkUrl) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(linkText) +
        "</a>" +
        escapeHtml(raw.slice(idx + linkText.length))
      );
    }
    return escapeHtml(raw);
  }
  function buildNewsCard(item) {
    const featured = Boolean(item.featured);
    const hasImg = isSafeUrl(item.image);
    const imgClass = item.imageContain ? ' class="is-contain"' : "";
    const dims =
      Number(item.width) > 0 && Number(item.height) > 0
        ? ' width="' + Number(item.width) + '" height="' + Number(item.height) + '"'
        : "";
    const mediaHtml = hasImg
      ? '<div class="news-media"><img' +
        imgClass +
        ' src="' + escapeHtml(item.image.trim()) + '"' +
        ' alt="' + escapeHtml(String(item.alt || item.title || "")) + '"' +
        dims +
        ' loading="lazy" /></div>'
      : "";

    let tagsHtml = "";
    const tags = item.tags ? escapeHtml(String(item.tags)) : "";
    const phone = item.phone ? String(item.phone).trim() : "";
    const phoneHref = phone ? phone.replace(/[^\d+]/g, "") : "";
    if (tags || phone) {
      let inner = tags;
      if (phone && phoneHref) {
        const tel = phoneHref.startsWith("+") ? phoneHref : "+38" + phoneHref;
        inner += (inner ? " · " : "") + '<a href="tel:' + escapeHtml(tel) + '">' + escapeHtml(phone) + "</a>";
      }
      tagsHtml = '<div class="news-tags">' + inner + "</div>";
    }

    const bodyHtml =
      '<span class="news-date">' + escapeHtml(String(item.date || "")) + "</span>" +
      "<h3>" + escapeHtml(String(item.title || "")) + "</h3>" +
      "<p>" + renderNewsText(item) + "</p>" +
      tagsHtml;

    if (featured) {
      return (
        '<article class="news-card news-card--featured">' +
        mediaHtml +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
        bodyHtml +
        "</div>" +
        "</article>"
      );
    }
    return '<article class="news-card">' + mediaHtml + bodyHtml + "</article>";
  }

  async function loadNews() {
    if (!newsGrid || !window.fetch) return;
    try {
      const res = await fetch("news.json?v=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return;
      const items = await res.json();
      if (!Array.isArray(items) || !items.length) return;
      newsGrid.innerHTML = items.map(buildNewsCard).join("");
    } catch (e) {
      // Keep static HTML fallback (e.g., when opened directly via file://)
    }
  }
  loadNews();

  // New Year 2027 gentle snowfall & toggle
  const snowToggle = document.getElementById("ny-snow-toggle");
  const snowLabel = document.getElementById("ny-snow-label");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function populateSnow(containerId, count, fallDist) {
    const host = document.getElementById(containerId);
    if (!host || host.childElementCount > 0) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "ny-flake";
      const size = (2.5 + Math.random() * 5).toFixed(1);
      const left = (Math.random() * 100).toFixed(2);
      const duration = (8 + Math.random() * 9).toFixed(2);
      const delay = (-Math.random() * 16).toFixed(2);
      const drift = (Math.random() * 24 - 12).toFixed(1);
      const opacity = (0.35 + Math.random() * 0.55).toFixed(2);
      flake.style.width = size + "px";
      flake.style.height = size + "px";
      flake.style.left = left + "%";
      flake.style.opacity = opacity;
      flake.style.animationDuration = duration + "s";
      flake.style.animationDelay = delay + "s";
      flake.style.setProperty("--ny-drift", drift + "px");
      flake.style.setProperty("--ny-fall-dist", fallDist + "px");
      frag.appendChild(flake);
    }
    host.appendChild(frag);
  }

  function applySnowState(on) {
    const active = on && !prefersReducedMotion;
    document.body.classList.toggle("ny-snow-off", !active);
    if (snowToggle) snowToggle.setAttribute("aria-pressed", String(active));
    if (snowLabel) snowLabel.textContent = active ? "Сніг" : "Без снігу";
  }

  if (document.body.classList.contains("ny-2027")) {
    let savedSnow = true;
    try {
      const raw = localStorage.getItem("tc-ny-snow");
      if (raw === "0") savedSnow = false;
    } catch (e) {}

    if (prefersReducedMotion) {
      applySnowState(false);
    } else {
      populateSnow("ny-snow-hero", 30, 620);
      populateSnow("ny-snow-footer", 16, 360);
      applySnowState(savedSnow);
    }

    if (snowToggle) {
      if (prefersReducedMotion) {
        snowToggle.hidden = true;
      } else {
        snowToggle.addEventListener("click", () => {
          const next = document.body.classList.contains("ny-snow-off");
          applySnowState(next);
          try {
            localStorage.setItem("tc-ny-snow", next ? "1" : "0");
          } catch (e) {}
          showToast(next ? "Новорічний сніг увімкнено" : "Анімацію снігу вимкнено");
        });
      }
    }
  }
})();
