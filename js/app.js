/* CellCollege - vanilla JS single-page app */

const root = document.getElementById("app");

/* ---------------------------------------------------------------------- */
/* Deterministic helpers for courses without hardcoded content yet        */
/* ---------------------------------------------------------------------- */
function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) { h = (h << 5) - h + str.charCodeAt(i); h |= 0; }
  return Math.abs(h);
}
function plannedLectureCount() { return TARGET_LECTURES; }
function plannedQuestionCount() { return TARGET_QUESTIONS; }
function hasContent(code) { return !!CONTENT[code]; }

/* ---------------------------------------------------------------------- */
/* Simple hash router: #/  #/field/ID  #/field/ID/level/N  #/field/ID/level/N/course/N */
/* ---------------------------------------------------------------------- */
function parseRoute() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const route = { fieldId: null, levelIdx: null, courseIdx: null };
  const fi = parts.indexOf("field");
  if (fi >= 0 && parts[fi + 1]) route.fieldId = parts[fi + 1];
  const li = parts.indexOf("level");
  if (li >= 0 && parts[li + 1] != null) route.levelIdx = parseInt(parts[li + 1], 10);
  const ci = parts.indexOf("course");
  if (ci >= 0 && parts[ci + 1] != null) route.courseIdx = parseInt(parts[ci + 1], 10);
  return route;
}
function navTo(hash) { location.hash = hash; }

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);

/* ---------------------------------------------------------------------- */
/* Render                                                                  */
/* ---------------------------------------------------------------------- */
function render() {
  const { fieldId, levelIdx, courseIdx } = parseRoute();
  const field = fieldId ? getField(fieldId) : null;

  root.innerHTML = "";
  const overlay = document.createElement("div");
  overlay.className = "grid-overlay";
  root.appendChild(overlay);

  root.appendChild(renderHeader());

  const inner = document.createElement("div");
  inner.className = "app-inner";
  inner.appendChild(renderBreadcrumb(field, levelIdx, courseIdx));

  if (!field) {
    inner.appendChild(renderHome());
  } else if (levelIdx == null || isNaN(levelIdx)) {
    inner.appendChild(renderFieldScreen(field));
  } else if (courseIdx == null || isNaN(courseIdx)) {
    inner.appendChild(renderLevelScreen(field, levelIdx));
  } else {
    inner.appendChild(renderCourseScreen(field, levelIdx, courseIdx));
  }

  root.appendChild(inner);
  root.appendChild(renderFooter());
  window.scrollTo(0, 0);
}

function renderHeader() {
  const header = document.createElement("div");
  header.className = "site-header";
  header.innerHTML = `
    <div class="brand" onclick="navTo('#/')">
      <span class="brand-mark">C</span>
      <span>CellCollege</span>
    </div>
    <span class="brand-domain">cellcollege.com</span>
  `;
  return header;
}

function renderFooter() {
  const footer = document.createElement("div");
  footer.className = "site-footer";
  footer.textContent = "CellCollege — 5 fields · 20 levels · 160 courses. New courses added regularly.";
  return footer;
}

function renderBreadcrumb(field, levelIdx, courseIdx) {
  const el = document.createElement("div");
  el.className = "crumb";
  let html = `<button class="crumb-item" onclick="navTo('#/')">Fields</button>`;
  if (field) {
    html += `<span class="crumb-sep">›</span><button class="crumb-item" style="--accent:${field.color}" onclick="navTo('#/field/${field.id}')">${field.name}</button>`;
  }
  if (field && levelIdx != null && !isNaN(levelIdx)) {
    html += `<span class="crumb-sep">›</span><button class="crumb-item" style="--accent:${field.color}" onclick="navTo('#/field/${field.id}/level/${levelIdx}')">${LEVEL_NAMES[levelIdx]}</button>`;
  }
  if (field && levelIdx != null && courseIdx != null && !isNaN(courseIdx)) {
    const title = COURSES[field.id][levelIdx][courseIdx];
    html += `<span class="crumb-sep">›</span><span class="crumb-item crumb-current" style="--accent:${field.color}">${title}</span>`;
  }
  el.innerHTML = html;
  return el;
}

/* ---------------------------- Home screen ---------------------------- */
function renderHome() {
  const wrap = document.createElement("div");
  wrap.className = "screen";
  wrap.innerHTML = `
    <div class="hero">
      <span class="hero-eyebrow">Engineering Curriculum</span>
      <h1 class="hero-title">Choose a discipline<span class="hero-dot">.</span></h1>
      <p class="hero-sub">Five fields, four levels each, eight courses per level. Every course pairs a
        lecture guide with a multiple-choice practice bank.</p>
    </div>
    <div class="field-grid">
      ${FIELD_DEFS.map((f) => `
        <div class="corner-frame field-card" style="--accent:${f.color}">
          <span class="cf-corner cf-tl"></span><span class="cf-corner cf-tr"></span>
          <span class="cf-corner cf-bl"></span><span class="cf-corner cf-br"></span>
          <button class="field-card-btn" onclick="navTo('#/field/${f.id}')">
            <div class="field-card-top">
              <span class="field-code">${f.prefix}</span>
            </div>
            <h2 class="field-name">${f.name}</h2>
            <p class="field-tagline">${f.tagline}</p>
            <div class="field-stat-row"><span>4 levels</span><span class="dot-sep">&middot;</span><span>32 courses</span></div>
          </button>
        </div>
      `).join("")}
    </div>
  `;
  return wrap;
}

