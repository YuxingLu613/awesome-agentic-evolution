# Evidence matrix and source notes

Generated from [reviews.json](reviews.json). See the [protocol](PROTOCOL.md).
Source-checked records establish only what the inspected passages say.
They are not full-paper audits, independent replications, or manuscript-ready comparisons.
All unextracted entries remain in the [complete inventory](catalog.md).

| Work | Target | Persistent artifact | Feedback | Reported evaluation |
| --- | --- | --- | --- | --- |
| [PCPO: Population-Curated Policy Optimization](https://arxiv.org/abs/2609.38757) | Parameters | Model weights (Parameters) and a separately curated program-experience archive (Memory); generated programs alone do not establish an evolving skill library. | Execution validity, placement wirelength subject to overflow constraints, or kernel correctness and runtime. | Qwen3-8B; 4 placement training cases and 12 unseen cases. Four kernel tasks use online 64-rollout optimization, not held-out transfer. Comparisons include frozen models, OpenEvolve, ShinkaEvolve and GRPO; update/replay ablations are reported. |
| [STaR](https://arxiv.org/abs/2203.14465) | Parameters | Model parameters trained on generated correct-answer rationales. | Answer correctness; failed generations are retried with the correct answer. | Authors compare iterative rationale training with direct-answer fine-tuning on reasoning datasets, including CommonsenseQA. |
| [EvoRec](https://arxiv.org/abs/2611.01977) | Memory | Personalized repair records and a shared hierarchy of experience-derived error patterns (Memory). Fixed agent weights and execution pipeline; tree edits organize experience, not agent topology. | Clicks/conversions and execution traces; replay tests whether a feedback item enters the top 50. At most five feedback items per user daily. | Seven learning days precede next-day evaluation on 28,227 users. Table 1 reports Hit@50 of 24.48% versus 23.90% without reflection; Table 5 compares components on 5,216 memory recipients. Seven-day online results concern the complete additional recommendation channel. |
| [MetaMem](https://github.com/OpenBMB/MetaMem) | Memory | Editable memory-use experience units. Memory is the editorial unit; no separately evolving factual corpus, callable skill library, or model weights are established. | Ground-truth-conditioned LLM judgments and reflections propose additions, modifications, and deletions; a filtering prompt reconciles edits. | LongMemEval five-fold evaluation: 350 training, 50 validation, 100 test examples per fold, seed 42. Qwen3-30B-A3B-Instruct and Llama3.1-70B-Instruct; accuracy against LightMem and other memory/retrieval baselines, plus no-evolution/reflection ablations. |
| [Reflexion](https://github.com/noahshinn/reflexion) | Memory | Reflective text in an episodic memory buffer; model weights are unchanged. | Scalar or linguistic task feedback, external or internally simulated. | Authors report sequential decision-making, coding, and reasoning experiments with feedback ablations. |
| [ReMe](https://aclanthology.org/2026.findings-acl.829/) | Memory | Scenario-indexed experience records; Memory is the editorial unit, not a separately evolving skill library. | Task success and LLM quality judgments; retrieval-associated success counts are not causal attribution. | Qwen3-8B/14B/32B; BFCL-V3 50/150 acquisition/evaluation tasks, AppWorld 90/168 train/test-normal. Compares no memory, A-Mem, LangMem, fixed/dynamic ReMe; Avg@4/Pass@4 with three-run mean and standard deviation. |
| [Adaptive Reflective Interactive Agent (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/) | Knowledge | Timestamped domain-knowledge repository. | Targeted human explanations and corrections requested after uncertainty assessment. | Authors report customer due-diligence name screening and public dynamic-knowledge tasks. |
| [ContDa](https://github.com/Bingo-W/ContDa) | Knowledge | A tool-description corpus with relational notes. Knowledge is an editorial classification of API documentation; callable implementations are not the updated artifact. | Tool-probe observations guide description revisions and disambiguation; optional virtual-server observations may be LLM-simulated. | The paper reports stability/adaptation comparisons on dynamic StableToolBench and RestBench across three toolset-change patterns, with residual forgetting. |
| [EvoOntology](https://github.com/ruc-datalab/EvoOntology) | Knowledge | Versioned semantic content and schema (Knowledge), plus separately editable callable interfaces (Tools); no model-weight update established. | Interaction traces guide single-layer patches; parent and candidate share validation tasks, decoding and interaction budgets. | DDR-Bench 10-K, InsightBench and BIRD (Oracle Knowledge); reciprocal two-fold testing freezes the ontology before the opposite fold. The adaptation fold is split 70/30 for construction and validation. Baselines include no ontology, static semantic context and initial ontology. |
| [ERSkill](https://arxiv.org/abs/2608.12720) | Skills | Retrieval programs (Skills), router weights (Parameters), and a retained search-experience trie (Memory); fixed primitives and compiled memory are not separately evolving tools or knowledge. | GPT-4o-mini answer judgments guide candidate filtering, router learning, and validation-based selection. | LoCoMo and PerLTQA use train/validation/test partitions; LongMemEval is described as transfer. Table 1 compares memory/optimization baselines using F1, BLEU-1, and judge scores with two backbones. |
| [SkillAdam](https://github.com/ruc-datalab/SkillAdam) | Skills | Skill documents plus a separately updated issue/outcome tracker; editorial targets Skills and Memory. Adam is an analogy, not model-weight training. | Paired case scores and diagnostics control acceptance and subsequent edit magnitude. | Seven benchmarks with frozen GPT-5.5 or Claude Sonnet 4.5, separate final test partitions, and skill-optimization baselines; results are author-reported. |
| [Voyager](https://github.com/MineDojo/Voyager) | Skills | Growing library of reusable executable skills, alongside an adaptive curriculum. | Environment observations, execution errors, and self-verification. | Authors report exploration, milestone acquisition, and new-world skill reuse in Minecraft. |
| [AgentFactory](https://github.com/zzatpku/AgentFactory) | Tools | Documented callable Python subagents. | Execution outcomes used to refine saved solutions. | Authors demonstrate capability accumulation and reduced effort for similar tasks. |
| [ADAS](https://github.com/ShengranHu/ADAS) | Topology | Code-defined agent designs and an archive of discoveries. | Evaluation of candidate agent designs in Meta Agent Search. | Authors report coding, science, and mathematics experiments plus cross-domain/model transfer. |
| [Agent0](https://github.com/aiming-lab/Agent0) | Co-evolution | Learned executor and curriculum-agent state. | Executor capability and task difficulty drive competitive curriculum/executor learning. | Authors report mathematical and general reasoning benchmarks for a Qwen3-8B-Base starting model. |
| [SPLICE](https://arxiv.org/abs/2610.30790) | Co-evolution | Reusable procedural guidance about how to solve tasks and trained policy weights persist across rounds. The demonstrated guidance is categorized as Skills; the paper uses the broader term knowledge. | Task rewards on replays measure gains relative to current guidance; common gain favors improvements supported across alternative analyses of the same experience. A separate validation comparison decides whether to retain the consolidated revision. | Author-reported tests use Qwen3.5-4B and 9B on LiveMath, LiveCode, SpreadSheet and WebShop with separate train, validation and test tasks. Table 1 reports the best four-task average among the tested training methods; the 4B spreadsheet result is below ReSkill. |
| [VERSE](https://github.com/wzekai/VERSE) | Co-evolution | Coupled executor/optimizer harnesses (Co-evolution): workflows/hooks (Topology), skill instructions (Skills), callable utilities (Tools), and accumulated notes (Memory). Model weights remain fixed. | Execution probes, failure replays, perturbations and cross-round audits guide proposals; validation summaries inform optimizer updates without exposing validation task content. | 110 training and 50 validation SWE-rebench tasks; 108 gradable March test tasks and 107 July multilingual test tasks. Four reimplemented host optimizers, fixed-weight baselines and verification/self-evolution ablations; final tests follow validation selection. |
| [Are Self-Evolving Agents Continual Learners?](https://arxiv.org/abs/2610.25858) | Benchmarks and Evaluation | Evaluation study of persistent memory, prompts and controller workspaces; weights stay frozen. Indexed as longitudinal evaluation, not another evolution method. | Binary task success; Meta-Harness accepts edits that improve active-sub-block validation accuracy. | ReasoningBank, GEPA and Meta-Harness on Gemini 3.6 Flash; four BIRD/BFCL/ScienceWorld streams. Disjoint hold-outs evaluate frozen checkpoints with eight rollouts per instance. Table 1 reports gains alongside interference and forgetting. |
| [EmbodiedCLBench](https://github.com/PKU-VaLuE-Lab/EmbodiedCLBench) | Benchmarks and Evaluation | Evaluation benchmark. The agent carries either basic-task interaction histories or a Markdown skill summary into a related advanced task. | Agents choose actions on a task graph and observe the next state. They must reach the goal within six steps beyond the shortest path during learning, or three beyond it during testing. | 168 basic and 100 advanced tasks; four harnesses and two models. For Hermes with Qwen3.8-Flash, Table 1 reports advanced-task success of 8% without experience, 44% with trajectories and 33% with summaries. The ordering of the two experience conditions varies by configuration. |
| [EvoHarnessBench](https://arxiv.org/abs/2609.04280) | Benchmarks and Evaluation | Evaluation resource, not an evolving method: the benchmark supplies cumulative capabilities; evaluated systems may retain their own adaptive state. | Verifier-scored tasks; cumulative adaptation examples are available before separate held-out measurement. | EnterpriseOps-Gym and Agentic Last Exam comparisons include task-specific capability references, memory/prompt/code adaptation, performance, cost, and forward/backward transfer. |
| [Are Online Skill and Memory Modules Always Worth Their Tokens?](https://aclanthology.org/2026.emnlp-main.1657/) | Benchmarks and Evaluation | Evaluation of online AWM workflows, ASI callable skills, and ReasoningBank strategy memory. These are the compared systems' retained artifacts, not a new evolution method. | AWM and ASI induce candidates from successful trajectories; ASI also verifies generated skills. ReasoningBank distills strategies from successes and failures. | Vanilla-IB allows 15 actor steps and prunes redundant observations; augmented actors get 10 steps plus modules. Across four WebArena domains, three models and three runs per domain/model, Vanilla-IB leads aggregate success for each model (Table 1); it ties ReasoningBank on WorkArena-L1 with Qwen 3.6-27B (Table 2). |
| [Does Failure Feedback Direct Agent Self-Modification?](https://arxiv.org/abs/2610.14662) | Benchmarks and Evaluation | Evaluation of retained coding-agent variants, revised instruction modules and executable helper libraries; not a new method entry. | Compares edits informed by selected failures against repair of other parent failures, and experimentally varies which failure the editor sees. | Across 145 eligible DGM modifications, target repair was 8.3% versus 11.6% for other failures (difference -3.3 percentage points, 95% CI -8.2 to +2.0). Target feedback versus another same-category failure raised target repair by 20.0 points for Qwen3-4B; Phi-4-mini (+6.7) and the tool agent (-0.8) showed no significant advantage (Table 6). |

## PCPO: Population-Curated Policy Optimization

Status: source-checked; checked 2026-10-05 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Self-Evolving Algorithm-Design Agents: Escaping In-Context Evolutionary Stagnation via Population-Curated Policy Optimization (2026).

Retention: Deduplicated, quality/diversity-selected elites persist for off-policy replay alongside fresh on-policy updates.

Reproduction: not-run. Safety: Generated code requires isolated execution; isolation and poisoning resistance were not assessed. No external code executed. COI: No connection identified; no external COI declaration obtained.

Sources inspected:

- [Title, authors, submission and version metadata](https://arxiv.org/abs/2609.38757v1)
- [Sections 4.2, 5.1–5.2, 6.1–6.2; Tables 1–3; Appendices B.2–B.3, C.2, D](https://arxiv.org/html/2609.38757v1)

Limitations / next extraction:

- Selected passages only; no independent human review or statistical audit. Local-transfer analysis is conditional, not a global improvement guarantee.
- Kernel speedups use a frozen PyTorch Eager reference on RTX 4090; not whole-benchmark coverage. Equal rollout counts do not establish equal total compute.
- No author-associated implementation, checkpoints or raw runs located in this screening; absence is not established. Exact reproduction and release licensing remain unverified. No code/data redistributed.

## STaR

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: STaR: Bootstrapping Reasoning With Reasoning (2022).

Retention: Fine-tuned weights seed subsequent generation and training rounds.

Reproduction: not-run. Safety: not-assessed. COI: not-assessed.

Sources inspected:

- [Abstract and submission metadata, v2](https://arxiv.org/abs/2203.14465v2)

Limitations / next extraction:

- Abstract-level extraction only; extract splits, models, compute, seeds, and result tables before comparison.
- Foundational parameter self-improvement, not by itself evidence about deployed multi-tool agents.

## EvoRec

Status: source-checked; checked 2026-11-16 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EvoRec: A Unified Self-Evolving Agentic Recommender with Dynamic Reflection Trees (2026).

Retention: Non-retracted user records, including unverified ones, enter later prompts. ERROR-MEMORY retracts misleading repairs. Verified records feed shared abstractions; 20 verified pending nodes trigger abstraction. This is not verified-only user-memory admission.

Reproduction: not-run. Safety: Privacy, consent and memory-poisoning resistance were not independently assessed; retraction is not a safety guarantee. No private user data, implementation or experiments were accessed or run. COI: Authors disclose Kuaishou affiliations; no curator connection identified and no external COI declaration obtained.

Sources inspected:

- [Author list and v1 submission record](https://arxiv.org/abs/2611.01977v1)
- [Sections 3.1–3.4 (retained state and deployment); 4.1–4.5 and Tables 1, 5–6 (evaluation); Appendix A (budgets and replay rule)](https://arxiv.org/html/2611.01977v1)
- [Author-linked project page; Paper/Code controls, results and citation block, inspected 2026-11-16](https://mtli-buaa.github.io/evorec-project-page/)
- [Pinned page source: disabled Code control (line 154) and 2027 BibTeX year (lines 252–255)](https://github.com/mtli-buaa/evorec-project-page/blob/998f0977c19503621d1604745337d1b80206e0a1/index.html)

Limitations / next extraction:

- The next-day split holds out future outcomes, not users. Later days continue adaptation. Replay is an update signal, not independent acceptance evidence; logged clicks/conversions reflect prior exposure.
- Decision agents use Qwen3-4B and reflection Qwen3-32B. The 3,000-candidate budget is shared, but total inference/update cost is not equalized. Tables 1 and 5 give no uncertainty intervals or independent evolution-seed results.
- The paper describes a proprietary dataset. The inspected project page has no usable implementation download; release parity cannot be checked. Only a link and source notes are indexed, not code/data redistribution.
- The project citation and paper template display 2027, while arXiv records v1 in 2026; the index uses the preprint submission year and does not infer venue acceptance. Public case-study diagrams do not establish executable reproduction.

## MetaMem

Status: source-checked; checked 2026-09-20 by Codex (AI-assisted extraction; no independent human review).

Citation identity: MetaMem: Evolving Meta-Memory for Knowledge Utilization through Self-Reflective Symbolic Optimization (2026).

Retention: Meta-memory checkpoints persist across training batches and are reused for inference; scripts separate validation scoring from test inference.

Reproduction: not-run. Safety: Privacy, poisoning resistance, and deployment isolation not assessed. Setup enables trust-remote-code; use isolated environments. No external code or benchmark executed. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Publication metadata and official code attribution](https://aclanthology.org/2026.findings-acl.270/)
- [Sections 3.1–3.2, 4, 5.2–5.3; Table 5; Appendix A.5; Limitations](https://arxiv.org/html/2602.11182v1)
- [Setup, reproduction guide, repository structure](https://github.com/OpenBMB/MetaMem/blob/66232c1cb33d3d7939d323b431f21c741785142e/README.md)
- [Seed 42; disjoint per-fold train, validation, test slices](https://github.com/OpenBMB/MetaMem/blob/66232c1cb33d3d7939d323b431f21c741785142e/src/split_data.py)
- [Selected update templates, judged rewards, and saved meta-memory checkpoints; not a complete code audit](https://github.com/OpenBMB/MetaMem/blob/66232c1cb33d3d7939d323b431f21c741785142e/src/train_metamem.py)
- [Validation dataset and all-step evaluation](https://github.com/OpenBMB/MetaMem/blob/66232c1cb33d3d7939d323b431f21c741785142e/scripts/eval_metamem.sh)
- [Test dataset; manually specified step_x checkpoint](https://github.com/OpenBMB/MetaMem/blob/66232c1cb33d3d7939d323b431f21c741785142e/scripts/infer_metamem.sh)
- [Apache-2.0 source terms](https://github.com/OpenBMB/MetaMem/blob/66232c1cb33d3d7939d323b431f21c741785142e/LICENSE)

Limitations / next extraction:

- Selected passages and code paths only; no independent human review. The published ACL PDF was not compared line-by-line with the inspected preprint.
- The benchmark is repartitioned: held-out per fold, not an untouched official test. Scripts score validation checkpoints and require a manually selected step for test; actual selection and total-compute matching are unaudited.
- Later optimization can regress; Table 5 includes a worse Llama fold. Judge reliability and out-of-domain transfer remain limited, not universal improvement.
- Release scripts require paths, model services and a selected step_x checkpoint. Frozen data/checkpoints and raw runs are absent from the inspected tree; exact reproduction is unverified. Apache-2.0 code terms do not establish external data rights.

## Reflexion

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Reflexion: Language Agents with Verbal Reinforcement Learning (2023).

Retention: Reflections condition decisions in subsequent trials.

Reproduction: not-run. Safety: not-assessed. COI: not-assessed.

Sources inspected:

- [Abstract and submission metadata, v4](https://arxiv.org/abs/2303.11366v4)

Limitations / next extraction:

- Extract trial/reset boundaries before treating repeated-attempt gains as cross-task transfer.
- Abstract-level screening does not establish matched inference budgets or independent feedback quality.

## ReMe

Status: source-checked; checked 2026-09-13 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Remember Me, Refine Me: A Dynamic Procedural Memory Framework for Experience-Driven Agent Evolution (2026).

Retention: Deduplicated records persist across tasks; successful lessons are added and frequently recalled low-utility entries removed.

Reproduction: not-run. Safety: Persistent experiences may carry sensitive or adversarial content. Provider privacy, poisoning resistance, and execution isolation not assessed; use isolated benchmark environments. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Publication metadata and abstract](https://aclanthology.org/2026.findings-acl.829/)
- [Sections 3.2–3.4, 4.1; Tables 1 and 3; Limitations; Appendix B.1–B.4](https://aclanthology.org/2026.findings-acl.829.pdf)
- [December paper link; Task Memory; Environment Configuration](https://github.com/agentscope-ai/ReMe/blob/554eec1cb94821212c8b81d5499c9e7f42de5c16/README.md)
- [Training acquisition, pool export/import, validation](https://github.com/agentscope-ai/ReMe/blob/554eec1cb94821212c8b81d5499c9e7f42de5c16/docs/cookbook/bfcl/quickstart.md)
- [Environment setup and development-set demo](https://github.com/agentscope-ai/ReMe/blob/554eec1cb94821212c8b81d5499c9e7f42de5c16/docs/cookbook/appworld/quickstart.md)
- [Memory-update switches, worker configuration, and run loop](https://github.com/agentscope-ai/ReMe/blob/554eec1cb94821212c8b81d5499c9e7f42de5c16/cookbook/bfcl/run_bfcl.py)
- [Apache-2.0 source terms](https://github.com/agentscope-ai/ReMe/blob/554eec1cb94821212c8b81d5499c9e7f42de5c16/LICENSE)

Limitations / next extraction:

- Selected passages only; no independent human review. Dynamic evaluation updates memory online, not an untouched frozen test. Reflection adds attempts; equal-total-compute benefit is not established here.
- The historical release includes benchmark scripts and memory data; demo defaults differ from paper settings. Reset/order behavior and exact reproduction remain unverified. Current main is a different memory architecture.
- Code/data were not executed or redistributed. Software licensing does not establish rights to all external benchmark data.

## Adaptive Reflective Interactive Agent (ARIA)

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Enabling Self-Improving Agents to Learn at Test Time With Human-In-The-Loop Guidance (2025).

Retention: Knowledge updates and conflict resolution support later changing-domain decisions.

Reproduction: not-run. Safety: not-assessed. COI: not-assessed.

Sources inspected:

- [Abstract and EMNLP Industry 2025 metadata (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/)

Limitations / next extraction:

- Human guidance is part of the method; extract annotation cost and availability rather than labeling it autonomous.
- Public and industrial evaluations require separate access and protocol checks; only the abstract was screened.

## ContDa

Status: source-checked; checked 2026-09-10 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Beyond Static Toolsets: Self-Evolving LLM Tool Agents via Continual Documentation Adaptation (2026).

Retention: Discovered and adjusted JSON corpora persist by time step; previous tools inform later exploration and relational updates.

Reproduction: not-run. Safety: API observations are untrusted input to persistent documentation; poisoning resistance and execution isolation not assessed. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Abstract and publication metadata](https://aclanthology.org/2026.findings-acl.1082/)
- [Scope paragraph; Pipeline; Optional Virtual Server; Notes](https://github.com/Bingo-W/ContDa/blob/e68497285587be3cb2022dbcdfb1ed244f50398b/README.md)

Limitations / next extraction:

- Only the abstract, metadata, and repository README were inspected; full split, baseline, budget, and uncertainty extraction remains open.
- The MIT repository releases the StableToolBench pipeline and a compact corpus, not baselines, ablations, full outputs, or the RestBench pipeline.

## EvoOntology

Status: source-checked; checked 2026-10-12 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EvoOntology: A Self-Evolving Ontology Layer for Data Agents (2026).

Retention: The paper retains margin-passing candidates and logs rejected edits. Release documentation describes version publication only on acceptance; incomplete runs retain the parent.

Reproduction: not-run. Safety: Data-access tools and evolving interfaces require isolated environments and authorized data. Privacy and execution isolation were not assessed; no external code executed. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Bibliographic metadata and official code attribution](https://arxiv.org/abs/2609.15779v1)
- [Method: Trajectory-Grounded Ontology Evolution, Eq. 2; Experimental Setup; Tables 1–6; Effect of Ontology Layer](https://arxiv.org/html/2609.15779v1)
- [Lifecycle, performance subset, benchmark adapters and release layout](https://github.com/ruc-datalab/EvoOntology/blob/c94389b764394379086ff25e50d0e0f4396167b4/README.md)
- [Evolution state machine and fixed_split versus rolling_trajectory modes](https://github.com/ruc-datalab/EvoOntology/blob/c94389b764394379086ff25e50d0e0f4396167b4/docs/architecture.md)
- [EvaluationGate.decide_gt and decide_judge; static inspection only](https://github.com/ruc-datalab/EvoOntology/blob/c94389b764394379086ff25e50d0e0f4396167b4/evoontology/evaluation/evaluation.py)
- [MIT source terms; copyright Meiduo Chong](https://github.com/ruc-datalab/EvoOntology/blob/c94389b764394379086ff25e50d0e0f4396167b4/LICENSE)

Limitations / next extraction:

- Selected passages and release paths only; no independent human review, seed/uncertainty audit or equal-total-compute conclusion. Opposite-fold testing is not an untouched official test split.
- Abstract says four backbones; setup and main tables list six, while analyses use four. Avoid a single unqualified coverage count or universal improvement claim.
- Current decide_gt uses strict mean improvement; Eq. 2 uses a margin. The release also supports judge-based rolling evaluation, which must not be conflated with paper reproduction. Exact split files, checkpoints and end-to-end result parity were not verified. MIT code terms do not establish external data rights.

## ERSkill

Status: needs-review; checked 2026-09-14 by Codex (AI-assisted extraction; no independent human review).

Citation identity: ERSkill: Evolving for Skill-Guided Adaptive Memory Retrieval (2026).

Retention: Accepted skills serve later queries; accepted/rejected paths guide later proposals. Router training continues even when a skill-set update is rejected.

Reproduction: not-run. Safety: Privacy, poisoning, and execution isolation not assessed. Use isolated environments for executable retrieval; no external code or benchmark was run. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Bibliographic metadata](https://arxiv.org/abs/2608.12720v1)
- [Author block; Sections 2.2–2.4, 3.1–3.2; Table 1; Appendices B, D.1–D.3, F](https://arxiv.org/html/2608.12720v1)

Limitations / next extraction:

- Selected passages only; no independent human review. Official code, split manifests, and logs not located; this is not proof of absence.
- Appendix D lists LongMemEval training/validation settings despite Section 3.2's transfer claim; exact usage needs clarification. Validation is optimizer-visible, not an untouched test.
- Oracle non-degradation does not guarantee routed performance: compactness permits losses. Full-state rollback, matched total compute, and statistical validity remain unverified.
- The HTML author block says Guangxu Zhu; abstract metadata says Guanrxu Zhu. Both spellings are recorded without silently resolving identity.

## SkillAdam

Status: source-checked; checked 2026-09-11 by Codex (AI-assisted extraction; no independent human review).

Citation identity: SkillAdam: Stable and Efficient Skill Evolution for Agents (2026).

Retention: Accepted skills persist; rejected revisions leave the incumbent intact while optimizer histories inform later proposals.

Reproduction: not-run. Safety: Release docs warn that local subprocesses are not sandboxed and provider calls expose task content; use disposable environments. No code executed or safety audit performed. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Title, authors, submission metadata, and official repository link](https://arxiv.org/abs/2609.08944v1)
- [Sections 3.1, 4.1–4.2 and Algorithm 1; Sections 5.1–5.4 and Table 2](https://arxiv.org/html/2609.08944v1)
- [Requirements; Usage; License](https://github.com/ruc-datalab/SkillAdam/blob/bd1cee7333ef390130eac7f3cb6d952d5543c18c/README.md)
- [Offline Checks; Real API Availability Checks; Host Acceptance Tests](https://github.com/ruc-datalab/SkillAdam/blob/bd1cee7333ef390130eac7f3cb6d952d5543c18c/docs/testing.md)
- [Rollout; Data Boundary](https://github.com/ruc-datalab/SkillAdam/blob/bd1cee7333ef390130eac7f3cb6d952d5543c18c/docs/benchmarks/searchqa.md)
- [SkillOpt attribution and dataset exclusions](https://github.com/ruc-datalab/SkillAdam/blob/bd1cee7333ef390130eac7f3cb6d952d5543c18c/NOTICE)
- [Tencent copyright and MIT terms](https://github.com/ruc-datalab/SkillAdam/blob/bd1cee7333ef390130eac7f3cb6d952d5543c18c/LICENSE)

Limitations / next extraction:

- Selected passages only; no independent human review or statistical audit.
- Acceptance reuses optimization cases, not an independent validation set. SkillAdam merges train/selection pools where SkillOpt retains the split; some baselines are imported. Tests run once, with seed 42 for controlled sampling.
- The release omits regression fixtures and raw benchmark data. SearchQA data redistribution terms are unclear, and its retained examples are not zero-shot; exact reproduction remains unverified.
- MIT source terms and SkillOpt attribution were inspected; they do not grant blanket rights to external datasets. No source code or dataset is redistributed here.

## Voyager

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Voyager: An Open-Ended Embodied Agent with Large Language Models (2023).

Retention: Stored skills support subsequent exploration and tasks in a new Minecraft world.

Reproduction: not-run. Safety: Execution requires isolation; sandbox effectiveness not assessed. COI: not-assessed.

Sources inspected:

- [Abstract and submission metadata, v2](https://arxiv.org/abs/2305.16291v2)

Limitations / next extraction:

- One executable skill library is not two independently evolving Skills and Tools artifacts.
- Abstract-level screening only; inspect curriculum persistence, task splits, trial budgets, and generalization outside Minecraft.

## AgentFactory

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: AgentFactory: A Self-Evolving Framework Through Executable Subagent Accumulation and Reuse (2026).

Retention: The executable subagent library accumulates and is reused for later tasks.

Reproduction: not-run. Safety: Execution requires isolation; sandbox effectiveness not assessed. COI: not-assessed.

Sources inspected:

- [Abstract and ACL 2026 System Demonstrations metadata](https://aclanthology.org/2026.acl-demo.81/)

Limitations / next extraction:

- A demonstration claim does not establish held-out effectiveness; extract tasks, baselines, and budgets from the paper.
- Only abstract and bibliographic metadata were screened; code portability is author-reported.

## ADAS

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Automated Design of Agentic Systems (2024).

Retention: The meta-agent proposes later designs using the accumulated archive.

Reproduction: not-run. Safety: Generated code requires isolation; sandbox effectiveness not assessed. COI: not-assessed.

Sources inspected:

- [Abstract and submission metadata; first submitted 2024, inspected v2 revised 2025](https://arxiv.org/abs/2408.08435v2)

Limitations / next extraction:

- The abstract motivates the loop; extract selection rules, search/test separation, and evaluation budgets from the full method.
- Do not equate code-defined design search with arbitrary safe self-modification.

## Agent0

Status: source-checked; checked 2026-09-08 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Agent0: Unleashing Self-Evolving Agents from Zero Data via Tool-Integrated Reasoning (2025).

Retention: Successive co-evolution rounds build on learned agents and generated curricula.

Reproduction: not-run. Safety: Tool execution requires isolation; sandbox effectiveness not assessed. COI: not-assessed.

Sources inspected:

- [Abstract and submission metadata, v1](https://arxiv.org/abs/2511.16043v1)

Limitations / next extraction:

- Tool integration is not evidence of tool evolution; classification is Co-evolution plus Parameters.
- Abstract-level screening only; extract reward equations, contamination controls, training cost, and evaluation splits before comparison.

## SPLICE

Status: source-checked; checked 2026-12-14 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Agentic Knowledge-Model Co-Evolution via Consistency Regularization (2026).

Retention: Accept revised guidance only if validation improves; otherwise retain the previous guidance. Training uses GRPO and gated contrastive distillation; the updated policy supplies subsequent experience. The final model keeps the latest guidance that passes its validation gate, or uses none.

Reproduction: not-run. Safety: Code and spreadsheet evaluators execute generated outputs. The official release documents isolated benchmark execution; no independent containment, poisoning or rollback test was run.. COI: The paper discloses that the work was done during an Amazon internship and lists an Amazon affiliation. No curator connection identified..

Sources inspected:

- [Bibliographic record and version history](https://arxiv.org/abs/2610.30790v2)
- [Sections 3.1–3.3, 4.1–4.2 and Table 1; Appendices A.1–A.3, B.3, F.3 and G.1](https://arxiv.org/html/2610.30790v2)
- [Pinned official implementation documentation, split manifests, environment and training setup](https://github.com/SPLICE-Evolution/SPLICE/blob/a3deca379981be9f2dc9bb626e03300270f29b4d/README.md)
- [Implementation license](https://github.com/SPLICE-Evolution/SPLICE/blob/a3deca379981be9f2dc9bb626e03300270f29b4d/LICENSE)

Limitations / next extraction:

- The three analysis views replay the same experiences and are not independent trials. Correlated views weaken the disagreement penalty (Appendix F.3).
- Three seeds are stated for training-free results; independent repetitions of the co-evolution training were not established. Task-level gains vary.
- Per-correct-attempt token results do not establish end-to-end cost savings when candidate replays, validation and training are counted. Transfer of guidance alone is not transfer of the jointly trained system.
- Paper is CC BY 4.0 and the pinned implementation is MIT. The release documents splits and setup; no experiment or release-parity check was run.

## VERSE

Status: source-checked; checked 2026-10-19 by Codex (AI-assisted extraction; no independent human review).

Citation identity: VERSE: Verified Self-Evolving Optimizer for Agent Harnesses (2026).

Retention: Release defaults retain valid edits under keep_all, including regressions. Final validation-selected harnesses and optimizer state persist; this is not monotonic acceptance or a formal correctness guarantee.

Reproduction: not-run. Safety: Generated tools and hooks need isolated execution and restricted credentials/network access. Execution isolation and poisoning resistance were not audited; no external code executed. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Bibliographic identity and author-linked implementation](https://arxiv.org/abs/2610.02616v1)
- [Sections 2.1–2.3, 3.1–3.2, 4.1–4.3; Tables 2–3; selected method, evaluation and ablation passages](https://arxiv.org/html/2610.02616v1)
- [Setup, evolution, validation selection and test commands; not executed](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/README.md)
- [Task-ID splits, reference-patch exclusions and data reconstruction; task data not redistributed](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/data/README.md)
- [Released executor/optimizer harnesses, run metadata and per-task test outcomes](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/results/README.md)
- [Example selected round 2, validation reevaluation and harness checksums](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/results/verse_mh/run.json)
- [Shared keep_all gate, rounds, candidate screening and validation flip confirmation](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/verse/configs/_base.yaml)
- [Optimizer self-edit, code hooks and verification budgets](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/verse/configs/self_teacher/verse_mh.yaml)
- [KeepAllGate retains valid proposals regardless of improvement; static inspection only](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/verse/evolution/gates.py)
- [MIT source terms; copyright Zekai Wang](https://github.com/wzekai/VERSE/blob/d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9/LICENSE)

Limitations / next extraction:

- Selected passages and release paths only; no independent human review. Validation is adaptively reused. Shared turn caps do not equalize total compute.
- Three test evaluations reuse one evolved run per row, not three independent evolution seeds. Self-evolution is not uniformly better than verification without self-evolution.
- Release includes selected harnesses, split IDs and per-task results, but task data must be reconstructed. Full trajectories, artifact checksums, aggregate-result parity and end-to-end reproducibility were not independently verified. MIT code terms do not establish external data rights.

## Are Self-Evolving Agents Continual Learners?

Status: source-checked; checked 2026-11-23 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Are Self-Evolving Agents Continual Learners? (2026).

Retention: One shared harness crosses unannounced task boundaries. ReasoningBank appends and retrieves memories; GEPA rewrites strategy prompts; Meta-Harness edits workspace files and code.

Reproduction: not-run. Safety: Editable controller code requires isolated execution; paper interfaces do not establish containment or poisoning resistance. No external code executed. COI: Google DeepMind affiliations disclosed; no curator connection identified and no external COI declaration obtained.

Sources inspected:

- [Bibliographic identity, v1 submission history and paper license](https://arxiv.org/abs/2610.25858v1)
- [Sections 2.2–4.2, equations 7–11 and Table 1; Appendices A and D–E (interleaving, implementation and interfaces)](https://arxiv.org/html/2610.25858v1)

Limitations / next extraction:

- One backbone and selected 100–200-task streams do not establish broad continual-learning performance. Eight evaluation rollouts are not independent evolution runs or stream-order replications.
- Plasticity is block-end advantage over the seed, not gain since block entry. Disjoint task hold-outs do not establish absence of pretraining contamination or equal total update cost.
- No first-party study implementation was verified in the inspected sources and targeted search; release parity and reproduction remain untested. Paper license: CC BY 4.0. Only links and source notes are indexed.

## EmbodiedCLBench

Status: source-checked; checked 2026-11-02 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EmbodiedCLBench: Evaluating Continual Learning for Self-Evolving Embodied Agents (2026).

Retention: Each main comparison pairs two related basic tasks with one advanced task. In the skill condition the agent summarizes the learning trajectories; only that summary transfers. Zero-shot agents receive neither artifact.

Reproduction: not-run. Safety: Offline task graphs simulate action consequences; physical deployment safety was not assessed. The release uses external model APIs. No external benchmark code was executed. COI: No curator connection identified; no external COI declaration obtained.

Sources inspected:

- [Title, author list and v1 submission record](https://arxiv.org/abs/2610.13021v1)
- [Sections 3.4 and 4.1–4.2; Table 1 (main comparison); Section 5.2 and Figure 5 (sample-count sweep)](https://arxiv.org/html/2610.13021v1)
- [Main Results; Usage steps 7–10: pilot, full run, raw trajectories and summary scoring](https://github.com/PKU-VaLuE-Lab/EmbodiedCLBench/blob/f33105f017f5408f8d2c6debe8bd4086881d3ea4/README.md)
- [Dataset card, license metadata, and paper/code attribution](https://huggingface.co/datasets/PKU-VaLuE-Lab/EmbodiedCLBench/blob/f308ffb28e8cd350df467b022a2d4e1d088a9e8e/README.md)

Limitations / next extraction:

- The deliberately related learning and test tasks measure short-horizon compositional transfer. Table 1 does not test long-term forgetting or isolate experience from the cost of collecting it.
- In the Qwen3.8-Flash sample-count sweep with Hermes and OpenClaw, success did not consistently rise beyond the first basic task. Table 1 gives no uncertainty intervals.
- The release documents a Qwen API default and result-generation commands. Raw-run parity was not checked. The dataset card declares Apache-2.0; no code license was identified in the inspected repository tree. Only links and a summary are included here.

## EvoHarnessBench

Status: source-checked; checked 2026-09-10 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? (2026).

Retention: Deployment resets internal state; adaptation carries memory, prompts, or code between harness stages.

Reproduction: not-run. Safety: Benchmark execution and isolation not assessed; no code was run. COI: No connection identified in this screening; no external COI declaration obtained.

Sources inspected:

- [Abstract and submission metadata](https://arxiv.org/abs/2609.04280v1)
- [Sections 3.1–3.4 (construction and protocol); Section 4 and Table 1 (comparisons)](https://arxiv.org/html/2609.04280v1)

Limitations / next extraction:

- Selected sections only; no complete statistical or artifact audit. Retention and adaptation gains are setting-dependent.
- The construction adds capabilities without removal or modification. Keyword-derived skill annotations are heuristic, not guaranteed necessary or sufficient.
- A paper and project page do not establish a complete executable release; artifact availability remains to be audited.

## Are Online Skill and Memory Modules Always Worth Their Tokens?

Status: source-checked; checked 2026-12-07 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Are Online Skill and Memory Modules Always Worth Their Tokens? A Budget-Constrained Study of Web Agents (2026).

Retention: Later tasks retrieve workflows or strategies, or use verified skills from earlier tasks in the same run. The release documents run-specific workflow and skill stores.

Reproduction: not-run. Safety: ASI uses generated executable code; isolate benchmark execution from production sites and credentials. Security and cross-session privacy were not assessed here; no external code executed. COI: Author affiliations include ServiceNow AI Research, which publishes the implementation; WorkArena-L1 uses the ServiceNow platform. No curator connection identified.

Sources inspected:

- [Published bibliographic record; arXiv 2606.15017 is the same study](https://aclanthology.org/2026.emnlp-main.1657/)
- [Sections 3–4, Tables 1–3 and Figure 2 (design and results), Section 8 and Appendices B/G (limits, baseline and variation)](https://aclanthology.org/2026.emnlp-main.1657.pdf)
- [Setup, studied configurations, run-specific storage, and official citation](https://github.com/ServiceNow/budget-constrained-web-agents/blob/aa02981e37d222c8109eeed41e2c845d46f59615/README.md)
- [Release license](https://github.com/ServiceNow/budget-constrained-web-agents/blob/aa02981e37d222c8109eeed41e2c845d46f59615/LICENSE)

Limitations / next extraction:

- Step caps approximate token matching; they do not enforce equal realized or per-task budgets. Vanilla-IB also changes context pruning, so the comparison does not isolate a causal retention effect.
- The sequential tasks supply updates online; this is not a frozen held-out or matched reset-memory comparison. The benchmarks make limited demands on long-term memory and do not establish offline skill value, cross-benchmark artifact transfer or forgetting.
- Results use three repeats in the reported settings; domain-level means and standard deviations are not uncertainty intervals for a universal method contrast. Tokens do not equal monetary or latency cost.
- Official release is CC BY-SA 4.0. The inspected README documents WebArena AWM, ASI and Vanilla-IB; did not establish full ReasoningBank or WorkArena-L1 run parity. Only links and source notes are indexed.

## Does Failure Feedback Direct Agent Self-Modification?

Status: source-checked; checked 2026-12-21 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Does Failure Feedback Direct Agent Self-Modification? (2026).

Retention: DGM archives agent descendants after staged evaluation. The controlled study compares whole or localized revisions, development-set screening and successive revisions.

Reproduction: not-run. Safety: Experiments edit instructions and executable helpers. Keep scoring independent of the editable agent and isolate code execution; containment was not independently assessed.. COI: Sole author Rong He discloses Claude assistance with literature, design discussion, polishing and visualization. No curator connection identified..

Sources inspected:

- [Bibliographic record, submission date, and ancillary-file listing](https://arxiv.org/abs/2610.14662v1)
- [Selected passages in Sections 2–5; Tables 1, 5–6, Figure 8, Section 7.4, Data and Code Availability and Author Contributions](https://arxiv.org/html/2610.14662v1)

Limitations / next extraction:

- DGM analysis conditions on working and evaluated descendants; the target must not affect viability or evaluation selection under the null. Dependent lineages and one evaluation per agent limit inference.
- Study 2 separates diagnosis/development/test tasks; pilot test scores informed sample size under a pre-specified rule, so describe that exposure. The logged plan is not an independent registry.
- A target repair is not evidence of causal diagnosis or improved generalization. Planted faults, synthetic tool tasks, oracle localization and small models constrain transfer; small effects face inference variability.
- At a matched 2,880-item evaluation budget for GEPA and whole-rewrite search, eight-step loops and GEPA had similar mean held-out scores (Section 5.5). Limited runs and one planted cause cannot establish equivalence; item count is not total compute.
- ArXiv lists code, derived data and analysis plans; paper describes MLX/CUDA dependencies and omits Study-2 output text. No ancillary scripts were executed or contents comprehensively audited. Paper has an arXiv non-exclusive license; no code or data copied.
