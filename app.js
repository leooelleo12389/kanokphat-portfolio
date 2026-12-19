const PROJECTS_DATA = [
  {
    id: "proj-ce50",
    title: "CE50 : Computer Engineering Information Portal",
    category: "Software & Web",
    period: "2024 – Present",
    role: "Front-End Developer",
    link: "https://github.com/BXNK4042/ce50_v2",
    skills: ["HTML", "CSS", "TypeScript", "UI/UX"],
    descriptionTh:
      "พัฒนาเว็บพอร์ทัลแบบ Self-Service เพื่อรวบรวมเอกสารวิชาการและข้อมูลหลักสูตรสำหรับนักศึกษาวิศวกรรมคอมพิวเตอร์ สจล. วิทยาเขตชุมพรฯ ออกแบบเมนูและหน้าจอ Responsive เพื่อการเข้าถึงข้อมูลที่สะดวก",
    descriptionEn:
      "Built a self-service academic portal centralizing curriculum docs and student resources for Computer Engineering students at KMITL Chumphon with responsive navigation and UI/UX.",
  },
  {
    id: "proj-tesa",
    title: "TESA Top Gun Rally 2026",
    category: "Automation & AI",
    period: "พ.ย. 2569 (Nov 2026)",
    role: "Python Developer · Team TGR-ID 31 (with Parintorn Kongthong)",
    link: "",
    skills: ["Python", "Automation", "Data Validation"],
    descriptionTh:
      "พัฒนา Python Agent อัตโนมัติสำหรับจำลองตลาดประมูลแบบ Real-time (Live Sealed-bid Market Simulation) ตรวจสอบชุดข้อมูลตามสูตรประเมินมูลค่า ตั้งค่าระบบ Rule-based Filtering, Calendar-based Stock Pacing และ Real-time RFQ ในรอบชิงชนะเลิศ 20 พ.ย. 2569 ระบบทำงานอัตโนมัติได้เสถียรโดยไม่ต้องแทรกแซง",
    descriptionEn:
      "Developed an automated Python Agent for Live Sealed-bid Market Simulation with formula-based data validation, rule-based filtering, calendar-based stock pacing, and real-time RFQ execution in the Nov 20, 2026 finals with zero manual intervention.",
  },
  {
    id: "proj-tctt",
    title: "Thailand Cyber Top Talent 2025",
    category: "Certificate",
    period: "2568 (2025)",
    role: "Qualifying Round Certificate (Senior Division)",
    link: "",
    certFile: "Part_2_Senior_Top_Talent_Page133.pdf",
    skills: ["Cybersecurity", "Problem Solving"],
    descriptionTh:
      "ผ่านรอบคัดเลือกและได้รับเกียรติบัตรการแข่งขันทักษะความมั่นคงปลอดภัยไซเบอร์ระดับประเทศ ประเภทอุดมศึกษา (Senior Division)",
    descriptionEn:
      "Passed the qualifying round and earned a national cybersecurity competition certificate in the university Senior Division.",
  },
];

