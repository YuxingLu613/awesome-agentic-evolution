import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { buildRepositorySnapshot } from "../scripts/build-dashboard-data.mjs";
import { findEntries, reviewedPdf } from "../site/library.js";

const load = name => JSON.parse(readFileSync(new URL("../docs/survey/" + name, import.meta.url), "utf8"));
const snapshot = buildRepositorySnapshot({
  catalog: load("catalog.json"), core: load("core.json"), changelog: "", roadmap: ""
});
const entries = snapshot.survey.entries;
const search = (query = "", topic = "", scope = "core") =>
  findEntries(entries, { scope, topic, query });

test("all landscape links return the advertised nonexclusive method counts", () => {
  for (const target of snapshot.landscape) {
    const results = search("", target.label, "all");
    assert.equal(results.length, target.count);
    assert.ok(results.every(entry => entry.section === "Resource Map"));
  }
  assert.equal(search("", "Evaluation", "all").length, snapshot.summary.evaluationCount);
  assert.ok(search("", "Surveys", "all").length > 0);
  assert.equal(search("", "Surveys").length, 0);
});

test("comparisons search inside reported tests and restrict results to the chosen topic", () => {
  assert.equal(search().length, snapshot.summary.coreCount);
  assert.equal(search("", "", "all").length, entries.length);
  assert.ok(search("  HUMANeval   aflow ", "Topology").some(e => e.title === "AFlow"));
  assert.equal(search("aflow humaneval", "Evaluation").length, 0);
  assert.equal(search("___does_not_exist___").length, 0);
});

test("the featured studies resolve and versioned arXiv PDFs match the inspected source", () => {
  const html = readFileSync(new URL("../site/index.html", import.meta.url), "utf8");
  const names = [...html.matchAll(/data-study="([^"]+)"/g)].map(match => match[1]);
  assert.ok(names.length);
  for (const name of names) {
    assert.equal(search(name).filter(e => e.title === name || e.title.startsWith(name + ":")).length, 1);
  }
  for (const { contrast } of search()) {
    const url = reviewedPdf(contrast);
    if (contrast.version && contrast.pdf.startsWith("https://arxiv.org/pdf/")) {
      assert.equal(url, "https://arxiv.org/pdf/" + contrast.version);
      assert.ok(contrast.pdf.includes(contrast.version.split("v")[0]));
    } else {
      assert.equal(url, contrast.pdf);
    }
  }
});
