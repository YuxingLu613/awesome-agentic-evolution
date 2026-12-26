# Evidence matrix and source notes

Generated from [reviews.json](reviews.json). See the [protocol](PROTOCOL.md).
Source-checked records establish only what the inspected passages say.
They are not full-paper audits, independent replications, or manuscript-ready comparisons.
All unextracted entries remain in the [complete inventory](catalog.md).

| Work | Target | Persistent artifact | Feedback | Reported evaluation |
| --- | --- | --- | --- | --- |
| [PCPO: Population-Curated Policy Optimization](https://arxiv.org/abs/2609.38757) | Parameters | Model weights (Parameters) and a separately curated program-experience archive (Memory); generated programs alone do not establish an evolving skill library. | Execution validity, placement wirelength subject to overflow constraints, or kernel correctness and runtime. | Qwen3-8B; 4 placement training cases and 12 unseen cases. Four kernel tasks use online 64-rollout optimization, not held-out transfer. Comparisons include frozen models, OpenEvolve, ShinkaEvolve and GRPO; update/replay ablations are reported. |
| [Self-Rewarding Language Models](https://arxiv.org/abs/2401.10020) | Parameters | A single language model carries both response generation and reward judgment in its weights. | The model scores its own candidate answers. A fixed Llama 2-Chat model supplies prompts; human preferences seed training and Claude 2 guides early stopping. | The authors report AlpacaEval 2.0 win rates of 9.94%, 15.38% and 20.44% for M1–M3 (Table 1). ARC-Challenge falls from 57.51 to 53.13 over the same checkpoints (Table 3). |
| [STaR](https://arxiv.org/abs/2203.14465) | Parameters | GPT-J parameters trained on explanations generated for labeled problems. | The gold answer filters candidate rationales. For failed attempts, the model gets an answer hint and tries again. | In Table 1 the authors report 72.5% CommonsenseQA development accuracy with rationalization, 68.8% without it and 60.0% with direct-answer fine-tuning. |
| [A-Mem](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html) | Memory | Interlinked notes representing earlier interactions, including model-generated descriptors that can change after later encounters. | A new observation triggers similarity retrieval. An LM assesses whether its relation to earlier notes warrants links and edits; downstream correctness does not gate writes. | On LoCoMo with GPT-4o mini, the authors report multi-hop F1 of 27.02 versus 21.35 when memory evolution is disabled but linking remains (Table 3). Adversarial F1 trails the LoCoMo baseline, 50.03 versus 69.23 (Table 1). |
| [APEx: Distillation of Agent Procedural Experience](https://arxiv.org/abs/2609.02253) | Memory | Instance-level trajectory memories, category-level procedures and trainable planner state. | Reward-guided distillation; skill alignment and a reward computed without ground-truth labels guide test-time learning. | The authors report 69.5 average accuracy on the four Table 3 tasks versus 67.7 without memories, 66.4 without skills, 59.4 without both and 65.3 without test-time reinforcement learning. |
| [EvoRec](https://arxiv.org/abs/2611.01977) | Memory | Personalized repair records and a shared hierarchy of experience-derived error patterns (Memory). Fixed agent weights and execution pipeline; tree edits organize experience, not agent topology. | Clicks/conversions and execution traces; replay tests whether a feedback item enters the top 50. At most five feedback items per user daily. | Seven learning days precede next-day evaluation on 28,227 users. Table 1 reports Hit@50 of 24.48% versus 23.90% without reflection; Table 5 compares components on 5,216 memory recipients. Seven-day online results concern the complete additional recommendation channel. |
| [ExpeL](https://github.com/LeapLabTHU/ExpeL) | Memory | A pool of experience trajectories and a mutable list of textual insights used at inference; the acting model weights stay fixed. | Success and failure on training tasks support paired trajectory comparisons and pattern extraction across successful attempts. | For HotpotQA-to-FEVER transfer, the authors report 70 ± 0.7% success with target demonstrations during adaptation, 65 ± 1.7% without them and 63 ± 0.4% for ReAct (Table 1). |
| [MetaMem](https://github.com/OpenBMB/MetaMem) | Memory | Editable memory-use experience units. Memory is the editorial unit; no separately evolving factual corpus, callable skill library, or model weights are established. | Ground-truth-conditioned LLM judgments and reflections propose additions, modifications, and deletions; a filtering prompt reconciles edits. | LongMemEval five-fold evaluation: 350 training, 50 validation, 100 test examples per fold, seed 42. Qwen3-30B-A3B-Instruct and Llama3.1-70B-Instruct; accuracy against LightMem and other memory/retrieval baselines, plus no-evolution/reflection ablations. |
| [Reflexion](https://github.com/noahshinn/reflexion) | Memory | Verbal reflections in a bounded episodic buffer, with no model weight update. | Task-specific reward or feedback may come from the environment, a heuristic or a model. The ALFWorld heuristic flags loops and long trajectories. | With the heuristic, the authors report 130 of 134 ALFWorld tasks solved cumulatively over 12 trials (Section 4.1, Figure 3). Separate reasoning and programming experiments use different evaluators. |
| [ReMe](https://aclanthology.org/2026.findings-acl.829/) | Memory | Scenario-indexed experience records; Memory is the editorial unit, not a separately evolving skill library. | Task success and LLM quality judgments; retrieval-associated success counts are not causal attribution. | Qwen3-8B/14B/32B; BFCL-V3 50/150 acquisition/evaluation tasks, AppWorld 90/168 train/test-normal. Compares no memory, A-Mem, LangMem, fixed/dynamic ReMe; Avg@4/Pass@4 with three-run mean and standard deviation. |
| [Adaptive Reflective Interactive Agent (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/) | Knowledge | A repository of timestamped knowledge items with status and provenance metadata. | Uncertainty and unresolved conflicts trigger targeted requests for case labels, explanations or clarification from human experts. CUAD instead uses an LLM oracle. | For name screening at 100 queries, the authors report GPT-4o ARIA sensitivity/specificity of 0.8333/0.7423 versus 0.8013/0.7051 for budget-matched static retrieval (Table 1). |
| [ContDa](https://github.com/Bingo-W/ContDa) | Knowledge | A tool-description corpus with relational notes. Knowledge is an editorial classification of API documentation; callable implementations are not the updated artifact. | Tool-probe observations guide description revisions and disambiguation; optional virtual-server observations may be LLM-simulated. | The paper reports stability/adaptation comparisons on dynamic StableToolBench and RestBench across three toolset-change patterns, with residual forgetting. |
| [EvoOntology](https://github.com/ruc-datalab/EvoOntology) | Knowledge | Versioned semantic content and schema (Knowledge), plus separately editable callable interfaces (Tools); no model-weight update established. | Interaction traces guide single-layer patches; parent and candidate share validation tasks, decoding and interaction budgets. | DDR-Bench 10-K, InsightBench and BIRD (Oracle Knowledge); reciprocal two-fold testing freezes the ontology before the opposite fold. The adaptation fold is split 70/30 for construction and validation. Baselines include no ontology, static semantic context and initial ontology. |
| [Agent Workflow Memory (AWM)](https://proceedings.mlr.press/v267/wang25bx.html) | Skills | Parameterized action routines. The retained object is a procedure rather than a raw episode; its storage in memory does not count as a second target. | An LM judges the success of each online trajectory. This admission signal differs from the functional WebArena evaluation. Offline induction uses training examples. | On WebArena, the authors report 35.5% task success for online AWM versus 15.0% for the accessibility-tree BrowserGym baseline and 23.5% for standard BrowserGym (Table 1). |
| [ERSkill](https://arxiv.org/abs/2608.12720) | Skills | Retrieval programs (Skills), router weights (Parameters), and a retained search-experience trie (Memory); fixed primitives and compiled memory are not separately evolving tools or knowledge. | GPT-4o-mini answer judgments guide candidate filtering, router learning, and validation-based selection. | LoCoMo and PerLTQA use train/validation/test partitions; LongMemEval is described as transfer. Table 1 compares memory/optimization baselines using F1, BLEU-1, and judge scores with two backbones. |
| [GRASP](https://aclanthology.org/2026.emnlp-main.452/) | Skills | A bounded set of versioned instructions, each specifying when to apply a behavioral rule. The agent injects the selected library into its prompt. | A classifier groups failed trajectories by error mechanism. The current and proposed libraries are rerun on earlier passing and failing development examples to measure fixes and regressions. | On MedAgentBench with gpt-oss-120b, the authors report 88.8 ± 5.8% test accuracy versus 67.8 ± 14.1% for Evo-MedAgent. On MedAgentBench-v2 held-out task types, GRASP did not lead: 86.0% versus 87.1% for SkillX (Table 1). |
| [Meta Context Engineering (MCE)](https://github.com/metaevo-ai/meta-context-engineering) | Skills | A reusable context-engineering skill and the context it produces, including task-specific files and retrieval code. | Training rollouts inform context construction. Validation performance selects the retained context and guides the next skill proposal. | On the FiNER test subset, the authors report 75% accuracy for offline evolving skills, 73% without skills and 71% with a fixed skill (Table 3). Online results compare fixed versus absent skills, not skill evolution. |
| [SkillAdam](https://github.com/ruc-datalab/SkillAdam) | Skills | Skill documents plus a separately updated issue/outcome tracker; editorial targets Skills and Memory. Adam is an analogy, not model-weight training. | Paired case scores and diagnostics control acceptance and subsequent edit magnitude. | Seven benchmarks with frozen GPT-5.5 or Claude Sonnet 4.5, separate final test partitions, and skill-optimization baselines; results are author-reported. |
| [Voyager](https://github.com/MineDojo/Voyager) | Skills | An expanding library of executable Minecraft skills and a curriculum that changes with exploration progress. | Execution errors, environment state and self-verification guide code revision. The next objective depends on agent progress and world state. | In Table 2 the authors report 3/3 successes for each of four unseen tasks. Removing the library still yields 3/3 on three tasks and 2/3 for the diamond pickaxe, where the full system averages 19 prompting iterations. |
| [AgentFactory](https://github.com/zzatpku/AgentFactory) | Tools | Callable Python subagents saved with usage documentation. | The orchestrator executes retrieved code, evaluates its fit to new requirements and modifies subagents after failures. | On the second batch with Opus 4.6, authors report 2,971 mean orchestrator output tokens per task versus 7,022 for ReAct and 6,210 for textual experience (Table 1). |
| [DynaSaur](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html) | Tools | A growing set of callable Python actions, indexed by embeddings of their docstrings. | Execution observations guide the next action. The accumulation rule adds newly defined functions, not only functions validated by task success. | The authors report 38.21% GAIA test exact match for GPT-4o (Table 1). In the separate validation ablation, adding accumulation changes 38.79% to 41.82% with initial actions and code generation enabled (Table 3, rows 4–5). |
| [GATE](https://aclanthology.org/2026.acl-long.87/) | Tools | Callable tools and a graph of calls between those tools. Dependencies index the library; the graph is not itself evidence for new agent roles. | An agent checks candidate quality. Correct task solutions identify tools to keep; usage counts inform pruning. | For Qwen2.5-7B-Instruct on TabMWP, the authors report 89.78% accuracy versus 88.51% without tool demonstrations and 80.91% for REGAL (Table 2). With GPT-4o, the no-demonstration variant scores slightly higher than full GATE. |
| [Tool-Making and Self-Evolving LLM Agents in Low-Latency Systems](https://aclanthology.org/2026.emnlp-industry.154/) | Tools | Versioned callable implementations of recurring decision steps for a fulfillment-center alarm-triage agent, distinct from the runtime model. | Execution traces ground synthesis. A reflector diagnoses disagreement with labeled training cases. Monitoring later checks logged versions, inputs and outputs for drift. | The authors report Qwen3 32B sub-agent accuracy of 98.2% with tools versus 97.2% without on 1,500 historical alarms (Table 4). Separately, normalized production median latency fell from 100 to 58 (Table 3). |
| [ADAS](https://github.com/ShengranHu/ADAS) | Topology | Code-defined agent designs and a running archive of evaluated candidates. | Meta Agent Search uses validation performance and execution errors. The meta-agent reflects on novelty and can repair evaluation errors up to five times. | Table 1 reports 53.4 ± 3.5% MGSM accuracy for Meta Agent Search versus 39.0 ± 3.4% for LLM Debate. The authors also test ARC, reading, multitask and science domains and transfer designs across tasks and models. |
| [AFlow](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5492ecbce4439401798dcd2c90be94cd-Abstract-Conference.html) | Topology | Executable workflows specifying how model calls connect. | Repeated validation executions and logs; store changes and scores relative to each parent. | Table 1: the authors report HumanEval pass@1 of 94.7 versus 87.0 for direct input/output and 91.6 for CoT self-consistency on their split. |
| [AgentSquare](https://github.com/tsinghua-fib-lab/AgentSquare) | Topology | Module implementations and the chosen configuration of planning, reasoning, tool use and memory policies. | Task scores and an in-context performance predictor guide module evolution and recombination. | Table 2: on ALFWorld the authors report 0.695 for the full search, 0.649 without module evolution and 0.616 without recombination. PDDL ties the no-recombination variant at 0.669. |
| [Darwin Gödel Machine](https://github.com/jennyzzt/dgm) | Topology | An archive of coding agents whose implementations encode their workflows, editing procedures and tools around frozen models. | Each parent inspects benchmark logs and implements its own proposed change. Task success and the number of viable children influence subsequent parent selection. | After 80 iterations, the authors report best-agent success rising from 20% to 50% on the SWE-bench Verified subset and 14% to 38% on the Polyglot subset (Figure 2). Full Polyglot scores are 14.2% and 30.7% (Section 4.4). |
| [GPTSwarm](https://github.com/metauto-ai/GPTSwarm) | Topology | A learned distribution over graph edges determines which operations exchange information. Node prompt optimization is a separate experiment. | Mini Crosswords rewards sampled graphs by the word accuracy of the best puzzle state they produce. | On Mini Crosswords, the authors report 0.575 ± 0.0275 after ten updates versus 0.465 ± 0.0509 initially and 0.510 ± 0.0552 for a similar-density random graph distribution (Section 3.2, Figure 4). |
| [Agent0](https://github.com/aiming-lab/Agent0) | Co-evolution | Learned curriculum and executor policies initialized from the same base model. | The curriculum favors uncertain answers and tool use while penalizing repetition. The executor is rewarded for matching a majority-vote pseudo-label, not an external verifier. | Table 1 reports a 58.2 math average for Agent0 on Qwen3-8B-Base versus 53.2 for the base with a tool and 49.2 without one. Figure 4 tracks three iterations; Table 2 also reports general reasoning results. |
| [Group-Evolving Agents (GEA)](https://github.com/UCSB-AI/GEA) | Co-evolution | A population of coding-agent variants with revised workflows and tools; parents share experience across lineages. | Task success and novelty of the solved-task pattern rank parents. Their pooled edits, execution histories and failed-task outcomes guide new patches. | The authors report best scores of 71.0% versus 56.7% on SWE-bench Verified and 88.3% versus 68.3% on Polyglot against their DGM-style baseline (Figure 3, Section 5.1). These are not the original DGM paper’s runs. |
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

Venue / version: arXiv preprint. 2609.38757v1, submitted 2026-09-30

Retention: Deduplicated, quality/diversity-selected elites persist for off-policy replay alongside fresh on-policy updates.

Reproduction: not-run. Safety: Generated code requires isolated execution; isolation and poisoning resistance were not assessed. No external code executed. COI: No connection identified; no external COI declaration obtained.

Sources inspected:

- [Title, authors, submission and version metadata](https://arxiv.org/abs/2609.38757v1)
- [Sections 4.2, 5.1–5.2, 6.1–6.2; Tables 1–3; Appendices B.2–B.3, C.2, D](https://arxiv.org/html/2609.38757v1)

Limitations / next extraction:

- Selected passages only; no independent human review or statistical audit. Local-transfer analysis is conditional, not a global improvement guarantee.
- Kernel speedups use a frozen PyTorch Eager reference on RTX 4090; not whole-benchmark coverage. Equal rollout counts do not establish equal total compute.
- No author-associated implementation, checkpoints or raw runs located in this screening; absence is not established. Exact reproduction and release licensing remain unverified. No code/data redistributed.

## Self-Rewarding Language Models

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Self-Rewarding Language Models (2024).

Venue / version: ICML 2024. PMLR 235:57905–57923, yuan24d; arXiv:2401.10020 is the same study.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Llama 2 70B; fixed Llama 2-Chat 70B prompt generator. |
| Tasks and exposure | Open Assistant seed data; 805 AlpacaEval prompts and a separate 256-prompt head-to-head comparison. |
| Control | M1 after instruction and evaluator fine-tuning, compared with subsequent M2 and M3; GPT-4 Turbo is the AlpacaEval reference. |
| Update budget | Four candidate answers per prompt and three sampled judgments per answer; 3,964 then 6,942 preference pairs for M2 and M3. |
| Outcome | GPT-4-judged win rate versus GPT-4 Turbo and downstream benchmark scores. |
| Uncertainty | Table 1 gives no multi-seed uncertainty. Repeated reward sampling is not a repeat of training. |
| Transfer and forgetting | Table 3 checks other NLP benchmarks, with mixed changes; no longitudinal agent forgetting protocol. |

Retention: The next checkpoint starts from its predecessor and learns from preferences between high- and low-scoring answers via direct preference optimization.

Reproduction: not-run. Safety: Generator and judge share weights. Self-scoring can reinforce biased preferences; the reported win rates do not establish safety.. COI: Authors include Meta researchers studying Llama 2. The paper reports that authors also performed blind human comparisons (pp. 1, 7)..

Sources inspected:

- [Published record and version identity](https://proceedings.mlr.press/v235/yuan24d.html)
- [PDF pp. 1–7 and 9: Sections 2–3, Tables 1, 3–4 and Section 6.](https://raw.githubusercontent.com/mlresearch/v235/main/assets/yuan24d/yuan24d.pdf)

Limitations / next extraction:

- Extra training data and compute vary across iterations; the comparison does not isolate the benefit of self-generated feedback.
- Preferences can depend on answer length. Instruction-following gains are not direct evidence of autonomous agent improvement or universal task transfer.

## STaR

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: STaR: Bootstrapping Reasoning With Reasoning (2022).

Venue / version: NeurIPS 2022 (Main Conference Track). Advances in Neural Information Processing Systems 35, proceedings PDF; preprint 2203.14465v2

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-J, 6B parameters. |
| Tasks and exposure | CommonsenseQA: 9,741 training, 1,221 development and 1,285 withheld test questions. Separate arithmetic and GSM8K experiments. |
| Control | Direct-answer fine-tuning on all training questions; STaR without rationalization; few-shot prompting. |
| Update budget | Ten CQA rationale examples; default 40 initial inner steps, increasing 20% per outer iteration until saturation. Table 1 reports 86.7% of training examples used for the final model with rationalization. |
| Outcome | Five-way development accuracy; not rationale validity. |
| Uncertainty | Best results reported; no seed dispersion or confidence intervals in Table 1. |
| Transfer and forgetting | Figure 5 examines longer addition problems outside training lengths. This is not an agent-level transfer or forgetting test. |

Retention: The latest model generates fresh training examples. Each round fine-tunes the original pretrained checkpoint on the newly filtered set, not the previous tuned weights.

Reproduction: not-run. Safety: A correct answer can mask an invalid or biased rationale. Explanation faithfulness was not independently assessed.. COI: not-assessed.

Sources inspected:

- [NeurIPS 2022 proceedings: title, authors, track and DOI](https://proceedings.neurips.cc/paper_files/paper/2022/hash/639a9a172c044fbb64175b5fad42e9a5-Abstract-Conference.html)
- [Section 3 and Algorithm 1; Sections 4.1–4.4, Figure 5 and Table 1 (pp. 3–7)](https://proceedings.neurips.cc/paper_files/paper/2022/file/639a9a172c044fbb64175b5fad42e9a5-Paper-Conference.pdf)
- [Abstract and submission metadata, v2](https://arxiv.org/abs/2203.14465v2)

Limitations / next extraction:

- This is an offline parameter-learning precursor, not deployment evidence for an interactive agent. Gold training labels are required.
- The reported development result is selected at saturation; the withheld test split is not the basis of this comparison. Equal total compute is not established.

## A-Mem

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: A-Mem: Agentic Memory for LLM Agents (2025).

Venue / version: NeurIPS 2025. Advances in Neural Information Processing Systems 38, main conference

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4o mini for the cited LoCoMo ablation; Table 1 covers six models. |
| Tasks and exposure | LoCoMo dialogue QA across five categories (7,512 QA pairs per Section 4.1); DialSim separately. These are not held-out agent-action tasks. |
| Control | Linking without memory evolution; neither linking nor evolution; separate full-context and memory baselines. |
| Update budget | Writes triggered by incoming memories. Retrieval usually takes ten notes but varies by category; extra write cost is not matched in Table 3. |
| Outcome | Answer F1 and BLEU-1 by question category, not task completion. |
| Uncertainty | Table 3 gives point estimates without a repeated-run interval. |
| Transfer and forgetting | A second dialogue benchmark tests the method, not reuse of the same stored notes across domains. No longitudinal forgetting estimate established here. |

Retention: The store preserves revised notes, including changes to keywords, context and tags. Later queries retrieve from the updated store.

Reproduction: not-run. Safety: Persistent edits can spread a mistaken or sensitive detail across notes. Privacy, deletion fidelity and resistance to corrupted inputs were not verified.. COI: Authors list Rutgers University, an independent researcher and AIOS Foundation; no curator connection identified..

Sources inspected:

- [Main conference record and DOI](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html)
- [Sections 3–4.4, Tables 1–3; implementation links on p. 1](https://proceedings.neurips.cc/paper_files/paper/2025/file/19909c36f51abc4856b4560aff3d36d6-Paper-Conference.pdf)

Limitations / next extraction:

- This is experience-driven memory revision without external task rewards. Better recall is not evidence of autonomous policy improvement.
- The paper links software. No execution, data-access audit or independent memory-write cost measurement was performed.

## APEx: Distillation of Agent Procedural Experience

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: APEx: Distillation of Agent Procedural Experience for Adaptive Deep Research Question Answering (2026).

Venue / version: EMNLP 2026. Published paper; selected sections and tables checked

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Post-trained modules; replacements include Qwen2.5-VL-7B and Qwen3-8B. |
| Tasks and exposure | FVQA, SimpleVQA, HotpotQA, 2Wiki; online adaptation over the test stream. |
| Control | Remove access to one or both forms of experience, or remove test-time learning. |
| Update budget | Table 7 specifies one test epoch and up to 20 LLM calls per run. |
| Outcome | Four-task mean accuracy (%), distinct from the seven-task mean in Table 1. |
| Uncertainty | Table 3 gives point estimates only. |
| Transfer and forgetting | Table 1 includes out-of-domain tasks; no matched forgetting estimate extracted. |

Retention: After execution the system stores summarized trajectories, distills reusable skills, and adapts planner parameters during inference.

Reproduction: not-run. Safety: No independent safety assessment.. COI: Author disclosures not independently assessed..

Sources inspected:

- [Figure 2, Tables 1–3 (component ablations) and Table 7 (test-time updates)](https://aclanthology.org/2026.emnlp-main.1105.pdf)

Limitations / next extraction:

- Removing the retrieval channel is not equivalent to resetting the training history.
- The ablations are not additive. Unlabeled test updates do not constitute frozen held-out testing.

## EvoRec

Status: source-checked; checked 2026-11-16 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EvoRec: A Unified Self-Evolving Agentic Recommender with Dynamic Reflection Trees (2026).

Venue / version: arXiv preprint. 2611.01977v1, submitted 2026-11-01; inspected 2026-11-16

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

## ExpeL

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: ExpeL: LLM Agents Are Experiential Learners (2024).

Venue / version: AAAI 2024. AAAI 38(17):19632–19642, paper 29936; arXiv:2308.10144 is the same study.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | gpt-3.5-turbo-0613 for evaluation actions; gpt-4-0613 for default insight extraction and transfer adaptation. |
| Tasks and exposure | HotpotQA training experience to FEVER evaluation; the paper reports four-fold validation. ALFWorld and WebShop are separate settings. |
| Control | ReAct, Act and transfer without demonstrations in the insight adaptation step. |
| Update budget | Training allows reflective retries; the main test uses one attempt. ALFWorld retries R0–R3 are a separate analysis (Table 2). Total token cost was not matched here. |
| Outcome | FEVER exact-match success rate (%). |
| Uncertainty | Mean and standard error over folds, not independent model training seeds. |
| Transfer and forgetting | Insights move between two text tasks. The comparison does not assess long-run forgetting. |

Retention: The extractor adds, edits and votes on insights, removing those with no remaining support. Within-domain inference also retrieves task-similar examples; transfer adapts insights without source trajectory retrieval.

Reproduction: not-run. Safety: Trajectories and extracted rules may preserve sensitive or misleading content. No independent privacy or poisoning assessment.. COI: Authors list Tsinghua University. A separate conflict assessment was not performed..

Sources inspected:

- [Published record and version identity](https://doi.org/10.1609/aaai.v38i17.29936)
- [PDF pp. 1, 3–9: Sections 4–6, Figure 5, Tables 1–2 and limitations.](https://ojs.aaai.org/index.php/AAAI/article/download/29936/31635)

Limitations / next extraction:

- Both tasks use a similar evidence lookup interface. The stronger condition adapts insights using target demonstrations; it is not zero-shot transfer.
- Training retries and GPT-4 insight extraction add cost. Historical API versions and textual environments constrain reproducibility and scope.

## MetaMem

Status: source-checked; checked 2026-09-20 by Codex (AI-assisted extraction; no independent human review).

Citation identity: MetaMem: Evolving Meta-Memory for Knowledge Utilization through Self-Reflective Symbolic Optimization (2026).

Venue / version: Findings of ACL 2026. ACL metadata; method inspected in arXiv 2602.11182v1; code 66232c1cb33d3d7939d323b431f21c741785142e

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

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Reflexion: Language Agents with Verbal Reinforcement Learning (2023).

Venue / version: NeurIPS 2023 (Main Conference Track). Advances in Neural Information Processing Systems 36, proceedings PDF; preprint 2303.11366v4

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-3 with a ReAct actor and two few-shot trajectories in ALFWorld. |
| Tasks and exposure | 134 ALFWorld environments across six task types; repeated trials on the same tasks, not a separate post-update transfer split. |
| Control | ReAct resets and retries without recording a reflection. |
| Update budget | 12 consecutive trials; heuristic triggers after more than three repeated action/response cycles or more than 30 actions. Up to three recent reflections retained. |
| Outcome | Cumulative proportion solved, not one-shot success. |
| Uncertainty | Figure 3 reports cumulative task-level results, not an independent-seed confidence interval. |
| Transfer and forgetting | No cross-task transfer or long-term forgetting estimate follows from this repeated-trial curve. |

Retention: After reflection, the environment resets but the last three reflections condition the next ALFWorld attempt.

Reproduction: not-run. Safety: Agent-generated tests and critiques are not independent assurance; isolate executable coding tasks. Safety was not independently tested.. COI: not-assessed.

Sources inspected:

- [NeurIPS 2023 proceedings: title, authors, track and DOI](https://proceedings.neurips.cc/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html)
- [Section 3, Algorithm 1; Section 4.1 and Figure 3 (pp. 4–6); Figure 4 and Tables 1–3 for reasoning and coding evaluations](https://proceedings.neurips.cc/paper_files/paper/2023/file/1b44b878bb782e6954cd888628510e90-Paper-Conference.pdf)
- [Abstract and submission metadata, v4](https://arxiv.org/abs/2303.11366v4)

Limitations / next extraction:

- Repeated attempts at the same problem do not establish transfer to independent tasks.
- The baseline also retries, but reflection adds inference. The comparison does not establish a token-matched effect or the reliability of self-generated feedback.

## ReMe

Status: source-checked; checked 2026-09-13 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Remember Me, Refine Me: A Dynamic Procedural Memory Framework for Experience-Driven Agent Evolution (2026).

Venue / version: Findings of ACL 2026. ACL published version; preprint 2512.10696; implementation v0.2.0.6 at 554eec1cb94821212c8b81d5499c9e7f42de5c16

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

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Enabling Self-Improving Agents to Learn at Test Time With Human-In-The-Loop Guidance (2025).

Venue / version: EMNLP 2025 (Industry Track). ACL Anthology proceedings, pp. 1625–1653

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4o and Qwen2.5-7B; cited comparison uses GPT-4o. |
| Tasks and exposure | Chronological TikTok Pay screening stream: 11,846 cases, 156 matches. Separate public CUAD simulation: 13,101 clauses, 41 types and simulated drift. |
| Control | Static agent, offline training, fixed RAG with equivalent prior knowledge, random and uncertainty-triggered querying. |
| Update budget | Screening query caps of 50, 100, 500 or 1,000; active methods query during the stream, fixed RAG is prepared beforehand. |
| Outcome | Sensitivity and specificity for screening; keep CUAD clause identification separate. |
| Uncertainty | Table 1 gives point estimates without intervals over stream order or runs. |
| Transfer and forgetting | Separate domains use different oracles; neither cross-domain transfer of one repository nor long-term forgetting is established. |

Retention: The system compares feedback with prior items and updates their validity. Later decisions retrieve items by status, recency and relevance.

Reproduction: not-run. Safety: Identifying data and consequential screening errors require privacy controls and human oversight. This extraction does not assess deployment suitability.. COI: not-assessed.

Sources inspected:

- [EMNLP 2025 Industry Track metadata and abstract (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/)
- [Figure 1; Sections 3.2–3.3, 4–6; Eq. 3; Tables 1, 3–4 and Limitations (pp. 1627–1632)](https://aclanthology.org/2025.emnlp-industry.115.pdf)

Limitations / next extraction:

- Guidance is part of the intervention. A query count does not capture expert availability, response delays or total human cost.
- Sensitivity draws on only 156 positives. The case stream is used for adaptation, not a separate frozen evaluation. The public simulation does not replicate the industrial human-feedback setting.
- The industrial data and model access conditions were not independently verified.

## ContDa

Status: source-checked; checked 2026-09-10 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Beyond Static Toolsets: Self-Evolving LLM Tool Agents via Continual Documentation Adaptation (2026).

Venue / version: Findings of ACL 2026. ACL Anthology record; repository e68497285587be3cb2022dbcdfb1ed244f50398b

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

Venue / version: arXiv preprint. 2609.15779v1, submitted 2026-09-14; implementation c94389b764394379086ff25e50d0e0f4396167b4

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

## Agent Workflow Memory (AWM)

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Agent Workflow Memory (2025).

Venue / version: ICML 2025. PMLR 267:63897–63911; ICML conference paper via OpenReview

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4 for WebArena; GPT-3.5-turbo and GPT-4 for Mind2Web. |
| Tasks and exposure | 812 WebArena tasks on five sites; a separate cross-template analysis. Mind2Web includes offline and online settings. |
| Control | BrowserGym with accessibility trees only is the closer observation match; standard BrowserGym also uses HTML. |
| Update budget | One success decision per online trajectory, with extra induction on accepted cases. Total update compute was not matched in Table 1. |
| Outcome | WebArena task success and steps; Mind2Web distinguishes step from whole-task success. |
| Uncertainty | No repeated-stream interval in Tables 1–2; task-order sensitivity not established here. |
| Transfer and forgetting | Table 2 reports 33.2% on the cross-template subset. This is not a delayed forgetting test. |

Retention: The LM abstracts task-specific values into reusable steps and appends the induced workflows to the library available to subsequent instructions.

Reproduction: not-run. Safety: Workflow carryover can propagate incorrect web actions or sensitive inputs. Use isolated test sites; no browser actions were run.. COI: No curator connection identified; independent conflict review not performed..

Sources inspected:

- [ICML proceedings record, authors, pages and software link](https://proceedings.mlr.press/v267/wang25bx.html)
- [ICML paper, checked via indexed OpenReview PDF (direct access returned 403): Sections 2–3, Figure 3, Tables 1–2 (online WebArena), Section 3.2 (Mind2Web)](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25bx/wang25bx.pdf)

Limitations / next extraction:

- The online task stream supplies update material. Do not describe this as a frozen held-out evaluation or isolate retention from additional inference cost.
- The proceedings link software; release parity and the reliability of the LM admission signal were not independently verified.

## ERSkill

Status: needs-review; checked 2026-09-14 by Codex (AI-assisted extraction; no independent human review).

Citation identity: ERSkill: Evolving for Skill-Guided Adaptive Memory Retrieval (2026).

Venue / version: arXiv preprint. 2608.12720v1, submitted 2026-08-13; author spellings preserve abstract metadata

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

## GRASP

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: GRASP: Gated Regression-Aware Skill Proposer for Self-Improving LLM Agents (2026).

Venue / version: EMNLP 2026. EMNLP main proceedings, pp. 10390–10415, Anthology 2026.emnlp-main.452

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | gpt-oss-120b for this comparison; four other base models also tested. |
| Tasks and exposure | Development episodes supply proposals and probes. Validation selects the library; test and held-out task types are evaluated separately for each MedAgentBench version. |
| Control | No skills, sequential and batch memory, ExpeL, Evo-MedAgent and SkillX. Section 3.5 also describes matched-compute selection ablations. |
| Update budget | Five epochs, 48 episodes per batch, up to four edits evaluated against a 36-episode probe; about 3.7 times the training calls of simple memory baselines. |
| Outcome | Exact-match task accuracy against required answers and simulated server state. |
| Uncertainty | Table 1 gives mean ± SD over five seeds for open models and three for proprietary models. |
| Transfer and forgetting | Frozen libraries transfer unevenly across models and can hurt FHIR-AgentBench when tool conventions change. Probe regressions are not a lifetime forgetting measure. |

Retention: The writer can add, modify or remove a rule. The system selects the best net-positive edit with no increase in regressions on the probe, or keeps the library unchanged. Validation selects a checkpoint.

Reproduction: not-run. Safety: Confine actions to benchmark environments. Matching a simulated record state does not establish clinical safety or improved patient outcomes.. COI: TUM and Microsoft Healthcare & Life Sciences affiliations; the paper acknowledges Bayern Innovativ funding. No curator connection identified..

Sources inspected:

- [Proceedings metadata and BibTeX author forms](https://aclanthology.org/2026.emnlp-main.452/)
- [Sections 2–4, Equation 1, Table 1, Section 5 on interface transfer, Code and Data Availability, Limitations](https://aclanthology.org/2026.emnlp-main.452.pdf)

Limitations / next extraction:

- The development probe is outside the proposing batch but reused for optimization. Its regression bound is local, not a guarantee on new tasks.
- Authors report code, prompts, libraries and per-seed results; these were not independently executed or audited.

## Meta Context Engineering (MCE)

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Meta Context Engineering via Agentic Skill Evolution (2026).

Venue / version: ICML 2026. PMLR 306:148325–148368, ye26g; arXiv:2601.21557 is the same study.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | DeepSeek V3.1 generator on FiNER; MiniMax M2.1 for the agentic component. |
| Tasks and exposure | FiNER: 200 training, 100 validation, 100 test items across 12 tags. Offline held-out evaluation is distinct from first-pass scoring on the online stream. |
| Control | Same framework with no skill or a fixed skill; ACE and zero-shot reference. |
| Update budget | Five offline epochs. Online processing makes one pass and does not evolve skills. |
| Outcome | FiNER pass@1 tag accuracy. Other benchmarks in Table 1 use task-specific metrics. |
| Uncertainty | Table 3 reports point estimates without intervals or run-to-run dispersion. |
| Transfer and forgetting | Table 2 transfers contexts to other generators for three tasks. This does not measure continual forgetting or transfer of the optimizer itself. |

Retention: Offline, a meta-agent recombines prior skills using a history of skills, contexts and scores. The base agent builds a candidate context; the better of candidate and incumbent survives. Online, only context accumulates.

Reproduction: not-run. Safety: The paper describes role-scoped file access. Generated code and shell actions still require isolation; permissions were not independently tested.. COI: The authors declare no financial conflicts related to this work (p. 2)..

Sources inspected:

- [Published record and version identity](https://proceedings.mlr.press/v306/ye26g.html)
- [PDF pp. 1–2, 4–8, 13–14: Sections 3–4, Tables 1–3, limitations and Appendix A.1.](https://raw.githubusercontent.com/mlresearch/v306/main/assets/ye26g/ye26g.pdf)

Limitations / next extraction:

- FiNER covers a restricted set of financial tags. A two-point difference on 100 test examples cannot establish a stable advantage across domains.
- The base agent can make additional model calls. Rollout counts need not equalize total inference cost, and long trajectories may hinder credit assignment (p. 8).

## SkillAdam

Status: source-checked; checked 2026-09-11 by Codex (AI-assisted extraction; no independent human review).

Citation identity: SkillAdam: Stable and Efficient Skill Evolution for Agents (2026).

Venue / version: arXiv preprint. 2609.08944v1, submitted 2026-09-08; repository bd1cee7333ef390130eac7f3cb6d952d5543c18c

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

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Voyager: An Open-Ended Embodied Agent with Large Language Models (2024).

Venue / version: Transactions on Machine Learning Research. March 2024 TMLR, OpenReview ehfRiF0R3a; method checked in arXiv 2305.16291v2 (2023)

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4-0314, GPT-3.5-turbo-0301 and text-embedding-ada-002; MineDojo with Mineflayer. |
| Tasks and exposure | Minecraft exploration and tech-tree progression; four new-world tasks: diamond pickaxe, golden sword, lava bucket and compass. |
| Control | Voyager without its skill library; adapted ReAct, Reflexion and AutoGPT, including AutoGPT with the library. |
| Update budget | 160 prompting iterations for tech-tree mastery, 50 for each new-world task. Prompt counts are not total tokens. |
| Outcome | Task success fractions and prompting iterations; exploration also measures unique items and traversal. |
| Uncertainty | Three trials per task. Tables 1–2 give success counts and selected iteration spreads, not precise population effects. |
| Transfer and forgetting | Within-Minecraft new-world transfer after reset; no comparable longitudinal forgetting or outside-game test established here. |

Retention: Self-verified programs are indexed by their descriptions and retrieved for composition. The transfer test keeps the library but clears inventory and resets the world.

Reproduction: not-run. Safety: Generated JavaScript requires isolation. Self-verification is not an independent safety check; sandbox effectiveness was not assessed.. COI: not-assessed.

Sources inspected:

- [TMLR published PDF: indexed pp. 1 and 9, author line, forum ID, Figure 1 and Tables 1–2; direct OpenReview access challenged](https://openreview.net/forum?id=ehfRiF0R3a)
- [arXiv v2, Sections 2.1–2.3 and 3.1–3.3, Tables 1–2; curriculum, execution, transfer and ablations](https://arxiv.org/html/2305.16291v2)
- [Abstract and submission metadata, v2](https://arxiv.org/abs/2305.16291v2)

Limitations / next extraction:

- The executable procedure is one Skills artifact, not an independent Tools update. The curriculum adapts in context; continued weight learning is not established.
- Three trials per task and a high-level action interface limit generalization. An advantage over other agents does not isolate library effects; the within-system ablation is more informative.
- Publication identity and tables were checked via indexed journal pages; methods were inspected in the preprint. Direct access to the OpenReview forum required browser verification.

## AgentFactory

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: AgentFactory: A Self-Evolving Framework Through Executable Subagent Accumulation and Reuse (2026).

Venue / version: ACL 2026 (System Demonstrations). ACL Anthology proceedings, Volume 3, pp. 819–828

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Claude Opus 4.6 or Sonnet 4.6, using the same backbone for orchestrator and subagents within each configuration. |
| Tasks and exposure | 15 initial tasks and 15 related tasks with changed requirements, including retrieval, visualization, browser and audio tasks. |
| Control | ReAct from scratch; a self-evolving agent retaining textual summaries. |
| Update budget | Start with an empty library and carry saved subagents to batch two. Equal end-to-end compute or token caps were not established. |
| Outcome | Mean orchestrator output tokens per task, excluding subagent calls. |
| Uncertainty | Table 1 reports averages without confidence intervals or seed dispersion. |
| Transfer and forgetting | Near-transfer to similar tasks; no direct test of forgetting on earlier cases or far-domain generalization. |

Retention: Successful solutions move from the workspace into a reusable library, available for refinement and export on later tasks.

Reproduction: not-run. Safety: Generated Python, browser automation and exported subagents require isolation and restricted permissions. Sandbox effectiveness was not assessed.. COI: not-assessed.

Sources inspected:

- [ACL 2026 System Demonstrations metadata and abstract](https://aclanthology.org/2026.acl-demo.81/)
- [Sections 3.1–3.4 and 5.1–5.2; Table 1 and its token accounting note (pp. 821–824)](https://aclanthology.org/2026.acl-demo.81.pdf)

Limitations / next extraction:

- The metric excludes LLM calls inside subagents; it cannot demonstrate lower total cost. No runtime error is not proof of task correctness.
- The demo tests structurally similar tasks without a same-system empty-library control on batch two. Portability is author-reported.

## DynaSaur

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: DynaSaur: Large Language Agents Beyond Predefined Actions (2025).

Venue / version: COLM 2025. COLM conference paper, OpenReview lv0cJ2pWVd

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4o (2024-08-06) and GPT-4o mini (2024-07-18); GPT-4o for the ablation. |
| Tasks and exposure | Main GAIA: validation to test. Section 4.3 reverses direction, accumulating on 200 test examples before scoring validation. |
| Control | HF Agent and Sibyl reruns for main results; identical action creation and initial tools without accumulation for the ablation. |
| Update budget | At most 20 steps, temperature 0.5, top-10 action retrieval; library construction is additional work. |
| Outcome | Average exact match across GAIA questions, also reported by difficulty. |
| Uncertainty | No seed intervals shown for the cited table contrasts. |
| Transfer and forgetting | Cross-example reuse within GAIA; auxiliary datasets do not by themselves prove transfer of one fixed library or resistance to forgetting. |

Retention: Generated functions remain available to subsequent episodes through a retrieval action. The main GAIA experiment populates the library on validation and freezes additions during test.

Reproduction: not-run. Safety: Generated Python actions can persist without a quality gate. Require isolated execution and review before reuse; no tools were executed.. COI: University of Maryland and Adobe Research affiliations; no curator connection identified..

Sources inspected:

- [DynaSaur entry, authors and link to the OpenReview record](https://colmweb.org/2025/AcceptedPapers)
- [COLM paper, checked via indexed OpenReview lv0cJ2pWVd (direct PDF returned 403): Section 3 (Action Accumulation), Sections 4.1–4.3.1, Tables 1 and 3; security discussion on p. 10](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html)

Limitations / next extraction:

- The Table 3 ablation is not a gain on the Table 1 test split. The two directions reuse benchmark examples and are not independent replications.
- The paper links code. Library quality, execution safeguards and reproducibility of API-backed runs were not independently audited.

## GATE

Status: needs-review; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: GATE: Graph-based Adaptive Tool Evolution Across Diverse Tasks (2026).

Venue / version: ACL 2026. ACL long paper, pp. 1934–1961, Anthology 2026.acl-long.87

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4o constructs the graph; Table 2 evaluates multiple inference backbones including Qwen2.5-7B-Instruct. |
| Tasks and exposure | TabMWP: 200 training problems and 470 test problems from levels 7–8. Minecraft uses online updates, unlike this frozen evaluation. |
| Control | GATE without tool demonstrations, REGAL, CRAFT and other code-task baselines. |
| Update budget | Retrieve three tools on closed-ended tests; Appendix A.2.2 allows up to three format-check and correction attempts. Graph construction is extra. |
| Outcome | Correct execution output on closed-ended test problems; Minecraft uses iterations to milestones. |
| Uncertainty | No confidence intervals for the cited comparisons in Table 2. |
| Transfer and forgetting | A GPT-4o-built library is used by other models. This is not a test of long-term regression after pruning. |

Retention: The manager composes, edits and merges functions. The graph retains used tools and dependencies, including children of retained nodes. Closed-ended tests retrieve from a frozen graph.

Reproduction: not-run. Safety: The authors describe isolated execution but leave tool safety open. Run generated tools in isolation; no execution performed.. COI: The paper lists academic affiliations, Microsoft Research Asia and Ricoh Software Research Center; no curator connection identified..

Sources inspected:

- [Anthology publication metadata, long-paper track, DOI and authors](https://aclanthology.org/2026.acl-long.87/)
- [Sections 3.2–4.2, Tables 1–2, Appendix A.2 (multi-turn and single-turn task settings), Section 9 (limitations)](https://aclanthology.org/2026.acl-long.87.pdf)

Limitations / next extraction:

- Section 4 and Appendix A.2 disagree on split counts for TextCraft and DABench. Appendix A.2.2 describes drawing MATH tool-building examples from test data; verify disjointness before relying on MATH results.
- Removing demonstrations does not remove tools. The paper links code and data; split files and implementation were not independently verified.

## Tool-Making and Self-Evolving LLM Agents in Low-Latency Systems

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Tool-Making and Self-Evolving LLM Agents in Low-Latency Systems (2026).

Venue / version: EMNLP 2026 Industry Track. Industry Track, pp. 2608–2624, Anthology 2026.emnlp-industry.154

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GLM-4.7 builds the deployed tools; Qwen3 32B is the cited runtime comparison. GLM-4.5-Air direct calls are a different configuration. |
| Tasks and exposure | 44 decision nodes, 8,011 training and 8,022 evaluation cases. The 1,500 historical alarms are separate from tool generation and temporally split from fine-tuning. |
| Control | A sub-agent generating code at runtime versus a sub-agent calling generated tools; training configuration also matters. |
| Update budget | Three repair rounds at most, stopping early on a full training pass. Production latency excludes tool construction. |
| Outcome | Per-node pass@1, historical end-to-end accuracy, and normalized production p50 and p99 latency are distinct outcomes. |
| Uncertainty | Appendix A reports three seeds on the same alarm scenarios for accuracy; Table 3 does not supply uncertainty intervals for latency. |
| Transfer and forgetting | Reuse with a second runtime model is within the same application. No cross-domain transfer or sustained forgetting estimate established. |

Retention: Keep the highest training-pass candidate. Later flagged versions can be regenerated, checked on held-out cases and manually reviewed before promotion. Runtime failures can fall back to code generation.

Reproduction: not-run. Safety: Version promotion includes human review. Isolate generated tools and protect operational traces. No system or alarm data were accessed.. COI: Amazon Fulfillment Technologies & Robotics authors evaluate their own deployment. This is not independent validation; no curator connection identified..

Sources inspected:

- [Industry Track proceedings metadata, DOI and author forms](https://aclanthology.org/2026.emnlp-industry.154/)
- [Sections 3–5, Tables 1, 3–4; monitoring and version rollback on p. 2613; Limitations; Appendix A (seeds)](https://aclanthology.org/2026.emnlp-industry.154.pdf)

Limitations / next extraction:

- One application domain with a written operating procedure and stable backend assumptions. Public reproducibility of operational data was not established.
- Table 3's direct-call configuration changes the model and architecture. The paper describes a rollback path but reports no production rollback exercise.

## ADAS

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Automated Design of Agentic Systems (2025).

Venue / version: ICLR 2025. ICLR 2025 proceedings PDF; preprint 2408.08435 first posted 2024, revised as v2 in 2025

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Appendix F: gpt-4o-2024-05-13 for design and gpt-3.5-turbo-0125 for candidates and baselines in the four reasoning domains. |
| Tasks and exposure | MGSM, DROP and MMLU: 128 validation and 800 test questions per domain. GPQA Diamond: 32/166. ARC uses 20/60 small-grid problems from the easy public training set. |
| Control | Hand-designed agents including CoT, Self-Refine and LLM Debate; prompt optimization. |
| Update budget | 30 iterations per reasoning domain and 25 for ARC. GPQA and ARC evaluated five times; other reasoning domains once. |
| Outcome | Accuracy for MGSM, MMLU, GPQA and ARC; F1 for DROP. |
| Uncertainty | Table 1 reports 95% bootstrap intervals, not uncertainty across independently repeated full searches. |
| Transfer and forgetting | MGSM designs transfer to other tasks; ARC designs transfer across models. Forgetting of prior tasks after online updates is not measured by this search. |

Retention: Designs and metrics enter the archive and condition new proposals. Inclusion in the archive is not evidence that every design improved.

Reproduction: not-run. Safety: Generated agent code requires isolation. The extraction does not verify containment or the safety of arbitrary self-modification.. COI: not-assessed.

Sources inspected:

- [ICLR 2025 proceedings, title and author list](https://proceedings.iclr.cc/paper_files/paper/2025/hash/36b7acf6f6010652b3f2a433774a66fe-Abstract-Conference.html)
- [Sections 3 and 4.1–4.3, Tables 1–3; Appendix F (p. 29) for model versions and validation/test sampling](https://proceedings.iclr.cc/paper_files/paper/2025/file/36b7acf6f6010652b3f2a433774a66fe-Paper-Conference.pdf)
- [Abstract and submission metadata; first submitted 2024, inspected v2 revised 2025](https://arxiv.org/abs/2408.08435v2)

Limitations / next extraction:

- The main text uses GPT-4 and GPT-3.5 labels; the specific reasoning-domain versions here follow Appendix F. Extra search and inference cost is not controlled by using the same evaluation model.
- Section 4.3 selects three ARC agents by GPT-3.5 test accuracy for model transfer. Distinguish this selection from a completely untouched test set. Overlapping intervals on GPQA caution against blanket superiority claims.

## AFlow

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: AFlow: Automating Agentic Workflow Generation (2025).

Venue / version: ICLR 2025. Published paper; selected sections and tables checked

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4o-mini executor (Table 1). |
| Tasks and exposure | Validation:test 1:4; high-variance validation subset. Six datasets including HumanEval. |
| Control | Direct prompting, self-consistency and ADAS, among others. |
| Update budget | Five validation executions per candidate; early stopping or round cap. Test inference cost is not total search cost. |
| Outcome | HumanEval pass@1 in percent; other tasks use different metrics. |
| Uncertainty | Three test executions averaged; not three independent full searches. |
| Transfer and forgetting | Executor transfer on HumanEval (Table 2); not a longitudinal forgetting test. |

Retention: Tree search revisits workflows using accumulated scores. The chosen program can run on later inputs without a new search.

Reproduction: not-run. Safety: Generated programs require isolation; no code executed.. COI: Author disclosures not independently assessed..

Sources inspected:

- [Sections 4–5 (validation selection, termination and splits), Tables 1–2 and Figure 4](https://proceedings.iclr.cc/paper_files/paper/2025/file/5492ecbce4439401798dcd2c90be94cd-Paper-Conference.pdf)

Limitations / next extraction:

- A better workflow may use more calls. Comparing against one direct answer does not isolate retention.
- A task-specific validation search does not imply online adaptation to a new domain.

## AgentSquare

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: AgentSquare: Automatic LLM Agent Search in Modular Design Space (2025).

Venue / version: ICLR 2025. Published paper; selected sections and tables checked

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4o (Table 2). |
| Tasks and exposure | Six tasks including ALFWorld and PDDL; independence of evaluation from search not established in this check. |
| Control | Remove evolution or recombination separately. |
| Update budget | Stop after five iterations without improvement. Equal iteration counts need not imply equal API spend. |
| Outcome | Task-specific scores; compare within columns only. |
| Uncertainty | Table 2 provides point estimates, not uncertainty over independent searches. |
| Transfer and forgetting | Separate tasks do not test retention across a changing task stream. |

Retention: The search reuses modules from pools and keeps agent designs for later execution. A memory policy is not itself a collection of retained episodes.

Reproduction: not-run. Safety: Review generated modules before execution; no code run.. COI: Author disclosures not independently assessed..

Sources inspected:

- [Sections 3–4 (module pools, performance prediction and search); Tables 1–2 and Figure 6](https://proceedings.iclr.cc/paper_files/paper/2025/file/0ae94013da7cd459402fd77874e09ee3-Paper-Conference.pdf)

Limitations / next extraction:

- These ablations compare search mechanisms, not persistent vs reset memory contents.
- No independent growth of callable tools or procedural libraries inferred from module names.

## Darwin Gödel Machine

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents (2026).

Venue / version: ICLR 2026. ICLR 2026 conference paper aa5f5e6eb6f613ec412f1d948dfa21a5; arXiv:2505.22954 is the same study.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Claude 3.5 Sonnet (New) for edits and SWE-bench evaluation; o3-mini for Polyglot evaluation. |
| Tasks and exposure | Staged SWE-bench Verified evaluation up to 200 tasks including 60 screening tasks. Polyglot uses a 10-task gate and 50-task subset, then a separate full-benchmark comparison. |
| Control | Initial coding agent, fixed meta-agent and latest-version-only search without archive exploration. |
| Update budget | 80 iterations per benchmark, one candidate per iteration; staged scoring changes the evaluation budget per candidate. |
| Outcome | Fraction of tasks solved; Polyglot pass@1, not the leaderboard pass@2. |
| Uncertainty | Figure 2 plots the best observed agent without independent search-run intervals. |
| Transfer and forgetting | On the alternate benchmark, the SWE-bench-evolved agent scores 28.9% on Polyglot versus 14.2% initially (Figure 4). No longitudinal forgetting estimate extracted. |

Retention: Compiling descendants that can still edit code enter the archive, even without an immediate score gain. The outer archive and parent-selection rules stay fixed.

Reproduction: not-run. Safety: The authors report isolated execution, resource limits and oversight. Do not deploy self-edits unsandboxed; containment and scorer integrity were not independently tested.. COI: Affiliations include Sakana AI. Authors declare no financial interest in the evaluated products and no sponsor control of the research (p. 11)..

Sources inspected:

- [Published record and version identity](https://proceedings.iclr.cc/paper_files/paper/2026/hash/aa5f5e6eb6f613ec412f1d948dfa21a5-Abstract-Conference.html)
- [PDF pp. 1, 4–11: Sections 3–5, Figures 2–4, ethics and reproducibility statements.](https://proceedings.iclr.cc/paper_files/paper/2026/file/aa5f5e6eb6f613ec412f1d948dfa21a5-Paper-Conference.pdf)

Limitations / next extraction:

- The archive reuses benchmark feedback. Scores for selected agents on overlapping or expanded subsets are not fixed held-out estimates.
- Selection favors underexplored lineages as well as performance. A best-so-far curve can conceal regressions in individual descendants. API cost and benchmark contamination are potential constraints.

## GPTSwarm

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: GPTSwarm: Language Agents as Optimizable Graphs (2024).

Venue / version: ICML 2024. PMLR 235:62743–62767, zhuge24a; arXiv:2402.16823 omits GPTSwarm from the title.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-3.5-Turbo at temperature zero for the main Mini Crosswords comparison. |
| Tasks and exposure | 20 Mini Crosswords problems shared by optimization and evaluation. |
| Control | Initial edge probability 0.10; random distribution at 0.125 approximates learned edge density. |
| Update budget | Ten iterations, 20 sampled graphs per gradient estimate; evaluation uses 20 samples on distinct puzzles. |
| Outcome | Mean best-state word accuracy, not whole-puzzle solve rate. |
| Uncertainty | Means and standard errors over three runs for the optimization comparison. |
| Transfer and forgetting | One selected distribution was retested with GPT-4-Turbo on the same benchmark. No independent task-transfer or forgetting test here. |

Retention: REINFORCE updates edge probabilities between batches. The final distribution generates new graphs for evaluation without changing model weights.

Reproduction: not-run. Safety: Graph edges route generated content between agents. HumanEval separately runs generated programs; isolate execution and withhold credentials.. COI: The paper acknowledges SDAIA-KAUST, ERC and Swiss National Science Foundation support (pp. 9–10). Conflicts were not independently assessed..

Sources inspected:

- [Published record and version identity](https://proceedings.mlr.press/v235/zhuge24a.html)
- [PDF pp. 1–2, 5–7, 9–10: Sections 3.2–3.3, Figures 3–4 and acknowledgments.](https://raw.githubusercontent.com/mlresearch/v235/main/assets/zhuge24a/zhuge24a.pdf)

Limitations / next extraction:

- Optimization and scoring reuse the same 20 puzzles. These results do not demonstrate transfer to unseen puzzles.
- Matching expected edge counts does not equalize total model calls or tokens. The best-state metric uses a task-specific scoring oracle.

## Agent0

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Agent0: Unleashing Self-Evolving Agents from Zero Data via Tool-Integrated Reasoning (2026).

Venue / version: COLM 2026. COLM 2026 proceedings PDF; preprint 2511.16043v1 (2025), v2 posted September 2026

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen3-4B-Base and Qwen3-8B-Base for both roles; cited result uses 8B. |
| Tasks and exposure | Generated training tasks. Evaluation: AMC, Minerva, MATH, GSM8K, Olympiad-Bench, AIME 2024/2025, SuperGPQA, MMLU-Pro and BBEH. Independent contamination screening was not verified. |
| Control | Base with and without a code interpreter; self-evolution methods including Absolute Zero and R-Zero. |
| Update budget | Three iterations; ten responses per task for uncertainty and pseudo-labeling. Appendix A.1 lists 40 executor and five curriculum maximum steps, both with global batch size 128. |
| Outcome | Greedy pass@1 except mean@32 for AMC and AIME. Math average is a mixed-protocol summary. |
| Uncertainty | Tables 1–2 give point estimates, not independent training-seed intervals. Mean@32 is not a replication count. |
| Transfer and forgetting | General-domain benchmarks probe transfer; no direct estimate of forgetting across earlier task streams was established. |

Retention: The curriculum agent generates tasks near the current executor’s capacity. Filtered tasks train the executor with ambiguity-aware policy optimization, changing subsequent curriculum feedback.

Reproduction: not-run. Safety: The paper reports a sandboxed interpreter. Isolation was not tested; rewarding tool use and noisy consensus can introduce incentives unrelated to correctness.. COI: not-assessed.

Sources inspected:

- [Published COLM 2026 paper, p. 1; Sections 3.2–3.3, Eq. 7 and Sections 4.1–4.3; Tables 1–2, Figure 4 and Appendix A.1](https://proceedings.colm.cc/paper_files/paper/2026/file/01977a08d8e76cf4df40b5b57407c9eb-Paper-Conference.pdf)
- [Submission history, authors, COLM comment and v2 revision date](https://arxiv.org/abs/2511.16043)
- [Abstract and submission metadata, v1](https://arxiv.org/abs/2511.16043v1)

Limitations / next extraction:

- The interpreter is used, not shown to evolve. The changing objects are the coupled policies. No human-labeled training tasks does not exclude pretraining overlap.
- With ten responses and threshold 0.25, Eq. 7 implies discrete self-consistency values from 0.3 through 0.7; Section 4.1 says 0.3 through 0.8. Verify the implemented upper cutoff before reproducing.
- Table 1 emphasizes peak performance. Results mix decoding protocols and do not isolate the causal effect of curriculum coupling from training and tool budgets.

## Group-Evolving Agents (GEA)

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Group-Evolving Agents: Open-Ended Self-Improvement via Experience Sharing (2026).

Venue / version: COLM 2026. COLM 2026 conference paper 87b321515dc33137ffcc5d1654b7d182; PDF byline matches arXiv:2602.04837.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Claude Haiku 4.5 then Sonnet 4.5 for acting and editing; GPT-o1 for reflection. |
| Tasks and exposure | SWE-bench Verified: 10-task screen, 50-task mini set, top two advance to the full suite. Polyglot: 10-task search, above 40% advances to a separate 50-task set. |
| Control | Authors’ individual DGM-style search without cross-branch traces, with matched model schedules and numbers of generated agents. |
| Update budget | Two offspring per round for 30 SWE-bench and 20 Polyglot rounds; baseline 60 and 40 single-child rounds respectively. |
| Outcome | Best observed benchmark success; Polyglot described as pass@1. |
| Uncertainty | Figure 3 lacks repeated-search uncertainty. Five trials in Table 2 concern injected bugs, not the main performance comparison. |
| Transfer and forgetting | Figure 5 swaps the acting model while retaining the best agent. This tests model portability rather than forgetting or transfer to new domains. |

Retention: Each parent reflects on the group traces and edits its own framework. Descendants that compile and retain basic coding functionality enter the shared archive for later selection.

Reproduction: not-run. Safety: The authors report sandboxed experiments (p. 10). Shared traces can propagate unsafe changes; isolation and rollback were not independently verified.. COI: The PDF lists the University of California, Santa Barbara. A separate conflict assessment was not performed..

Sources inspected:

- [Published record and version identity](https://proceedings.colm.cc/paper_files/paper/2026/hash/87b321515dc33137ffcc5d1654b7d182-Abstract-Conference.html)
- [PDF pp. 1, 4–10, 14: Sections 3–5, Figures 3 and 5, Tables 1–2, ethics and Appendix A.1.](https://proceedings.colm.cc/paper_files/paper/2026/file/87b321515dc33137ffcc5d1654b7d182-Paper-Conference.pdf)

Limitations / next extraction:

- SWE-bench screening precedes evaluation on the parent suite. Section 4.1 describes a separate 50-task Polyglot stage, but 88.3% cannot be a simple unweighted fraction of 50 binary outcomes. Verify aggregation before pooling.
- Model capacity changes during evolution. Matching candidate count and model schedules across methods does not equate tokens or isolate sharing from group selection.

## SPLICE

Status: source-checked; checked 2026-12-14 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Agentic Knowledge-Model Co-Evolution via Consistency Regularization (2026).

Venue / version: arXiv preprint. 2610.30790v2, revised 2026-12-03; official code a3deca379981be9f2dc9bb626e03300270f29b4d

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

Venue / version: arXiv preprint. 2610.02616v1, submitted 2026-10-02; implementation d8ff0adab0cf82e13d7878f84ff84f823cb2f6c9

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

Venue / version: arXiv preprint. 2610.25858v1, submitted 2026-10-19; inspected 2026-11-23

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

Venue / version: arXiv preprint. 2610.13021v1, submitted 2026-10-09; repository f33105f017f5408f8d2c6debe8bd4086881d3ea4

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

Venue / version: arXiv preprint. 2609.04280v1, submitted 2026-09-03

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

Venue / version: EMNLP 2026. ACL Anthology proceedings version, pp. 37676–37693; official repository aa02981e37d222c8109eeed41e2c845d46f59615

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

Venue / version: arXiv preprint. 2610.14662v1, submitted 2026-10-10; arXiv ancillary-file listing inspected 2026-12-21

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
