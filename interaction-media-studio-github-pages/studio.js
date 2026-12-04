"use strict";
const ui = {
skip:["跳至主要內容","Skip to content"], overview:["課程總覽","Overview"],modules:["學習模組","Modules"],lab:["互動實驗","Lab"],resources:["學習資源","Resources"],progress:["學習歷程","Progress"],
course:["大葉大學設計系 · 16 週課程","Da-Yeh University · Design · 16 weeks"],heading:["互動媒體設計","Interaction Media Design"],heroSub:["Interaction Media Design","Design studio"],intro:["從使用者研究、介面設計到可操作的 Figma 原型。用觀察和測試修正設計，並在評圖中說明每一項決策如何幫助使用者。","Go from user research and interface design to a working Figma prototype. Use testing to improve your design and explain how your decisions help users."],
start:["開始學習","Start learning"],try:["試做互動實驗","Try the lab"],output:["學期設計成果","Course deliverables"],weeks:["16 週","16 weeks"],research:["使用者研究","User research"],ui:["介面與系統","UI and systems"],prototype:["互動原型","Prototyping"],critique:["設計評圖","Design critique"],rOut:["訪談洞察與需求定義","Interview insights and user needs"],uOut:["任務流程與元件變體","Task flows and component variants"],pOut:["Figma 原型與任務測試","Figma prototype and task testing"],cOut:["前後比較與設計論證","Before/after evidence and rationale"],
moduleNote:["選擇階段與週次，閱讀設計概念、完成實作並檢核理解。","Choose a phase and a week to study a concept, practice it, and check your understanding."],labTitle:["介面實驗室","Interface lab"],labNote:["設定 A、B 兩版，操作同一個送出任務，觀察介面優先順序與送出回饋。","Compare two interfaces on the same submission task. Observe action visibility and confirmation feedback."],settings:["實驗設定","Experiment settings"],emphasis:["版本 B｜主按鈕醒目程度","Version B · Primary action prominence"],high:["高｜實心底色","High · Solid fill"],low:["低｜文字按鈕","Low · Text button"],showFeedback:["版本 B｜顯示送出成功回饋","Version B · Show confirmation"],labPrompt:["在 A、B 各送出一次。哪一版較容易辨認主要操作？你如何知道已送出？","Submit once in each version. Which makes the primary action easier to find? How can you tell whether it worked?"],observation:["記錄一項觀察與下一步","Record an observation and next step"],save:["儲存觀察","Save observation"],versionA:["A｜基準版","A · Baseline"],versionB:["B｜比較版","B · Comparison"],mockTag:["校園展覽","Campus exhibition"],mockTitle:["預約參觀","Book a visit"],mockCopy:["週五 14:00 · 設計館","Friday 2 p.m. · Design Hall"],submit:["送出預約","Submit booking"],simulation:["教學模擬。設計判斷可在真人任務測試中再驗證。","This is a simulation. Validate your observations with participants in a task-based test."],
local:["紀錄儲存在目前的瀏覽器，可匯出自我檢核與實驗觀察。","Records stay in this browser. You can export your self-checks and lab observations."],week:["週次","Week"],topic:["主題","Topic"],quiz:["自我檢核","Self-check"],practice:["實作狀態","Practice status"],export:["匯出 CSV","Export CSV"],print:["列印學習歷程","Print progress"],footer:["互動媒體設計 · 劉宜芬","Interaction Media Design · Yifen Liu"],top:["回到頁首","Back to top"],
goal:["本週目標","Learning goal"],term:["詞彙卡","Term card"],task:["實作任務","Studio task"],listen:["朗讀單元","Read aloud"],stop:["停止朗讀","Stop narration"],retry:["清除本週作答","Reset this answer"],completed:["標記實作完成","Mark practice complete"],undo:["取消完成標記","Unmark practice complete"],correct:["答對了。","Correct."],wrong:["再想一想。","Try again."],unanswered:["未作答","Unanswered"],passed:["答對","Correct"],attempted:["待再練習","Try again"],done:["已完成","Complete"],todo:["尚未完成","Incomplete"],weekLabel:["第 {n} 週","Week {n}"],quizTotal:["檢核答對週數","Correct weekly self-checks"],taskTotal:["完成實作週數","Completed studio tasks"],labTotal:["實驗操作次數","Lab submissions"],confirmed:["預約成功｜週五 14:00","Booking confirmed · Friday 2 p.m."],saved:["已儲存觀察。","Observation saved."],empty:["請先填寫觀察內容。","Enter an observation first."],unavailable:["目前無法使用瀏覽器儲存。可在離開前匯出 CSV。","Browser storage is unavailable. Export the CSV before leaving."],noSpeech:["此瀏覽器不支援朗讀。","Narration is unavailable in this browser."],download:["下載 Markdown","Download Markdown"]
};
const phases = ["research","ui","prototype","critique"];
const key = "interaction-media-studio-v1";
const $ = selector => document.querySelector(selector);
let language = 0;
let week = 0;
let speaking = false;
let writable = true;
const results = {a:false,b:false};
let record = {answers:{}, tasks:{}, submissions:0, observation:""};
try {
  const saved = localStorage.getItem(key);
  if (saved) record = {...record, ...JSON.parse(saved)};
} catch {writable = false;}

