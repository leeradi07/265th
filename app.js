// app.js

// State management
let currentSubjectKey = "korean";
let evaluationData = {}; // Saved state: { subjectKey: { grades: { stdId: grade }, comment: text } }

// General subject attitude sentences to append when only 1 standard is graded
const GENERAL_ATTITUDES = {
  korean: [
    "교과의 기본 개념을 성실히 학습하며 성찰적인 배움 태도를 유지함.",
    "바른 자세로 소통하는 활동에 즐겁게 임하며 언어 감수성이 풍부함.",
    "과제 수행력이 우수하며 국어 수업 중 다양한 질문에 정성껏 응함.",
    "의사소통에서 배려심 있는 단어를 적극적으로 구사하여 공동체에 기여함.",
    "언어 규칙의 올바른 실천을 위해 자기 행동을 조용히 성찰하는 면모가 돋보임."
  ],
  social: [
    "주변의 여러 현상에 흥미를 가지고 사회적 탐구 능력을 기르려 함.",
    "의사소통과 모둠 의논에서 적극적이고 책임감 있는 태도로 공헌함.",
    "다채로운 시각 정보를 읽어내는 학습 태도를 기르기 위해 끈기 있게 집중함.",
    "학급 질서를 잘 지키며 민주적인 규칙의 소중함을 깊이 있게 성찰함.",
    "사료 탐구에 지적인 호기심을 지니고 수업 중 질의응답에 즐겁게 참여함."
  ],
  math: [
    "수학적 원리에 주의를 기울이며 차분하고 꼼꼼한 태도로 문제를 해결함.",
    "과제 완수 의지가 강하며 오답 원인을 스스로 찾아 분석하는 능력이 돋보임.",
    "수학 공부에 대한 긍정적인 가치관을 가지고 배움에 꾸준히 전념함.",
    "수식의 형태를 넘어 계산 절차를 정형화하여 완성하려 정성을 다함.",
    "모둠 연산 게임에 협력하며 급우들과 학습의 성과를 나누고자 함."
  ],
  science: [
    "과학적 실험 활동에 질서와 규칙을 준수하며 안전하게 탐구함.",
    "생명과 지구 환경의 소중함을 깨닫고 생태적인 상상력을 길러 감.",
    "실험 관찰 기록을 사실적이고 가독성 있게 정리하는 학습 성실함이 우수함.",
    "자연 현상의 인과 관계 규명에 풍부한 관심과 질문을 표출함.",
    "모둠 협동 탐구에서 자신의 역할을 기꺼이 수행하며 협력을 촉진함."
  ],
  moral: [
    "도덕적 약속과 실천에 자발적으로 임하며 정직한 양심의 가치를 존중함.",
    "타인을 먼저 배려하고 이타적인 학급 봉사에 솔선수범하는 자세를 지님.",
    "자주적인 생활 습관을 바르게 확립하여 스스로 하루 일정을 성찰함.",
    "배운 도덕 덕목을 실제 삶 속에서 적극 적용하기 위해 마음을 씀.",
    "학급 규칙 준수와 평화적 학급 문화 조성에 정직한 실천력으로 동참함."
  ],
  practical: [
    "실습 기구의 쓰임새를 이해하고 규칙을 지켜 안전하게 사용함.",
    "생활 환경의 소중함을 인지하며 절약과 친환경 소비를 적극 실천함.",
    "생활 자원 관리 계획을 성실하게 작성하여 자기 관리력을 기르고자 함.",
    "생명을 아끼고 사육장을 청결하게 돌보는 따뜻한 실천 의지를 보임.",
    "실과 실습 결과물 완성도가 우수하며 뒷정리에 책임을 다함."
  ],
  physical: [
    "체육 활동에 매너 있게 참여하며 상대 팀을 배려하고 격려함.",
    "건강과 체력 증진의 가치를 이해하고 운동장에 나설 때 최선을 다해 운동함.",
    "운동 실습 안전 수칙을 명확하게 실천하며 부상 예방에 주의를 기울임.",
    "신체 한계를 극복하려는 끈기 있고 규칙적인 스포츠맨십을 보여줌.",
    "모둠원들과 원활하게 소통하여 신체 게임 속 전략을 조화롭게 이행함."
  ],
  music: [
    "음악의 리듬과 셈여림을 온몸으로 느끼며 음악 활동에 흥미롭게 참여함.",
    "바른 호흡과 가창 자세를 유지하며 곡의 어울리는 정서를 잘 표현함.",
    "정간보나 기보법 독보 학습에 성실히 응하며 악기 연주법을 꾸준히 연습함.",
    "급우들과 함께 음악 소리를 모아 조화롭게 소통하는 즐거움을 경험함.",
    "전통 국악과 현대 음악의 다양성을 배움의 열정으로 깊이 있게 받아들임."
  ],
  art: [
    "조형 원리와 미술 기법을 작품에 풍부하게 담아내려 시도함.",
    "미술 도구를 올바르고 안전하게 사용하며 작품 완성을 위해 성실성을 보임.",
    "미술 작품 속에 담긴 미적 특성에 주의를 기울이며 심미안을 기름.",
    "친구의 시각 표현 방식을 존중하고 감상 비평을 다정하게 주고받음.",
    "공간 균형과 재료 활용에서 자신만의 독특한 창의적 발상을 가미함."
  ],
  english: [
    "영어 공부에 대한 건전한 동기를 안정적으로 유지하며 수업에 적극 임함.",
    "실제 대화 연극이나 챈트 활동에서 자신감 넘치는 태도로 발화함.",
    "단어와 구문의 철자법 규칙을 꼼꼼하게 복습하여 오류를 최소화함.",
    "영어 독해 시 모르는 낱말을 찾아 해결하려 성실히 노력함.",
    "상대방이 질문할 때 끝까지 듣고 성의 있는 자세로 답변함."
  ]
};

