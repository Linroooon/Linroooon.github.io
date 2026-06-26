const translations = {
  zh: {
    brand: "林秉融",
    navAbout: "關於",
    navWorks: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "互動設計師 / AI 原型師 / 城市觀察者",
    heroTitle: "林秉融 Bing-Rong Lin",
    heroIntro:
      "我把資料、敘事與介面揉成能被感覺到的產品，專注於讓複雜資訊變得漂亮、快速且有人味。",
    tagOne: "生成式 AI",
    tagTwo: "聲音設計",
    tagThree: "長跑",
    tagFour: "城市攝影",
    ctaPrimary: "聯絡我",
    ctaSecondary: "查看亮點",
    panelNow: "目前",
    panelNowValue: "打造 AI 策展工具",
    panelMood: "靈感",
    panelMoodValue: "霓虹雨夜 + 極簡介面",
    tickerOne: "體驗策略",
    tickerTwo: "創意程式",
    tickerThree: "資料敘事",
    aboutEyebrow: "About",
    aboutTitle: "關於我",
    aboutText:
      "秉融是住在台北的虛構產品設計師，曾為文化科技、健康資料與教育平台設計互動體驗。他喜歡把看似冰冷的系統變成有節奏的故事，讓使用者在第一眼就知道下一步該往哪裡去。",
    metricOne: "完成原型",
    metricTwo: "跨域合作",
    metricThree: "公開分享",
    metricFour: "咖啡筆記",
    worksEyebrow: "Milestones",
    worksTitle: "事蹟與亮點",
    storyOneTitle: "Nebula Notes 獲選年度創意工具",
    storyOneText:
      "把會議、草圖與語音備忘錄轉成互動知識地圖，協助團隊在 3 分鐘內找到決策脈絡。",
    storyTwoTitle: "策劃「城市感測器」資料展",
    storyTwoText: "以即時空氣、聲音與步行資料生成動態牆面，讓觀眾看見城市正在呼吸。",
    storyThreeTitle: "設計遠距醫療陪伴介面",
    storyThreeText: "把複雜的追蹤數據轉成日常化提醒，使長照個案回覆率提升 31%。",
    skillEyebrow: "Toolkit",
    skillTitle: "擅長把靈感變成可用系統",
    capOneTitle: "互動敘事",
    capOneText: "建立資訊節奏、微互動與滾動式動態，讓頁面像產品發表一樣有層次。",
    capTwoTitle: "AI 工作流",
    capTwoText: "設計 prompt 系統、資料整理流程與快速原型，協助團隊把想法推進到可測試。",
    capThreeTitle: "設計系統",
    capThreeText: "整理元件、色彩、動態規則與無障礙細節，讓品牌在不同裝置上保持一致。",
    contactEyebrow: "Contact",
    contactTitle: "一起做點發光的東西",
    contactText: "歡迎討論產品策略、互動網站、AI 原型或週末攝影散步。以下都是虛構聯絡資料。",
    footer: "© 2026 林秉融 Bing-Rong Lin. Fictional profile for demo use."
  },
  en: {
    brand: "Bing-Rong Lin",
    navAbout: "About",
    navWorks: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Interaction Designer / AI Prototyper / Urban Observer",
    heroTitle: "Bing-Rong Lin",
    heroIntro:
      "I turn data, narrative, and interface motion into products people can feel: polished, fast, and quietly human.",
    tagOne: "Generative AI",
    tagTwo: "Sound Design",
    tagThree: "Distance Running",
    tagFour: "Street Photography",
    ctaPrimary: "Contact",
    ctaSecondary: "View Highlights",
    panelNow: "Now",
    panelNowValue: "Building an AI curation tool",
    panelMood: "Mood",
    panelMoodValue: "Neon rain + minimal UI",
    tickerOne: "UX Strategy",
    tickerTwo: "Creative Coding",
    tickerThree: "Data Storytelling",
    aboutEyebrow: "About",
    aboutTitle: "About Me",
    aboutText:
      "Bing-Rong is a fictional product designer based in Taipei. He designs interactive experiences for cultural tech, health data, and learning platforms, turning cold systems into rhythmic stories that make the next step obvious.",
    metricOne: "Prototypes",
    metricTwo: "Collaborations",
    metricThree: "Talks",
    metricFour: "Coffee Notes",
    worksEyebrow: "Milestones",
    worksTitle: "Stories & Highlights",
    storyOneTitle: "Nebula Notes named creative tool of the year",
    storyOneText:
      "Transforms meetings, sketches, and voice notes into living knowledge maps so teams can find decisions in under three minutes.",
    storyTwoTitle: "Curated the Urban Sensors data exhibition",
    storyTwoText:
      "Generated responsive wall visuals from live air, sound, and walking data, revealing the city as a breathing system.",
    storyThreeTitle: "Designed a telehealth companion interface",
    storyThreeText:
      "Translated dense tracking data into daily rituals and lifted long-term care response rates by 31%.",
    skillEyebrow: "Toolkit",
    skillTitle: "From spark to working system",
    capOneTitle: "Interactive Storytelling",
    capOneText: "Shapes pacing, micro-interactions, and scroll motion so pages unfold like product launches.",
    capTwoTitle: "AI Workflows",
    capTwoText: "Builds prompt systems, data flows, and fast prototypes that move ideas into testable form.",
    capThreeTitle: "Design Systems",
    capThreeText: "Aligns components, color, motion, and accessibility so brands hold together across devices.",
    contactEyebrow: "Contact",
    contactTitle: "Let’s build something luminous",
    contactText:
      "Open to product strategy, interactive websites, AI prototypes, or weekend photo walks. All contact details are fictional.",
    footer: "© 2026 Bing-Rong Lin. Fictional profile for demo use."
  }
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const languageToggle = document.querySelector("#lang-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const progressBar = document.querySelector(".scroll-progress");
const cursorGlow = document.querySelector(".cursor-glow");
let currentLanguage = localStorage.getItem("card-language") || "zh";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[language][key] || node.textContent;
  });
  languageToggle.textContent = language === "zh" ? "EN" : "繁";
  localStorage.setItem("card-language", language);
}