const t = name => ui[name][language];
const weekName = index => t("weekLabel").replace("{n}",index + 1);
const resourceData = [
  [["訪談與旅程圖","Interview & journey map"],["從原始觀察到設計機會的紀錄表。","A worksheet for turning observations into design opportunities."],
  [["研究問題","情境與任務","訪談問題","原話或觀察","旅程階段","痛點與設計機會"],["Research question","Context and task","Interview questions","Quote or observation","Journey stage","Pain point and opportunity"]]],
  [["可用性測試","Usability test sheet"],["記錄成功條件、測試行為與迭代決策。","Record success criteria, observed behavior, and design changes."],
  [["目標與任務","成功條件","觀察與停頓","錯誤與求助","優先修正","重測結果"],["Goal and tasks","Success criteria","Observations and hesitations","Errors and requests for help","Priority fix","Retest result"]]],
  [["設計評圖","Design critique guide"],["以問題、證據、修改和效益編排設計說明。","Explain choices through problem, evidence, revision, and user benefit."],
  [["使用者與問題","觀察證據","修改前後","對使用者的效益","限制與下一步"],["User and problem","Observation","Before and after","User benefit","Limitations and next step"]]]
];

function persist() {
  try {localStorage.setItem(key, JSON.stringify(record));}
  catch {writable = false;}
  $("#storage-status").textContent = writable ? "" : t("unavailable");
}

