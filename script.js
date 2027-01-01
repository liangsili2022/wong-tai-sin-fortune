(function () {
  "use strict";

  const LEVELS = new Set(["上上", "上吉", "中吉", "中平", "下下"]);
  const ASPECTS = [
    ["career", "事业"],
    ["wealth", "财运"],
    ["love", "姻缘"],
    ["health", "身体"]
  ];
  const REQUIRED = ["title", "poem", "explanation", "meaning", "career", "wealth", "love", "health"];

  const drawBtn = document.getElementById("drawBtn");
  const resetBtn = document.getElementById("resetBtn");
  const statusEl = document.getElementById("status");
  const resultEl = document.getElementById("result");
  const stickNumber = document.getElementById("stickNumber");
  const stick = document.getElementById("lotteryStick");

  let fortunes = [];
  let lastNumber = null;
  let drawing = false;

  function setStatus(message, isError) {
    statusEl.textContent = message;
    statusEl.classList.toggle("is-error", Boolean(isError));
    statusEl.setAttribute("role", isError ? "alert" : "status");
  }

  function validate(data) {
    if (!Array.isArray(data) || data.length !== 100) {
      return "签文需要正好 100 支，当前无法求签。";
    }
    const seen = new Set();
    for (const item of data) {
      const number = item && item.number;
      if (!Number.isInteger(number) || number < 1 || number > 100 || seen.has(number)) {
        return "签号不完整或有重复，当前无法求签。";
      }
      seen.add(number);
      if (!LEVELS.has(item.level)) {
        return "第" + number + "签的签等无法识别。";
      }
      for (const key of REQUIRED) {
        if (!String(item[key] || "").trim()) {
          return "第" + number + "签缺少内容。";
        }
      }
    }
    return "";
  }

  function readData() {
    const holder = document.getElementById("fortune-data");
    if (!holder) {
      throw new Error("页面缺少签文数据。");
    }
    let data;
    try {
      data = JSON.parse(holder.textContent);
    } catch (error) {
      throw new Error("签文数据无法读取。");
    }
    const problem = validate(data);
    if (problem) {
      throw new Error(problem);
    }
    return data;
  }

  function pick() {
    let item = fortunes[Math.floor(Math.random() * fortunes.length)];
    if (fortunes.length > 1) {
      while (item.number === lastNumber) {
        item = fortunes[Math.floor(Math.random() * fortunes.length)];
      }
    }
    lastNumber = item.number;
    return item;
  }

  function fillText(id, text) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = text;
    }
  }

  function showResult(item) {
    fillText("resultTitle", "第" + item.number + "签 · " + item.title);
    fillText("resultLevel", item.level);
    fillText("resultPoem", item.poem);
    fillText("resultExplanation", item.explanation);
    fillText("resultMeaning", item.meaning);

    const aspects = document.getElementById("resultAspects");
    aspects.replaceChildren();
    for (const [key, label] of ASPECTS) {
      const wrap = document.createElement("div");
      const term = document.createElement("dt");
      const detail = document.createElement("dd");
      term.textContent = label;
      detail.textContent = item[key];
      wrap.append(term, detail);
      aspects.append(wrap);
    }

    const link = document.getElementById("resultCatalogLink");
    link.href = "#sign-" + item.number;
    link.textContent = "在目录中打开第" + item.number + "签";

    document.querySelectorAll(".sign.is-current").forEach((el) => {
      el.classList.remove("is-current");
    });
    const sign = document.getElementById("sign-" + item.number);
    if (sign) {
      sign.classList.add("is-current");
      const details = sign.querySelector("details");
      if (details) {
        details.open = true;
      }
    }

    if (stickNumber) {
      stickNumber.textContent = String(item.number);
    }
    resultEl.hidden = false;
    setStatus("已抽出第" + item.number + "签，" + item.title + "，" + item.level + "。");
    document.getElementById("resultTitle").focus();
  }

  function draw() {
    if (drawing || drawBtn.disabled || fortunes.length === 0) {
      return;
    }
    drawing = true;
    drawBtn.disabled = true;
    drawBtn.textContent = "求签中";
    setStatus("正在求签。");
    if (stick) {
      stick.classList.add("is-shaking");
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      if (stick) {
        stick.classList.remove("is-shaking");
      }
      showResult(pick());
      drawBtn.hidden = true;
      drawBtn.disabled = false;
      drawBtn.textContent = "求签";
      resetBtn.hidden = false;
      drawing = false;
    }, reduceMotion ? 0 : 900);
  }

  function reset() {
    resultEl.hidden = true;
    resetBtn.hidden = true;
    drawBtn.hidden = false;
    drawBtn.disabled = false;
    drawBtn.textContent = "求签";
    if (stickNumber) {
      stickNumber.textContent = "?";
    }
    setStatus("可以重新求签。");
    drawBtn.focus();
  }

  function init() {
    try {
      fortunes = readData();
      drawBtn.disabled = false;
      drawBtn.textContent = "求签";
      setStatus("一百支签已就绪。");
    } catch (error) {
      drawBtn.disabled = true;
      drawBtn.textContent = "暂时无法求签";
      setStatus(error.message || "签文加载失败。", true);
    }
  }

  drawBtn.addEventListener("click", draw);
  resetBtn.addEventListener("click", reset);
  init();
}());
