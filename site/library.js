const sections = {
  "Start Here": "Surveys",
  "Benchmarks and Evaluation": "Evaluation",
  "Articles and Technical Posts": "Articles",
  "Related Awesome Lists": "Lists"
};

const batch = 8;

export function reviewedPdf({ pdf, version }) {
  return version && pdf.startsWith("https://arxiv.org/pdf/") && /^\d{4}\.\d{4,5}v\d+$/.test(version)
    ? "https://arxiv.org/pdf/" + version
    : pdf;
}

export function findEntries(entries, { scope, topic, query }) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return entries.filter(entry => {
    if (scope === "core" && !entry.contrast) return false;
    if (topic && !(sections[entry.section] === topic ||
      (entry.section === "Resource Map" && entry.targets.includes(topic)))) return false;
    const c = entry.contrast;
    const text = [entry.title, entry.description, ...entry.targets, sections[entry.section],
      c?.method, c?.test, c?.insight, ...entry.sources.flatMap(s => [s.label, s.url])]
      .join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  });
}

function el(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function studyCard(entry) {
  const card = el("details");
  const summary = el("summary");
  const category = sections[entry.section] || entry.primaryTarget;
  const note = entry.evidenceStatus === "needs-review" ? "Open question" :
    entry.contrast ? "Full text" : "Catalog";
  summary.append(el("span", category), el("strong", entry.title), el("small", note));
  card.append(summary);
  const body = el("div");
  const c = entry.contrast;
  const fields = c ? [
    ["Mechanism", c.method], ["Reported comparison", c.test],
    ["Interpretation", c.insight], ["In the paper", [c.version, c.where].filter(Boolean).join(" · ")]
  ] : entry.description ? [["Overview", entry.description]] : [];
  if (entry.targets.length > 1) fields.push(["All tags", entry.targets.join(" · ")]);
  const details = el("dl");
  for (const [label, value] of fields) {
    details.append(el("dt", label), el("dd", value));
  }
  const links = el("div");
  const sources = c ? [{ label: "Paper", url: c.paper }, { label: "PDF", url: reviewedPdf(c) }] : [];
  const seen = new Set();
  for (const { url, label } of [...sources, ...entry.sources]) {
    if (!/^https?:\/\//i.test(url) || seen.has(url)) continue;
    seen.add(url);
    const link = el("a", (label === entry.title ? "Source" : label) + " ↗");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    links.append(link);
  }
  if (entry.evidenceStatus === "needs-review") {
    const notes = el("a", "Review notes ↗");
    notes.href = "https://github.com/YuxingLu613/awesome-agentic-evolution/blob/main/docs/survey/EVIDENCE.md#" +
      entry.title.toLowerCase().replace(/\s+/g, "-");
    links.append(notes);
  }
  if (fields.length) body.append(details);
  body.append(links);
  card.append(body);
  return card;
}

export function initLibrary(entries, landscape) {
  const search = document.querySelector("#library-search");
  const scope = document.querySelector("#library-scope");
  const topic = document.querySelector("#library-topic");
  const status = document.querySelector("#library-count");
  const list = document.querySelector("#library-results");
  const more = document.querySelector("#library-more");
  const reset = document.querySelector("#library-reset");
  const core = entries.filter(entry => entry.contrast);
  scope.add(new Option(`Full-text comparisons (${core.length})`, "core"));
  scope.add(new Option(`All resources (${entries.length})`, "all"));
  topic.add(new Option("All topics", ""));
  const labels = [...landscape.map(target => target.label), ...Object.values(sections)];
  const catalogOnly = new Set(labels.filter(label => !findEntries(core, {
    topic: label, scope: "core", query: ""
  }).length));
  for (const label of labels) {
    topic.add(new Option(catalogOnly.has(label) ? label + " (catalog)" : label, label));
  }
  document.querySelector("#library-controls").hidden = false;

  let matches;
  function appendBatch() {
    const start = list.childElementCount;
    for (const row of matches.slice(start, start + batch)) list.append(studyCard(row));
    const n = list.childElementCount;
    more.hidden = n >= matches.length;
    status.textContent = matches.length === 1 ? "1 result" : `Showing ${n} of ${matches.length} results`;
    if (start) list.children[start].querySelector("summary").focus();
  }

  function render() {
    matches = findEntries(entries, { scope: scope.value, topic: topic.value, query: search.value });
    const exact = matches.findIndex(row => row.title.toLowerCase() === search.value.trim().toLowerCase());
    if (exact > 0) matches.unshift(matches.splice(exact, 1)[0]);
    list.replaceChildren();
    appendBatch();
    if (!matches.length) {
      list.append(el("p", "No matches. Try a shorter search, choose All resources or reset the filters."));
    }
  }

  function browse({ topic: label = "", study = "" }) {
    search.value = study;
    topic.value = label;
    scope.value = label ? "all" : "core";
    render();
    if (study && matches.length) list.firstElementChild.open = true;
  }

  for (const link of document.querySelectorAll("[data-study]")) {
    const name = link.dataset.study;
    const study = core.find(row => row.title === name || row.title.startsWith(name + ":"));
    if (!study) continue;
    link.href = "#library";
    link.addEventListener("click", () => browse({ study: study.title }));
  }
  scope.addEventListener("change", () => {
    if (scope.value === "core" && catalogOnly.has(topic.value)) topic.value = "";
    render();
  });
  topic.addEventListener("change", () => {
    if (catalogOnly.has(topic.value)) scope.value = "all";
    render();
  });
  search.addEventListener("input", render);
  more.addEventListener("click", appendBatch);
  reset.addEventListener("click", () => {
    browse({});
    search.focus();
  });
  render();
  return browse;
}
