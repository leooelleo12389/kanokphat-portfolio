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
      "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง วิทยาเขตชุมพรเขตรอุดมศักดิ์ (KMITL) · พ.ศ. 2567 – ปัจจุบัน · GPA 2.72",
    "skills.languages": "ภาษา (Languages)",
    "lang.th": "ภาษาไทย",
    "lang.en": "ภาษาอังกฤษ",
    "footer.name": "กนกพัฒน์ โพธิ (Kanokphat Pothi)",
    "footer.address": "43/922 ปากเกร็ดวิลเล็จ ต.บางพูด อ.ปากเกร็ด จ.นนทบุรี 11120",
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
      "King Mongkut's Institute of Technology Ladkrabang, Prince of Chumphon Campus (KMITL) · 2024 – Present · GPA 2.72",
    "skills.languages": "Languages",
    "lang.th": "Thai",
    "lang.en": "English",
    "footer.name": "Kanokphat Pothi",
    "footer.address": "43/922 Pak Kret Village, Bang Phut, Pak Kret, Nonthaburi 11120",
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

document.addEventListener("DOMContentLoaded", () => {
  initSpotlight();
  applyLanguage();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "th" ? "en" : "th";
    applyLanguage();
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