// Map alternate key
GENERAL_ATTITUDES.practical_arts = GENERAL_ATTITUDES.practical;

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage();
  renderSubjectTabs();
  renderWorkspace();
  setupEventListeners();
});

// Load data from localStorage
function loadFromLocalStorage() {
  const savedData = localStorage.getItem("comprehensive_comment_generator_drafts");
  if (savedData) {
    try {
      evaluationData = JSON.parse(savedData);
    } catch (e) {
      console.error("Error parsing saved comments data", e);
      evaluationData = {};
    }
  }
  
  // Ensure basic object structure for all subjects
  Object.keys(SUBJECTS_DATA).forEach(subKey => {
    if (!evaluationData[subKey]) {
      evaluationData[subKey] = {
        grades: {},
        comment: ""
      };
    }
  });
}

// Save data to localStorage
function saveToLocalStorage() {
  localStorage.setItem("comprehensive_comment_generator_drafts", JSON.stringify(evaluationData));
}

// Render subject tabs at the top
function renderSubjectTabs() {
  const tabContainer = document.getElementById("subjectTabs");
  tabContainer.innerHTML = "";
  
  Object.keys(SUBJECTS_DATA).forEach(subKey => {
    if (subKey === "practical_arts") return; // skip duplicate key
    const subject = SUBJECTS_DATA[subKey];
    
    const tab = document.createElement("button");
    tab.className = `subject-tab ${subKey === currentSubjectKey ? 'active' : ''}`;
    tab.textContent = subject.name;
    tab.addEventListener("click", () => selectSubject(subKey));
    tabContainer.appendChild(tab);
  });
}

// Switch selected subject
function selectSubject(subKey) {
  currentSubjectKey = subKey;
  renderSubjectTabs();
  renderWorkspace();
}

