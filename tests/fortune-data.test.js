"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const LEVELS = new Set(["上上", "上吉", "中吉", "中平", "下下"]);
const REQUIRED = ["title", "poem", "explanation", "meaning", "career", "wealth", "love", "health"];

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
}

test("fortune-data.json has 100 complete sticks", () => {
  const fortunes = readJson("fortune-data.json");
  assert.equal(fortunes.length, 100);
  const seen = new Set();
  for (const item of fortunes) {
    assert.equal(typeof item.number, "number");
    assert.ok(item.number >= 1 && item.number <= 100);
    assert.equal(seen.has(item.number), false, "duplicate " + item.number);
    seen.add(item.number);
    assert.ok(LEVELS.has(item.level), "bad level on " + item.number);
    for (const key of REQUIRED) {
      assert.equal(typeof item[key], "string");
      assert.ok(item[key].trim().length > 0, item.number + " missing " + key);
    }
    assert.ok(item.poem.split("\n").filter(Boolean).length >= 4, item.number + " poem");
  }
  for (let number = 1; number <= 100; number += 1) {
    assert.equal(seen.has(number), true);
  }
});

test("index.html embeds the same data and a readable catalog", () => {
  const fortunes = readJson("fortune-data.json");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const match = html.match(/<script type="application\/json" id="fortune-data">([\s\S]*?)<\/script>/);
  assert.ok(match, "embedded fortune JSON missing");
  assert.deepEqual(JSON.parse(match[1]), fortunes);

  for (const item of fortunes) {
    assert.ok(html.includes("id=\"sign-" + item.number + "\""), "missing sign " + item.number);
    assert.ok(html.includes(item.title), "missing title " + item.title);
  }

  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>黄大仙灵签｜在线求签与一百签解签<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{20,}"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /"@type":\s*"WebApplication"/);
  assert.match(html, /href="style\.css"/);
  assert.match(html, /src="script\.js"/);
  assert.match(html, /id="drawBtn"/);
  assert.match(html, /href="#catalog"/);
  assert.equal(html.includes("rel=\"canonical\""), false);
});

test("static assets needed by the page exist", () => {
  for (const name of ["style.css", "script.js", "robots.txt", "favicon.svg"]) {
    assert.equal(fs.existsSync(path.join(root, name)), true, name);
  }
  const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
  const script = fs.readFileSync(path.join(root, "script.js"), "utf8");
  const robots = fs.readFileSync(path.join(root, "robots.txt"), "utf8");
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\[hidden\]\s*\{[^}]*display:\s*none\s*!important/);
  assert.match(css, /@media/);
  assert.equal(script.includes("innerHTML"), false);
  assert.equal(script.includes("alert("), false);
  assert.match(robots, /User-agent: \*/);
  assert.equal(robots.includes("Sitemap:"), false);
});
