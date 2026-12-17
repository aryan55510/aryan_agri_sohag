const SUBJECTS_DATA = [
  {
    id: "general-animal",
    nameAr: "حيوان عام",
    nameEn: "General Animal Production",
    summaryAr: "أساسيات رعاية الحيوان، التغذية، الفسيولوجي، والسلالات الاقتصادية في كلية الزراعة.",
    summaryEn: "Foundations of animal care, nutrition, physiology, and economic breeds in agriculture.",
    oralAr: "ما أهم الفروق بين الرعاية المكثفة والموسمية، وكيف تؤثر الحرارة على الشهية والإنتاج؟",
    oralEn: "What are the key differences between intensive and seasonal management, and how does heat affect intake and yield?",
    quiz: {
      titleAr: "اختبار تدريبي — حيوان عام",
      titleEn: "Practice Quiz — General Animal Production",
      minutes: 5,
      questions: [
        {
          qAr: "ما أول خطوة أساسية عند تقييم صحة قطيع حيواني قبل تعديل العليقة؟",
          qEn: "What is the first essential step when assessing herd health before adjusting rations?",
          optionsAr: ["فحص الحالة الفسيولوجية والشهية والنشاط العام", "تغيير نوع العلف فجأة دون تدرج", "تقليل مياه الشرب خلال الصيف"],
          optionsEn: ["Checking physiological state, appetite, and activity", "Changing feed abruptly without adaptation", "Reducing drinking water in summer"],
          answer: 0
        },
        {
          qAr: "لماذا يُعد الإجهاد الحراري مشكلة رئيسية في الإنتاج الحيواني؟",
          qEn: "Why is heat stress a major concern in animal production?",
          optionsAr: ["لأنه يقلل استهلاك العلف ويؤثر على الكفاءة والخصوبة", "لأنه يزيد نمو العضلات دون استهلاك طاقة", "لأنه يغني عن التهوية والمياه النظيفة"],
          optionsEn: ["It reduces feed intake and affects efficiency and fertility", "It increases muscle growth without energy cost", "It replaces ventilation and clean water"],
          answer: 0
        }
      ]
    }
  },
  {
    id: "physiology",
    nameAr: "فسيولوجي",
    nameEn: "Physiology",
    summaryAr: "وظائف الأعضاء والاتزان الداخلي، الجهاز العصبي والهرموني، وتنظيم العمليات الحيوية.",
    summaryEn: "Organ function, homeostasis, nervous and hormonal systems, and regulation of vital processes.",
    oralAr: "ما المقصود بالاتزان الداخلي (Homeostasis) وكيف تعمل التغذية الراجعة السلبية؟",
    oralEn: "What is homeostasis and how does negative feedback maintain stability?",
    quiz: {
      titleAr: "اختبار تدريبي — فسيولوجي",
      titleEn: "Practice Quiz — Physiology",
      minutes: 5,
      questions: [
        {
          qAr: "أي آلية تُستخدم غالباً لإعادة المتغير الحيوي إلى وضعه الطبيعي عند ارتفاعه؟",
          qEn: "Which mechanism typically returns a physiological variable toward set point after a rise?",
          optionsAr: ["التغذية الراجعة السلبية (Negative feedback)", "توقف الإشارات العصبية تماماً", "رفع درجة حرارة الجسم باستمرار"],
          optionsEn: ["Negative feedback", "Complete stop of nerve signals", "Continuous rise in body temperature"],
          answer: 0
        },
        {
          qAr: "ما الدور الأساسي للجهاز الهرموني في تنظيم الوظائف الحيوية؟",
          qEn: "What is a primary role of the endocrine system in regulating body functions?",
          optionsAr: ["إرسال رسائل كيميائية عبر الدم لتنظيم العمليات بمرونة", "تخزين الأكسجين داخل العظام فقط", "إيقاف التمثيل الغذائي أثناء النهار"],
          optionsEn: ["Sending chemical messengers via blood to regulate processes", "Storing oxygen only inside bones", "Stopping metabolism during daytime"],
          answer: 0
        }
      ]
    }
  },
  {
    id: "chemistry",
    nameAr: "كيمياء",
    nameEn: "Chemistry",
    summaryAr: "الروابط الكيميائية، المحاليل والتركيزات، التفاعلات، والأساسيات المرتبطة بالعلوم الزراعية.",
    summaryEn: "Chemical bonding, solutions and concentrations, reactions, and core agricultural chemistry concepts.",
    oralAr: "كيف نفرّق بين المحلول المشبع وغير المشبع، وما أهمية ضبط pH في التجارب المعملية؟",
    oralEn: "How do saturated and unsaturated solutions differ, and why is pH control critical in lab work?",
    quiz: {
      titleAr: "اختبار تدريبي — كيمياء",
      titleEn: "Practice Quiz — Chemistry",
      minutes: 5,
      questions: [
        {
          qAr: "ماذا يعني وصول المحلول إلى حالة التشبع عند درجة حرارة ثابتة؟",
          qEn: "What does a solution reaching saturation at constant temperature mean?",
          optionsAr: ["أقصى كمية من المذاب يمكن إذابتها عند هذه الدرجة", "عدم وجود أي مذيب في المحلول", "تبخر المذاب بالكامل فوراً"],
          optionsEn: ["Maximum solute amount that can dissolve at that temperature", "Complete absence of solvent", "Immediate evaporation of all solute"],
          answer: 0
        },
        {
          qAr: "ما الأداة الأنسب لقياس حجم سائل بدقة في المعمل؟",
          qEn: "Which tool is best suited for accurate liquid volume measurement in the lab?",
          optionsAr: ["ماصة مدرجة أو سحاحة مناسبة للحجم المطلوب", "كأس غير مدرج كبير جداً", "ميزان حرارة زئبقي"],
          optionsEn: ["Appropriate graduated pipette or burette", "An oversized unmarked beaker", "Mercury thermometer"],
          answer: 0
        }
      ]
    }
  },
  {
    id: "computer-science",
    nameAr: "حاسب آلي",
    nameEn: "Computer Science",
    summaryAr: "أساسيات الحاسوب، الملفات والأنظمة، التفكير المنطقي، والمهارات الرقمية للدراسة الجامعية.",
    summaryEn: "Computer fundamentals, files and systems, logical thinking, and digital skills for university study.",
    oralAr: "ما الفرق بين الذاكرة المؤقتة RAM ووحدات التخزين الدائمة، ولماذا يهم تنظيم الملفات؟",
    oralEn: "What is the difference between RAM and permanent storage, and why does file organization matter?",
    quiz: {
      titleAr: "اختبار تدريبي — حاسب آلي",
      titleEn: "Practice Quiz — Computer Science",
      minutes: 5,
      questions: [
        {
          qAr: "ما الذي يميّز ذاكرة الوصول العشوائي (RAM)؟",
          qEn: "What characterizes Random Access Memory (RAM)?",
          optionsAr: ["تخزين مؤقت سريع للبيانات والبرامج قيد التشغيل", "حفظ دائم للبيانات بعد فصل الكهرباء لعشرات السنين", "تعمل كشاشة عرض خارجية"],
          optionsEn: ["Fast temporary storage for active data and running programs", "Permanent offline archiving without power", "Acts as an external display"],
          answer: 0
        },
        {
          qAr: "لماذا يُعد ترتيب المجلدات وتسمية الملفات بوضوح أمراً مهماً في المشاريع؟",
          qEn: "Why is clear folder structure and file naming important in projects?",
          optionsAr: ["لتجنب أخطاء المسارات وسهولة الصيانة والتحديث", "لزيادة حجم الملفات تلقائياً", "لمنع فتح الملفات على المتصفح"],
          optionsEn: ["To prevent path errors and simplify maintenance and updates", "To automatically inflate file sizes", "To block opening files in a browser"],
          answer: 0
        }
      ]
    }
  },
  {
    id: "plant-science",
    nameAr: "علوم نباتية",
    nameEn: "Plant Sciences",
    summaryAr: "تركيب النبات، البناء الضوئي، النتح، والعوامل البيئية المؤثرة على النمو والمحصول.",
    summaryEn: "Plant structure, photosynthesis, transpiration, and environmental factors affecting growth and yield.",
    oralAr: "ما العلاقة بين عملية النتح وحركة الماء والأملاح داخل النبات؟",
    oralEn: "How is transpiration linked to water and mineral transport inside the plant?",
    quiz: {
      titleAr: "اختبار تدريبي — علوم نباتية",
      titleEn: "Practice Quiz — Plant Sciences",
      minutes: 5,
      questions: [
        {
          qAr: "أين تحدث عملية البناء الضوئي بشكل أساسي في الأوراق الخضراء؟",
          qEn: "Where does photosynthesis primarily occur in green leaves?",
          optionsAr: ["داخل البلاستيدات الخضراء (Chloroplasts)", "داخل الجدران الخشبية الميتة فقط", "في الجذور بعيداً عن الضوء"],
          optionsEn: ["Inside chloroplasts", "Only inside dead woody walls", "In roots away from light"],
          answer: 0
        },
        {
          qAr: "ما فائدة عملية النتح للنبات عند اعتدال الظروف؟",
          qEn: "What benefit does transpiration provide under moderate conditions?",
          optionsAr: ["تساعد في سحب الماء وتبريد الأوراق", "تمنع امتصاص ثاني أكسيد الكربون", "تحوّل الجذور إلى أزهار"],
          optionsEn: ["Helps pull water up and cool leaves", "Blocks carbon dioxide uptake", "Turns roots into flowers"],
          answer: 0
        }
      ]
    }
  },
  {
    id: "soil-and-water",
    nameAr: "أراضي ومياه",
    nameEn: "Soil & Water",
    summaryAr: "خواص التربة، قوام التربة، إدارة الري والصرف، وكفاءة استخدام المياه في الزراعة.",
    summaryEn: "Soil properties, soil texture, irrigation and drainage management, and water-use efficiency.",
    oralAr: "كيف يؤثر قوام التربة على احتفاظها بالماء والهواء مقارنةً بالصرف؟",
    oralEn: "How does soil texture affect water and air retention relative to drainage?",
    quiz: {
      titleAr: "اختبار تدريبي — أراضي ومياه",
      titleEn: "Practice Quiz — Soil & Water",
      minutes: 5,
      questions: [
        {
          qAr: "أي نوع تربة يتميز عادةً بمسام دقيقة واحتفاظ أعلى بالماء مقارنة بالرمل الخشن؟",
          qEn: "Which soil type typically has finer pores and higher water retention than coarse sand?",
          optionsAr: ["التربة الطينية أو الطينية الطميية المتوازنة", "الرمال الخشنة جداً الخالية من المادة العضوية", "الصخور الصماء غير المنفذة"],
          optionsEn: ["Clay or balanced silty-clay soil", "Very coarse sand without organic matter", "Solid impermeable rock"],
          answer: 0
        },
        {
          qAr: "ما الهدف الأساسي من تحسين كفاءة الري في المزرعة؟",
          qEn: "What is the main goal of improving on-farm irrigation efficiency?",
          optionsAr: ["توصيل الاحتياج المائي للنبات بأقل فاقد ممكن", "إغراق التربة بالمياه طوال اليوم", "إهمال مواعيد الري تماماً"],
          optionsEn: ["Delivering crop water need with minimal loss", "Waterlogging soil all day", "Ignoring irrigation scheduling"],
          answer: 0
        }
      ]
    }
  }
];

