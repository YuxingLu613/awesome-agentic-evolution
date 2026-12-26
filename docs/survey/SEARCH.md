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

## 5. Check prior surveys and recent releases

Compare [ten surveys](RELATED.md) and search the 1–26 December 2026
window separately. Verify the first public version against author records:
a December presentation is not necessarily a December publication. Search
terms included `"self-evolving" "agents" "retention" after:2026-12-15 before:2026-12-27`.
Check the [NeurIPS program](https://neurips.cc/Downloads/2026) by exact title.

- **Added:** SkillOS and EvoMemBench have program listings and author
  manuscripts. FDABench2, Latch and When Useful Experience Fails Silently
  are December preprints. The earlier Do Self-Evolving Agents Forget? tests
  retention after a task shift. No acceptance is inferred from an author note.
- **Updated, not duplicated:** MemSkill, SkillOpt and Meta^n received
  program links. SkillHone and CORAL now distinguish decision histories
  from learned procedures. Ren et al. v2 changes the [overlap analysis](RELATED.md).
- **Pending:** [EvoC2F](https://proceedings.mlr.press/v306/wei26q.html)
  requires full-text extraction. Publisher access can vary: selected
  OpenReview and Nature passages were checked via indexed copies. A record
  link is not confirmation of every table in the final text.
  The CASCADE journal page returned 503 on recheck. The publisher's
  [Crossref record](https://api.crossref.org/works/10.1038/s42256-026-01350-5) contains the full
  journal abstract and both transfer figures under `message.abstract`.
  Use DOI `10.1038/s42256-026-01350-5` for citation, not the earlier preprint.

### Reconcile the denominators

| Pass | Index size after pass | What changed |
| --- | ---: | --- |
| 1 · Publication identity | 189 | 33 existing rows gained a venue link; seven seed comparisons |
| 2 · Retained objects | 196 | Seven new methods; revisited eight other records |
| 3 · Citation trails | 211 | 15 method-map entries including two historical precursors |
| 4 · Attribution | 220 | Nine evaluation and audit entries |
| 5 · Currency and positioning | 232 | Two methods, four evaluations and six surveys; three existing program links |

Of **43 additions**, 35 have a journal or proceedings record (including
Findings, Industry, Survey Track and historical work), two are program-listed
and six are treated as preprints. The 35 are not all main-track papers.
The final map adds 24 method entries, 13 evaluations and six surveys to
the baseline. These counts describe additions, not a PRISMA flow or an
estimate of how much of the literature was found. Individual IDs, links
and version-specific limitations are in the [inventory](catalog.md) and
[source cards](EVIDENCE.md).

### Query log

Recorded searches below supplement the lookups above. Each line is a
search string or a labeled literature-index query, not a count of screened
records. Searches were parallelized by topic. No fixed result depth or
exhaustive pagination was enforced for ranked web search. No independent
second screen or subscription-index export was available. Repeat the
searches and document exclusions before estimating field-wide frequencies.

<details>
<summary>1 · Venue reconciliation</summary>

```text
site:proceedings.mlr.press OR site:proceedings.neurips.cc "Self-Rewarding Language Models"
site:aclanthology.org "WebWorld: The Browser as a World Model"
"ExpeL: LLM Agents Are Experiential Learners" AAAI site:ojs.aaai.org
"ExpeL: LLM Agents Are Experiential Learners" "29936" doi 10.1609 AAAI
site:aclanthology.org "Membrane: A Self-Evolving Contrastive Safety Memory"
site:aclanthology.org "Remember and Reweight" Xuanfa Jin
site:aclanthology.org "SSE-Bio" "Zhaohan"
"From Memory to Skills" site:aclanthology.org
"Meta Context Engineering via Agentic Skill Evolution" site:neurips.cc OR site:openreview.net OR site:aclanthology.org OR site:proceedings.mlr.press
"Evolving Agents in the Dark" site:aclanthology.org
"SkillHone" site:aclanthology.org OR site:neurips.cc OR site:openreview.net
"A-Evolve" site:proceedings.mlr.press OR site:aclanthology.org OR site:iclr.cc OR site:neurips.cc OR site:ijcai.org
site:iclr.cc "AgentSquare" ICLR
"Darwin Gödel Machine" site:iclr.cc OR site:neurips.cc OR site:proceedings.mlr.press "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents"
"EvoAgentX" site:proceedings.mlr.press OR site:aclanthology.org OR site:iclr.cc OR site:neurips.cc OR site:ijcai.org
site:proceedings.mlr.press GPTSwarm
"Experience-driven Lifelong Learning" site:proceedings.mlr.press OR site:aclanthology.org OR site:iclr.cc OR site:neurips.cc OR site:ijcai.org
site:proceedings.iclr.cc/paper_files/paper/2024/ "AgentBench: Evaluating LLMs as Agents"
site:proceedings.iclr.cc/paper_files/paper/2024/ "GAIA: a benchmark for General AI Assistants"
site:proceedings.iclr.cc/paper_files/paper/2024/ "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?"
"MemSkill" site:aclanthology.org OR site:neurips.cc OR site:openreview.net OR site:proceedings.mlr.press
"SkillOpt" site:aclanthology.org OR site:neurips.cc OR site:openreview.net OR site:proceedings.mlr.press
site:neurips.cc "Recursive Self-Improvement through Emergent Depth"
site:proceedings.neurips.cc "MemSkill: Learning and Evolving Memory Skills" OR "SkillOpt: Executive Strategy"
site:papers.nips.cc OR site:proceedings.neurips.cc 2026 proceedings Volume 39 Advances in Neural Information Processing Systems 2026
"AgentEvolver" site:proceedings.mlr.press OR site:aclanthology.org OR site:iclr.cc OR site:neurips.cc OR site:ijcai.org
"AgentEvolver: Towards Efficient Self-Evolving Agent System" accepted 2026 proceedings
"Agentic Evolution is the Path to Evolving LLMs" site:proceedings.mlr.press OR site:icml.cc
"Agentic Evolution is the Path to Evolving LLMs" publication proceedings 2026
"SkillAdam" site:aclanthology.org OR site:neurips.cc OR site:openreview.net OR site:proceedings.mlr.press
site:colmweb.org OR site:openreview.net "CoEvoSkills"
"CoEvoSkills" "COLM 2026" poster papers accepted
"CORAL: Towards Autonomous Multi-Agent Evolution" site:neurips.cc OR site:openreview.net OR site:aclanthology.org OR site:proceedings.mlr.press
"Group-Evolving Agents" site:proceedings.mlr.press OR site:aclanthology.org OR site:iclr.cc OR site:neurips.cc OR site:ijcai.org
site:aclanthology.org "CoEvoKG" OR "EvoOntology" OR "Knowledge-Centric Self-Improvement" OR "ProofEvolve" OR "SciToolAgent-Evo"
site:aclanthology.org "RethinkSkill" OR "MUSE-Autoskill" OR "WikiSkill" OR "SkillProx" OR "SkillZip" OR "Search2Skill" OR "ERskill"
```

</details>

<details>
<summary>1 · Seed records</summary>

```text
site:proceedings.neurips.cc STaR Bootstrapping Reasoning With Reasoning
site:proceedings.neurips.cc Reflexion Language Agents with Verbal Reinforcement Learning
site:openreview.net Voyager An Open-Ended Embodied Agent with Large Language Models TMLR
site:openreview.net Automated Design of Agentic Systems ICLR
"Agent0: Unleashing Self-Evolving Agents" proceedings 2026 conference site:openreview.net OR site:aclanthology.org OR site:icml.cc OR site:neurips.cc
site:colmweb.org OR site:openreview.net "Agent0" "COLM 2026" Unleashing Peng Xia
site:iclr.cc Automated Design of Agentic Systems Shengran Hu ICLR 2025
"Voyager" "TMLR" nfx5IutEed 2024 site:openreview.net OR site:tmlr.org OR site:jmlr.org OR site:dblp.org
Agent0 Peng Xia site:colmweb.org
"Agent0: Unleashing" "COLM" 2026 Peng Xia openreview
"Voyager: An Open-Ended Embodied Agent" TMLR Guanzhi 2024 official paper Minecraft table 1 openreview nfx5IutEed
"Voyager: An Open-Ended Embodied Agent with Large Language Models" TMLR 2024 "openreview.net/forum?id="
"Voyager" "Guanzhi" "site:dblp.org" TMLR 2024 2023 Xie
site:proceedings.colm.cc "Agent0" "Unleashing" abstract Peng Xia COLM 2026
"Voyager" "ehfRiF0R3a" 2024 "OpenReview" Guanzhi TMLR site:guanzhi.me OR site:jmlr.org OR site:openreview.net OR site:github.com OR site:yuqixie.com
"Voyager" "ehfRiF0R3a" TMLR 2024
site:openreview.net "Published in Transactions on Machine Learning Research (03/2024)" "Voyager" "Diamond Pickaxe"
ACL Anthology: direct lookup 2025.emnlp-industry.115 and 2026.acl-demo.81; metadata, BibTeX and selected PDF passages.
```

</details>

<details>
<summary>2 · Methods</summary>

```text
site:proceedings.mlr.press Agent Workflow Memory ICML 2025
site:openreview.net "Agent Workflow Memory" ICML 2025 paper pdf
site:openreview.net DynaSaur COLM 2025 agent
site:colmweb.org DynaSaur 2025 paper
site:openreview.net/forum "DynaSaur" "Beyond Predefined Actions" COLM
site:aclanthology.org creating reusable tools LLM agents CRAFT LATM
site:proceedings.neurips.cc A-MEM Agentic Memory 2025
site:proceedings.mlr.press 2026 agent skill library reusable tools cross-task
site:aclanthology.org EMNLP 2026 self-evolving agents skills continual tools agent
site:aclanthology.org/2026.emnlp-main agentic memory lifelong agent retrieval evolving memory updating behavior agent
site:aclanthology.org/2026.acl-long tool library evolving creation reuse agent
site:proceedings.neurips.cc 2025 agent skill tool learning reusable APIs agent tool creation
site:aclanthology.org/2026.emnlp-main. agents lifelong skill library learning procedural memory self-improving episodes
site:aclanthology.org/2026.acl-long. agents experience memory learning agents success failure task trajectories continual adaptation
site:openreview.net ICLR 2026 skill library procedural memory agent skills experiences learning
site:aclanthology.org "GATE: Graph-based Adaptive Tool Evolution Across Diverse Tasks" DOI 10.18653 87
site:iclr.cc PRAXIS eXperiences Indexed by State poster 2026
"Real-time procedural learning from experience for AI agents" ICLR workshop 2026 PRAXIS
```

</details>

<details>
<summary>3 · Citation trails</summary>

```text
site:openreview.net "Voyager" lifelong robot skill learning LLM library CoRL ICLR embodied 2026
site:proceedings.mlr.press Voyager library robot lifelong skill discovery language agents continual learning 2025 2026
site:roboticsproceedings.org Voyager skill library lifelong robots 2025
site:aclanthology.org "Voyager" multi-agent embodied Minecraft skills library collaboration agents skills learned 2026
site:proceedings.neurips.cc Voyager embodied library robot lifelong agents 2025 skill library LLM
site:aclanthology.org "Agent Workflow Memory" "SkillWeaver" agents reusable automation code agent skill learned APIs
site:aclanthology.org "DynaSaur" reusable tools agent synthesis 2026
"SkillWeaver" NeurIPS 2025 proceedings machine learning conference DOI
"LearnAct" learning actions tool agent ICML ACL WWW 2024 2025 DOI
"OS-Copilot" 2024 agent COLM ICLR conference published
"CRAFT" creating reusable tools ICLR 2024 AAAI papers Yuan
"Large Language Models as Tool Makers" ICLR 2024 Cai official proceeding
"Lifelong Robot Learning" Voyager agents skill library LIBERO robot LLM continual learning 2026 NeurIPS 2025
site:proceedings.colm.cc DynaSaur Large Language Agents Beyond Predefined Actions 2025
site:proceedings.iclr.cc "Voyager" agent skill library multi-agent cooperation open world Minecraft embodied 2025
site:openreview.net "Voyager" team agents open-ended Minecraft skills 2025 ICLR submitted as paper multi-agent teams JARVIS collaborative
site:proceedings.neurips.cc "Voyager" embodied agent Minecraft Team skill library multi-agent tasks collaboration 2025
site:proceedings.neurips.cc "MindForge" "Table" self memory cultural learning Minecraft
site:proceedings.neurips.cc "VLM Agents Generate Their Own Memories" "Voyager" ICAL table feedback
site:openreview.net "MindForge" Minecraft "Table" communication skills learned 2025 Neurips
site:openreview.net "VLM Agents Generate Their Own Memories" ICAL Voyager program library
site:proceedings.iclr.cc LEGO Prover 2024 Isabelle library lemmas
site:aclanthology.org "AgentOptimizer" optimizing functions agents training Zhang 2024 Agent systems
site:proceedings.iclr.cc 2024 TroVE Wang tools mathematical library problem solver
site:proceedings.mlr.press TroVE Wang Inducing reusable 2024 functions table
```

</details>

<details>
<summary>3 · Knowledge and policy learning</summary>

```text
site:aclanthology.org agents self evolving knowledge base continual update knowledge graph language agents cross tasks 2026
site:proceedings.mlr.press 2026 self evolving agent "knowledge base" dynamically updates self improving agents knowledge base cross-task factual evidence
site:proceedings.iclr.cc agent "knowledge base" update knowledge continual knowledge graph agent evolving agent learning acquire factual knowledge base
site:aclanthology.org agent "knowledge graph" interactive agent "knowledge acquisition" lifelong dialogue continual KB learns from users unknown facts interactive
site:proceedings.mlr.press OR site:aclanthology.org 2026 "self-improving" LLM agents policy trajectories self-distillation web multiple tasks feedback optimization
site:proceedings.iclr.cc "WebRL" Self Evolving Curriculum Reinforcement Learning Agents web OR site:proceedings.mlr.press "agent" co-evolving agents
site:aclanthology.org "continual learning" agent "knowledge base" Liu lifelong factual KB Facts Open-world AI conversation agents learn factual knowledge
site:aclanthology.org 2026 "self-evolving" "knowledge base" agents "knowledge evolution" knowledge graph construction search engine
site:aclanthology.org OR site:proceedings.mlr.press agent "co-evolution" agent and environment search agent LLM feedback 2026 multi turn
site:proceedings.mlr.press "From Interactions to Principles" 2026 evolving llm agents
site:proceedings.iclr.cc "training" "web agents" "self-evolving" webRL
site:aclanthology.org "knowledge acquisition" dialogue agent online learning cumulative knowledge conversational agent lifelong knowledge base feedback LIU
site:aclanthology.org "knowledge base" lifelong learning via conversation agent extending knowledge graph "knowledge acquisition" fact extraction lifelong dialogue
site:aclanthology.org knowledge base completion continual agents feedback dialogues extraction knowledge chatbot never ending NELL learn facts conversation lifelong Bing Liu
site:proceedings.mlr.press "knowledge base" conversational agent continual knowledge acquisition facts agent updates feedback conversational learning
site:aclanthology.org "lifelong" "continuous knowledge" conversational entities acquisition dialogues lifelong continuous knowledge base relation graph queries ask unknown fact CILK dialogue Mazumder
"lifelong" "interactive" "knowledge base" Mazumder agents CILK AAAI KDD IJCAI incremental facts knowledge building agents conversations interactive
site:aclanthology.org LLM agents conversational "knowledge graph" grows agents building knowledge base over time "updates" evolve graph knowledge evolution
site:aclanthology.org "knowledge graph" "self-evolving" knowledge construction feedback knowledge repository write-back tasks LLM agents evolving graph knowledge
site:proceedings.mlr.press agents knowledge graph learned from interaction knowledge acquisition human feedback agents knowledge graph updated evolving dynamic
site:aclanthology.org/2026.findings-emnlp.1819 "RA-CRF" cumulative "graph" updates between rounds 10.18653
site:aclanthology.org/2026.findings-emnlp.1819.pdf "knowledge" leakage same benchmark tasks across tasks
site:aclanthology.org/2025.acl-long.468/ agent memory update KG-Agent framework over external graph static knowledge
site:aclanthology.org/N19-1423 BERT pre-training deep bidirectional transformers fine-tuning unlabeled text
site:proceedings.neurips.cc "Retrieval-Augmented Generation" dense index Wikipedia tasks trained static index retrieve Lewis 2020
```

</details>

<details>
<summary>4 · Challenge studies</summary>

```text
site:aclanthology.org 2026 benchmark "continual" LLM agents experience cross task forgetting agent memory
site:aclanthology.org 2026 "self-evolving agents" benchmark evaluation reset improvement benchmark memory
site:proceedings.iclr.cc 2026 benchmark "lifelong" LLM agents experience learning continual evaluation agents
site:proceedings.mlr.press or site:proceedings.neurips.cc "agents" continual learning benchmark lifelong language agents task memory evaluation
site:aclanthology.org 2026 "agent memory" benchmark "forgetting" evaluation procedural web agents study experience
site:proceedings.mlr.press/v306 "benchmark" "self-evolving" "agents" evaluation latent retention independent experiments
site:proceedings.mlr.press/v306 "experience" agents "transfer" benchmark continual agent learning reuse tasks evaluation
site:proceedings.iclr.cc "benchmark" "agent memory" tasks online memory evaluation longitudinal AgentMemory
site:aclanthology.org/2026 benchmark "experience" "language agents" cross-task memory "evaluation" 2026 agents experience bench new memory
site:aclanthology.org "benchmark" procedural memory agents learning from previous experience across tasks web agents benchmark performance agents experience failures 2026
"benchmark" "agent memory" evolution experience agents lifetime environments "2026" site:proceedings.colm.cc
"agent" benchmark cross-trial memory "transfer" "evaluation" "2026" site:aclanthology.org/2026.emnlp-main/ OR site:aclanthology.org/2026.findings-emnlp
"benchmark" "agent learning" "experience" evolving agents site:aclanthology.org/2026.emnlp-main
site:aclanthology.org benchmark evaluating continual learning over long-term interactions memory agents 2026 "dynamic" "benchmark" forgetting memory update
site:arxiv.org "TAME" "trustworthy" trust-Memevo
site:arxiv.org "MemoryArena" benchmark agent interdependent memory
site:arxiv.org "Is This LLM Library Learning" Evaluation compute and behaviour
site:aclanthology.org "EvoAgentBench" "pages" emnlp 2344 2026 authors Gao
site:aclanthology.org "TAME" "Memevo" alignment results Study 2026 paper PDF
"Is This LLM Library Learning?" LEGO Prover arxiv library learning computational baseline
site:aclanthology.org "LLM Library Learning" "LEGO-Prover" Table 2026.eacl-long.163.pdf
site:aclanthology.org/2026.eacl-long.163.pdf "Table 1" "DynaSaur" Reuse
site:aclanthology.org/2026.eacl-long.163.pdf "Table" "LEGO-Prover" direct reuse lemmas 0
site:aclanthology.org/2026.eacl-long.163.pdf "Table 2" "TroVE" tokens baseline budget accuracy matching
site:aclanthology.org/2026.eacl-long.163.pdf budget tokens "LEGO-Prover" "Figure" GPT-4o-mini baseline solutions success rate "compute"
```

</details>

<details>
<summary>5 · Survey overlap</summary>

```text
site:openreview.net "A Survey of Self-Evolving Agents" Gao TMLR 2026
site:ijcai.org "Beyond Scaling" survey self evolution 2026 agent
site:aclanthology.org "Endogenous Observations" agents EMNLP 2026 Findings survey
"Self-Improvements in Modern Agentic Systems" 2026 published conference survey
"11328884" roadmap agent self evolving IEEE survey
"A Comprehensive Survey of Self-Evolving AI Agents" 2026 journal publisher 2508.07407
2026 "Self-Evolving Agents" survey journal peer-reviewed ACM computing surveys science nature machine intelligence December
"Lifelong Learning of Large Language Model Based Agents" IEEE roadmap DOI 11328884
"A Survey on Self-Evolution of Large Language Models" 2026 published Venue journal, DOI
site:ijcai.org/proceedings/2026 survey LLM agent lifelong learning self evolution agent memory skills
site:aclanthology.org/2026 "self-evolving" agent "survey" memory agentic AI lifelong
site:link.springer.com survey "self-evolving agents" evolution autonomous agents 2026 continual learning
site:dl.acm.org "self-evolving agents" survey learning agents memory tool evolution 2026
site:openreview.net 2026 TMLR "agent" survey "self-evolution" memory skills agent learning
site:ieeexplore.ieee.org "self-evolving" LLM agent survey lifelong 2026 self-improvement
"Beyond Static Agents" IEEE taxonomy self evolving healthcare DOI venue TPAMI TAI
"From Agentification to Self-Evolving Agentic AI for Wireless Networks" DOI 2026 publication
site:sciencedirect.com "self-evolving agents" review survey "2026" lifelong learning review agent evolution
site:aclanthology.org "agents" survey agentic memory 2026 agents memory mechanisms tools evolution
site:ijcai.org/proceedings/2026 "agent" self-improving "survey" agent experience agent co-evolution self-evolving
site:ieeexplore.ieee.org "A Comprehensive Survey of Self-Evolving AI Agents" OR "A Survey on Self-Evolution of Large Language Models"
site:dl.acm.org "agents" self evolving LLM lifelong learning "Survey" 2026
"A Survey on Self-Evolution of Large Language Models" Proceedings ACL self evolution DOI 2025 2026 Tao
"A Comprehensive Survey of Self-Evolving AI Agents" Jinyuan Fang "doi" journal 2026 site:dl.acm.org OR site:ieeexplore.ieee.org OR site:openreview.net
"Self-Improvements in Modern Agentic Systems" Ren 2026 journal OpenReview TMLR
"self-evolving" "survey" self-evolution agentic systems agents site:dl.acm.org OR site:direct.mit.edu OR site:academic.oup.com
site:ieeexplore.ieee.org/document/ "survey" "Self-Evolving Agents" learn evolution memory AI agents 2026 "Published in"
site:aclanthology.org/2026 "Survey" co-evolving agent self-improving learning agent language models evolution memory tools
site:ijcai.org/proceedings/2026 "A survey" agents "Self-Evolution" agents skill experience agentic self-improving memory automation
"self-evolution" "agent" comprehensive survey 2026 "self-improving" agents published December site:arxiv.org
"Self-Evolving Agents" "Survey" 2026 "Science China" survey agents self-evolving literature published
"survey" "co-evolution" "LLM agents" agent-environment coevolution survey 2026 site:aclanthology.org OR site:proceedings.mlr.press OR site:proceedings.neurips.cc OR site:ijcai.org
"Survey" "Self-Improving" lifelong agent internet 2026 "Self-Evolving Agents" survey published 2026 site:arxiv.org after:2026-11-01
"self-evolving agents" survey "2026" memory agentic review December site:openreview.net "Published in Transactions"
```

</details>

<details>
<summary>5 · Late records</summary>

```text
after:2026-11-30 before:2026-12-27 "self-evolving agents" "memory" site:arxiv.org/abs/2612
after:2026-11-30 before:2026-12-27 "skills" "agent" "skill" benchmark self improvement persistent experience site:arxiv.org/abs/2612
after:2026-11-30 before:2026-12-27 "agents" improving lifelong agent memory NeurIPS 2026 site:proceedings.neurips.cc
after:2026-11-30 before:2026-12-27 site:nature.com "agents" "self-improving" LLM agent evolution learning
after:2026-11-30 before:2026-12-27 site:aclanthology.org "agent" "experience" skills memory agents benchmark "December"
site:arxiv.org "Dec 2026" "self-evolving" "agents" experience skill agent memory arXiv 2612
site:arxiv.org "Dec 2026" "agent memory" learning benchmark performance experience "agents"
site:arxiv.org "Dec 2026" "agents" "skill libraries" skill evolution learning 2612
"December 2026" "self-evolving agents" online publication agents benchmark memory skill agent arxiv 2612
"Dec 2026" "agent" "self-improving" memory 2612. arxiv.org online learning agents
site:proceedings.neurips.cc/paper_files/paper/2026 "self-evolving" agent memory
site:openreview.net "Dec 2026" "Published" agent memory TMLR self improving continual learning experience agent
site:dl.acm.org "December 2026" agent self-evolving "skills" continual self-improving LLM learning memory
site:link.springer.com "December 2026" "self-evolving" agents skills memory learning LLM agent
site:neurips.cc/virtual/2026 "self-evolving" "agents" memory feedback failures
site:arxiv.org "NeurIPS 2026" "agent" memory "Dec" evolving agents December 2026 self-improving transfer
site:openreview.net/forum "Published: " "Dec 2026" "agent memory" TMLR agents experience memory
site:aclanthology.org/2026 "Dec" "LLM agents" "experience" December 2026 lifelong agent memory self-evolving
site:jmlr.org/papers/v27/ "agent" "2026" "continual" December 2026 memory learning agent policy
site:neurips.cc "2026" "self-evolving" agents tool skills benchmarks "NeurIPS 2026" benchmark proceedings
"EvoMemBench" "published" site:openreview.net Neurips
"EvoMM: Reinforced Self-Evolving" site:openreview.net
"Frontier-Eng: Benchmarking" NeurIPS site:openreview.net
"SkillOS" site:openreview.net NeurIPS "Learning Skill Curation"
"Self-Evolving Coding Rules" site:openreview.net NeurIPS
"EvoMemBench" "memory" NeurIPS 2026 arxiv
"SkillOS: Learning Skill Curation" NeurIPS 2026 arxiv updates
"EvoMM" "Self-Evolving" NeurIPS 2026 arxiv
"NeurIPS 2026" conference papers PDF December 2026 site:neurips.cc published camera ready paper 2026 preprints download
"Experience Makes Skillful" arxiv Neurips 2026
arXiv literature index: (agent memory retention OR skill reuse OR self evolving LLM agents) AND submittedDate:[202612010000 TO 202612262359]
arXiv literature index: self-evolving agents benchmark lifelong skill learning agents memory self-improvement (recency: 27 days)
arXiv literature index: submittedDate:[202612010000 TO 202612262359] AND ("agent memory" OR "agent experience") AND ("forgetting" OR "negative transfer" OR "controlled evaluation")
arXiv literature index: submittedDate:[202612010000 TO 202612262359] AND ("self-evolving agent" OR "self-improving agent" OR "skills" OR "experience") AND ("benchmark" OR "retention")
arXiv literature index: submittedDate:[202612010000 TO 202612262359] AND ("agent skill" OR "skill library" OR "skill evolution" OR "memory evolves") 2612
arXiv literature index: 2026 December 2612 agent memory experience negative transfer failure harms retention continual learning benchmark self improvement December 2026
arXiv literature index: submittedDate:[202612200000 TO 202612262359] 2612 LLM agent memory retention negative results harness skills transfer tool benchmark
arXiv literature index: December 2026 agent skill library LLM agent evolution testing transfer benchmark feedback "skill" "skills" 2612 agentic workflow
arXiv literature index: December 2026 "memory" "agents" negative transfer self-evolving agents skill repository continual experience agent ability retention evaluation 2612.4
arXiv literature index: November December 2026 AGENTIC skills stale reuse experience when agent memory hurts benchmark agentic agents 2612.3
```

</details>