const EXPERIENCE_DATA = [
  {
    role: "Production Line Operator (Assembly)",
    companyTh: "Toshiba Consumer Products (Thailand) Co., Ltd. · ปทุมธานี",
    companyEn: "Toshiba Consumer Products (Thailand) Co., Ltd. · Pathum Thani",
    periodTh: "เม.ย. 2569 – มิ.ย. 2569",
    periodEn: "Apr 2026 – Jun 2026",
    logoHtml: `<span class="company-logo logo-toshiba" aria-hidden="true">TOSHIBA</span>`,
    descTh:
      "ประกอบชิ้นส่วนและติดตั้งตามขั้นตอนมาตรฐาน (SOPs) อย่างเคร่งครัด และตรวจสอบคุณภาพการประกอบให้ได้ตามเป้าหมายรายวันและมาตรฐานความปลอดภัย",
    descEn:
      "Assembled components strictly following Standard Operating Procedures (SOPs) and performed quality checks to meet daily production targets and safety standards.",
  },
  {
    role: "Kitchen Crew (Cooking)",
    companyTh: "KFC (สาขาเซ็นทรัลแจ้งวัฒนะ) · นนทบุรี",
    companyEn: "KFC (Central Chaengwattana) · Nonthaburi",
    periodTh: "เม.ย. 2568 – มิ.ย. 2568",
    periodEn: "Apr 2025 – Jun 2025",
    logoHtml: `<span class="company-logo logo-kfc" aria-hidden="true">KFC</span>`,
    descTh:
      "จัดเตรียมและปรุงอาหารตามมาตรฐานความสะอาดและความปลอดภัย รักษาความเร็วและสติในช่วงเวลาเร่งด่วน ประสานงานกับทีมเพื่อส่งมอบออเดอร์ตรงเวลา",
    descEn:
      "Prepared food under strict hygiene and safety standards, maintained speed and composure during peak hours, and coordinated with teammates for on-time order delivery.",
  },
  {
    role: "Store Crew (Oven Operator)",
    companyTh: "Auntie Anne's",
    companyEn: "Auntie Anne's",
    periodTh: "เม.ย. 2567 – มิ.ย. 2567",
    periodEn: "Apr 2024 – Jun 2024",
    logoHtml: `<span class="company-logo logo-aa" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 32 32" fill="none"><ellipse cx="16" cy="7.5" rx="7.5" ry="2.3" stroke="#FBBF24" stroke-width="2"/><text x="16" y="23" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-weight="800" font-size="13">AA</text></svg></span>`,
    descTh:
      "ควบคุมเตาอบและตรวจสอบเวลา/อุณหภูมิให้ได้คุณภาพสม่ำเสมอ ดูแลความเรียบร้อยหน้าร้านและอุปกรณ์ร่วมกับทีมเพื่อลดเวลารอของลูกค้า",
    descEn:
      "Operated ovens and monitored baking time/temperature for consistent quality while maintaining front-of-house readiness and equipment with the team to minimize customer wait time.",
  },
];