function download(file, content, type) {
  const url = URL.createObjectURL(new Blob([content],{type}));
  const link = document.createElement("a");
  link.href = url;
  link.download = file;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderResources() {
  $("#resource-grid").innerHTML = resourceData.map(([title,copy],index) => `
    <article class="panel"><h3>${title[language]}</h3><p>${copy[language]}</p>
    <button data-resource="${index}" class="secondary">${t("download")}</button></article>`).join("");
}

function renderNavigation() {
  const phase = Math.floor(week / 4);
  $("#module-buttons").innerHTML = phases.map((name,index) => `
    <button type="button" data-phase="${index}" aria-pressed="${phase === index}">
    <strong>${t(name)}</strong><br><span>${weekName(index*4)}–${weekName(index*4+3)}</span></button>`).join("");
  $("#week-buttons").innerHTML = lessons.slice(phase*4,phase*4+4).map((lesson,index) => {
    const position = phase*4+index;
    return `<button type="button" class="week-button" data-week="${position}" aria-pressed="${position === week}">
    <small>${weekName(position)}</small>${lesson[language][0]}</button>`;
  }).join("");
}

function feedback(lesson) {
  const answer = record.answers[week];
  return answer === undefined ? "" : answer === 0 ? `${t("correct")} ${lesson[10]}` : t("wrong");
}

function renderLesson() {
  const lesson = lessons[week][language];
  const optionOrder = [1,2];
  optionOrder.splice(week % 3,0,0);
  $("#lesson").innerHTML = `
    <div class="lesson-meta"><p class="eyebrow">${weekName(week)}</p>
    <button id="speak" type="button" class="secondary">${t("listen")}</button></div>
    <h2 id="lesson-heading" tabindex="-1">${lesson[0]}</h2>
    <p><strong>${t("goal")}</strong> · ${lesson[1]}</p><p>${lesson[2]}</p>
    <details><summary>${t("term")} · ${lesson[3]} / <span lang="${language ? "zh-Hant" : "en"}">${lessons[week][1-language][3]}</span></summary><p>${lesson[4]}</p></details>
    <div class="lesson-block"><h3>${t("task")}</h3><p>${lesson[5]}</p>
    <button id="complete" type="button" class="secondary" aria-pressed="${Boolean(record.tasks[week])}">${record.tasks[week] ? t("undo") : t("completed")}</button></div>
    <div class="lesson-block"><h3>${t("quiz")}</h3><p>${lesson[6]}</p>
    <div class="answers">${optionOrder.map((choice,index) => `<button type="button" class="answer" data-answer="${choice}" aria-pressed="${record.answers[week] === choice}">${"ABC"[index]}. ${lesson[7+choice]}</button>`).join("")}</div>
    <p id="answer-status" role="status" class="status">${feedback(lesson)}</p>
    <button id="retry" type="button" class="secondary">${t("retry")}</button></div>`;
}

function renderProgress() {
  const correct = Object.values(record.answers).filter(answer => answer === 0).length;
  const complete = Object.values(record.tasks).filter(Boolean).length;
  $("#stats").innerHTML = [[`${correct} / 16`,"quizTotal"],[`${complete} / 16`,"taskTotal"],[record.submissions,"labTotal"]].map(([value,label]) =>
    `<div class="stat"><strong>${value}</strong>${t(label)}</div>`).join("");
  $("#progress-rows").innerHTML = lessons.map((lesson,index) =>
    `<tr><td>${weekName(index)}</td><td>${lesson[language][0]}</td><td>${answerLabel(index)}</td><td>${taskLabel(index)}</td></tr>`).join("");
}
function answerLabel(index) {
  return t(record.answers[index] === undefined ? "unanswered" : record.answers[index] === 0 ? "passed" : "attempted");
}
function taskLabel(index) {
  return t(record.tasks[index] ? "done" : "todo");
}
function renderLab() {
  for (const preview of document.querySelectorAll(".mock")) {
    const version = preview.dataset.version;
    const button = preview.querySelector("button");
    if (version === "b") button.className = `${$("#emphasis").value === "high" ? "primary" : "text-button"} lab-submit`;
    const showFeedback = version === "a" || $("#confirmation").checked;
    preview.querySelector(".lab-result").textContent = results[version] && showFeedback ? t("confirmed") : "";
  }
}
function stopSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speaking = false;
  if ($("#speak")) $("#speak").textContent = t("listen");
}
function readLesson() {
  if (!("speechSynthesis" in window)) {
    $("#answer-status").textContent = t("noSpeech");
    return;
  }
  if (speaking) {
    stopSpeech();
    return;
  }
  const content = lessons[week][language];
  const utterance = new SpeechSynthesisUtterance(content.slice(0,6).join("。 "));
  utterance.lang = language ? "en-US" : "zh-TW";
  utterance.rate = .92;
  utterance.onend = utterance.onerror = () => {speaking = false; $("#speak").textContent = t("listen");};
  speaking = true;
  $("#speak").textContent = t("stop");
  window.speechSynthesis.speak(utterance);
}
function renderLanguage() {
  document.documentElement.lang = language ? "en" : "zh-Hant";
  for (const item of document.querySelectorAll("[data-ui]")) item.textContent = t(item.dataset.ui);
  $("#language").textContent = language ? "繁中" : "EN";
  $("#language").lang = language ? "zh-Hant" : "en";
  $("#language").setAttribute("aria-label", language ? "切換成繁體中文" : "Switch to English");
  $("#storage-status").textContent = writable ? "" : t("unavailable");
  $("#save-status").textContent = "";
  renderNavigation();
  renderLesson();
  renderLab();
  renderProgress();
  renderResources();
}
function selectWeek(index, selector) {
  stopSpeech();
  week = index;
  renderNavigation();
  renderLesson();
  $(selector).focus({preventScroll:true});
}