let currentLang = "ar";
let timerInterval = null;
let remainingSeconds = 300;
let activeQuiz = null;

function $(id) {
  return document.getElementById(id);
}

function renderSubjects(filterText = "") {
  const container = $("subjectsGrid") || $("subjectsList") || $("cardsContainer");
  if (!container) return;

  const q = filterText.trim().toLowerCase();
  const filtered = SUBJECTS_DATA.filter((s) => {
    const ar = `${s.nameAr} ${s.summaryAr} ${s.oralAr}`.toLowerCase();
    const en = `${s.nameEn} ${s.summaryEn} ${s.oralEn}`.toLowerCase();
    return !q || ar.includes(q) || en.includes(q);
  });

  container.innerHTML = filtered
    .map((subj) => {
      const title = currentLang === "ar" ? subj.nameAr : subj.nameEn;
      const summary = currentLang === "ar" ? subj.summaryAr : subj.summaryEn;
      const oralLabel = currentLang === "ar" ? "نقطة شفوي متوقعة" : "Expected Oral Question";
      const oralText = currentLang === "ar" ? subj.oralAr : subj.oralEn;
      const quizBtn = currentLang === "ar" ? "بدء الاختبار" : "Start Quiz";

      return `
        <article class="subject-card" data-subject="${subj.id}">
          <h3>${title}</h3>
          <p>${summary}</p>
          <div class="oral-box">
            <strong>${oralLabel}:</strong>
            <span>${oralText}</span>
          </div>
          <button type="button" class="start-quiz-btn" data-quiz-id="${subj.id}">${quizBtn}</button>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-quiz-id]").forEach((btn) => {
    btn.addEventListener("click", () => openQuiz(btn.getAttribute("data-quiz-id")));
  });
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  const timerEl = $("quizTimer") || $("timer") || document.querySelector("[data-timer]");
  if (timerEl) {
    timerEl.textContent = formatTime(remainingSeconds);
  }
}

function openQuiz(subjectId) {
  const subj = SUBJECTS_DATA.find((item) => item.id === subjectId) || SUBJECTS_DATA[0];
  if (!subj || !subj.quiz) return;

  activeQuiz = subj.quiz;
  remainingSeconds = (subj.quiz.minutes || 5) * 60;
  clearInterval(timerInterval);
  updateTimerDisplay();

  const titleEl = $("quizTitle");
  if (titleEl) {
    titleEl.textContent = currentLang === "ar" ? subj.quiz.titleAr : subj.quiz.titleEn;
  }

  const bodyEl = $("quizQuestions") || $("quizBody");
  if (bodyEl) {
    bodyEl.innerHTML = subj.quiz.questions
      .map((item, idx) => {
        const questionText = currentLang === "ar" ? item.qAr : item.qEn;
        const opts = currentLang === "ar" ? item.optionsAr : item.optionsEn;
        const optsHtml = opts
          .map(
            (opt, oIdx) => `
            <label class="quiz-option">
              <input type="radio" name="q_${idx}" value="${oIdx}" />
              <span>${opt}</span>
            </label>
          `
          )
          .join("");

        return `
          <div class="quiz-question">
            <p><strong>${idx + 1}. ${questionText}</strong></p>
            <div class="quiz-options">${optsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  const resultEl = $("quizResult");
  if (resultEl) {
    resultEl.textContent = "";
  }

  const panelEl = $("quizSection") || $("quizModal") || $("quizBox");
  if (panelEl) {
    panelEl.classList.remove("hidden");
    panelEl.style.display = "block";
  }

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      submitQuiz();
    }
  }, 1000);
}