const I18N = {
  th: {
    "nav.projects": "ผลงาน",
    "nav.experience": "ประสบการณ์",
    "nav.skills": "ทักษะ & การศึกษา",
    "hero.status": "พร้อมฝึกงาน เม.ย. – มิ.ย. 2570 (3 เดือน) · ปากเกร็ด นนทบุรี / กรุงเทพฯ",
    "hero.name": "กนกพัฒน์ โพธิ",
    "hero.summary":
      "นักศึกษาวิศวกรรมคอมพิวเตอร์ สจล. ที่มีประสบการณ์ลงมือปฏิบัติจริงด้านการแก้ไขปัญหาระบบ (System Troubleshooting), การเขียนสคริปต์อัตโนมัติด้วย Python (Rule-based Automation), การสืบค้นข้อมูล SQL, Docker และพัฒนาเว็บพอร์ทัล ปรับตัวไว คุมสติได้ดีภายใต้ความกดดัน และมีทักษะการสื่อสารจากประสบการณ์ทำงานจริง",
    "hero.resume": "ดู Resume (PDF)",
    "hero.resumeDownload": "ดาวน์โหลด Resume (PDF)",
    "specs.title": "ข้อมูลเบื้องต้น",
    "specs.eduLabel": "การศึกษา",
    "specs.eduVal": "วศ.บ. วิศวกรรมคอมพิวเตอร์ (ปี 3)",
    "specs.instLabel": "สถาบัน",
    "specs.instVal": "สจล. วิทยาเขตชุมพรฯ (KMITL)",
    "specs.gpaLabel": "เกรดเฉลี่ย",
    "specs.periodLabel": "ช่วงฝึกงาน",
    "specs.periodVal": "เม.ย. – มิ.ย. 2570 (3 เดือน)",
    "specs.areaLabel": "พื้นที่",
    "specs.areaVal": "ปากเกร็ด นนทบุรี / กรุงเทพฯ",
    "projects.title": "ผลงานและเกียรติบัตร",
    "projects.searchPlaceholder": "ค้นหาชื่อผลงาน, ทักษะ, บทบาท...",
    "projects.empty": "ไม่พบผลงานที่ตรงกับเงื่อนไขการค้นหา",
    "exp.title": "ประสบการณ์ทำงาน",
    "skills.title": "ทักษะ การศึกษา และภาษา",
    "skills.systems": "Systems, Tools & Hardware",
    "skills.programming": "Programming & Databases",
    "skills.core": "Core Competencies",
    "skills.education": "การศึกษา (Education)",
    "edu.degree": "วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์ (กำลังศึกษา ชั้นปีที่ 3)",
    "edu.school":
      "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง วิทยาเขตชุมพรเขตรอุดมศักดิ์ (KMITL) · พ.ศ. 2567 – ปัจจุบัน",
    "skills.languages": "ภาษา (Languages)",
    "lang.th": "ภาษาไทย",
    "lang.en": "ภาษาอังกฤษ",
    "footer.name": "กนกพัฒน์ โพธิ (Kanokphat Pothi)",
  },
  en: {
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills & Edu",
    "hero.status": "Available for Internship: Apr – Jun 2027 (3 Months) · Pak Kret, Nonthaburi / Bangkok",
    "hero.name": "Kanokphat Pothi",
    "hero.summary":
      "Computer Engineering student at KMITL with hands-on experience in System Troubleshooting, Python Rule-based Automation, SQL querying, Docker, and web portal development. Fast learner, composed under pressure, with strong teamwork and communication skills.",
    "hero.resume": "View Resume (PDF)",
    "hero.resumeDownload": "Download Resume (PDF)",
    "specs.title": "Candidate Profile",
    "specs.eduLabel": "Degree",
    "specs.eduVal": "B.Eng. Computer Engineering (Year 3)",
    "specs.instLabel": "University",
    "specs.instVal": "KMITL (Prince of Chumphon)",
    "specs.gpaLabel": "GPA",
    "specs.periodLabel": "Internship",
    "specs.periodVal": "Apr – Jun 2027 (3 Months)",
    "specs.areaLabel": "Location",
    "specs.areaVal": "Pak Kret, Nonthaburi / BKK",
    "projects.title": "Selected Work & Certifications",
    "projects.searchPlaceholder": "Search title, skill, role...",
    "projects.empty": "No matching projects found.",
    "exp.title": "Work Experience",
    "skills.title": "Skills, Education & Languages",
    "skills.systems": "Systems, Tools & Hardware",
    "skills.programming": "Programming & Databases",
    "skills.core": "Core Competencies",
    "skills.education": "Education",
    "edu.degree": "B.Eng. in Computer Engineering (3rd Year Undergraduate)",
    "edu.school":
      "King Mongkut's Institute of Technology Ladkrabang, Prince of Chumphon Campus (KMITL) · 2024 – Present",
    "skills.languages": "Languages",
    "lang.th": "Thai",
    "lang.en": "English",
    "footer.name": "Kanokphat Pothi",
  },
};

let currentLang = "th";
let activeCategory = "All";
let searchQuery = "";

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2200);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SKILL_LOGOS = {
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  SQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
};

