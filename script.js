/* ====== Content (edit here) ====== */
const PROFILE = {
  name: "Muhammad Nachnoer Novatron Fitra Arss",
  location: "Bogor, Indonesia",
  email: "novatronarss@gmail.com",
  phone: "+6281213705672",
  links: {
    linkedin: "https://www.linkedin.com/in/novatronarss95",
    // github: "https://github.com/your-handle",
    // portfolio: "https://your-domain.com"
  },
  keywords: [
    "Impact Evaluation", "Survey Research", "Rasch Modelling", "Difference-in-Differences",
    "IRT / PCM", "Dashboarding", "Mixed-method", "Sampling Design"
  ],
  typing: [
    "Impact Evaluation",
    "Survey Research",
    "Rasch Modelling",
    "Difference-in-Differences (DiD)",
    "IRT / Psychometrics",
    "Dashboards & Storytelling"
  ],
  experience: [
    {
      time: "Jul 2025 — Present",
      role: "Data Analyst",
      org: "Dentsu Indonesia",
      desc:
        "Conducts end-to-end data analysis within the Insight & Research team to support media strategy and advertising performance. Works with internal stakeholders to process and interpret audience research, campaign data, and media behavior using tools like R, Excel, and proprietary platforms (e.g., Asteroid Ray Morgan, Nielsen Arianna, YouGov, etc.). Delivers insights that guide client decisions, ensures data accuracy, and collaborates across departments to meet dynamic analytical needs",
      tags: ["Insight & Analysis", "TV Measurement", "MMM", "Customized Research"]
    },
    {
      time: "Apr 2024 — Jun 2025",
      role: "Data Analyst",
      org: "Australian Council for Educational Research (Indonesia)",
      desc:
        "Responsible for participating in data management and using R for analysis, visualization, and reliability assessment in quantitative research. Skilled in supporting proposal and report writing processes, contributing to literature reviews, and assisting in the development of assessment items and learning materials.",
      tags: ["R", "Excel", "Rasch", "DiD", "IRT"]
    },
    {
      time: "Jan 2024 — Jul 2024",
      role: "Assistant Lecturer - Statistical Optimisation Course",
      org: "IPB University",
      desc:
        "Collaborated with academic staff to deliver engaging, hands-on course materials and exercises that apply statistical methods to solve real-world optimization problems, enhancing students' understanding and proficiency in data analysis and problem-solving",
      tags: ["R", "Optimisation", "Teaching"]
    },
    {
      time: "Aug 2023 — Dec 2023",
      role: "Assistant Lecturer - Data Science Course",
      org: "IPB University",
      desc:
        "Focused on helping students apply machine learning concepts through hands-on practice and project-based learning using R. Experienced in guiding students with various data types, including web scraping. Committed to providing personalized support and fostering practical experience in data science.",
      tags: ["R", "Data Science", "Machine Learning","Web Scraping"]
    },
    {
      time: "Aug 2023 — Dec 2023",
      role: "Junior Research Intern",
      org: "Rapido Research",
      desc:
        "Conducted market research with a primary focus on the SME sector, involving the design of sampling strategies, data gathering via scraping and fieldwork, oversight of QC systems, data analysis, and reporting. Statistical methods utilized include Biplot Correspondence Analysis for creating brand position maps and Recency Frequency and Monetary (RFM) Analysis.",
      tags: ["Sampling", "Web Scraping", "Segmentation-CA Biplot", "RFM Analysis"]
    }
  ],
  projects: [
    {
      title: "Early Childhood Development Impact Evaluation (RAS 2.0)",
      client: "Tanoto Foundation",
      desc:
        "Impact evaluation of child development outcome and parenting quality in longitudinal study with DiD + linear mixed-effects + Rasch.",
      bullets: [
        "Applied Difference-in-Differences (DiD) within a longitudinal framework using linear mixed-effects models and Rasch Modelling to assess child development outcomes (CREDI) and parenting quality (HOME)",
        "Conducted subgroup analysis (e.g. rural–urban, delayed development, exposure level) and implemented anomaly detection algorithms to ensure data integrity",
        "Synthesised quantitative and qualitative findings into actionable insights to support national policy recommendations and programme scaling."
      ]
    },
    {
      title: "Needs Assessment & CPD Evaluation for English Teachers",
      client: "British Council Indonesia",
      desc:
        "Mapping the competency gap and evaluation of CPD/ToT with IRT (PCM) + cluster analysis + mixed-method.",
      bullets: [
        "Designed and analysed nationwide needs assessment using the Partial Credit Model (PCM) under IRT to map competency gaps across teacher segments",
"Developed sampling frameworks and conducted cluster analysis to identify access barriers and regional disparities in CPD needs",
"Used paired t-tests, structured interviews, and classroom observations to evaluate the effectiveness of CPD and ToT programmes, producing strategic recommendations for hybrid learning models and contextualised delivery"
      ]
    },
    {
      title: "Social-Emotional Skills (SES) Programme Evaluation",
      client: "Djarum Foundation",
      desc:
        "Mixed-method evaluation for measure the impact of SES implementation across primary and secondary schools.",
      bullets: [
      "Used R and Excel to conduct descriptive statistics, t-tests, and thematic coding of qualitative data from FGDs and classroom observations",
     "Identified implementation trends and gaps across intervention batches, supporting programme improvement through comparative analysis"
      ]
    }
  ],
  skills: [
    {
      title: "R (Advanced)",
      meta: "Pipeline + modelling",
      items: ["Data wrangling", "ggplot2 (custom)", "Regression", "Time series", "Bayesian", "R Markdown", "Shiny"]
    },
    {
      title: "Python",
      meta: "ML / NLP",
      items: ["Preprocessing", "Model evaluation", "YOLOv5x", "LDA", "IndoBERT / LSTM"]
    },
    {
      title: "BI & Visual",
      meta: "Stakeholder-ready",
      items: ["Power BI", "Tableau", "Clustering outputs", "Key driver analysis", "Text analytics"]
    },
    {
      title: "Survey & Automation",
      meta: "Ops + QA",
      items: ["KoboToolbox", "Sampling design", "Real-time monitoring", "R integrations", "Scheduled reporting"]
    },
    {
      title: "Methods",
      meta: "Stats core",
      items: ["Hypothesis testing", "Panel data", "Simulation / resampling", "Optimisation (Newton, etc.)"]
    },
    {
      title: "Impact & Psychometrics",
      meta: "Evaluation",
      items: ["IRT / PCM", "Rasch", "DiD", "Mixed-effects", "Cognitive diagnostic (DINA/GDINA)"]
    }
  ]
};