$("#language").addEventListener("click", () => {
  stopSpeech();
  language = 1-language;
  renderLanguage();
});
$("#module-buttons").addEventListener("click", event => {
  const button = event.target.closest("[data-phase]");
  if (button) selectWeek(Number(button.dataset.phase)*4,`[data-phase="${button.dataset.phase}"]`);
});
$("#week-buttons").addEventListener("click", event => {
  const button = event.target.closest("[data-week]");
  if (button) selectWeek(Number(button.dataset.week),`[data-week="${button.dataset.week}"]`);
});
$("#lesson").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "speak") {
    readLesson();
    return;
  }
  if (button.id === "complete") {
    record.tasks[week] = !record.tasks[week];
    button.setAttribute("aria-pressed", Boolean(record.tasks[week]));
    button.textContent = t(record.tasks[week] ? "undo" : "completed");
  } else if (button.id === "retry") {
    delete record.answers[week];
  } else if (button.dataset.answer !== undefined) {
    record.answers[week] = Number(button.dataset.answer);
  }
  for (const option of document.querySelectorAll("[data-answer]")) {
    option.setAttribute("aria-pressed", record.answers[week] === Number(option.dataset.answer));
  }
  $("#answer-status").textContent = feedback(lessons[week][language]);
  persist();
  renderProgress();
});
for (const button of document.querySelectorAll(".lab-submit")) {
  button.addEventListener("click", () => {
    results[button.closest(".mock").dataset.version] = true;
    record.submissions++;
    persist();
    renderLab();
    renderProgress();
  });
}
for (const id of ["#emphasis","#confirmation"]) {
  $(id).addEventListener("change", () => {results.b = false; renderLab();});
}
$("#observation").value = record.observation;
$("#save-observation").addEventListener("click", () => {
  const observation = $("#observation").value.trim();
  if (!observation) {
    $("#save-status").textContent = t("empty");
    $("#observation").focus();
    return;
  }
  record.observation = observation;
  persist();
  $("#save-status").textContent = t(writable ? "saved" : "unavailable");
});
$("#resource-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-resource]");
  if (!button) return;
  const [title,copy,fields] = resourceData[Number(button.dataset.resource)];
  const documentText = [`# ${title[language]}`,copy[language],...fields[language].map(field => `## ${field}\n\n…`)].join("\n\n");
  download(["research-worksheet.md","usability-test.md","critique-guide.md"][button.dataset.resource], documentText, "text/markdown;charset=utf-8");
});
$("#export").addEventListener("click", () => {
  const rows = [[t("week"),t("topic"),t("quiz"),t("practice")], ...lessons.map((lesson,index) => [weekName(index),lesson[language][0],answerLabel(index),taskLabel(index)]), [], [t("labTotal"),String(record.submissions)], [t("observation"),record.observation]];
  const escape = cell => '"' + (/^\s*[=+\-@\t\r\n]/.test(cell) ? "'" + cell : cell).replaceAll('"','""') + '"';
  download("interaction-media-progress.csv", "\uFEFF" + rows.map(row => row.map(escape).join(",")).join("\r\n"), "text/csv;charset=utf-8");
});
$("#print").addEventListener("click", () => window.print());
renderLanguage();
