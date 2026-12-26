# Search and screening record

[Survey workspace](README.md) · [Protocol](PROTOCOL.md) · [Inventory](catalog.md)

**2026-12-26 · AI-assisted scoping search.** Baseline: [main at 1cea1e3](https://github.com/YuxingLu613/awesome-agentic-evolution/tree/1cea1e399de4eefe1fbc8542eec9ae48cab6f6fa).
These are prospective checks of an inherited list, not a reconstruction of its
original sampling frame. A search result is a lead, not an inclusion vote.
Queries below concern LLM agents and their evaluation, primarily 2022–2026;
web results were relevance-ranked with provider-dependent limits. We did not
perform duplicate independent human screening.

## 1. Follow works across publication venues

**Unit:** one investigation, not one URL. Screen the 189 indexed resources by
role (141 method-map entries, 37 evaluation resources, 11 contextual items).
Use bibliographic identity first and test the science separately.

- For 140 linked arXiv IDs, query OpenAlex by DOI in groups of 20
  (`doi:10.48550/arxiv.<id>`, up to 50 records per group). Retrieve missing
  titles from arXiv. Compare normalized titles to the
  [ACL Anthology bibliography](https://aclanthology.org/anthology.bib.gz)
  (2026-12-24 snapshot; 62,975 parsed conference records with title and URL
  for 2022–26). Also inspect official proceedings and use Crossref
  `query.title=<paper title>` (top three) for candidate matches.
- Check project links for associated papers. Search by system name and full
  title plus venue, including `site:aclanthology.org "OpenSkill"`,
  `site:iclr.cc AgentBench 2024`, `site:iclr.cc SWE-bench 2024`,
  `site:iclr.cc GAIA 2024` and `"A Survey of Self-Evolving Agents" TMLR`.
  Index lookups can miss renamed papers and new proceedings. Lack of an
  attached venue link means **unresolved**, not **unpublished**.
- Keep the first URL as the catalog key. Attach the proceedings or journal
  link to that row; keep preprints as version history. Use official track
  names: e.g. SSE-Bio is Findings, SkillHone is Industry and EvoAgentX is
  Demonstrations. AgentBench, GAIA and SWE-bench remain evaluation resources.
  An updated publication link alone does not promote a review.
- Do not merge by acronym alone: WebWorld here is the browser-supervision
  study (EMNLP 2026, paper 612), not *WebWorld: Web-Simulated World Model*.
  A repository linking another team's work is not necessarily its release:
  leave reef-eval and tide-eval separate from AgentStream pending lineage
  evidence. Do not count these implementations as independent studies.

## 2. Search by the retained object

Searches included `"Agent Workflow Memory" ICML`, `"DynaSaur" COLM`,
`"agentic memory" NeurIPS`, `"AFlow" workflow ICLR`, `"AgentSquare" memory`,
`"APEx" distillation experience` and tool creation, library pruning, skill
evolution and regression on ACL Anthology. Search by mechanism as well as
title: a workflow can be a reusable procedure or a routing graph.

- Check the Methods, main comparisons and ablations separately. Follow the
  [boundary decisions](../TAXONOMY.md#decisions-recorded-on-2026-12-26)
  and the per-study source locators in the [matrix](EVIDENCE.md).
- Flag GATE for split review; keep the low-latency study in Industry.
  A-Mem tests recall, not success on an autonomous task. Do not infer
  persistent improvement from static tool selection or a single repair.

## 3. Follow citations across domains

Use the [lineages](LINEAGES.md) for the paper-to-paper links and section
locators. Query proceedings by title and follow references in both directions:
`site:roboticsproceedings.org Voyager skill library lifelong robots 2025`,
`site:aclanthology.org "DynaSaur" reusable tools agent synthesis 2026`,
`"LearnAct" learning actions tool agent ICML ACL WWW 2024 2025 DOI`,
`site:proceedings.iclr.cc LEGO Prover 2024 Isabelle library lemmas`.
Inspect journal results as well: CASCADE tests cross-model transfer, not a
new task distribution. Include a cited predecessor on mechanism grounds,
not because the later paper reports a large gain.

The searchable title pool also included 39,006 records parsed from 13 annual
tables of contents (ICML 2022–26, ICLR 2024–26, NeurIPS 2022–24, COLM 2025–26).
This is an index size, **not** a full-text screening count or a count of unique
studies. NeurIPS 2025–26 annual index requests failed; selected individual
records were accessible. Do not infer an absence from those gaps.

Separate COLM LearnAct from its mobile-GUI namesake and XSkill from the
team-skill software entry. Defer SkillWeaver and OS-Copilot pending venue
confirmation in this pass; revisit TroVE and AgentOptimizer with their cost
controls. A borderline precursor without an LLM is historical context, not
another positive LLM result.

Follow-up: `site:aclanthology.org agent "knowledge graph" interactive agent "knowledge acquisition" lifelong dialogue continual KB learns from users unknown facts interactive`
extended the window to pre-LLM work. KNOWBOT and IntKB are historical
comparators only. Defer [KG-Agent](https://aclanthology.org/2025.acl-long.468/)
as a knowledge-write example until a cross-query graph update is located.
Static retrieval alone does not pass this gate.

## 4. Seek tests that could overturn an improvement claim

Searches included `site:aclanthology.org 2026 benchmark "continual" LLM agents experience cross task forgetting agent memory`,
`site:proceedings.iclr.cc 2026 benchmark "lifelong" LLM agents experience learning continual evaluation agents`,
`"LEGO-Prover" "library" cost arxiv EACL 2026 budget sharing solver`
and `site:aclanthology.org "Are Online Skill and Memory" token budget results compute agency`.
Compare the specific budget, split and metric, not just the sign of a paper's
headline result. Record mixed outcomes in the [contrast table](ATTRIBUTION.md).
Keep the two-phase harness study and the recursion audit as preprints.

Do not count [AMA-Bench](https://proceedings.mlr.press/v306/zhao26bs.html)
trajectory QA or [UltraHorizon](https://proceedings.mlr.press/v306/luo26ai.html)
within-episode discovery as proof of learning across tasks. MemoryArena is
included as an explicit boundary case: its sessions do not imply that the
agent carries state through a reset between independent episodes.