/* ====== Helpers ====== */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));

/* ====== Mobile nav ====== */
(function nav() {
  const burger = $("#burger");
  const mobile = $("#mobileNav");
  if (!burger || !mobile) return;

  const setOpen = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    mobile.classList.toggle("open", open);
    mobile.setAttribute("aria-hidden", String(!open));
  };

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  $$("#mobileNav a").forEach(a => {
    a.addEventListener("click", () => setOpen(false));
  });
})();

/* ====== Populate keywords ====== */
(function keywords() {
  const kw = $("#kw");
  if (!kw) return;
  kw.innerHTML = PROFILE.keywords.map(k => `<span class="chip">${k}</span>`).join("");
})();

/* ====== Experience timeline ====== */
(function timeline() {
  const wrap = $("#timeline");
  if (!wrap) return;

  wrap.innerHTML = PROFILE.experience.map((e) => `
    <article class="timeline__item reveal">
      <div class="timeline__meta">
        <div class="timeline__time">${e.time}</div>
        <h3 class="timeline__role">${e.role}</h3>
        <div class="timeline__org">${e.org}</div>
      </div>
      <div class="timeline__content">
        <p class="timeline__desc">${e.desc}</p>
        <div class="timeline__tags">
          ${e.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");
})();

/* ====== Projects ====== */
(function projects() {
  const grid = $("#projectsGrid");
  if (!grid) return;

  grid.innerHTML = PROFILE.projects.map(p => `
    <article class="card project reveal">
      <div class="project__top">
        <h3 class="project__title">${p.title}</h3>
        <span class="project__client">${p.client}</span>
      </div>
      <p class="project__desc">${p.desc}</p>
      <ul class="project__bullets">
        ${p.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    </article>
  `).join("");
})();

/* ====== Skills ====== */
(function skills() {
  const grid = $("#skillsGrid");
  if (!grid) return;

  grid.innerHTML = PROFILE.skills.map(s => `
    <article class="card skill reveal">
      <div class="skill__k">
        <h3 class="skill__title">${s.title}</h3>
        <span class="skill__meta">${s.meta}</span>
      </div>
      <div class="skill__items">
        ${s.items.map(i => `<span class="badge">${i}</span>`).join("")}
      </div>
    </article>
  `).join("");
})();

/* ====== Typing effect ====== */
(function typing() {
  const el = $("#type");
  if (!el) return;

  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (prefersReduced) {
    el.textContent = PROFILE.typing[0];
    return;
  }

  const words = PROFILE.typing;
  let wi = 0, ci = 0, deleting = false;

  function tick() {
    const word = words[wi];
    if (!deleting) {
      ci++;
      el.textContent = word.slice(0, ci);
      if (ci >= word.length) {
        deleting = true;
        setTimeout(tick, 900);
        return;
      }
    } else {
      ci--;
      el.textContent = word.slice(0, ci);
      if (ci <= 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 55);
  }
  tick();
})();

/* ====== Reveal on scroll ====== */
(function reveal() {
  const items = $$(".reveal");
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(ent => {
      if (ent.isIntersecting) ent.target.classList.add("is-visible");
    });
  }, { threshold: 0.12 });

  items.forEach(i => io.observe(i));
})();

/* ====== Active nav link + scroll progress ====== */
(function scrollUX() {
  const links = $$(".nav__links a");
  const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const bar = $("#scrollBar");

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, (y / Math.max(1, h)) * 100))}%`;

    let activeIdx = 0;
    sections.forEach((sec, i) => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 120) activeIdx = i;
    });

    links.forEach((a, i) => a.classList.toggle("active", i === activeIdx));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ====== Copy to clipboard ====== */
(function copy() {
  $$(".copy[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(text);
        const hint = btn.querySelector(".copy__hint");
        if (hint) {
          const prev = hint.textContent;
          hint.textContent = "Copied!";
          setTimeout(() => (hint.textContent = prev), 900);
        }
      } catch {
        // fallback
        window.prompt("Copy this:", text);
      }
    });
  });
})();