function submitQuiz() {
  clearInterval(timerInterval);
  if (!activeQuiz) return;

  let score = 0;
  activeQuiz.questions.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q_${idx}"]:checked`);
    if (selected && Number(selected.value) === item.answer) {
      score += 1;
    }
  });

  const resultEl = $("quizResult");
  if (resultEl) {
    const total = activeQuiz.questions.length;
    resultEl.textContent =
      currentLang === "ar"
        ? `نتيجتك: ${score} من ${total}`
        : `Your score: ${score} of ${total}`;
  }
}

function closeQuiz() {
  clearInterval(timerInterval);
  const panelEl = $("quizSection") || $("quizModal") || $("quizBox");
  if (panelEl) {
    panelEl.classList.add("hidden");
    panelEl.style.display = "none";
  }
}

function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const searchInput = $("searchInput");
  renderSubjects(searchInput ? searchInput.value : "");
  if (activeQuiz) {
    const currentSubj = SUBJECTS_DATA.find((s) => s.quiz === activeQuiz);
    if (currentSubj) openQuiz(currentSubj.id);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderSubjects("");

  const langBtn = $("langToggle") || document.querySelector("[data-lang-toggle]");
  if (langBtn) {
    langBtn.addEventListener("click", toggleLanguage);
  }

  const searchInput = $("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderSubjects(e.target.value));
  }

  const submitBtn = $("submitQuizBtn");
  if (submitBtn) {
    submitBtn.addEventListener("click", submitQuiz);
  }

  const closeBtn = $("closeQuizBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeQuiz);
  }
});