function renderSkillChip(skill) {
  const logo = SKILL_LOGOS[skill];
  const icon = logo ? `<img class="tech-logo" src="${logo}" alt="" />` : "";
  return `<span class="chip">${icon}${escapeHtml(skill)}</span>`;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const empty = document.getElementById("empty-state");
  const q = searchQuery.trim().toLowerCase();

  const filtered = PROJECTS_DATA.filter((p) => {
    const matchCategory = activeCategory === "All" || p.category === activeCategory;
    if (!matchCategory) return false;
    if (!q) return true;
    const desc = currentLang === "th" ? p.descriptionTh : p.descriptionEn;
    return [p.title, p.role, p.category, desc, ...p.skills].join(" ").toLowerCase().includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = filtered
    .map((p) => {
      const desc = currentLang === "th" ? p.descriptionTh : p.descriptionEn;
      const tags = p.skills.map((s) => renderSkillChip(s)).join("");
      let linkFooter = "";
      if (p.link) {
        linkFooter = `<div class="card-footer"><a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="card-link mono"><img class="tech-logo" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="" />GitHub / Link ↗</a></div>`;
      } else if (p.certFile) {
        const certLabel = currentLang === "th" ? "ดูเกียรติบัตร (PDF) ↗" : "View Certificate (PDF) ↗";
        linkFooter = `<div class="card-footer"><a href="${escapeHtml(p.certFile)}" target="_blank" rel="noopener noreferrer" class="card-link"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>${certLabel}</a></div>`;
      }

      return `
        <article class="spotlight-card project-card">
          <div>
            <div class="card-top">
              <span class="category-label">${escapeHtml(p.category)}</span>
              <span class="period-text mono">${escapeHtml(p.period)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-role">${escapeHtml(p.role)}</p>
            <p class="project-desc">${escapeHtml(desc)}</p>
          </div>
          <div>
            <div class="tag-list">${tags}</div>
            ${linkFooter}
          </div>
        </article>
      `;
    })
    .join("");

  bindCardSpotlights();
}

function renderExperience() {
  const container = document.getElementById("experience-list");
  container.innerHTML = EXPERIENCE_DATA.map((item) => {
    const company = currentLang === "th" ? item.companyTh : item.companyEn;
    const period = currentLang === "th" ? item.periodTh : item.periodEn;
    const desc = currentLang === "th" ? item.descTh : item.descEn;
    return `
      <article class="spotlight-card exp-item">
        <div class="exp-period mono">${escapeHtml(period)}</div>
        <div class="exp-body">
          ${item.logoHtml}
          <div>
            <h3 class="exp-role">${escapeHtml(item.role)}</h3>
            <div class="exp-company">${escapeHtml(company)}</div>
            <p class="exp-desc">${escapeHtml(desc)}</p>
          </div>
        </div>
      </article>
    `;
  }).join("");

  bindCardSpotlights();
}

function applyLanguage() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key]) el.setAttribute("title", dict[key]);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  document.getElementById("lang-label").textContent = currentLang === "th" ? "EN" : "TH";
  renderProjects();
  renderExperience();
}

function initSpotlight() {
  const pageSpotlight = document.getElementById("cursor-spotlight");
  window.addEventListener("pointermove", (e) => {
    pageSpotlight.style.setProperty("--x", `${e.clientX}px`);
    pageSpotlight.style.setProperty("--y", `${e.clientY}px`);
  });
}

function bindCardSpotlights() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.onpointermove = (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
  });
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback to execCommand below
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
}

let isSwitchingLang = false;

const WAVE_TEXT_SELECTOR = [
  ".nav-links a",
  ".availability",
  ".hero-title",
  ".hero-summary",
  ".hero-actions .btn",
  ".hero-meta-strip",
  ".polaroid-name",
  ".section-title",
  ".search-box",
  ".project-title",
  ".project-role",
  ".project-desc",
  ".card-link",
  ".exp-period",
  ".exp-role",
  ".exp-company",
  ".exp-desc",
  ".sheet-key",
  ".sheet-text strong",
  ".sheet-text p",
  ".chip",
  ".footer-name",
].join(", ");