/* ====== Contact form → mailto draft ====== */
(function mailto() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const subject = encodeURIComponent(fd.get("subject") || "Hello");
    const message = encodeURIComponent(fd.get("message") || "");
    const to = PROFILE.email;

    window.location.href = `mailto:${to}?subject=${subject}&body=${message}`;
  });
})();

/* ====== Footer year ====== */
(function year() {
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());
})();

/* ====== Futuristic starfield canvas ====== */
(function starfield() {
  const canvas = $("#bg");
  if (!canvas) return;

  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const ctx = canvas.getContext("2d", { alpha: true });

  let w = 0, h = 0, dpr = 1;
  const stars = [];
  const STAR_COUNT = 140;

  function resize() {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    w = canvas.width = Math.floor(window.innerWidth * dpr);
    h = canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.35 + Math.random() * 0.95,
        r: 0.7 + Math.random() * 1.6,
        v: 0.12 + Math.random() * 0.48
      });
    }
  }

  let mx = 0, my = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // soft vignette
    const g = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, Math.max(w, h) * 0.7);
    g.addColorStop(0, "rgba(124,247,255,0.06)");
    g.addColorStop(0.55, "rgba(179,136,255,0.04)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(mx * 14 * dpr, my * 12 * dpr);

    for (const s of stars) {
      s.y += s.v * s.z * dpr * 1.4;
      if (s.y > h + 10) {
        s.y = -10;
        s.x = Math.random() * w;
      }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * s.z * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.10 + s.z * 0.20})`;
      ctx.fill();
    }
    ctx.restore();

    if (!prefersReduced) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();
  draw();
})();
