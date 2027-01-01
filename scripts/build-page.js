"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const templatePath = path.join(root, "index.template.html");
const dataPath = path.join(root, "fortune-data.json");
const outPath = path.join(root, "index.html");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[ch]));
}

function renderSign(item) {
  const aspects = [
    ["事业", item.career],
    ["财运", item.wealth],
    ["姻缘", item.love],
    ["身体", item.health]
  ].map(([label, text]) => (
    "<div><dt>" + escapeHtml(label) + "</dt><dd>" + escapeHtml(text) + "</dd></div>"
  )).join("");

  return [
    "<li class=\"sign\" id=\"sign-" + item.number + "\">",
    "<details>",
    "<summary>",
    "<span class=\"sign-num\">第" + item.number + "签</span>",
    "<span class=\"sign-name\">" + escapeHtml(item.title) + "</span>",
    "<span class=\"level\">" + escapeHtml(item.level) + "</span>",
    "</summary>",
    "<article>",
    "<h3>第" + item.number + "签 · " + escapeHtml(item.title) + "</h3>",
    "<h4>签诗</h4>",
    "<p class=\"poem\">" + escapeHtml(item.poem) + "</p>",
    "<h4>解曰</h4>",
    "<p>" + escapeHtml(item.explanation) + "</p>",
    "<h4>释义</h4>",
    "<p>" + escapeHtml(item.meaning) + "</p>",
    "<dl class=\"aspects\">" + aspects + "</dl>",
    "</article>",
    "</details>",
    "</li>"
  ].join("");
}

const template = fs.readFileSync(templatePath, "utf8");
const fortunes = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const json = JSON.stringify(fortunes).replace(/</g, "\\u003c");
const catalog = fortunes.map(renderSign).join("\n");

if (!template.includes("@@FORTUNE_JSON@@") || !template.includes("@@CATALOG@@")) {
  throw new Error("index.template.html is missing build tokens");
}

const html = template
  .replace("@@FORTUNE_JSON@@", json)
  .replace("@@CATALOG@@", catalog);

fs.writeFileSync(outPath, html);
process.stdout.write("wrote " + outPath + " (" + Buffer.byteLength(html) + " bytes)\n");