// Render main workspace area based on currentSubject
function renderWorkspace() {
  const subject = SUBJECTS_DATA[currentSubjectKey];
  document.getElementById("subjectTitle").textContent = `${subject.name}과 평가계획 및 종합의견 생성`;
  document.getElementById("subjectDesc").textContent = `해당 교과의 성취기준별로 평가 단계(상/중/하)를 클릭하면 우측에 적합한 종합의견 예시안 5개가 실시간 조합되어 나타납니다.`;
  
  const listContainer = document.getElementById("standardsList");
  listContainer.innerHTML = "";
  
  const subjectGrades = evaluationData[currentSubjectKey].grades || {};
  
  // Setup Quick Grader Segmented Options UI
  resetQuickGraderUI();
  
  // Render standards
  subject.standards.forEach(std => {
    const currentGrade = subjectGrades[std.id] || "";
    
    const card = document.createElement("div");
    card.className = "standard-card";
    card.innerHTML = `
      <div class="standard-header">
        <div class="standard-title">${std.title}</div>
        <span class="standard-code">${std.code}</span>
      </div>
      <div class="card-grader">
        <button class="grade-btn ${currentGrade === '상' ? 'active 상' : ''}" data-std-id="${std.id}" data-grade="상">
          상
          <span class="grade-btn-desc">우수함</span>
        </button>
        <button class="grade-btn ${currentGrade === '중' ? 'active 중' : ''}" data-std-id="${std.id}" data-grade="중">
          중
          <span class="grade-btn-desc">보통임</span>
        </button>
        <button class="grade-btn ${currentGrade === '하' ? 'active 하' : ''}" data-std-id="${std.id}" data-grade="하">
          하
          <span class="grade-btn-desc">노력요함</span>
        </button>
      </div>
    `;
    
    // Add grading click listener
    card.querySelectorAll(".grade-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const stdId = btn.getAttribute("data-std-id");
        const grade = btn.getAttribute("data-grade");
        setGradeForStandard(stdId, grade);
      });
    });
    
    listContainer.appendChild(card);
  });
  
  // Load saved text to Editor
  const savedComment = evaluationData[currentSubjectKey].comment || "";
  document.getElementById("opinionEditor").value = savedComment;
  
  // Render Generated Opinions List on the right
  generateOpinions();
}

// Reset Quick Grader UI values
function resetQuickGraderUI() {
  document.querySelectorAll(".segmented-option").forEach(btn => {
    btn.classList.remove("active");
  });
  
  const subject = SUBJECTS_DATA[currentSubjectKey];
  const subjectGrades = evaluationData[currentSubjectKey].grades || {};
  
  if (subject.standards.length === 0) return;
  
  const firstGrade = subjectGrades[subject.standards[0].id];
  if (!firstGrade) return;
  
  const allSame = subject.standards.every(std => subjectGrades[std.id] === firstGrade);
  if (allSame) {
    const targetBtn = document.querySelector(`.segmented-option.${firstGrade}`);
    if (targetBtn) targetBtn.classList.add("active");
  }
}

// Set grade for a specific achievement standard
function setGradeForStandard(stdId, grade) {
  if (!evaluationData[currentSubjectKey].grades) {
    evaluationData[currentSubjectKey].grades = {};
  }
  
  // Toggle off if clicked active
  if (evaluationData[currentSubjectKey].grades[stdId] === grade) {
    delete evaluationData[currentSubjectKey].grades[stdId];
  } else {
    evaluationData[currentSubjectKey].grades[stdId] = grade;
  }
  
  saveToLocalStorage();
  renderWorkspace();
}

// Apply one grade to all standards of current subject (Quick Grader)
function quickGradeAll(grade) {
  const subject = SUBJECTS_DATA[currentSubjectKey];
  if (!evaluationData[currentSubjectKey].grades) {
    evaluationData[currentSubjectKey].grades = {};
  }
  
  const allSame = subject.standards.every(std => evaluationData[currentSubjectKey].grades[std.id] === grade);
  
  subject.standards.forEach(std => {
    if (allSame) {
      delete evaluationData[currentSubjectKey].grades[std.id];
    } else {
      evaluationData[currentSubjectKey].grades[std.id] = grade;
    }
  });
  
  saveToLocalStorage();
  renderWorkspace();
}