/* ---------------------------- Field screen ---------------------------- */
function renderFieldScreen(field) {
  const wrap = document.createElement("div");
  wrap.className = "screen";
  const levelDescList = LEVEL_DESC;
  wrap.innerHTML = `
    <button class="back-link" style="--accent:${field.color}" onclick="navTo('#/')">‹ All fields</button>
    <div class="field-header">
      <span class="field-header-icon">${field.prefix[0]}</span>
      <div>
        <h1 class="screen-title">${field.name}</h1>
        <p class="screen-sub">${field.tagline}</p>
      </div>
    </div>
    <div class="level-track">
      ${LEVEL_NAMES.map((name, idx) => `
        <button class="level-row" style="--accent:${field.color}" onclick="navTo('#/field/${field.id}/level/${idx}')">
          <span class="level-num">L${idx + 1}</span>
          <div class="level-text">
            <span class="level-name">${name}</span>
            <span class="level-desc">${levelDescList[idx]}</span>
          </div>
          <span class="level-count">8 courses</span>
          <span class="level-chevron">›</span>
        </button>
      `).join("")}
    </div>
  `;
  return wrap;
}

/* ---------------------------- Level screen ---------------------------- */
function renderLevelScreen(field, levelIdx) {
  const wrap = document.createElement("div");
  wrap.className = "screen";
  const titles = COURSES[field.id][levelIdx];
  wrap.innerHTML = `
    <button class="back-link" style="--accent:${field.color}" onclick="navTo('#/field/${field.id}')">‹ ${field.name}</button>
    <h1 class="screen-title">${LEVEL_NAMES[levelIdx]} <span class="screen-title-muted">— Level ${levelIdx + 1}</span></h1>
    <p class="screen-sub">${LEVEL_DESC[levelIdx]}</p>
    <div class="course-grid">
      ${titles.map((title, idx) => {
        const code = courseCode(field.prefix, levelIdx, idx);
        const ready = hasContent(code);
        return `
          <div class="corner-frame course-card" style="--accent:${field.color}">
            <span class="cf-corner cf-tl"></span><span class="cf-corner cf-tr"></span>
            <span class="cf-corner cf-bl"></span><span class="cf-corner cf-br"></span>
            <button class="course-card-btn" onclick="navTo('#/field/${field.id}/level/${levelIdx}/course/${idx}')">
              ${ready ? `<span class="course-ready-badge">Ready</span>` : ""}
              <span class="course-code">${code}</span>
              <span class="course-title">${title}</span>
              <span class="course-meta">${ready ? CONTENT[code].quiz.length : plannedQuestionCount()} questions &middot; ${ready ? CONTENT[code].lectures.length : plannedLectureCount()} lectures</span>
            </button>
          </div>
        `;
      }).join("")}
    </div>
  `;
  return wrap;
}

/* ---------------------------- Course screen ---------------------------- */
let quizState = null; // reset whenever a course screen mounts

function renderCourseScreen(field, levelIdx, courseIdx) {
  const title = COURSES[field.id][levelIdx][courseIdx];
  const code = courseCode(field.prefix, levelIdx, courseIdx);
  const levelName = LEVEL_NAMES[levelIdx];
  const ready = hasContent(code);

  const wrap = document.createElement("div");
  wrap.className = "screen";
  wrap.innerHTML = `
    <button class="back-link" style="--accent:${field.color}" onclick="navTo('#/field/${field.id}/level/${levelIdx}')">‹ ${levelName}</button>
    <div class="course-header" style="--accent:${field.color}">
      <span class="course-header-code">${code}</span>
      <h1 class="screen-title">${title}</h1>
      <div class="course-header-meta">${field.name} &middot; ${levelName} level</div>
    </div>
    ${ready ? `
      <div class="tabs">
        <button class="tab-btn active" style="--accent:${field.color}" data-tab="lectures">Lectures</button>
        <button class="tab-btn" style="--accent:${field.color}" data-tab="quiz">Quiz</button>
      </div>
      <div class="tab-panel" id="tab-panel"></div>
    ` : `
      <div class="coming-soon">
        <span class="coming-soon-badge">Content coming soon</span>
        <p>This course's lecture guide and question bank haven't been written yet. Reach out and tell us
        which courses to prioritize next — we're filling these in course by course.</p>
      </div>
    `}
  `;

  if (ready) {
    const tabBtns = wrap.querySelectorAll(".tab-btn");
    const panel = wrap.querySelector("#tab-panel");
    quizState = { phase: "setup", count: 10, questions: [], idx: 0, selected: null, score: 0 };

    function showTab(tab) {
      tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
      panel.innerHTML = "";
      if (tab === "lectures") panel.appendChild(renderLectures(field, code));
      else panel.appendChild(renderQuiz(field, code, () => showTab("quiz")));
    }
    tabBtns.forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
    showTab("lectures");
  }

  return wrap;
}