function spawnOceanWave(layer, variant) {
  const wave = document.createElement("div");
  wave.className = `ocean-wave ocean-wave--${variant}`;

  if (variant === "surge") {
    // Layered ocean wave crest facing left (sweeping Right -> Left)
    wave.innerHTML = `
      <svg viewBox="0 0 400 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="oceanSurgeDeep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7" stop-opacity="0.48" />
            <stop offset="48%" stop-color="#2563eb" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#2563eb" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="oceanSurgeMid" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.52" />
            <stop offset="60%" stop-color="#0ea5e9" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d="M90,0 C30,120 135,240 65,375 C10,490 120,620 55,750 C5,860 95,940 70,1000 L400,1000 L400,0 Z" fill="url(#oceanSurgeDeep)" />
        <path d="M58,0 C115,130 15,255 78,390 C130,505 22,635 84,765 C128,865 38,940 62,1000 L400,1000 L400,0 Z" fill="url(#oceanSurgeMid)" />
        <path d="M58,0 C115,130 15,255 78,390 C130,505 22,635 84,765 C128,865 38,940 62,1000" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="6" />
        <path d="M74,0 C128,130 30,255 92,390 C142,505 38,635 98,765 C140,865 54,940 76,1000" fill="none" stroke="rgba(186,230,253,0.75)" stroke-width="3" />
      </svg>
    `;
  } else {
    // Gentle receding swell facing right (sweeping Left -> Right)
    wave.innerHTML = `
      <svg viewBox="0 0 400 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="oceanGentleSoft" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28" />
            <stop offset="55%" stop-color="#60a5fa" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d="M332,0 C282,135 375,260 318,395 C270,515 365,640 312,775 C272,875 352,945 330,1000 L0,1000 L0,0 Z" fill="url(#oceanGentleSoft)" />
        <path d="M332,0 C282,135 375,260 318,395 C270,515 365,640 312,775 C272,875 352,945 330,1000" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="4" />
        <path d="M318,0 C270,135 360,260 304,395 C258,515 350,640 298,775 C260,875 338,945 316,1000" fill="none" stroke="rgba(186,230,253,0.55)" stroke-width="2" />
      </svg>
    `;
  }

  layer.appendChild(wave);
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
}

function getWaveTargets() {
  const vh = window.innerHeight || 900;
  return Array.from(document.querySelectorAll(WAVE_TEXT_SELECTOR)).filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > -240 && rect.top < vh + 240;
  });
}

async function switchLanguageWithOceanWave(triggerBtn) {
  if (isSwitchingLang) return;

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    currentLang = currentLang === "th" ? "en" : "th";
    applyLanguage();
    return;
  }

  isSwitchingLang = true;

  const vw = window.innerWidth || 1280;
  const layer = document.createElement("div");
  layer.className = "ocean-layer";
  document.body.appendChild(layer);

  // Subtle button ripple
  triggerBtn.classList.remove("is-pulsing");
  void triggerBtn.offsetWidth;
  triggerBtn.classList.add("is-pulsing");

  // Wave 1: Strong ocean surge sweeping Right -> Left, washing current text away
  spawnOceanWave(layer, "surge");

  const outTargets = getWaveTargets();
  const outAnims = outTargets.map((el) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const progress = Math.max(0, Math.min(1, (vw - cx) / vw));
    const delay = progress * 250;

    return el.animate(
      [
        { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)", filter: "blur(0px)" },
        { opacity: 0.78, transform: "translate3d(-18px, -8px, 0) rotate(-1.6deg) scale(0.98)", filter: "blur(1px)", offset: 0.35 },
        { opacity: 0, transform: "translate3d(-66px, 6px, 0) rotate(-3.2deg) scale(0.93)", filter: "blur(5px)" },
      ],
      {
        duration: 300,
        delay,
        easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
        fill: "forwards",
      }
    );
  });

  await Promise.all(outAnims.map((a) => a.finished.catch(() => {})));

  // Swap language while swept out
  currentLang = currentLang === "th" ? "en" : "th";
  applyLanguage();

  // Cancel Wave 1 hold animations cleanly before Wave 2
  outAnims.forEach((a) => a.cancel());

  // Wave 2: Gentle receding wave Left -> Right, floating new text smoothly into place
  spawnOceanWave(layer, "gentle");

  const inTargets = getWaveTargets();
  const inAnims = inTargets.map((el) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const progress = Math.max(0, Math.min(1, cx / vw));
    const delay = progress * 260;

    return el.animate(
      [
        { opacity: 0, transform: "translate3d(-24px, 7px, 0) rotate(1deg) scale(0.97)", filter: "blur(3px)" },
        { opacity: 0.96, transform: "translate3d(3px, -2px, 0) rotate(-0.3deg) scale(1)", filter: "blur(0px)", offset: 0.68 },
        { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)", filter: "blur(0px)" },
      ],
      {
        duration: 420,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    );
  });

  await Promise.all(inAnims.map((a) => a.finished.catch(() => {})));
  inAnims.forEach((a) => a.cancel());

  setTimeout(() => {
    layer.remove();
    triggerBtn.classList.remove("is-pulsing");
    isSwitchingLang = false;
  }, 220);
}