// Opinion Generation Engine
function generateOpinions() {
  const subject = SUBJECTS_DATA[currentSubjectKey];
  const subjectGrades = evaluationData[currentSubjectKey].grades || {};
  const listContainer = document.getElementById("opinionList");
  
  // Filter graded standards
  const gradedStds = subject.standards.filter(std => subjectGrades[std.id]);
  
  if (gradedStds.length === 0) {
    listContainer.innerHTML = `
      <div class="no-opinion-placeholder">
        <span>💡</span>
        <p>성취기준의 상/중/하 평정을 선택하시면<br>자동으로 종합의견 예시안이 생성됩니다.</p>
      </div>
    `;
    return;
  }
  
  listContainer.innerHTML = "";
  
  // We want to generate exactly 5 comprehensive comments of 2-3 sentences, ending in "함."
  for (let optIdx = 0; optIdx < 5; optIdx++) {
    let combinedSentences = [];
    
    if (gradedStds.length === 1) {
      // 1 standard graded: Pick sentence from that standard + pick subject attitude sentence
      const std = gradedStds[0];
      const grade = subjectGrades[std.id];
      const standardSentence = std.levels[grade][optIdx];
      const generalSentence = GENERAL_ATTITUDES[currentSubjectKey][optIdx];
      
      combinedSentences.push(standardSentence);
      combinedSentences.push(generalSentence);
      
    } else if (gradedStds.length === 2) {
      // 2 standards graded: Pick sentence from Standard 1 + Sentence from Standard 2
      gradedStds.forEach(std => {
        const grade = subjectGrades[std.id];
        combinedSentences.push(std.levels[grade][optIdx]);
      });
      
    } else {
      // 3 or more standards graded: To prevent comments from being too long,
      // dynamically pick 2 or 3 standards based on the option index to vary comments
      const count = Math.min(3, gradedStds.length);
      for (let c = 0; c < count; c++) {
        const stdIdx = (optIdx + c) % gradedStds.length;
        const std = gradedStds[stdIdx];
        const grade = subjectGrades[std.id];
        combinedSentences.push(std.levels[grade][optIdx]);
      }
    }
    
    // Join sentences.
    const fullComment = combinedSentences.join(" ");
    
    // Render Card
    const opCard = document.createElement("div");
    opCard.className = "opinion-card";
    opCard.innerHTML = `
      <div class="opinion-card-header">
        <span>예시안 ${optIdx + 1}</span>
        <span>클릭하여 에디터로 복사</span>
      </div>
      <div class="opinion-card-content">${fullComment}</div>
    `;
    
    // Click card to copy to editor
    opCard.addEventListener("click", () => {
      document.getElementById("opinionEditor").value = fullComment;
      saveCurrentComment(fullComment);
      showToast(`예시안 ${optIdx + 1}이 에디터에 적용되었습니다.`);
    });
    
    listContainer.appendChild(opCard);
  }
}

// Save custom comment text
function saveCurrentComment(text) {
  evaluationData[currentSubjectKey].comment = text;
  saveToLocalStorage();
}

// Show feedback Toast notification
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Event Listeners setup
function setupEventListeners() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    const body = document.body;
    if (body.getAttribute("data-theme") === "dark") {
      body.removeAttribute("data-theme");
      document.getElementById("themeToggle").textContent = "🌙";
    } else {
      body.setAttribute("data-theme", "dark");
      document.getElementById("themeToggle").textContent = "☀️";
    }
  });
  
  // Quick grading segmented controls
  document.querySelectorAll(".segmented-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const grade = btn.getAttribute("data-grade");
      quickGradeAll(grade);
    });
  });
  
  // Editor change auto-saving
  document.getElementById("opinionEditor").addEventListener("input", (e) => {
    saveCurrentComment(e.target.value);
  });
  
  // Editor Copy button
  document.getElementById("btnCopy").addEventListener("click", () => {
    const editor = document.getElementById("opinionEditor");
    editor.select();
    document.execCommand("copy");
    showToast("클립보드에 의견이 복사되었습니다.");
  });
}