function renderLectures(field, code) {
  const el = document.createElement("div");
  el.className = "lecture-list";
  el.innerHTML = CONTENT[code].lectures.map((l, i) => `
    <div class="lecture-row" style="--accent:${field.color}">
      <span class="lecture-n">${String(i + 1).padStart(2, "0")}</span>
      <div class="lecture-text">
        <span class="lecture-title">${l.title}</span>
        <span class="lecture-summary">${l.summary}</span>
      </div>
    </div>
  `).join("");
  return el;
}

function readBestScore(code) {
  try { return JSON.parse(localStorage.getItem(`cc-best:${code}`) || "null"); } catch { return null; }
}
function writeBestScore(code, record) {
  try { localStorage.setItem(`cc-best:${code}`, JSON.stringify(record)); } catch { /* ignore */ }
}

function renderQuiz(field, code, rerender) {
  const el = document.createElement("div");
  const bank = CONTENT[code].quiz;
  const best = readBestScore(code);

  if (quizState.phase === "setup") {
    el.className = "quiz-setup";
    const options = [5, 10, 15, bank.length];
    el.innerHTML = `
      <p class="quiz-setup-text">This course's bank has <strong>${bank.length}</strong> questions. Pick how many to attempt.</p>
      <div class="count-picker">
        ${[...new Set(options)].map((n) => `<button class="count-chip ${quizState.count === n ? "active" : ""}" style="--accent:${field.color}" data-n="${n}">${n}</button>`).join("")}
      </div>
      ${best ? `<div class="best-score" style="color:${field.color}">Best so far: ${best.score}/${best.total} (${best.pct}%)</div>` : ""}
      <button class="btn-solid" style="--accent:${field.color}">Start quiz</button>
    `;
    el.querySelectorAll(".count-chip").forEach((chip) => chip.addEventListener("click", () => {
      quizState.count = parseInt(chip.dataset.n, 10);
      rerender();
    }));
    el.querySelector(".btn-solid").addEventListener("click", () => {
      const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, quizState.count);
      quizState.questions = shuffled;
      quizState.idx = 0;
      quizState.selected = null;
      quizState.score = 0;
      quizState.phase = "active";
      rerender();
    });
    return el;
  }

  if (quizState.phase === "result") {
    const pct = Math.round((quizState.score / quizState.questions.length) * 100);
    el.className = "quiz-result";
    el.innerHTML = `
      <h3 class="result-score">${quizState.score} / ${quizState.questions.length}</h3>
      <p class="result-pct">${pct}% correct</p>
      <div class="result-actions"><button class="btn-outline">↺ New set</button></div>
    `;
    el.querySelector(".btn-outline").addEventListener("click", () => {
      quizState.phase = "setup";
      rerender();
    });
    return el;
  }

  // active
  const q = quizState.questions[quizState.idx];
  el.className = "quiz-active";
  el.innerHTML = `
    <div class="quiz-ruler">
      ${quizState.questions.map((_, i) => `<span class="ruler-tick ${i < quizState.idx ? "done" : ""} ${i === quizState.idx ? "now" : ""}" style="--accent:${field.color}"></span>`).join("")}
    </div>
    <span class="quiz-progress-label">Question ${quizState.idx + 1} of ${quizState.questions.length}</span>
    <h3 class="quiz-question">${q.q}</h3>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" style="--accent:${field.color}" data-i="${i}" ${quizState.selected != null ? "disabled" : ""}>
          <span class="opt-letter">${"ABCD"[i]}</span><span>${opt}</span>
        </button>
      `).join("")}
    </div>
    <div id="quiz-explain-slot"></div>
  `;

  if (quizState.selected != null) {
    el.querySelectorAll(".quiz-option").forEach((btn) => {
      const i = parseInt(btn.dataset.i, 10);
      if (i === q.correct) btn.classList.add("correct");
      else if (i === quizState.selected) btn.classList.add("incorrect");
    });
    const slot = el.querySelector("#quiz-explain-slot");
    slot.innerHTML = `
      <div class="quiz-explain">
        <p>${q.explain}</p>
        <button class="btn-solid" style="--accent:${field.color}">${quizState.idx + 1 < quizState.questions.length ? "Next question" : "See results"}</button>
      </div>
    `;
    slot.querySelector(".btn-solid").addEventListener("click", () => {
      if (quizState.idx + 1 < quizState.questions.length) {
        quizState.idx += 1;
        quizState.selected = null;
      } else {
        const pct = Math.round((quizState.score / quizState.questions.length) * 100);
        const prevBest = readBestScore(code);
        if (!prevBest || pct > prevBest.pct) {
          writeBestScore(code, { pct, score: quizState.score, total: quizState.questions.length });
        }
        quizState.phase = "result";
      }
      rerender();
    });
  } else {
    el.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.dataset.i, 10);
        quizState.selected = i;
        if (i === q.correct) quizState.score += 1;
        rerender();
      });
    });
  }

  return el;
}