function createIntroCursorEl(fillColor, label) {
  const el = document.createElement("div");
  el.className = "intro-cursor";
  el.style.setProperty("--cursor-color", fillColor);
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 3.5L19.5 11.2L12.6 13.4L9.8 20.2L4.5 3.5Z" fill="${fillColor}" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="intro-cursor-tag">${label}</span>`;
  return el;
}

function spawnClickRipple(layer, x, y, color) {
  const ripple = document.createElement("div");
  ripple.className = "intro-ripple";
  ripple.style.setProperty("--rx", `${x}px`);
  ripple.style.setProperty("--ry", `${y}px`);
  ripple.style.setProperty("--ripple-color", color);
  layer.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
}

function spawnDragBox(layer, rect) {
  const box = document.createElement("div");
  box.className = "intro-drag-box";
  box.style.left = `${rect.left}px`;
  box.style.top = `${rect.top}px`;
  box.style.width = `${rect.width}px`;
  box.style.height = `${rect.height}px`;
  layer.appendChild(box);
  box.addEventListener("animationend", () => box.remove(), { once: true });
}

function initFirstVisitIntro() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (window.scrollY > 240) {
    return;
  }

  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 800;

  const projectHead = document.querySelector("#projects .section-head");
  const filterTabs = document.querySelector("#projects .filter-tabs");
  const projectCards = Array.from(document.querySelectorAll("#projects-grid .project-card"));
  const projectsVisible = projectHead && projectHead.getBoundingClientRect().top < vh + 80;

  const groups = {
    navbar: [document.querySelector(".navbar")].filter(Boolean),
    headline: [document.querySelector(".availability"), document.querySelector(".hero-title")].filter(Boolean),
    subtitle: [document.querySelector(".hero-role"), document.querySelector(".hero-summary")].filter(Boolean),
    portrait: [document.querySelector(".polaroid-card")].filter(Boolean),
    cta: [document.querySelector(".hero-actions"), document.querySelector(".hero-meta-strip")].filter(Boolean),
    projectsHead: projectsVisible ? [projectHead, filterTabs].filter(Boolean) : [],
    projectsCards: projectsVisible ? projectCards : [],
  };

  const allHidden = Object.values(groups).flat();
  if (!allHidden.length) return;

  allHidden.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translate3d(0, 14px, 0) scale(0.96)";
    el.style.willChange = "transform, opacity";
  });

  const getTargetPoint = (el, rx = 0.5, ry = 0.5) => {
    if (!el) return { x: vw * 0.5, y: vh * 0.4, rect: null };
    const r = el.getBoundingClientRect();
    return {
      x: Math.max(18, Math.min(vw - 44, r.left + r.width * rx)),
      y: Math.max(18, Math.min(vh - 36, r.top + r.height * ry)),
      rect: r,
    };
  };

  const layer = document.createElement("div");
  layer.className = "intro-cursor-layer";
  document.body.appendChild(layer);

  const c1 = createIntroCursorEl("#2563eb", "Layout");
  const c2 = createIntroCursorEl("#09090b", "Copy");
  const c3 = createIntroCursorEl("#0284c7", "Visual");
  layer.append(c1, c2, c3);

  const activeRafs = new Set();
  const activeTimers = new Set();
  let finished = false;

  const revealGroup = (els, { stagger = 0, duration = 420 } = {}) => {
    els.forEach((el, idx) => {
      const delay = idx * stagger;
      el.style.transition = `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration + 60}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
    });
  };

  const cleanup = (instant = false) => {
    if (finished) return;
    finished = true;
    activeRafs.forEach((id) => cancelAnimationFrame(id));
    activeTimers.forEach((id) => clearTimeout(id));
    activeRafs.clear();
    activeTimers.clear();
    window.removeEventListener("pointerdown", onSkip);
    window.removeEventListener("keydown", onSkipKey);

    allHidden.forEach((el) => {
      if (instant) {
        el.style.transition = "opacity 160ms ease, transform 160ms ease";
      }
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
    });

    setTimeout(() => {
      allHidden.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.transition = "";
        el.style.willChange = "";
      });
      layer.remove();
    }, instant ? 180 : 480);
  };

  const onSkip = () => cleanup(true);
  const onSkipKey = (e) => {
    if (e.key === "Escape") cleanup(true);
  };
  window.addEventListener("pointerdown", onSkip, { once: true });
  window.addEventListener("keydown", onSkipKey);

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const glideCurved = (cursorEl, from, to, ctrl, duration, { fadeOut = false, clickScale = false } = {}) =>
    new Promise((resolve) => {
      if (finished) return resolve();
      const start = performance.now();
      const step = (now) => {
        if (finished) return resolve();
        const raw = Math.min(1, (now - start) / duration);
        const t = easeInOutCubic(raw);
        const inv = 1 - t;
        const x = inv * inv * from.x + 2 * inv * t * ctrl.x + t * t * to.x;
        const y = inv * inv * from.y + 2 * inv * t * ctrl.y + t * t * to.y;
        const scale = clickScale && raw > 0.85 ? 0.84 : 1;
        cursorEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale})`;
        if (fadeOut) {
          cursorEl.style.opacity = String(Math.max(0, 1 - raw * 1.15));
        }
        if (raw < 1) {
          const id = requestAnimationFrame(step);
          activeRafs.add(id);
        } else {
          resolve();
        }
      };
      const id = requestAnimationFrame(step);
      activeRafs.add(id);
    });

  const wait = (ms) =>
    new Promise((resolve) => {
      if (finished) return resolve();
      const id = setTimeout(resolve, ms);
      activeTimers.add(id);
    });

  const pNav = getTargetPoint(groups.navbar[0], 0.32, 0.55);
  const pTitle = getTargetPoint(groups.headline[1] || groups.headline[0], 0.24, 0.5);
  const pSub = getTargetPoint(groups.subtitle[1] || groups.subtitle[0], 0.34, 0.45);
  const pPortraitTop = getTargetPoint(groups.portrait[0], 0.08, 0.08);
  const pPortraitEnd = getTargetPoint(groups.portrait[0], 0.92, 0.92);
  const pCta = getTargetPoint(groups.cta[0], 0.24, 0.5);
  const pProjHead = projectsVisible ? getTargetPoint(groups.projectsHead[0], 0.25, 0.5) : null;
  const pProjCard = projectsVisible && groups.projectsCards[0] ? getTargetPoint(groups.projectsCards[0], 0.45, 0.35) : null;

  const c1Start = { x: -48, y: 20 };
  const c2Start = { x: -56, y: Math.min(vh * 0.48, 360) };
  const c3Start = { x: vw + 48, y: Math.min(vh * 0.28, 220) };

  c1.style.transform = `translate3d(${c1Start.x}px, ${c1Start.y}px, 0)`;
  c2.style.transform = `translate3d(${c2Start.x}px, ${c2Start.y}px, 0)`;
  c3.style.transform = `translate3d(${c3Start.x}px, ${c3Start.y}px, 0)`;

  // Cursor 1 (Layout): Navbar -> CTA buttons -> Projects Header -> exit (~3.3s)
  const runC1 = async () => {
    await glideCurved(c1, c1Start, pNav, { x: pNav.x * 0.45, y: pNav.y + 52 }, 540, { clickScale: true });
    if (finished) return;
    spawnClickRipple(layer, pNav.x, pNav.y, "#2563eb");
    revealGroup(groups.navbar);
    await wait(520);

    await glideCurved(c1, pNav, pCta, { x: pNav.x - 100, y: (pNav.y + pCta.y) * 0.55 }, 620, { clickScale: true });
    if (finished) return;
    spawnClickRipple(layer, pCta.x, pCta.y, "#2563eb");
    revealGroup(groups.cta, { stagger: 90 });

    let lastPos = pCta;
    if (pProjHead) {
      await wait(340);
      await glideCurved(c1, pCta, pProjHead, { x: pCta.x + 70, y: (pCta.y + pProjHead.y) * 0.5 }, 560, { clickScale: true });
      if (finished) return;
      spawnClickRipple(layer, pProjHead.x, pProjHead.y, "#2563eb");
      revealGroup(groups.projectsHead, { stagger: 90 });
      lastPos = pProjHead;
    }

    await wait(240);
    await glideCurved(c1, lastPos, { x: -64, y: vh + 48 }, { x: lastPos.x * 0.4, y: lastPos.y + 90 }, 520, { fadeOut: true });
  };

  // Cursor 2 (Copy): Headline -> Summary -> Project Cards -> exit (~3.3s)
  const runC2 = async () => {
    await wait(240);
    await glideCurved(c2, c2Start, pTitle, { x: pTitle.x * 0.4, y: pTitle.y - 68 }, 580, { clickScale: true });
    if (finished) return;
    spawnClickRipple(layer, pTitle.x, pTitle.y, "#09090b");
    if (pTitle.rect) spawnDragBox(layer, pTitle.rect);
    revealGroup(groups.headline, { stagger: 90 });
    await wait(340);

    await glideCurved(c2, pTitle, pSub, { x: pSub.x + 85, y: (pTitle.y + pSub.y) * 0.5 }, 540, { clickScale: true });
    if (finished) return;
    spawnClickRipple(layer, pSub.x, pSub.y, "#09090b");
    revealGroup(groups.subtitle, { stagger: 90 });

    let lastPos = pSub;
    if (pProjCard) {
      await wait(360);
      await glideCurved(c2, pSub, pProjCard, { x: pSub.x - 60, y: (pSub.y + pProjCard.y) * 0.5 }, 580, { clickScale: true });
      if (finished) return;
      spawnClickRipple(layer, pProjCard.x, pProjCard.y, "#09090b");
      if (pProjCard.rect) spawnDragBox(layer, pProjCard.rect);
      revealGroup(groups.projectsCards, { stagger: 110 });
      lastPos = pProjCard;
    }

    await wait(260);
    await glideCurved(c2, lastPos, { x: -64, y: lastPos.y - 50 }, { x: lastPos.x * 0.45, y: lastPos.y + 60 }, 520, { fadeOut: true });
  };

  // Cursor 3 (Visual): Drag-to-place Polaroid Portrait -> exit (~3.1s)
  const runC3 = async () => {
    await wait(520);
    await glideCurved(c3, c3Start, pPortraitTop, { x: (c3Start.x + pPortraitTop.x) * 0.5, y: pPortraitTop.y - 70 }, 600, { clickScale: true });
    if (finished) return;
    if (pPortraitTop.rect) spawnDragBox(layer, pPortraitTop.rect);
    await glideCurved(c3, pPortraitTop, pPortraitEnd, { x: pPortraitEnd.x - 20, y: pPortraitTop.y + 40 }, 640, { clickScale: true });
    if (finished) return;
    spawnClickRipple(layer, pPortraitEnd.x, pPortraitEnd.y, "#0284c7");
    revealGroup(groups.portrait, { duration: 480 });
    await wait(680);
    await glideCurved(c3, pPortraitEnd, { x: vw + 64, y: -48 }, { x: vw - 30, y: pPortraitEnd.y * 0.4 }, 560, { fadeOut: true });
  };

  Promise.all([runC1(), runC2(), runC3()]).then(() => cleanup(false));
}

document.addEventListener("DOMContentLoaded", () => {
  initSpotlight();
  applyLanguage();
  initFirstVisitIntro();

  const langBtn = document.getElementById("lang-toggle");
  langBtn.addEventListener("click", () => {
    switchLanguageWithOceanWave(langBtn);
  });

  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-label");
      const ok = await copyTextToClipboard(value);
      if (ok) {
        showToast(currentLang === "th" ? `คัดลอก ${label}: ${value} แล้ว` : `Copied ${label}: ${value}`);
      } else {
        showToast(value);
      }
    });
  });

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeCategory = tab.getAttribute("data-category");
      renderProjects();
    });
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });
});