function applyTheme(theme) {
  document.body.classList.toggle("light-theme", theme === "light");
  localStorage.setItem("card-theme", theme);
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
  burst(languageToggle);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
  applyTheme(nextTheme);
  burst(themeToggle);
});

applyLanguage(currentLanguage);
applyTheme(localStorage.getItem("card-theme") || "dark");

function burst(element) {
  if (!window.gsap || prefersReducedMotion) return;
  gsap.fromTo(
    element,
    { scale: 0.88, rotate: -5 },
    { scale: 1, rotate: 0, duration: 0.5, ease: "elastic.out(1, 0.45)" }
  );
}

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

if (!prefersReducedMotion) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

function initGsap() {
  if (!window.gsap || prefersReducedMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" });
  gsap.from(".reveal", {
    y: 44,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: "power3.out"
  });

  gsap.to(".portrait-card", {
    rotate: 360,
    duration: 24,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".orbit-a", { rotate: 382, duration: 13, repeat: -1, ease: "none" });
  gsap.to(".orbit-b", { rotate: -398, duration: 17, repeat: -1, ease: "none" });
  gsap.to(".orbit-c", { rotate: 360, duration: 22, repeat: -1, ease: "none" });

  gsap.utils.toArray(".split-section, .story-card, .capability-card, .contact-panel").forEach((item) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: "top 82%" },
      y: 60,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out"
    });
  });

  gsap.utils.toArray(".metric-card strong").forEach((number) => {
    const target = Number(number.dataset.count);
    gsap.to(number, {
      scrollTrigger: { trigger: number, start: "top 86%", once: true },
      innerText: target,
      duration: 1.6,
      snap: { innerText: 1 },
      ease: "power2.out"
    });
  });
}

function initTilt() {
  if (prefersReducedMotion) return;
  document.querySelectorAll(".tilt, .device-frame").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${y * -8}deg) rotateY(${x * 8}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initParticles() {
  const canvas = document.querySelector("#particle-canvas");
  const context = canvas.getContext("2d");
  const particles = [];
  const colors = ["#00d4ff", "#ff5cc8", "#b8ff4d", "#ffffff"];
  let width = 0;
  let height = 0;

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    particles.length = 0;
    const count = Math.min(96, Math.floor((width * height) / 14500));
    for (let index = 0; index < count; index += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.6,
        speed: Math.random() * 0.55 + 0.15,
        drift: Math.random() * 0.7 - 0.35,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      particle.x += particle.drift;
      if (particle.y < -10) particle.y = height + 10;
      if (particle.x < -10) particle.x = width + 10;
      if (particle.x > width + 10) particle.x = -10;

      context.beginPath();
      context.fillStyle = particle.color;
      context.globalAlpha = 0.28;
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

window.addEventListener("load", () => {
  initGsap();
  initTilt();
  if (!prefersReducedMotion) initParticles();
});
