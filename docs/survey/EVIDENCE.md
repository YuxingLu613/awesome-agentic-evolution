# Evidence matrix and source notes

Generated from [reviews.json](reviews.json). See the [protocol](PROTOCOL.md).
Source-checked records establish only what the inspected passages say.
They are not full-paper audits, independent replications, or manuscript-ready comparisons.
All unextracted entries remain in the [complete inventory](catalog.md).

| Work | Target | Persistent artifact | Feedback | Reported evaluation |
| --- | --- | --- | --- | --- |
| [DeepSearch-World](https://aclanthology.org/2026.emnlp-main.1117/) | Parameters | The updated Qwen search policy and a replay pool of verified trajectories persist across rounds. The offline Wikipedia corpus stays fixed. | The environment checks entity progress, supplies staged feedback on failures and filters completed trajectories before training. | The authors report 31.9% on DeepSearch-Val with staged reflection versus 24.7% without reflection. Omitting real-tool GRPO changes validation from 31.9% to 31.6% but Search-QA from 58.2% to 53.2% (Table 3). |
| [EvolveR](https://proceedings.mlr.press/v306/wu26bf.html) | Parameters | A trained search policy and a separate bank of procedural principles. The external factual corpus is not the updated artifact. | Exact-match answer reward and formatting incentives for reasoning and search shape policy updates; past usage informs principle selection. | On Qwen2.5-3B the authors report mean exact match of 0.382 for the full agent, 0.325 with RL alone and 0.357 with principle distillation and retrieval but no RL (Table 4). On TriviaQA the full agent scores 0.584 versus 0.587 for Search-R1-base (Table 1). |
| [Latch](https://arxiv.org/abs/2612.33056) | Parameters | Model parameters updated selectively from recent experience. | Paired continuations with common future queries and seeds supervise an update-versus-wait predictor. | Authors report 26.7% WebArena success on Llama 3.1 8B versus 14.1% with periodic updates and 12.4% without adaptation (Table 2). |
| [PCPO: Population-Curated Policy Optimization](https://arxiv.org/abs/2609.38757) | Parameters | Model weights (Parameters) and a separately curated program-experience archive (Memory); generated programs alone do not establish an evolving skill library. | Execution validity, placement wirelength subject to overflow constraints, or kernel correctness and runtime. | Qwen3-8B; 4 placement training cases and 12 unseen cases. Four kernel tasks use online 64-rollout optimization, not held-out transfer. Comparisons include frozen models, OpenEvolve, ShinkaEvolve and GRPO; update/replay ablations are reported. |
| [Self-Rewarding Language Models](https://arxiv.org/abs/2401.10020) | Parameters | A single language model carries both response generation and reward judgment in its weights. | The model scores its own candidate answers. A fixed Llama 2-Chat model supplies prompts; human preferences seed training and Claude 2 guides early stopping. | The authors report AlpacaEval 2.0 win rates of 9.94%, 15.38% and 20.44% for M1–M3 (Table 1). ARC-Challenge falls from 57.51 to 53.13 over the same checkpoints (Table 3). |
| [STaR](https://arxiv.org/abs/2203.14465) | Parameters | GPT-J parameters trained on explanations generated for labeled problems. | The gold answer filters candidate rationales. For failed attempts, the model gets an answer hint and tries again. | In Table 1 the authors report 72.5% CommonsenseQA development accuracy with rationalization, 68.8% without it and 60.0% with direct-answer fine-tuning. |
| [A-Mem](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html) | Memory | Interlinked notes representing earlier interactions, including model-generated descriptors that can change after later encounters. | A new observation triggers similarity retrieval. An LM assesses whether its relation to earlier notes warrants links and edits; downstream correctness does not gate writes. | On LoCoMo with GPT-4o mini, the authors report multi-hop F1 of 27.02 versus 21.35 when memory evolution is disabled but linking remains (Table 3). Adversarial F1 trails the LoCoMo baseline, 50.03 versus 69.23 (Table 1). |
| [APEx: Distillation of Agent Procedural Experience](https://arxiv.org/abs/2609.02253) | Memory | Instance-level trajectory memories, category-level procedures and trainable planner state. | Reward-guided distillation; skill alignment and a reward computed without ground-truth labels guide test-time learning. | The authors report 69.5 average accuracy on the four Table 3 tasks versus 67.7 without memories, 66.4 without skills, 59.4 without both and 65.3 without test-time reinforcement learning. |
| [EvoRec](https://arxiv.org/abs/2611.01977) | Memory | Personalized repair records and a shared hierarchy of experience-derived error patterns (Memory). Fixed agent weights and execution pipeline; tree edits organize experience, not agent topology. | Clicks/conversions and execution traces; replay tests whether a feedback item enters the top 50. At most five feedback items per user daily. | Seven learning days precede next-day evaluation on 28,227 users. Table 1 reports Hit@50 of 24.48% versus 23.90% without reflection; Table 5 compares components on 5,216 memory recipients. Seven-day online results concern the complete additional recommendation channel. |
| [ExpeL](https://github.com/LeapLabTHU/ExpeL) | Memory | A pool of experience trajectories and a mutable list of textual insights used at inference; the acting model weights stay fixed. | Success and failure on training tasks support paired trajectory comparisons and pattern extraction across successful attempts. | For HotpotQA-to-FEVER transfer, the authors report 70 ± 0.7% success with target demonstrations during adaptation, 65 ± 1.7% without them and 63 ± 0.4% for ReAct (Table 1). |
| [In-Context Abstraction Learning (ICAL)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/8ac50fd0a4eeeb1f077b17bb7c5353c3-Abstract-Conference.html) | Memory | A memory of annotated demonstrations. The stored programs remain tied to examples and are retrieved as context rather than installed as new APIs. | Human observers can reject proposed web actions and explain mistakes. For household tasks the implementation also translates simulator progress into feedback. | On previously unseen VisualWebArena episodes, the authors report 20.9% success for ICAL with GPT-4V versus 14.1% for GPT-4V with set-of-marks prompting (Table 2). The 22.7% ICAL average includes seen episodes. |
| [MemSkill](https://github.com/ViktorAxelsen/MemSkill) | Memory | Separates trace-local episodic memory (reset every trace) from two cross-trace persistent artifacts: a shared natural-language memory-skill bank (Skills) refined and expanded from four CRUD primitives, and three PPO-trained MLP controller networks selecting Top-K skills per span (Parameters). Base LLM executor, designer LLM, and embedding encoder remain frozen. | Downstream task rewards (F1 or embodied success rate) optimize the MLP controller via PPO over ordered Gumbel-Top-K selections; a sliding hard-case buffer clusters recurring query failures for periodic LLM-designer skill refinement and expansion. | Table 1 (§4.2, p. 7) reports 53.82 L-J on LoCoMo and 60.89 on transfer without retraining to LongMemEval-S (abstentions excluded, configuration tuned on validation data, ~100 stratified test examples; Appendix B.1, p. 17) with LLaMA-3.3-70B-Instruct (vs 49.71 / 38.04 for A-MEM and 48.64 / 39.83 for MemoryOS), and 80.36% mean ALFWorld success. Transferring the evolved skill bank without retraining to Qwen3-Next-80B-A3B-Instruct (§4.2, p. 7) reaches 54.14 LoCoMo, 60.40 LongMemEval-S, and 81.29% ALFWorld. Table 2 (p. 8) ablates both persistent artifacts on LoCoMo: removing the controller drops to 48.43 (LLaMA) / 42.84 (Qwen); disabling the designer drops to 46.50 / 36.15; refine-only reaches 47.45 / 48.88. |
| [MetaMem](https://github.com/OpenBMB/MetaMem) | Memory | Editable memory-use experience units. Memory is the editorial unit; no separately evolving factual corpus, callable skill library, or model weights are established. | Ground-truth-conditioned LLM judgments and reflections propose additions, modifications, and deletions; a filtering prompt reconciles edits. | LongMemEval five-fold evaluation: 350 training, 50 validation, 100 test examples per fold, seed 42. Qwen3-30B-A3B-Instruct and Llama3.1-70B-Instruct; accuracy against LightMem and other memory/retrieval baselines, plus no-evolution/reflection ablations. |
| [MindForge](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f82cb74b5d40004cb96d1426fc12fccf-Abstract-Conference.html) | Memory | Partner histories, failed attempts and beliefs derived from communication, alongside a separate procedural store of successful code routines. | Action outcomes expose faulty plans. Peer dialogue provides corrections that can change beliefs about the world or another agent. | The authors report 58.33% wood collection success after prior collaboration versus 50% without collaboration for Mixtral-8x7B (Table 5). With Llama 3.1-70B, mixed-expertise teams reached iron tools in 2/3 runs versus 0/3 without collaboration (Table 3). |
| [Reflexion](https://github.com/noahshinn/reflexion) | Memory | Verbal reflections in a bounded episodic buffer, with no model weight update. | Task-specific reward or feedback may come from the environment, a heuristic or a model. The ALFWorld heuristic flags loops and long trajectories. | With the heuristic, the authors report 130 of 134 ALFWorld tasks solved cumulatively over 12 trials (Section 4.1, Figure 3). Separate reasoning and programming experiments use different evaluators. |
| [ReMe](https://aclanthology.org/2026.findings-acl.829/) | Memory | Scenario-indexed experience records; Memory is the editorial unit, not a separately evolving skill library. | Task success and LLM quality judgments; retrieval-associated success counts are not causal attribution. | Qwen3-8B/14B/32B; BFCL-V3 50/150 acquisition/evaluation tasks, AppWorld 90/168 train/test-normal. Compares no memory, A-Mem, LangMem, fixed/dynamic ReMe; Avg@4/Pass@4 with three-run mean and standard deviation. |
| [Adaptive Reflective Interactive Agent (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/) | Knowledge | A repository of timestamped knowledge items with status and provenance metadata. | Uncertainty and unresolved conflicts trigger targeted requests for case labels, explanations or clarification from human experts. CUAD instead uses an LLM oracle. | For name screening at 100 queries, the authors report GPT-4o ARIA sensitivity/specificity of 0.8333/0.7423 versus 0.8013/0.7051 for budget-matched static retrieval (Table 1). |
| [CoEvoKG](https://github.com/lazzy1225/CoEvoKG) | Knowledge | An evolving entity-indexed Wikipedia knowledge-graph chain pool enriched with solver-retrieved evidence passages (Knowledge), co-evolving with GRPO-trained solver weights and REINFORCE++-trained proposer weights on a shared backbone (Parameters, Co-evolution). | An LLM quality gate filters generated multi-hop questions for faithfulness and zero answer leakage; the solver receives answer correctness plus deterministic graph path-support process reward, and the proposer receives a bell-shaped difficulty reward annealed around target solver pass rate. | Table 1 reports 6-benchmark macro exact-match accuracy under a matched 314-step training budget: 42.1% on Qwen2.5-3B-Instruct (+11.2 over base, +3.7 over Search-R1, +5.9 over SSP), 54.1% on Qwen2.5-7B-Instruct (+10.1 over base, +4.0 over Search-R1, +3.2 over SSP), and 51.3% on Llama-3.1-8B-Instruct (+11.6 over base, +4.0 over Search-R1, +2.6 over SSP). Table 2 build-up ablation on Qwen2.5-7B shows SSP (50.9%) -> +KG tasks (52.4%, p=0.0011) -> +path/difficulty rewards (53.5%, p=0.0141) -> +verified write-back (54.1%, p=0.0314). |
| [ContDa](https://github.com/Bingo-W/ContDa) | Knowledge | A tool-description corpus with relational notes. Knowledge is an editorial classification of API documentation; callable implementations are not the updated artifact. | Tool-probe observations guide description revisions and disambiguation; optional virtual-server observations may be LLM-simulated. | The paper reports stability/adaptation comparisons on dynamic StableToolBench and RestBench across three toolset-change patterns, with residual forgetting. |
| [EvoOntology](https://github.com/ruc-datalab/EvoOntology) | Knowledge | Versioned semantic content and schema (Knowledge), plus separately editable callable interfaces (Tools); no model-weight update established. | Interaction traces guide single-layer patches; parent and candidate share validation tasks, decoding and interaction budgets. | DDR-Bench 10-K, InsightBench and BIRD (Oracle Knowledge); reciprocal two-fold testing freezes the ontology before the opposite fold. The adaptation fold is split 70/30 for construction and validation. Baselines include no ontology, static semantic context and initial ontology. |
| [InterPreT](https://www.roboticsproceedings.org/rss20/p034.html) | Knowledge | A reusable model of the world: grounded predicates and symbolic action operators. Predicate code implements the model rather than providing a separate action interface. | Explanations of failed actions and unmet goals supply labels for predicate correction. Observed transitions constrain preconditions and effects. | The authors report 73% average success on the simulated Combined tests versus 68% for IM + Object + Scene + Precond (Table II). Real StoreObjects Combined yielded 1/5 versus 0/5 for IM + Object (Figure 5a). |
| [IntKB](https://aclanthology.org/2020.coling-main.490/) | Knowledge | Approved entity triples enter a working knowledge base. A relation extractor and answer reranker separately retain updates to their parameters. | The system presents a candidate with supporting text or abstains. In the experiment, gold labels simulate approval or rejection rather than real annotator decisions. | The authors report positive-example span Hits@1 rising from 29.7% to 46.2% on initially unseen relations (Figure 2), with a trade-off in detecting unanswerable queries. The separate zero-shot entity-linking test reaches only 25.3% P@1 with rank-based linking (Table 3). |
| [KNOWBOT](https://aclanthology.org/N15-1086/) | Knowledge | A domain graph links user-explained concepts in science questions to concepts in supporting sentences. | A dialogue manager solicits explanations for answer choices, then checks whether new links improve the support for an answer. | The authors report 57% accuracy with all dialogue relations, 45% when withholding each question’s own dialogues and 41% with identity matching alone (Table 2). Keeping singleton links reduces leave-one-out accuracy to 32% (p. 858). |
| [Knowledge-Centric Self-Improvement](https://github.com/recursive-knowledge/KSI) | Knowledge | A shared curated knowledge base containing a typed attempt table, task-level and cross-task forum posts, and distilled per-task and cross-task guidance bundles (Knowledge). Task-solving agents are generic, stateless, and disposable with fixed prompts, tools, and weights. | Task execution outcomes and verifier/test results ground task-level forum posts; peer agents agree, disagree, or synthesize claims in a cross-task forum, and a distiller LLM selects scoped, evidence-grounded claims into next-generation seed bundles. | Table 1a (Haiku 4.5, 10 generations, 3 seeds for KSI vs single runs for baselines) reports higher solve rates and lower dollar cost than HyperAgents and DGM across ARC-AGI-1 (86.7%±4.2, $76 vs 70%, $234), ARC-AGI-2 (82.7%±6.1, $80 vs 60%, $188), Polyglot (68.0%±2.0, $126 vs 58%, $281 DGM), and SWE-bench Pro (64.0%±2.0, $208 vs 54%, $713 DGM). On Terminal-Bench 2 (Table 1b), KSI reaches 43.8%±3.4 vs 37.6% Meta-Harness. Table 2 beats budget-matched GEPA and OpenEvolve on ARC-AGI-1 and Polyglot. Table 4 shows frozen generation-10 bundles improve zero-shot solve rates on 20 held-out hard tasks each for Polyglot and ARC-AGI-1 only across every donor–recipient pairing between Haiku 4.5 and GPT-5.4-mini (note that 7/20 held-out Polyglot tasks reuse a donor exercise in another programming language per Appendix J, p. 27, whereas ARC-AGI-1 does not have this overlap). |
| [LEGO-Prover](https://proceedings.iclr.cc/paper_files/paper/2024/hash/85dca46374dc0f27b4bb5f265b3d17f0-Abstract-Conference.html) | Knowledge | An expanding store of formal lemmas and their proofs. Although the authors call them skills, these entries encode mathematical facts for later retrieval. | Proof-checker acceptance determines which lemmas enter the store. Missing lemmas generate requests for the parallel evolver. | With human informal proofs, the original authors report 55.3% validation success versus 50.4% without the library (Table 2). A later Llama 3.1 study found 30.9% without cross-problem sharing versus 29.0% with it (EACL 2026, text adjoining Figure 7). |
| [ProofEvolve: Neuro-Symbolic Evolution for Formal Automated Theorem Proving](https://arxiv.org/abs/2608.26334) | Knowledge | A persistent Lean 4 kernel-verified theorem schema library extracted from closed proof sub-DAGs across targets (Knowledge). Per-target MAP-Elites proof DAG archives persist only within a single theorem search; LLM policy weights, retriever, and search orchestration remain fixed. | The Lean 4 kernel accepts or rejects every proposed decomposition, error-guided repair, and typed schema recombination; verified closure computes graded fitness over kernel-accepted AND-OR proof DAGs. | Table 1 (Claude Opus 4.8, 3 runs, matched per-target budget) reports 57.8% mean solve rate across PutnamBench (71.2%), IMO-LeanProofBench (53.3%), and CombiBench (49.0%), ahead of LEAP (50.5%, though LEAP edges ProofEvolve 50.0% vs 49.0% on CombiBench) and Hilbert (45.9%). On 60 IMO-LeanProofBench problems (5 seeds, Fig. 3), removing decomposition, recombination, or repair drops solves from 32 to 11, 14, and 9. On synthetic compositional families (§5.6), cross-target library growth solves 19.8% vs 7.3% with per-target reset. On 744 screened disjoint Lean Workbook theorems (Qwen3.5-397B-A17B-FP8, single-attempt, 3 runs), retrieving K=8 relevant self-proved schemas reaches 53.4% vs 49.6% random library retrieval and 49.5% zero-shot (91.7% of newly solved instances are non-verbatim). |
| [RA-CRF](https://aclanthology.org/2026.findings-emnlp.1819/) | Knowledge | An error taxonomy and its linked repair strategies and templates. The tested language models remain frozen. | Failures supply execution reports. Passing regression tests gates the admission of new knowledge graph nodes. | The authors report DeepSeek-V3 BigCodeBench Pass@1 of 50.17% initially, 59.91% after one round and 65.52% after up to three (Table 1). The no-update condition also scores 59.91% at round one, before graph writes take effect (Table 3). |
| [VISA: Agentic Self-Evolving Data Synthesis for Multimodal Instruction Following](https://arxiv.org/abs/2608.26013) | Knowledge | A growing multimodal constraint-type and verifier-contract registry (76 seed types expanded to 310 across 126 rounds) plus the curated synthetic instruction corpus (Knowledge), coupled with persistent synthesis memory storing accepted sample embeddings, coverage statistics, and per-constraint target-model difficulty profiles (Memory). The synthesized dataset and verifier contracts subsequently train downstream Qwen3.5-4B weights via SFT and GRPO RL. | Dual-track verification (sandboxed Python code verifiers and structured LLM judges) drives bounded diagnostic repair (up to 3 attempts); probing accepted instructions against the target model yields per-constraint failure rates that reweight subsequent constraint sampling. | On MM-IFEval (Table 1, Qwen3.5-4B), VISA-SFT-15k improves average accuracy from 60.8 (base) and 60.8 (MM-IFInstruct-23k) to 63.9, and VISA-RL-15k reaches 64.9 (C-Level 66.9, P-Level 59.0). Table 2 SFT ablations show Static Pipeline drops to 60.2 (hurting P-Level from 55.0 to 46.0), +Reflection reaches 61.2, +Reflection+Memory reaches 63.1, and Full VISA reaches 63.9. Across seven general multimodal benchmarks (Table 3), average score rises from 70.5 (base) to 71.0 (SFT, with -1.9 on HallusionBench) and 72.9 (RL, including +9.1 on MathVista). |
| [Agent Workflow Memory (AWM)](https://proceedings.mlr.press/v267/wang25bx.html) | Skills | Parameterized action routines. The retained object is a procedure rather than a raw episode; its storage in memory does not count as a second target. | An LM judges the success of each online trajectory. This admission signal differs from the functional WebArena evaluation. Offline induction uses training examples. | On WebArena, the authors report 35.5% task success for online AWM versus 15.0% for the accessibility-tree BrowserGym baseline and 23.5% for standard BrowserGym (Table 1). |
| [CASCADE](https://arxiv.org/abs/2512.23880) | Skills | Reusable executable procedures stored in a shared memory. The store is not counted as a second evolving capability. | An evaluator confirms solutions before they enter the skill store. | Authors report GPT-4.1-mini overall success of 72.8% without memory and 96.6% with read-only access to skills built by GPT-5. The self-memory trajectory is a separate comparison. |
| [ERSkill](https://arxiv.org/abs/2608.12720) | Skills | Retrieval programs (Skills), router weights (Parameters), and a retained search-experience trie (Memory); fixed primitives and compiled memory are not separately evolving tools or knowledge. | GPT-4o-mini answer judgments guide candidate filtering, router learning, and validation-based selection. | LoCoMo and PerLTQA use train/validation/test partitions; LongMemEval is described as transfer. Table 1 compares memory/optimization baselines using F1, BLEU-1, and judge scores with two backbones. |
| [From Memory to Skills](https://arxiv.org/abs/2607.16621) | Skills | Training-free external cognitive state separating four governed artifacts: L1 normalized step traces and L2 cross-episode procedural policies (Memory), L3 declarative environmental cognition facts/constraints excluding imperative procedures (Knowledge), and crystallized callable skill cards with triggers, verification rules, evidence anchors, and reliability lifecycles (Skills). | Sparse terminal episode rewards (verifier score or quantified user feedback) are backfilled across steps weighted by LLM-scored local self-reflections; policy gain and stability gates plus deterministic schema/tool-whitelist verification govern skill promotion, while post-deployment outcomes update Laplace-smoothed reliability. | On EvoAgentBench (288 tasks, GPT-5.2 on OpenClaw runtime), Table 1 reports highest or tied-best Pass@1 across all five domains (IR 26.15%, Math 47.00%, SE 53.85%, Code 61.54%, KW 53.45%; aggregate permutation test p<0.01 against strongest domain-wise baseline, though per-domain p=0.02 only on SE and 0.08–0.55 elsewhere). Table 3 ablations show removing Skill Crystallization drops Pass@1 by 6.15–11.54 pp and raises cost in all domains; removing L3 drops 2.57–5.17 pp; Table 4 (p. 9) shows Direct Memory-as-Skill underperforms full MSCE across domains, while Trivial-Promotion ties MSCE on Code Pass@1 (61.54% each) at higher turn cost (2.3 vs. 2.0 turns), separating accuracy parity from interaction-cost savings. On LoCoMo (Table 2), MSCE reaches 61.23 overall GPT-4o judge score (p=0.03 vs SkillFlow-Evolve 59.22). |
| [GRASP](https://aclanthology.org/2026.emnlp-main.452/) | Skills | A bounded set of versioned instructions, each specifying when to apply a behavioral rule. The agent injects the selected library into its prompt. | A classifier groups failed trajectories by error mechanism. The current and proposed libraries are rerun on earlier passing and failing development examples to measure fixes and regressions. | On MedAgentBench with gpt-oss-120b, the authors report 88.8 ± 5.8% test accuracy versus 67.8 ± 14.1% for Evo-MedAgent. On MedAgentBench-v2 held-out task types, GRASP did not lead: 86.0% versus 87.1% for SkillX (Table 1). |
| [Meta Context Engineering (MCE)](https://github.com/metaevo-ai/meta-context-engineering) | Skills | A reusable context-engineering skill and the context it produces, including task-specific files and retrieval code. | Training rollouts inform context construction. Validation performance selects the retained context and guides the next skill proposal. | On the FiNER test subset, the authors report 75% accuracy for offline evolving skills, 73% without skills and 71% with a fixed skill (Table 3). Online results compare fixed versus absent skills, not skill evolution. |
| [SkillAdam](https://github.com/ruc-datalab/SkillAdam) | Skills | Skill documents plus a separately updated issue/outcome tracker; editorial targets Skills and Memory. Adam is an analogy, not model-weight training. | Paired case scores and diagnostics control acceptance and subsequent edit magnitude. | Seven benchmarks with frozen GPT-5.5 or Claude Sonnet 4.5, separate final test partitions, and skill-optimization baselines; results are author-reported. |
| [SkillOS](https://arxiv.org/abs/2605.06614) | Skills | A mutable repository of procedural skills and a separately trained curator policy. The executor's weights are frozen. | Later tasks in each group provide the outcome reward. The curator also receives content and compression signals and learns through GRPO. A frozen executor judges outcomes for curation. | Table 1 reports 61.2% ALFWorld success with SkillOS versus 53.1% with the base curator and 47.9% without memory for a frozen Qwen3-8B executor. Table 3 reports 57.3% after replacing related-task grouping with random sequences. |
| [Voyager](https://github.com/MineDojo/Voyager) | Skills | An expanding library of executable Minecraft skills and a curriculum that changes with exploration progress. | Execution errors, environment state and self-verification guide code revision. The next objective depends on agent progress and world state. | In Table 2 the authors report 3/3 successes for each of four unseen tasks. Removing the library still yields 3/3 on three tasks and 2/3 for the diamond pickaxe, where the full system averages 19 prompting iterations. |
| [XSkill (multimodal agents)](https://proceedings.mlr.press/v306/jiang26aq.html) | Skills | Action-level experience records and task-level procedures in a multimodal agent. | Cross-rollout critique, visual context and the usage history of retrieved guidance. | In the inspected version, Gemini-2.5-Pro on VisualToolBench has Average@4 of 30.49% with XSkill, 25.93% with AWM and 25.35% with tools alone (Table 2). |
| [AgentFactory](https://github.com/zzatpku/AgentFactory) | Tools | Callable Python subagents saved with usage documentation. | The orchestrator executes retrieved code, evaluates its fit to new requirements and modifies subagents after failures. | On the second batch with Opus 4.6, authors report 2,971 mean orchestrator output tokens per task versus 7,022 for ReAct and 6,210 for textual experience (Table 1). |
| [CRAFT](https://proceedings.iclr.cc/paper_files/paper/2024/hash/af31604708f3e44b4de9fdfa6dcaa9d1-Abstract-Conference.html) | Tools | A domain library of reusable Python functions with names and docstrings, constructed before evaluation. | The original answer checks the specific solution and its generalized version. GPT-4 selects among functions with matching names and argument counts. | On TabMWP the authors report 88.4% exact match for CRAFT versus 80.6% for vanilla program generation but 89.2% for BM25 retrieval from the same library (Table 2). |
| [DynaSaur](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html) | Tools | A growing set of callable Python actions, indexed by embeddings of their docstrings. | Execution observations guide the next action. The accumulation rule adds newly defined functions, not only functions validated by task success. | The authors report 38.21% GAIA test exact match for GPT-4o (Table 1). In the separate validation ablation, adding accumulation changes 38.79% to 41.82% with initial actions and code generation enabled (Table 3, rows 4–5). |
| [GATE](https://aclanthology.org/2026.acl-long.87/) | Tools | Callable tools and a graph of calls between those tools. Dependencies index the library; the graph is not itself evidence for new agent roles. | An agent checks candidate quality. Correct task solutions identify tools to keep; usage counts inform pruning. | For Qwen2.5-7B-Instruct on TabMWP, the authors report 89.78% accuracy versus 88.51% without tool demonstrations and 80.91% for REGAL (Table 2). With GPT-4o, the no-demonstration variant scores slightly higher than full GATE. |
| [LATM](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed91353f700d113e5d848c7e04a858b0-Abstract-Conference.html) | Tools | A cache of Python functions wrapped with input-to-call demonstrations for particular task types. | Execution errors trigger another proposal. Verification runs tests derived from validation cases; retries at this stage change the calls, not the function. | On Word Sorting the authors report 98.3% for the GPT-3.5 Turbo tool user versus 59.2% for chain of thought. On five-object Logical Deduction GPT-4 scored 86.6% with the tool versus 88.8% without it (Table 2). |
| [LearnAct](https://proceedings.colm.cc/paper_files/paper/2024/hash/86d1ab582afb247ccaa84bec4a7e24f7-Abstract-Conference.html) | Tools | Python functions that wrap primitive actions, paired with documentation for invoking the learned interface. | Training failures trigger proposals. The selection score adds the fraction of tasks solved to the fraction of actions executed successfully (Equation 3). | With GPT-4 acting, the authors report 82.8% versus 72.1% average success on Robotic Planning (Table 2) and 72.2% versus 58.0% on ALFWorld (Table 3), both against adapted Voyager. |
| [Mem²Evolve](https://buaa-irip-llm.github.io/Mem2Evolve/) | Tools | Two distinct persistent stores: Asset Memory (MCP-compliant executable tools in Tool Bank plus callable specialist agent specifications in Agent Bank) and Experience Memory (distilled agent-execution and tool-creation lessons). No separate skill library exists beyond these two stores. | An LLM-as-a-Judge scores completed trajectories without ground-truth labels and produces critique comments; LLM-synthesized unit tests run in SandboxFusion gate tool retention and drive a self-correction loop. | Table 2 reports 70.24% average Pass@1 across eight benchmarks with GPT-5-chat versus 63.78% for Alita and 58.44% for AFlow. Table 3 ablates each store separately: removing Tool Creation drops to 59.96%, Expert Agent Creation to 68.52%, Agent Memory to 65.51%, and Tool Memory to 67.11%. Table 4 reports higher first-pass tool validity (53.1% to 72.4%) and fewer fix iterations (1.01 to 0.48) with experience guidance. |
| [SciToolAgent-Evo](https://arxiv.org/abs/2607.28692) | Tools | Four distinct persistent artifacts under a frozen LLM backbone: an ontologized tool graph updated by completing and migrating initially hidden tools from a fixed pool (Tools/Knowledge), a skill library of reusable tool chains (Skills), a deduplicated contrastive experience pool (Memory), and a lightweight 4D LinUCB bandit gate. | Phase 1 contrasts deterministic and temperature-sampled training rollouts to extract skills and diagnostic experiences; Phase 2 uses binary execution outcomes to update LinUCB weights, complete tool ontologies, and abstract new skills. | On OpenSciToolBench (900 tasks, 50/50 known/unknown tool split, 3 runs), Table 1 reports 64.28%±0.85 answer accuracy with GPT-5.4-mini (vs 52.17% CoT, 37.90% SciToolAgent) and 67.26%±0.96 with Gemini-3-flash (vs 57.71% Reflexion). Table 3 ablates every artifact on GPT-5.4-mini (67.22% full): removing Tool Migration drops to 51.53%, Knowledge Accumulation to 52.35%, Inference Migration to 63.71%, Skills to 63.99%, and Experiences to 65.65%. |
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
| [WebRL](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c66e1fcc9691aae706250638f36f681b-Abstract-Conference.html) | Co-evolution | The web agent retains actor and critic weights, successful rollouts and failed instructions that seed an adaptive curriculum. | A learned outcome model judges rollouts. Failures guide GPT-4o task generation, and a critic screens proposed tasks for difficulty. | On WebArena-Lite the authors report 42.4% success with WebRL on Llama 3.1 8B, versus 30.3% with DigiRL and 20.6% with supervised fine-tuning (Table 1). Map performance declines after early gains (Appendix C, Figure 10). |
| [Are Self-Evolving Agents Continual Learners?](https://arxiv.org/abs/2610.25858) | Benchmarks and Evaluation | Evaluation study of persistent memory, prompts and controller workspaces; weights stay frozen. Indexed as longitudinal evaluation, not another evolution method. | Binary task success; Meta-Harness accepts edits that improve active-sub-block validation accuracy. | ReasoningBank, GEPA and Meta-Harness on Gemini 3.6 Flash; four BIRD/BFCL/ScienceWorld streams. Disjoint hold-outs evaluate frozen checkpoints with eight rollouts per instance. Table 1 reports gains alongside interference and forgetting. |
| [Do Self-Evolving Agents Forget?](https://arxiv.org/abs/2605.09315) | Benchmarks and Evaluation | Executable EvoAgentX workflow, including prompts and operator order. Other experiments use different carriers. | Failed complex-task trajectories guide rewrites. The constrained branch receives behavioral anchors from the initial workflow. | With GPT-5.1 optimization, the authors report 52.8% vs 41.8% for constrained vs vanilla workflows on simple tasks after adaptation and 33.4% vs 23.9% on complex tasks. Complex Airline stays at 37.5% for both. |
| [EmbodiedCLBench](https://github.com/PKU-VaLuE-Lab/EmbodiedCLBench) | Benchmarks and Evaluation | Evaluation benchmark. The agent carries either basic-task interaction histories or a Markdown skill summary into a related advanced task. | Agents choose actions on a task graph and observe the next state. They must reach the goal within six steps beyond the shortest path during learning, or three beyond it during testing. | 168 basic and 100 advanced tasks; four harnesses and two models. For Hermes with Qwen3.8-Flash, Table 1 reports advanced-task success of 8% without experience, 44% with trajectories and 33% with summaries. The ordering of the two experience conditions varies by configuration. |
| [EvoHarnessBench](https://arxiv.org/abs/2609.04280) | Benchmarks and Evaluation | Evaluation resource, not an evolving method: the benchmark supplies cumulative capabilities; evaluated systems may retain their own adaptive state. | Verifier-scored tasks; cumulative adaptation examples are available before separate held-out measurement. | EnterpriseOps-Gym and Agentic Last Exam comparisons include task-specific capability references, memory/prompt/code adaptation, performance, cost, and forward/backward transfer. |
| [EvoMemBench](https://arxiv.org/abs/2605.18421) | Benchmarks and Evaluation | Memory for factual knowledge or action procedures, updated within or between episodes. | Incoming observations and completed trajectories support updates. Answer correctness and task success measure downstream use; these scores need not supervise every memory write. | In Table 5 the best memory method on easy CrossEp-Know contexts reaches 50.0% versus 52.1% without memory. On hard contexts ACE reaches 13.0% versus 0.0%. Figures 3–4 show less consistent transfer on ALFWorld than on tool use. |
| [FDABench2](https://arxiv.org/abs/2612.16865) | Benchmarks and Evaluation | Programs, session histories and rewritten notes that preserve procedures or domain knowledge from earlier queries. | Answer checks, tool usage and cost measure subsequent utility. Relevant and unrelated queries from the same data space separate knowledge reuse from general exposure. | Table 5 reports that accuracy with rewritten notes falls from 0.74 to 0.59 after 30 intervening queries, while Mem0 goes from 0.74 to 0.76. In Table 4 the reference agent with structured memory answers 0.69 of new cases correctly versus 0.57 with old experience. |
| [MemoryArena](https://proceedings.mlr.press/v306/he26am.html) | Benchmarks and Evaluation | Episode-specific state held in a raw history buffer, external memory or index over earlier interactions. | Subtask observations and actions update memory at session boundaries. Scorers check individual constraints and whether the final outcome respects prior decisions. | Table 3 reports 0.00 task success for every listed method on group travel planning despite partial constraint satisfaction. Mem0 reaches 0.24 success on progressive web search but 0.00 on bundled shopping. Figure 3 shows performance decay with depth. |
| [OAKS](https://aclanthology.org/2026.acl-long.1956/) | Benchmarks and Evaluation | Incrementally revised information stores that track which facts currently hold in an incoming stream. | New chunks change the world state. Time-indexed answers score predictions at each interval, rather than serving as training targets for an online policy. | Table 4 reports 32.4% overall accuracy for 30-chunk retrieval, 31.3% for MemAgent and 30.3% for A-Mem on OAKS-B. With frequent changes, MemAgent reaches 29.1% versus 27.5% for retrieval. |
| [SkillShift-Bench](https://aclanthology.org/2026.emnlp-main.1952/) | Benchmarks and Evaluation | Skill libraries learned in a source web environment; the controlled comparison freezes ASI's library. | Automatic state checks score completed tasks. MPCR uses evidence of current action feasibility to rerank skills and primitive actions at execution. | Table 2 reports mean success of 41.26% for MPCR versus 37.90% for ASI. The gap varies from 43.32% versus 42.83% on clean targets to 33.23% versus 26.68% under source execution shifts. |
| [Are Online Skill and Memory Modules Always Worth Their Tokens?](https://aclanthology.org/2026.emnlp-main.1657/) | Benchmarks and Evaluation | Evaluation of online AWM workflows, ASI callable skills, and ReasoningBank strategy memory. These are the compared systems' retained artifacts, not a new evolution method. | AWM and ASI induce candidates from successful trajectories; ASI also verifies generated skills. ReasoningBank distills strategies from successes and failures. | Vanilla-IB allows 15 actor steps and prunes redundant observations; augmented actors get 10 steps plus modules. Across four WebArena domains, three models and three runs per domain/model, Vanilla-IB leads aggregate success for each model (Table 1); it ties ReasoningBank on WorkArena-L1 with Qwen 3.6-27B (Table 2). |
| [Auditing the Product, Not the Recursion](https://arxiv.org/abs/2610.27610) | Benchmarks and Evaluation | Evidence audit of system versions and evolving optimization procedures, not a new adaptation method. | Full-text coding of the evaluation evidence reported for each claim. | Among 114 eligible studies the authors classify 90 as RSI. Of 26 that claim a better improver, 23 include related comparisons but only four compare earlier and later procedures on the same start at matched budget. |
| [Do Agent Optimizers Compound?](https://arxiv.org/abs/2607.14004) | Benchmarks and Evaluation | Prompt or harness versions retained from the first optimization phase. | Execution outcomes on a development set; optimizers differ in how they constrain regressions. | Authors report GEPA at 70.8% on the initial set, 54.5% on the union before re-optimization and 72.7% afterwards. Meta Harness falls from 68.2% to 59.1% on the same union after the second update. |
| [Does Failure Feedback Direct Agent Self-Modification?](https://arxiv.org/abs/2610.14662) | Benchmarks and Evaluation | Evaluation of retained coding-agent variants, revised instruction modules and executable helper libraries; not a new method entry. | Compares edits informed by selected failures against repair of other parent failures, and experimentally varies which failure the editor sees. | Across 145 eligible DGM modifications, target repair was 8.3% versus 11.6% for other failures (difference -3.3 percentage points, 95% CI -8.2 to +2.0). Target feedback versus another same-category failure raised target repair by 20.0 points for Qwen3-4B; Phi-4-mini (+6.7) and the tool agent (-0.8) showed no significant advantage (Table 6). |
| [EvoAgentBench](https://aclanthology.org/2026.findings-emnlp.2344/) | Benchmarks and Evaluation | Retained training cases, distilled reasoning memories, an optimized prompt or ability-specific skill text. | Training prompts and verifier outcomes support ingestion. Separate evaluation uses web and knowledge-work judges, hidden repository tests and hidden coding tests. | Table 3 reports OpenClaw with Gemma-4-31B at 38.6% without evolution, 34.4% with Memento and 44.5% with Anchor Skill. Memento's estimated change switches sign on Nanobot (+2.9 points). |
| [Is This LLM Library Learning?](https://aclanthology.org/2026.eacl-long.163/) | Benchmarks and Evaluation | Learned lemma and program libraries; the detailed control here follows LEGO-Prover's proofs. | Proof success and token expenditure are tracked separately. The authors also check whether a supplied lemma appears in one or multiple successful solutions. | Table 3 reports 27.8% for o3-mini LEGO-Prover versus 19.4% for Draft-Sketch-Prove. Reducing the former's budget to comparable cost yields 15.3%. With Llama3.1, the corrected result still exceeds the baseline (15.7% versus 8.2%). |
| [Large Language Model Agents Are Not Always Faithful Self-Evolvers](https://proceedings.mlr.press/v306/zhao26aw.html) | Benchmarks and Evaluation | Stored raw trajectories and condensed guidance supplied to future decisions. | Observe task performance after intervening on content rather than inferring its use from successful retrieval. | Authors report stronger sensitivity to raw trajectories than to summaries in several agent settings. In the preprint's ExpeL QA control, emptying raw experience changes exact match from 62 to 65 on 2Wiki-MultiHopQA and from 48 to 43 on MuSiQue. |
| [When Useful Experience Fails Silently](https://arxiv.org/abs/2612.38409) | Benchmarks and Evaluation | Reusable memory cards containing policy clauses and tool conventions, with explicit applicability conditions in the scoped variant. | Controlled changes expose stale answers, unnecessary lookups and incorrect final system states. Recovered diagnostic episodes supply evidence for automated rewrites. | Table 2 reports 0/48 changed Airline cases solved with a frozen card. Broad and scoped edits both solve 48/48, but the broad edit solves 0/36 unaffected cases versus 34/36 for the scoped edit. On Tax the scoped edit adopts the changed parameter in 48/48 cases yet solves only 25/48. |
| [Trust-Memevo (TAME)](https://aclanthology.org/2026.emnlp-main.2100/) | Benchmarks and Evaluation | Test-time experience banks. TAME stores trust annotations and revises the priority of retrieved experiences. | Benign tasks supply binary correctness, not solutions. The evaluator attributes feedback to retrieved experiences; separate trust tests do not supply update signals. | Table 2 reports Qwen3-32B code compliance falling from 0.462 to 0.395 for ReasoningBank and returning to its starting 0.522 for TAME after two phases. Table 1 gives phase-two accuracy of 0.833 and 0.850, respectively. |

## DeepSearch-World

Status: needs-review; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: DeepSearch-World: Self-Distillation for Deep Search Agents in a Verifiable Environment (2026).

Venue / version: EMNLP 2026. ACL Anthology 2026.emnlp-main.1117, pp. 25576–25601.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen3.5-9B; the paper compares DeepSearch-World-9B to Qwen3.5-9B-Instruct. |
| Tasks and exposure | 420K QA pool; 377 DeepSearch-Val cases reserved from trajectory generation and training. Search-QA uses external tools. |
| Control | No reflection, generic-only reflection and no real-tool GRPO (Table 3); conversion variants (Table 4). |
| Update budget | Main text: 11 rounds, 10,000 questions per generation batch, 4,000 verified trajectories per update, one epoch per round, then 1,600 real-tool instances. Appendix B.3 differs on round count. |
| Outcome | DeepSearch-Val and Search-QA scores reported as percentages. |
| Uncertainty | Table 3 averages three runs without reporting dispersion or establishing that each run retrained from scratch. |
| Transfer and forgetting | Table 3b separates closed-environment scores from live-tool adaptation. Replay addresses forgetting by design, not by a direct retention measurement. |

Retention: DeepSearch-Evolve converts verified rollouts into ReAct examples, mixes earlier rounds with recency weighting and fine-tunes the next policy. A separate GRPO stage uses real tools.

Reproduction: not-run. Safety: The offline environment limits uncontrolled browsing during distillation, not during real-tool adaptation. The authors flag Wikipedia bias and CC BY-SA attribution obligations (p. 25584). COI: Partial funding from the HKUST–Tsinghua Joint Research Initiative Fund is acknowledged (p. 25584); other interests not assessed.

Sources inspected:

- [Published record and version identity](https://aclanthology.org/2026.emnlp-main.1117/)
- [Sections 3–4, pp. 25578–25584; Tables 3–4, Limitations and Ethical Considerations, p. 25584; Appendix B.3, p. 25590.](https://aclanthology.org/2026.emnlp-main.1117.pdf)

Limitations / next extraction:

- Sections 4.1 and 4.3.1 specify 11 main rounds; Appendix B.3 lists 15. Confirm the checkpoint before reproducing the training budget.
- DeepSearch-Val informs round selection and uses a closed Wikipedia environment. It is not an independent test of live web generalization.

## EvolveR

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: From Interactions to Principles: Experience-Driven Self-Distillation for Evolving LLM Agents (2026).

Venue / version: ICML 2026. PMLR 306:137024–137044, wu26bf.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen2.5-3B and 7B; BGE-M3 embeddings. Component comparisons use 3B. |
| Tasks and exposure | Natural Questions and HotpotQA training splits supply experience. Evaluation adds TriviaQA, PopQA, 2WikiMultiHopQA, MuSiQue and Bamboogle as out-of-domain tasks. |
| Control | RL alone and principle distillation plus retrieval without RL (Table 4); Search-R1 and static RAG (Table 1). |
| Update budget | About 700 cold-start examples, three SFT epochs; 128 prompts with eight trajectories each per RL step. Retrieval returns up to three principles per experience search. |
| Outcome | Exact match by dataset and mean over seven QA tasks. |
| Uncertainty | Tables 1 and 4 give point estimates, not intervals across independent training runs. |
| Transfer and forgetting | Five held-out QA domains test transfer. Removing access to principles does not undo weight updates or measure forgetting. |

Retention: The agent distills its own trajectories, merges equivalent principles and prunes low-scoring ones. GRPO updates weights from subsequent rollouts that can retrieve those principles.

Reproduction: not-run. Safety: Errors can enter both the principle bank and the trained policy. Deduplication is not a check on correctness. COI: The authors acknowledge support from Shanghai Artificial Intelligence Laboratory (PDF p. 9); other interests not assessed.

Sources inspected:

- [Published record and version identity](https://proceedings.mlr.press/v306/wu26bf.html)
- [PDF pp. 3–7, 9 and 12: Sections 3–4, Tables 1 and 4, Appendix A.1.](https://raw.githubusercontent.com/mlresearch/v306/main/assets/wu26bf/wu26bf.pdf)

Limitations / next extraction:

- The reward also favors particular search patterns. Changes in strategy use cannot be attributed solely to answer correctness.
- The seven benchmarks all involve QA. The average gain does not imply every domain improved or that long-term retention was tested.

## Latch

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Choose Your Moment: Selective Evolution of LLM Agents via Latent Reasoning Dynamics (2026).

Venue / version: arXiv preprint. 2612.33056v1, 20 December 2026. An author acceptance note is not a verified publication record.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Llama 3.1 8B for the cited contrast. |
| Tasks and exposure | Predictor development streams separate from online evaluation. Table 2 includes three interactive benchmarks. |
| Control | Vanilla, periodic and selective updates; separate random and early controls. |
| Update budget | Two-batch lookahead on development streams; eight optimizer steps per triggered update. |
| Outcome | WebArena success, not the reward used to train the gate. |
| Uncertainty | Table 7 covers three seeds for four other benchmarks, not this WebArena contrast. |
| Transfer and forgetting | A short-horizon update advantage is not evidence of indefinite retention. |

Retention: When triggered, distillation and replay update weights. Otherwise the agent keeps the previous parameters.

Reproduction: not-run. Safety: No independent safety assessment. COI: Author disclosures not independently assessed.

Sources inspected:

- [Experimental setup before §5.2, Table 2 (WebArena), paired rollout procedure and Appendix Table 7 (seed coverage).](https://arxiv.org/html/2612.33056v1)

Limitations / next extraction:

- The total number of triggered updates can vary. Equal cost of predictor training and deployment is not established.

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

Reproduction: not-run. Safety: Generator and judge share weights. Self-scoring can reinforce biased preferences; the reported win rates do not establish safety. COI: Authors include Meta researchers studying Llama 2. The paper reports that authors also performed blind human comparisons (pp. 1, 7).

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

Reproduction: not-run. Safety: A correct answer can mask an invalid or biased rationale. Explanation faithfulness was not independently assessed. COI: not-assessed.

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

Reproduction: not-run. Safety: Persistent edits can spread a mistaken or sensitive detail across notes. Privacy, deletion fidelity and resistance to corrupted inputs were not verified. COI: Authors list Rutgers University, an independent researcher and AIOS Foundation; no curator connection identified.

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

Reproduction: not-run. Safety: No independent safety assessment. COI: Author disclosures not independently assessed.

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

Reproduction: not-run. Safety: Trajectories and extracted rules may preserve sensitive or misleading content. No independent privacy or poisoning assessment. COI: Authors list Tsinghua University. A separate conflict assessment was not performed.

Sources inspected:

- [Published record and version identity](https://doi.org/10.1609/aaai.v38i17.29936)
- [PDF pp. 1, 3–9: Sections 4–6, Figure 5, Tables 1–2 and limitations.](https://ojs.aaai.org/index.php/AAAI/article/download/29936/31635)

Limitations / next extraction:

- Both tasks use a similar evidence lookup interface. The stronger condition adapts insights using target demonstrations; it is not zero-shot transfer.
- Training retries and GPT-4 insight extraction add cost. Historical API versions and textual environments constrain reproducibility and scope.

## In-Context Abstraction Learning (ICAL)

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: VLM Agents Generate Their Own Memories: Distilling Experience into Embodied Programs of Thought (2024).

Venue / version: NeurIPS 2024. Advances in Neural Information Processing Systems 37, main conference

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4V for the cited web comparison, with text and image embeddings for example retrieval. |
| Tasks and exposure | VisualWebArena has 910 episodes. The authors stratify by exposure during learning. A separate 257-episode subset is used for ablations. |
| Control | GPT-4V with set-of-marks and hand-designed examples. The compared systems do not have the same feedback history. |
| Update budget | Thirty human and 62 model trajectories provide 92 web examples. The reported deployment retrieves five examples. Guidance during correction is additional supervision. |
| Outcome | Task success for seen, unseen and pooled episodes. These figures are distinct from TEACh goal-condition success. |
| Uncertainty | Table 2 does not provide confidence intervals over independently collected example memories. |
| Transfer and forgetting | The unseen partition assesses reuse beyond observed episodes. It does not establish that no near-duplicate tasks exist or that old capabilities persist indefinitely. |

Retention: The model edits trajectories and annotations, retries within a feedback limit and stores successful examples. It retrieves examples using instruction, textual state and visual similarity.

Reproduction: not-run. Safety: Use isolated benchmark sites, remove personal data from stored screenshots and review generated actions before execution. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record. Published paper (indexed OpenReview copy; direct access may be restricted): References [76] Voyager and [70] Reflexion; Sections 3.2–3.4, Section 4, Table 2 (VisualWebArena), Appendix S5.1.3 (feedback)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/8ac50fd0a4eeeb1f077b17bb7c5353c3-Abstract-Conference.html)

Limitations / next extraction:

- The pooled web score includes learning episodes and must not be cited as fully held out.
- Feedback protocols differ across domains. The passive Ego4D experiment omits the interactive verification step.

## MemSkill

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: MemSkill: Learning and Evolving Memory Skills for Self-Evolving Agents (2026).

Venue / version: NeurIPS 2026 (conference program). NeurIPS 2026 program, poster 155719; author byline and full-text results from arXiv:2602.02474v3 (6 Nov 2026; PDF sha256 189b3bf6..., 43 pages). Final proceedings pagination unverified.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | LLaMA-3.3-70B-Instruct for training and evaluation; Qwen3-Next-80B-A3B-Instruct for transfer without retraining; Qwen3-Embedding-0.6B for span/memory retrieval. |
| Tasks and exposure | LoCoMo (trained), LongMemEval-S (transfer without retraining from LoCoMo, abstentions excluded, validation-tuned config, ~100 stratified test examples; Appendix B.1, p. 17), HotpotQA 50/100/200 concatenated documents (LoCoMo skill-bank transfer, §4.3 Fig. 3), and ALFWorld Seen/Unseen (50-step cap). |
| Control | No-Memory (ALFWorld), CoN, ReadAgent, MemoryBank, A-MEM, Mem0, LangMem, MemoryOS, plus LightMem in Table 3 cost analysis and three ablations (w/o Ctrl, w/o Des, Ref.-only). |
| Update budget | Designer runs every 100 PPO training steps with at most 3 skill edits per round; at inference (SS=512, LoCoMo), Table 3 reports 215 LLM calls and 249K input / 18K output tokens versus 1,548 calls for A-MEM and 1,288 for MemoryOS. |
| Outcome | F1 and LLM-judge (L-J) on conversational and HotpotQA benchmarks; success rate and average steps on ALFWorld. |
| Uncertainty | Point estimates only in Tables 1–3 and Figure 3; no confidence intervals or significance tests reported in main tables. |
| Transfer and forgetting | Demonstrates positive cross-dataset (LoCoMo to LongMemEval-S under Appendix B.1 conditions and to HotpotQA, §§4.2–4.3) and cross-backbone (LLaMA to Qwen) transfer of the evolved skill bank without retraining; selector-checkpoint transfer provenance per setting is not explicitly documented, and continual forgetting under multi-domain skill updates is not evaluated. |

Retention: Trace-specific memory banks clear between traces (Fig. 2, p. 4). The evolved skill bank and three PPO-trained MLP controller networks persist across training cycles with best-snapshot rollback on regression; §§4.2–4.3 (pp. 7–8, Fig. 3) explicitly document transferring the evolved skill bank without retraining to new datasets and LLMs, while whether the trained selector checkpoint itself transfers unchanged in each setting is not explicitly stated and remains open in the review queue.

Reproduction: not-run. Safety: Evaluated on dialogue QA and simulated ALFWorld tasks; no poisoning, privacy leakage, or adversarial hard-case buffer threat model is evaluated. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [arXiv bibliographic metadata and revision history (v3)](https://arxiv.org/abs/2602.02474)
- [Sections 3.1–3.5 (pp. 3–6), Figure 2 (p. 4), §§4.2–4.3 & Tables 1–3 (pp. 7–9), Figures 3–4 (pp. 8–9), and Appendix B.1 (p. 17)](https://arxiv.org/pdf/2602.02474v3)
- [NeurIPS 2026 official program listing confirming conference acceptance](https://neurips.cc/virtual/2026/poster/155719)

Limitations / next extraction:

- Primary placement is under Memory because the system manages episodic memory construction, but the episodic memory bank itself resets per trace (Fig. 2, p. 4); cross-trace evolution resides in the skill bank (Skills) and PPO-trained MLP selector (Parameters).
- LongMemEval-S transfer evaluation excludes abstention items, uses validation-set configuration tuning, and evaluates a ~100-example stratified test sample (Appendix B.1, p. 17), so it is transfer without retraining under those conditions rather than unqualified zero-shot transfer; moreover, §§4.2–4.3 explicitly identify transferred skills without specifying exact selector-checkpoint provenance per transfer setting.
- Table 1 and Table 2 report single point estimates without confidence intervals or multi-seed standard deviations, and LoCoMo/LongMemEval primary metrics depend on an LLM judge.
- Runtime cost comparison (Table 3) amortizes offline PPO controller training and periodic LLM-designer evolution calls rather than including acquisition cost in the main table.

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

## MindForge

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: MindForge: Empowering Embodied Agents with Theory of Mind for Lifelong Cultural Learning (2025).

Venue / version: NeurIPS 2025. Advances in Neural Information Processing Systems 38, main conference

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Mixtral-8x7B for the quoted transfer result and Llama 3.1-70B for the separate progression result. |
| Tasks and exposure | Minecraft dirt and wood collection, including solo performance after collaboration on an adjacent task. The separate tech-tree runs track wooden, stone and iron tools. |
| Control | MindForge without collaboration for each cited comparison. Voyager provides another baseline, not an isolated intervention on memory. |
| Update budget | Table 2 allows four attempts on isolated tasks with dialogue where applicable. Table 3 counts prompting iterations to milestones; dialogue costs are not equalized. |
| Outcome | Success fraction after collaboration, milestone attainment and iterations to milestones. These are different protocols. |
| Uncertainty | Table 5 reports 24 trials; Table 3 has only three trials per variant. The latter counts should not be treated as stable effect estimates. |
| Transfer and forgetting | Table 5 tests whether previously learned information helps without a partner. Transfer between two related tasks is not a test of long-term forgetting. |

Retention: The agent recalls similar failures, summarizes prior interactions and reuses routines. In the post-collaboration protocol it acts alone with beliefs retained from earlier exchanges.

Reproduction: not-run. Safety: Keep Minecraft code in a restricted game environment and treat remembered peer messages as untrusted data. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record. Published paper (indexed OpenReview copy; direct access may be restricted): Section 4.4 builds on Voyager [11]; Section 5.4 and Table 3 (tech tree); Appendix A.2, Table 5 (solo transfer after collaboration)](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f82cb74b5d40004cb96d1426fc12fccf-Abstract-Conference.html)

Limitations / next extraction:

- An advising partner changes the information available and can require additional inference. These results do not isolate the memory store from that extra supervision.
- Collaboration alone does not demonstrate reciprocal evolution of a population.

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

Reproduction: not-run. Safety: Agent-generated tests and critiques are not independent assurance; isolate executable coding tasks. Safety was not independently tested. COI: not-assessed.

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

Reproduction: not-run. Safety: Identifying data and consequential screening errors require privacy controls and human oversight. This extraction does not assess deployment suitability. COI: not-assessed.

Sources inspected:

- [EMNLP 2025 Industry Track metadata and abstract (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/)
- [Figure 1; Sections 3.2–3.3, 4–6; Eq. 3; Tables 1, 3–4 and Limitations (pp. 1627–1632)](https://aclanthology.org/2025.emnlp-industry.115.pdf)

Limitations / next extraction:

- Guidance is part of the intervention. A query count does not capture expert availability, response delays or total human cost.
- Sensitivity draws on only 156 positives. The case stream is used for adaptation, not a separate frozen evaluation. The public simulation does not replicate the industrial human-feedback setting.
- The industrial data and model access conditions were not independently verified.

## CoEvoKG

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: CoEvoKG: Co-Evolving Knowledge Graphs with Self-Evolving Search Agents (2026).

Venue / version: arXiv preprint. arXiv:2608.01904v1 (3 Aug 2026; PDF sha256 0c77be5f..., 9 pages).

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen2.5-3B-Instruct, Qwen2.5-7B-Instruct, and Llama-3.1-8B-Instruct trained via veRL + SGLang with shared dense E5 Wikipedia retriever. |
| Tasks and exposure | Six held-out SSP evaluation subsets (500 questions each for NQ, TriviaQA, PopQA, HotpotQA, 2WikiMultiHopQA; 125 for Bamboogle; 2,625 total), excluded from training validation and seed fallback. |
| Control | Instruction-tuned base model with retrieval, Search-R1 (fixed human QA RL), and Search Self-Play (SSP, unconstrained self-play), plus 3-step build-up ablation. |
| Update budget | Matched 314 optimization steps across CoEvoKG, Search-R1, SSP, and ablations; solver group size G=8, max 8 search turns per rollout. |
| Outcome | Normalized exact match per benchmark and 6-benchmark macro average. |
| Uncertainty | Exact two-sided paired sign tests over 2,625 pooled held-out examples in Table 2; no multi-seed training intervals in Table 1. |
| Transfer and forgetting | Evaluates generalization from synthetic KILT-Wikipedia KG chains to six external human-written QA benchmarks; non-QA capability retention or forgetting is not evaluated. |

Retention: Correct, path-supported solver trajectories write deduplicated evidence back into the persistent KG chain pool for subsequent proposer sampling and path verification; both policy checkpoints persist across training rounds. At test time, the trained solver is frozen and evaluated with the standard E5 Wikipedia retriever.

Reproduction: not-run. Safety: Trained and evaluated on a closed offline Wikipedia/KILT retrieval index; does not evaluate adversarial corpus poisoning or live web evidence corruption. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [arXiv bibliographic metadata and version history](https://arxiv.org/abs/2608.01904)
- [Sections 3.1–3.5 (pp. 2–5), Figure 2 (p. 3), Tables 1–2 (pp. 6–7), Figures 3–4 (p. 7)](https://arxiv.org/pdf/2608.01904)

Limitations / next extraction:

- The marginal gain attributable to knowledge-graph write-back itself (+0.6 macro pp on Qwen2.5-7B, p=0.0314) is much smaller than the gains from KG task generation (+1.5 pp) and path/difficulty rewards (+1.1 pp), and write-back is not ablated on the other two backbones.
- Training relies on a human-written QA seed fallback pool when candidate generation fails the quality gate (declining from ~40% to ~25% of batch slots, §3.2 and Fig. 3b), so training is not purely zero-data.
- Single-run checkpoint evaluation with greedy decoding; multi-seed RL training variance is not reported.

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

## InterPreT

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: INTERPRET: Interactive Predicate Learning from Language Feedback for Generalizable Task Planning (2024).

Venue / version: RSS 2024. Robotics: Science and Systems XX, paper 034

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4 for predicate induction with symbolic planning and domain-specific perception. |
| Tasks and exposure | Three simulated domains with ten tasks per test condition. Hardware tests cover StoreObjects and SetTable with five tasks per condition. |
| Control | The stronger simulation comparator receives learned information; hardware uses the object-only comparator. Neither comparison isolates predicate learning alone. |
| Update budget | Ten simple training tasks per domain with language feedback. The hardware SetTable run starts with StoreObjects predicates. |
| Outcome | Task success by domain and condition, including new goals combined with more objects. |
| Uncertainty | Three training and test seeds in simulation; one training run on hardware. The five hardware cases are not five independent training runs. |
| Transfer and forgetting | Table III tests transferring predicates between domains sharing a perception API. It does not measure long-term forgetting. |

Retention: InterPreT revises predicate functions, relearns operators from accumulated transitions and compiles the resulting domain into PDDL for later planning.

Reproduction: not-run. Safety: Inspect generated predicate code in a sandbox and separately validate sensing, planning and motion constraints before any hardware use. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record](https://www.roboticsproceedings.org/rss20/p034.html)
- [Section II.B cites Voyager [64]; Sections IV–V, Figure 2, Tables I–III (learning, simulation and transfer), Figure 5 (hardware)](https://www.roboticsproceedings.org/rss20/p034.pdf)

Limitations / next extraction:

- The simulator and physical setup use different feedback and sample sizes. A combined simulation average is not a hardware success rate.
- The transfer experiment retains the perception interface; robustness to a new sensor interface is untested here.

## IntKB

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: IntKB: A Verifiable Interactive Framework for Knowledge Base Completion (2020).

Venue / version: COLING 2020. ACL Anthology 2020.coling-main.490, pp. 5591–5603.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Pre-LLM QA pipeline with sentence selection, BERT span extraction, answer reranking and optional abstention. |
| Tasks and exposure | Wikidata subset paired with English Wikipedia. Known relations initialize training. The initially unseen relation subset has separate interaction and held-out evaluation splits. |
| Control | Same model before versus after simulated feedback on initially unseen relations. |
| Update budget | Over 9,000 simulated interactions. Per iteration, up to 30 queries per relation are screened and at most ten shown to the simulated annotator. |
| Outcome | Span Hits@1 on answerable queries, negative recall and combined accuracy (Figure 2); entity precision measured separately (Table 3). |
| Uncertainty | Figure 2 tracks updates on a reused test split, not independent replications of the interaction stream. |
| Transfer and forgetting | Tests later queries for relations exposed during adaptation. No matched longitudinal test of retention on the original relation set. |

Retention: Approved triples are linked to entities and added immediately. Batches of approvals produce new positive and negative examples for continued training.

Reproduction: not-run. Safety: Approvals can propagate incorrect entities into both the KB and later training. A text match need not identify the right entity. COI: Guo Kunpeng and Dennis Diefenbach list The QA Company SAS among their affiliations (p. 5591); other interests not assessed.

Sources inspected:

- [Published record and version identity](https://aclanthology.org/2020.coling-main.490/)
- [Sections 4–6, pp. 5594–5597; Sections 7.3–7.4, Figure 2 and Table 3, pp. 5599–5600.](https://aclanthology.org/2020.coling-main.490.pdf)

Limitations / next extraction:

- Gold-label simulation does not measure actual human verification error or effort.
- The longitudinal outcome is text-span accuracy, not a verified rate of correct additions to a live public KB.

## KNOWBOT

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Learning Knowledge Graphs for Question Answering through Conversational Dialog (2015).

Venue / version: NAACL-HLT 2015. ACL Anthology N15-1086, pp. 851–861.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Pre-LLM dialogue manager and graph-based QA over the SCITEXT corpus. |
| Tasks and exposure | 107 fourth-grade New York Regents science questions; Section 4 selects 53 for dialogue. Section 5 pools 431 dialogues and evaluates on 107 questions. |
| Control | Identity matching, WordNet and PPDB relations; leave-one-out retrieval with versus without singleton removal. |
| Update budget | 431 dialogues in aggregate; utterance-level pruning and cross-dialogue pooling, not a fixed number of model training steps. |
| Outcome | Four-choice QA accuracy (Table 2), distinct from dialogue completion (Table 1). |
| Uncertainty | Table 2 reports point estimates on 107 shared questions without intervals. The four-point leave-one-out gap is descriptive. |
| Transfer and forgetting | Leave-one-out tests reuse across questions in one domain. No sequential forgetting test. |

Retention: Each elicitation dialogue starts empty. After alignment and adjacency pruning, the evaluation pools learned relations across dialogues and removes singleton utterance links for reuse in QA.

Reproduction: not-run. Safety: Repeated suggestions from users need not be true. Recurrence is a noise filter, not independent fact verification. COI: not-assessed.

Sources inspected:

- [Published record and version identity](https://aclanthology.org/N15-1086/)
- [Sections 2–4, pp. 852–855; Section 5, Table 2 and singleton analysis, pp. 856–858.](https://aclanthology.org/N15-1086.pdf)

Limitations / next extraction:

- The 57% condition reuses dialogues about test questions. Only the leave-one-question-out condition tests reuse on questions without their own dialogue.
- This pre-LLM system measures human-assisted knowledge acquisition on a small domain, not autonomous learning across domains.

## Knowledge-Centric Self-Improvement

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: Knowledge-Centric Self-Improvement (2026).

Venue / version: arXiv preprint. arXiv:2607.19592v1 (21 Jul 2026; PDF sha256 57a729b1..., 32 pages).

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Claude Haiku 4.5 (Anthropic Claude Agent SDK) and GPT-5.4-mini medium reasoning (OpenAI Agents SDK), with direct API calls for forum and distillation stages. |
| Tasks and exposure | 50-task pools for ARC-AGI-1, ARC-AGI-2, Polyglot, and SWE-bench Pro (10 generations), 89 tasks for Terminal-Bench 2, plus held-out frozen-transfer splits of 20 initially-failed tasks each for Polyglot and ARC-AGI-1 only (Table 4; Appendix J, p. 27, notes 7/20 Polyglot task IDs reuse a donor exercise in another language, whereas ARC-AGI-1 has no such overlap). |
| Control | HyperAgents and DGM (rerun on Haiku 4.5), budget-matched GEPA and OpenEvolve (Table 2), six compiled Terminal-Bench 2 systems (Table 1b), and zero-knowledge recipient baselines (Table 4). |
| Update budget | 10 generations per benchmark; dollar cost tracked directly ($16–$208 for KSI vs $188–$713 for HyperAgents/DGM); GEPA/OpenEvolve matched to KSI's realized dollar cost. |
| Outcome | Cumulative benchmark solve rate (%) and API dollar cost in Tables 1–3; zero-shot solve rate (%) in Table 4. |
| Uncertainty | Mean ± standard deviation over 3 seeds for KSI in Tables 1–4; single runs for baselines in Tables 1–2. |
| Transfer and forgetting | Evaluates frozen generation-10 bundle transfer on Polyglot and ARC-AGI-1 only (20 tasks each, Table 4) across Haiku 4.5 and GPT-5.4-mini; Polyglot transfer must distinguish disjoint task IDs from disjoint exercises because 7/20 tasks reuse a donor exercise in another language (Appendix J, p. 27), whereas ARC-AGI-1 does not share this overlap; no backward forgetting test after further curation. |

Retention: All persistent state lives exclusively in the shared knowledge base across 10 generations (solved tasks leave the active pool). For held-out transfer (§4.4), the generation-10 bundle is frozen and consumed zero-shot by a recipient model via a task-conditioned memo adapter.

Reproduction: not-run. Safety: Evaluated in containerized coding/terminal benchmarks and ARC grids; forum-mediated poisoning, misinformation persistence, or privilege-escalation threats are not evaluated. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [arXiv bibliographic metadata and version history](https://arxiv.org/abs/2607.19592)
- [Sections 3.1 and 4.1–4.4 (pp. 4–9), Figure 2 (p. 4), Tables 1–4 (pp. 7–9), and Appendix J (p. 27)](https://arxiv.org/pdf/2607.19592v1)

Limitations / next extraction:

- Table 1a reports cumulative solved rate over 10 repeated generations on a fixed 50-task pool (removing solved tasks), which conflates repeated retry search on the same task with cross-task generalization; held-out generalization is isolated only in Table 4's 20-task splits for Polyglot and ARC-AGI-1.
- Disjoint task IDs do not imply disjoint exercises on Polyglot: Appendix J (p. 27) reports that 7/20 held-out Polyglot tasks reuse a donor exercise in another language, partially confounding cross-task transfer interpretation on Polyglot (ARC-AGI-1 does not have this particular overlap).
- Agent-centric baselines (HyperAgents, DGM) and prompt optimizers (GEPA, OpenEvolve) are single-seed runs, and Terminal-Bench 2 baseline scores in Table 1b are compiled from Meta-Harness Table 7 rather than rerun identically.
- Cross-family transfer on ARC-AGI-1 has high seed variance in the Haiku-donor-to-GPT cell (38.3%±12.6 vs 23.3%±2.9 N/A), and the 20 held-out tasks are pre-filtered to cases both recipients failed on seed 0.

## LEGO-Prover

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: LEGO-Prover: Neural Theorem Proving with Growing Libraries (2024).

Venue / version: ICLR 2024. Twelfth International Conference on Learning Representations, conference paper

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Original: ChatGPT (GPT-3.5) and Isabelle with human informal proofs for the cited comparison. Follow-up: Llama 3.1-8B, not an identical replication. |
| Tasks and exposure | Updated miniF2F, 244 validation and 244 test problems. The original paper treats both partitions alike for proving and ablates only on validation. The follow-up comparison uses the full test split. |
| Control | Original removal also disables the evolver. The later ablation keeps within-problem refinement but prevents sharing between problems. |
| Update budget | The original Table 2 allows 100 proof attempts per problem. That does not equalize total token use. The follow-up controls compute when restricting sharing. |
| Outcome | Fraction of problems proved under a search budget, not single-attempt accuracy, number of lemmas or fraction reused. |
| Uncertainty | Original Table 2 gives point estimates. The separate follow-up reports 30.9 ± 1.3% without sharing versus 29.0 ± 2.1% with sharing over three runs. |
| Transfer and forgetting | The follow-up challenges the attribution of performance gains to cross-problem reuse. Neither study establishes durable retention under task drift. |

Retention: The prover and evolver populate a shared library with verified statements and variants. Later attempts can retrieve them; retrieval itself is not evidence of cross-problem use.

Reproduction: not-run. Safety: Isolate generated proof scripts, pin the proof environment and restrict file access and resource usage. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record](https://proceedings.iclr.cc/paper_files/paper/2024/hash/85dca46374dc0f27b4bb5f265b3d17f0-Abstract-Conference.html)
- [Section 2 cites Voyager and LATM; Section 3 and Algorithm 1 (library updates), Section 4.1 footnote 3 (splits), Table 2 and Section 4.3.2](https://proceedings.iclr.cc/paper_files/paper/2024/file/85dca46374dc0f27b4bb5f265b3d17f0-Paper-Conference.pdf)
- [Independent follow-up by Berlot-Attwell et al., EACL 2026: Section 3, Figure 4, Llama 3.1 full-test ablation immediately before Figure 7, Appendix C.1.2. This is published counterevidence, not a rerun by the curator.](https://aclanthology.org/2026.eacl-long.163.pdf)

Limitations / next extraction:

- A persistent update mechanism is documented; a causal benefit of cross-problem reuse is disputed. Do not treat library growth as sufficient evidence.
- The reported validation rate with human informal proofs is not a test result or the union of runs. The later test rates use a different model and should not be pooled.

## ProofEvolve: Neuro-Symbolic Evolution for Formal Automated Theorem Proving

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: ProofEvolve: Neuro-Symbolic Evolution for Formal Automated Theorem Proving (2026).

Venue / version: arXiv preprint. arXiv:2608.26334v1 (26 Aug 2026; PDF sha256 66989b23..., 28 pages).

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Claude Opus 4.8 for main competition benchmarks and ablations; Qwen3.5-397B-A17B-FP8 for the Lean Workbook library study; five open-weight model families for budget scaling (§5.5). |
| Tasks and exposure | PutnamBench (pure-proof subset), IMO-LeanProofBench (60 problems: 30 Basic, 30 Advanced), CombiBench, synthetic compositional lemma families, and 744 screened Lean Workbook theorems disjoint from a 9,968-theorem source stream. |
| Control | Pass@16 inference-only models, five reproduced Claude Opus 4.8 agentic provers (ReAct, Aristotle, AxProver, Hilbert, LEAP), operator ablations, per-target library reset, and random-retrieval plus zero-shot controls. |
| Update budget | Matched per-target caps on model calls, Lean kernel calls, tokens, and wall-clock time across agentic baselines; single whole-proof attempt per theorem in the Lean Workbook retrieval study. |
| Outcome | Lean 4 kernel-verified solve rate (%) with axiom checks; kernel-verified transitions per target in scaling experiments. |
| Uncertainty | Three independent runs in Table 1 and §5.6 (with ±1 SD lift band in Fig. 5) and five seeds with SD error bars in Figure 3; Table 1 reports means without dispersion. |
| Transfer and forgetting | Demonstrates cross-problem reuse of self-generated Lean proofs on 744 screened unseen theorems (+3.9 pp at K=8, +5.3 pp at K=64 vs zero-shot) with random-retrieval control (+0.1 pp); formal libraries are append-only so forgetting does not apply, though retrieval dilution at larger library scales is not stressed beyond 5,546 proofs. |

Retention: Every schema inserted into the cross-target library is kernel type-checked against standard axioms (excluding native_decide), ensuring monotonic formal soundness; per-target proof DAG archives reset between targets.

Reproduction: not-run. Safety: Kernel-checked soundness with restricted #print axioms verification (0 false positives across >400 re-verifications; native_decide excluded). Scope is formal Lean theorem proving with no external side effects. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [arXiv bibliographic metadata and version history](https://arxiv.org/abs/2608.26334)
- [Sections 3–5 (pp. 4–11), Figure 1 (p. 2), Table 1 (p. 8), Figures 3–5 (pp. 9–10), and Section 5.6 (pp. 10–11)](https://arxiv.org/pdf/2608.26334)

Limitations / next extraction:

- The disjoint 744-theorem Lean Workbook library ablation (§5.6) disables the DAG archive, decomposition, repair, and typed schema instantiation, testing retrieved schemas only as single-attempt in-context exemplars rather than end-to-end typed recombination.
- Per-target proof DAG archives are local search structures rather than evolved agent orchestration topologies; the primary cross-problem persistent artifact is the formal theorem schema library (Knowledge).
- No public code or schema-library release URL is provided in the manuscript, and main Table 1 omits run-to-run standard deviations.

## RA-CRF

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: From Bugs to Fixes: Self-Evolving Hierarchical Knowledge Graphs for LLM-Based Code Repair (2026).

Venue / version: Findings of EMNLP 2026. ACL Anthology 2026.findings-emnlp.1819, pp. 38859–38873.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Eight frozen models including DeepSeek-V3, Qwen, Llama and GPT variants; temperature zero (Section 4.2). |
| Tasks and exposure | BigCodeBench Full and HumanEvalPack Python; initial and repaired programs scored on the same task set. |
| Control | Initial generation and the one-round no-graph-update ablation; compare at the same attempt budget. |
| Update budget | At most three repair rounds per problem, early exit on passing tests. Accepted updates can affect subsequent rounds. |
| Outcome | Cumulative Pass@1 with one final program per problem, not independent Pass@k samples. |
| Uncertainty | Tables 1 and 3 report point estimates without replication intervals; the successive rounds reuse tasks. |
| Transfer and forgetting | Two benchmarks probe coverage, but these comparisons do not isolate transfer of newly added nodes or forgetting of old ones. |

Retention: The system indexes new error types and associated strategies after verification. Writes occur between repair rounds, so later retrieval can use the revised graph.

Reproduction: not-run. Safety: Generated programs require isolated execution. Passing a benchmark test suite does not establish that a retained repair is safe or generally correct. COI: not-assessed.

Sources inspected:

- [Published record and version identity](https://aclanthology.org/2026.findings-emnlp.1819/)
- [Algorithm 1 and Section 3.5, p. 38864; Sections 4–6, Tables 1 and 3, pp. 38865–38866; Limitations, p. 38867.](https://aclanthology.org/2026.findings-emnlp.1819.pdf)

Limitations / next extraction:

- Table 3 compares a one-round no-update variant to a three-round full system. There is no matched three-round graph-freeze control in that table.
- Cumulative repair success on Python functions with unit tests is not a clean estimate of transfer to untouched tasks or multi-file repositories.

## VISA: Agentic Self-Evolving Data Synthesis for Multimodal Instruction Following

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: VISA: Agentic Self-Evolving Data Synthesis for Multimodal Instruction Following (2026).

Venue / version: arXiv preprint. arXiv:2608.26013v2 (27 Aug 2026; PDF sha256 b3b3cebe..., 13 pages).

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen3.5-27B synthesis agent and Qwen3.5-4B target model (with Qwen3.5-9B, MiniCPM-V-4.5, and InternVL3.5-4B/8B references), evaluated in non-thinking mode. |
| Tasks and exposure | 15,668 synthesized samples from the MM-IFInstruct image pool evaluated on MM-IFEval (300 C-Level, 100 P-Level) plus seven general multimodal benchmarks (MMBench, MMStar, MM-Vet, HallusionBench, MathVista, OCRBench, AI2D). |
| Control | Base Qwen3.5-4B, MM-IFInstruct-23k SFT, MM-IFDPO-23k, plus incremental ablations (Static Pipeline, +Reflection, +Reflection+Memory, Full VISA). |
| Update budget | 126 self-evolution rounds producing 15,668 samples (~20 s/sample on L40s GPUs; 65.3% pass without recovery, max 3 recovery attempts); downstream SFT/RL on 15k samples vs 23k baseline datasets. |
| Outcome | MM-IFEval C-Level, P-Level, and average accuracy; accuracy/scores across seven general multimodal benchmarks; registry growth and pairwise embedding distance. |
| Uncertainty | Point estimates only in Tables 1–3; manual audit on a sampled subset of LLM-judge track reports ~95% human agreement (Appendix C). |
| Transfer and forgetting | Tests general-capability preservation across seven out-of-task multimodal benchmarks (Table 3: SFT +0.5 avg with -1.9 HallusionBench; RL +2.4 avg with no degradation on five benchmarks); cross-backbone reuse of the synthesized dataset is not tested. |

Retention: Accepted samples, instruction embeddings, difficulty profiles, and sandbox-validated constraint–verifier bindings persist across all 126 offline synthesis rounds; the synthesis model (Qwen3.5-27B) stays frozen, while downstream Qwen3.5-4B inherits gains via SFT/RL.

Reproduction: not-run. Safety: Proposed code verifiers undergo sandboxed test-case validation before entering the registry (Appendix D); Ethics Statement (p. 9) notes synthetic data can still inherit source-image or MLLM biases and requires pre-deployment auditing. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [arXiv bibliographic metadata and version history (v2)](https://arxiv.org/abs/2608.26013)
- [Sections 3–7 (pp. 2–8), Figures 1–2 (pp. 3, 7), Tables 1–4 (pp. 5–7, 12), Limitations and Ethics (p. 9), and Appendices C–D (pp. 11–12)](https://arxiv.org/pdf/2608.26013)

Limitations / next extraction:

- The evolving synthesis agent operates offline on a frozen 27B teacher (Qwen3.5-27B) to train a smaller 4B target (Qwen3.5-4B), so gains reflect teacher-to-student synthetic curriculum distillation as well as closed-loop memory.
- Single-run evaluations without confidence intervals or multi-seed variance in Tables 1–3; MM-IFEval contains only 100 P-Level samples and 300 C-Level samples.
- No public code or synthesized dataset release URL is provided; synthesis compute overhead (~20 s per accepted sample on L40s GPUs) is not compared at equalized compute against a stronger static filter.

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

Reproduction: not-run. Safety: Workflow carryover can propagate incorrect web actions or sensitive inputs. Use isolated test sites; no browser actions were run. COI: No curator connection identified; independent conflict review not performed.

Sources inspected:

- [ICML proceedings record, authors, pages and software link](https://proceedings.mlr.press/v267/wang25bx.html)
- [ICML paper, checked via indexed OpenReview PDF (direct access returned 403): Sections 2–3, Figure 3, Tables 1–2 (online WebArena), Section 3.2 (Mind2Web)](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25bx/wang25bx.pdf)

Limitations / next extraction:

- The online task stream supplies update material. Do not describe this as a frozen held-out evaluation or isolate retention from additional inference cost.
- The proceedings link software; release parity and the reliability of the LM admission signal were not independently verified.

## CASCADE

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Cumulative agentic skill creation through autonomous development and evolution (2026).

Venue / version: Nature Machine Intelligence 8, 1912–1926. Journal version, 16 December 2026, DOI 10.1038/s42256-026-01350-5. The earlier author manuscript is not the source of the transfer numbers.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4.1-mini reader, GPT-5 donor. |
| Tasks and exposure | SciSkillBench, 116 tasks; repetition or related-task exposure. |
| Control | Memory disabled versus read-only donor memory. |
| Update budget | Three repetitions per question and configuration. Donor skill acquisition adds cost. |
| Outcome | Overall success, not cumulative pass@3. |
| Uncertainty | Repeated access is not independent resampling of a fresh library. |
| Transfer and forgetting | Reader-model transfer; not evidence of transfer to unseen task families. |

Retention: Self-Mem writes successful solutions across repetitions. Trans-Mem lets a different model use the existing store read-only.

Reproduction: not-run. Safety: Read-only bibliographic assessment. Stored code is not trusted for execution. COI: Author disclosures not independently assessed.

Sources inspected:

- [Publisher-deposited abstract (Crossref message.abstract), 116 tasks and transfer rates. Indexed journal text: Results after Table 1 (Self-Mem and Trans-Mem); Methods, evaluation and repetitions. Publisher page returned HTTP 503 on recheck.](https://api.crossref.org/works/10.1038/s42256-026-01350-5)
- [Earlier author manuscript, v2. The journal transfer comparison was not located in this version.](https://arxiv.org/html/2512.23880v2)

Limitations / next extraction:

- Prior exposure to the same benchmark limits conclusions about generalization.
- The memory-off comparison in Table 1 alone tests real-time problem solving, not accumulation.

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

## From Memory to Skills

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: From Memory to Skills: Evidence-Grounded Governance for Long-Horizon LLM Agents (2026).

Venue / version: Findings of EMNLP 2026. Findings of EMNLP 2026, pp. 34826–34847 (Anthology 2026.findings-emnlp.1637; PDF sha256 dc288ab3..., 22 pages); arXiv:2607.16621 is the same study.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-5.2 agent backbone with GPT-4o auxiliary operators on shared OpenClaw v2026.5.7 runtime (Appendix D.2 also reports an open-weight single-model setting). |
| Tasks and exposure | EvoAgentBench (288 tasks across IR, Math, SE, Code, KW) evaluated online with shared task order, plus LoCoMo (1,540 questions) for long-dialogue memory. |
| Control | Vanilla Agent, memory-based agents (EverOS, Memento, MemSkill), trajectory-to-skill agents (EvoSkill, OpenSpace, SkillFlow-Evolve), five component ablations (Table 3), and two governance controls (Trivial-Promotion and Direct Memory-as-Skill, Table 4). |
| Update budget | Identical tool access, interaction budgets, and episode order across baselines; inference cost reported in turns (IR/SE/Code/KW) or characters (Math), lower than strongest baselines on four of five domains (higher on SE: 40.8 vs 37.3 turns). |
| Outcome | Macro-averaged Pass@1 and cost on EvoAgentBench; GPT-4o judge scores and F1 on LoCoMo. |
| Uncertainty | Task-bootstrap standard errors in Tables 1 and 3, question-bootstrap SEs in Table 2, paired permutation tests on EvoAgentBench, paired bootstrap on LoCoMo, and sign test (P=0.031) across six transfer pairs. |
| Transfer and forgetting | Six cross-domain transfer pairs on EvoAgentBench show +2.56 to +5.13 pp Pass@1 gain (mean +3.93 pp, Fig. 2), and online accumulation improves monotonically from p0 to p100 (Fig. 3); backward forgetting on source domains is not measured. |

Retention: Base LLM parameters stay completely frozen. Normalized traces, L2 policies, L3 environmental facts, and lifecycle-managed skills (probationary, active, archived) persist across online episodes; low-confidence cognitions and failing skills are archived out of active retrieval.

Reproduction: not-run. Safety: Applies truncation, deduplication, and rule-based redaction on L1 traces plus tool-whitelist verification on skills, but Limitations (p. 9) explicitly warns these do not eliminate retention of sensitive user data, secrets, or unsafe procedural knowledge. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [Findings of EMNLP 2026 publication record, authors, and pagination](https://aclanthology.org/2026.findings-emnlp.1637/)
- [Sections 4.1–4.4 (pp. 3–6), Figure 1 (p. 4), Tables 1–4 (pp. 8–9), Figures 2–3 (pp. 7–8), and Limitations (p. 9)](https://aclanthology.org/2026.findings-emnlp.1637.pdf)

Limitations / next extraction:

- Policy gain and reliability scores are heuristic governance signals rather than causal counterfactual credit estimates (Limitations, p. 9).
- Per-domain EvoAgentBench gains over the strongest domain-wise baseline reach p<0.05 only on Software Engineering (p=0.02); IR, Math, KW, and Code are sample-limited (p=0.08–0.55).
- Auxiliary governance operators (reflection scoring, L2/L3 abstraction, skill drafting) depend on prompted GPT-4o calls whose auxiliary token cost is separate from main agent turn/character cost.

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

Reproduction: not-run. Safety: Confine actions to benchmark environments. Matching a simulated record state does not establish clinical safety or improved patient outcomes. COI: TUM and Microsoft Healthcare & Life Sciences affiliations; the paper acknowledges Bayern Innovativ funding. No curator connection identified.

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

Reproduction: not-run. Safety: The paper describes role-scoped file access. Generated code and shell actions still require isolation; permissions were not independently tested. COI: The authors declare no financial conflicts related to this work (p. 2).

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

## SkillOS

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: SkillOS: Learning Skill Curation for Self-Evolving Agents (2026).

Venue / version: NeurIPS 2026 (conference program). NeurIPS 2026 program, poster 151446; author byline and experimental details from arXiv:2605.06614v1 (7 May 2026). Not a December-first preprint. Final proceedings text and publication date unverified.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen3-8B curator and frozen Qwen3-8B executor in the quoted comparison. Additional executor tests include Qwen3-32B and Gemini. |
| Tasks and exposure | ALFWorld training and test splits, with 140 evaluation tasks in six categories. Other evaluations include WebShop and single-turn reasoning. |
| Control | No memory, ReasoningBank, MemP, alternative curators and reward or grouping ablations. |
| Update budget | ALFWorld: 60 training steps with task groups of ten, eight GRPO samples, top-five retrieval and a 30-turn executor limit. |
| Outcome | Task success rate and steps for ALFWorld; downstream task success in training excludes the first task in each group. |
| Uncertainty | Section 4 reports mean and SD across three runs. Table 1: SkillOS 61.2 ± 4.6% and the base curator 53.1 ± 2.5%. |
| Transfer and forgetting | Changing executors tests curator portability. Group resets prevent treating these results as evidence of indefinite skill retention or no forgetting. |

Retention: Each training group begins with an empty repository. Edits to skill entries persist for later tasks in the group; the trained curator persists across groups.

Reproduction: not-run. Safety: Stored instructions can propagate undesirable actions. Simulated task success does not establish that the edits are safe to reuse on live services. COI: not-assessed.

Sources inspected:

- [Author manuscript record, byline and submission history](https://arxiv.org/abs/2605.06614)
- [Figure 2 and Algorithm 1; Section 4, Tables 1 and 3; Appendix Table 4. Compare the GRPO objective with the KL coefficient in Table 4.](https://arxiv.org/html/2605.06614v1)
- [NeurIPS 2026 official program: SkillOS (poster 151446). This verifies conference inclusion, not a final proceedings pagination.](https://neurips.cc/virtual/2026/poster/151446)
- [Main conference dates in December 2026. Event dates do not establish the date of first online publication.](https://neurips.cc/Conferences/2026/Dates)

Limitations / next extraction:

- The grouped training stream deliberately increases opportunities for skill reuse. It is not evidence of the same gains on an arbitrary stream.
- The training text says the KL term is discarded, but Appendix Table 4 lists a coefficient of 0.001. Resolve the active setting against the implementation before replication.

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

Reproduction: not-run. Safety: Generated JavaScript requires isolation. Self-verification is not an independent safety check; sandbox effectiveness was not assessed. COI: not-assessed.

Sources inspected:

- [TMLR forum record. Indexed published PDF 625b7da181479e7642abce270739da66290f0fa3, pp. 1 and 9, author line, forum ID, Figure 1 and Tables 1–2; direct PDF access restricted.](https://openreview.net/forum?id=ehfRiF0R3a)
- [arXiv v2, Sections 2.1–2.3 and 3.1–3.3, Tables 1–2; curriculum, execution, transfer and ablations](https://arxiv.org/html/2305.16291v2)
- [Abstract and submission metadata, v2](https://arxiv.org/abs/2305.16291v2)

Limitations / next extraction:

- The executable procedure is one Skills artifact, not an independent Tools update. The curriculum adapts in context; continued weight learning is not established.
- Three trials per task and a high-level action interface limit generalization. An advantage over other agents does not isolate library effects; the within-system ablation is more informative.
- Publication identity and tables were checked via indexed journal pages; methods were inspected in the preprint. Direct access to the OpenReview forum required browser verification.

## XSkill (multimodal agents)

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: XSkill: Continual Learning from Experience and Skills in Multimodal Agents (2026).

Venue / version: ICML 2026. PMLR 306:53078–53104 for publication identity; arXiv 2603.12056v1 for experimental details.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Gemini-2.5-Pro subset. |
| Tasks and exposure | 100 accumulation tasks sampled per benchmark; remaining examples for evaluation. |
| Control | Tools only and AWM under common tool availability. |
| Update budget | Four evaluation rollouts; identical total cost of creating experience is not established. |
| Outcome | Average@4, not Pass@4. |
| Uncertainty | Four rollouts are not four independent accumulation splits. |
| Transfer and forgetting | In-benchmark transfer, not open-ended retention. |

Retention: The agent consolidates traces and reusable skills. Context-specific pruning of a retrieved copy is separate from writing the persistent pool.

Reproduction: not-run. Safety: No independent safety assessment. COI: Author disclosures not independently assessed.

Sources inspected:

- [Official PMLR author list, publication, abstract and page range.](https://proceedings.mlr.press/v306/jiang26aq.html)
- [Sections 2–3.1 (usage history, sampling and AWM baseline), Tables 1–2, Gemini-2.5-Pro block.](https://arxiv.org/html/2603.12056v1)

Limitations / next extraction:

- Version-specific extraction; verify final table before quoting.
- The joint comparison does not separate upstream skill learning from retrieval. This is not the SkillNerds software entry.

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

Reproduction: not-run. Safety: Generated Python, browser automation and exported subagents require isolation and restricted permissions. Sandbox effectiveness was not assessed. COI: not-assessed.

Sources inspected:

- [ACL 2026 System Demonstrations metadata and abstract](https://aclanthology.org/2026.acl-demo.81/)
- [Sections 3.1–3.4 and 5.1–5.2; Table 1 and its token accounting note (pp. 821–824)](https://aclanthology.org/2026.acl-demo.81.pdf)

Limitations / next extraction:

- The metric excludes LLM calls inside subagents; it cannot demonstrate lower total cost. No runtime error is not proof of task correctness.
- The demo tests structurally similar tasks without a same-system empty-library control on batch two. Portability is author-reported.

## CRAFT

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: CRAFT: Customizing LLMs by Creating and Retrieving from Specialized Toolsets (2024).

Venue / version: ICLR 2024. Twelfth International Conference on Learning Representations, conference paper

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4 generates and abstracts programs; GPT-3.5 Turbo is the reported downstream backbone. |
| Tasks and exposure | TabMWP and MATH algebra libraries use the corresponding training splits. A separate visual question answering study uses different source data and metrics. |
| Control | Vanilla program generation lacks the custom library. BM25 with that library is the more direct comparison for the retrieval rule. |
| Update budget | Appendix B describes 500 construction problems for a tabular or algebra toolset: 200 initially, then three batches of 100. |
| Outcome | TabMWP exact-match accuracy; do not pool it with visual question answering scores. |
| Uncertainty | Table 2 gives point estimates, not uncertainty across independently built libraries. |
| Transfer and forgetting | Evaluation probes downstream reuse of an offline library, not continual updates to it during deployment or delayed forgetting. |

Retention: The constructor turns constants into arguments and keeps validated functions. A separate retriever uses problem text, function names and documentation to select tools for later queries.

Reproduction: not-run. Safety: Review dependencies and sandbox both tool construction and invocation; correct answers do not exclude file access or other side effects. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record](https://proceedings.iclr.cc/paper_files/paper/2024/hash/af31604708f3e44b4de9fdfa6dcaa9d1-Abstract-Conference.html)
- [Sections 2.1–2.2 (tool selection and retrieval), Sections 3.1–3.2, Tables 2–3 and Appendix B (construction samples)](https://proceedings.iclr.cc/paper_files/paper/2024/file/af31604708f3e44b4de9fdfa6dcaa9d1-Paper-Conference.pdf)
- [Citation trail only: DynaSaur (COLM 2025), Section 5.3 and references, cites Yuan et al. (2023), arXiv:2309.17428. Numerical results here come from the final ICLR paper.](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html)

Limitations / next extraction:

- The validation input for an abstracted function is its own source problem. This does not establish correctness on other inputs.
- Table 2 does not demonstrate a consistent advantage over alternative retrievers or equate construction costs across systems.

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

Reproduction: not-run. Safety: Generated Python actions can persist without a quality gate. Require isolated execution and review before reuse; no tools were executed. COI: University of Maryland and Adobe Research affiliations; no curator connection identified.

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

Reproduction: not-run. Safety: The authors describe isolated execution but leave tool safety open. Run generated tools in isolation; no execution performed. COI: The paper lists academic affiliations, Microsoft Research Asia and Ricoh Software Research Center; no curator connection identified.

Sources inspected:

- [Anthology publication metadata, long-paper track, DOI and authors](https://aclanthology.org/2026.acl-long.87/)
- [Sections 3.2–4.2, Tables 1–2, Appendix A.2 (multi-turn and single-turn task settings), Section 9 (limitations)](https://aclanthology.org/2026.acl-long.87.pdf)

Limitations / next extraction:

- Section 4 and Appendix A.2 disagree on split counts for TextCraft and DABench. Appendix A.2.2 describes drawing MATH tool-building examples from test data; verify disjointness before relying on MATH results.
- Removing demonstrations does not remove tools. The paper links code and data; split files and implementation were not independently verified.

## LATM

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Large Language Models as Tool Makers (2024).

Venue / version: ICLR 2024. Twelfth International Conference on Learning Representations, conference paper

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4 makes the Table 2 tools; either GPT-3.5 Turbo or GPT-4 uses them. |
| Tasks and exposure | Five BIG-bench tasks and one scheduling task, each with three construction, three validation and 240 test instances. |
| Control | Chain-of-thought prompting with the same user model. It lacks the separate maker calls. |
| Update budget | Up to three retries each for proposal and verification, then one model call per test instance at use time. |
| Outcome | Per-task accuracy in Table 2; Table 3 separately measures tool-making success. |
| Uncertainty | The Table 2 accuracy estimates lack repeated-construction intervals; successful tool use and reliable construction are different outcomes. |
| Transfer and forgetting | The cache transfers to additional instances of the same task type. The dispatcher study does not establish long-term retention under distribution shift. |

Retention: The maker wraps accepted code and usage examples for later queries. The dispatcher can request another tool when the cache lacks one.

Reproduction: not-run. Safety: Run generated functions and tests without network access or ambient credentials, with resource limits. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed91353f700d113e5d848c7e04a858b0-Abstract-Conference.html)
- [Sections 3–4 (proposal, verification, wrapping and dispatcher); Sections 5.1–5.3 and Tables 2–3 (use accuracy versus construction success)](https://proceedings.iclr.cc/paper_files/paper/2024/file/ed91353f700d113e5d848c7e04a858b0-Paper-Conference.pdf)
- [Citation trail only: DynaSaur (COLM 2025), Section 5.3 and references, cites Cai et al. (2023), arXiv:2305.17126. Numerical results here come from the final ICLR paper.](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html)

Limitations / next extraction:

- Three validation examples cannot establish general correctness. Verification also edits test calls, so independent checks remain necessary.
- Savings depend on sufficient repeated demand to amortize construction, and accuracy need not improve on every task.

## LearnAct

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Empowering Large Language Model Agents through Action Learning (2024).

Venue / version: COLM 2024. First Conference on Language Modeling; published conference version on OpenReview

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-4 learns actions. GPT-4 or GPT-3.5 Turbo acts at test time; cited results use GPT-4. |
| Tasks and exposure | Four simulated planning tasks and six ALFWorld types. Three instances randomly selected per task for training; remaining instances for testing. |
| Control | Voyager adapted to this train/test protocol, not its original Minecraft evaluation. Separate Reflexion variants also learn across instances. |
| Update budget | Four samples per update. Training stops at error-free completion of all training instances or an optimization cap. |
| Outcome | Average task success; action validity also enters selection but is not the test success metric. |
| Uncertainty | Section 5 reports three runs per task; Tables 2–3 give averages without intervals. |
| Transfer and forgetting | Transfer is to other instances of the same task type. No delayed retention test is established by these comparisons. |

Retention: The highest-scoring candidate replaces the action set and instructions for later trials. The agent keeps them when moving to test instances of the same type.

Reproduction: not-run. Safety: Restrict generated functions to a sandbox and approved simulation primitives; successful execution alone does not certify a safe physical action. COI: No affiliation with the cited work identified in this extraction; no independent human conflict review.

Sources inspected:

- [Conference proceedings: title, author list and publication record. Published paper (indexed OpenReview copy; direct access may be restricted): Sections 4.1–4.2, Algorithm 1 and Equation 3; Section 5 adapts Voyager for comparison; Tables 2–3 report test results](https://proceedings.colm.cc/paper_files/paper/2024/hash/86d1ab582afb247ccaa84bec4a7e24f7-Abstract-Conference.html)

Limitations / next extraction:

- Selection on three examples can favor task-specific functions. Neither benchmark establishes physical robot performance.
- The test model and learning model can differ; the smaller actor still relies on GPT-4 during learning.

## Mem²Evolve

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: Mem2Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation (2026).

Venue / version: ACL 2026. ACL 2026 long paper, pp. 20784–20831 (Anthology 2026.acl-long.952; PDF sha256 172228f7...); arXiv:2604.10923 is the same study.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-5-chat for Mem2Evolve and all reproduced baselines (OpenAI-DeepResearch GAIA numbers are cited from its original paper). |
| Tasks and exposure | Eight benchmarks across six categories: GAIA (L1–L3), ALFWorld, HotpotQA, 2WikiMultihopQA, AIME24, AIME25, TravelPlanner, and WebShop; main runs initialize empty, while RQ3/RQ4 initialize from a task subset or GAIA. |
| Control | Naive GPT-5-chat (Direct, CoT, ReAct), experience-centric systems (DyLAN, EvoAgent, AFlow, DSPy), and capability-centric systems (Alita, AgentVerse, AutoAgents, SwarmAgentic), plus four component ablations. |
| Update budget | Not matched in tokens or API calls across baselines; Table 4 reports 0.48 mean self-correction iterations per created tool with experience guidance versus 1.01 without. |
| Outcome | Pass@1 per benchmark and 8-benchmark macro average; first-pass tool validity and average improvement iterations for RQ2. |
| Uncertainty | Point estimates without standard deviations, multiple seeds, or statistical significance tests in Tables 2–4. |
| Transfer and forgetting | RQ4 transfers heterogeneous GAIA-built memory to seven target benchmarks without reported negative transfer; backward forgetting on GAIA after target-domain evolution is not assessed. |

Retention: Assets passing unit tests persist in Asset Memory for similarity-thresholded reuse; both success generalizations and failure-diagnosis anti-patterns persist in Experience Memory. Main benchmark runs start with empty memory except Web Search; single-task and cross-task studies initialize from prior benchmark memories.

Reproduction: not-run. Safety: Autonomously generated code executes in SandboxFusion; the Limitations section notes this sandbox dependency restricts open-world filesystem or network deployment and does not assess malicious tool persistence or judge manipulation. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [ACL 2026 long-paper publication record, authors, and pagination](https://aclanthology.org/2026.acl-long.952/)
- [Sections 3.1–3.3 (pp. 3–6), Figure 2 (p. 4), Tables 2–4 (pp. 6–8), Figures 3–4 (p. 8), and Limitations (p. 9)](https://aclanthology.org/2026.acl-long.952.pdf)

Limitations / next extraction:

- Table 2 reports single Pass@1 point estimates without multi-seed variance, confidence intervals, or token/dollar cost parity against fixed-tool baselines.
- The paper frames Asset Memory and Experience Memory interaction as co-evolution, but both are internal stores under a fixed LLM backbone and fixed LLM-as-a-Judge rather than an evolving environment, curriculum, or evaluator.
- Online single-task and cross-task memory accumulation curves (Figures 3–4) are evaluated on GPT-5-chat only; robustness under weaker open-weight backbones is not shown in the main text.

## SciToolAgent-Evo

Status: source-checked; checked 2026-12-27 by Junhao Chen (@yisuanwang) (AI-assisted full-text extraction; independent human review pending).

Citation identity: SciToolAgent-Evo: An Ontology-Aware Self-Evolving Agent for Open-World Scientific Tool Acquisition (2026).

Venue / version: arXiv preprint. arXiv:2607.28692v1 (30 Jul 2026; PDF sha256 7852909c..., 19 pages).

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-5.4-mini and Gemini-3-flash on OpenSciToolBench and SciToolEval (GPT-5.4-nano on OOD m&m's and RestBench); Qwen3-Embedding-0.6B retriever and Qwen3-1.7B reranker. |
| Tasks and exposure | OpenSciToolBench (900 tasks across 4 difficulty levels, 50/50 default known/unknown tool split plus 30/70–60/40 sensitivity), SciToolEval (531 tasks), and OOD m&m's and RestBench (Table A3). |
| Control | Direct, CoT, RAG, ReAct, Reflexion, and static-graph SciToolAgent under the same 50/50 open-world tool split, plus component and inference-module ablations (Tables 3 and A1). |
| Update budget | Phase 1 samples K=4 rollouts per training task (T=0 and {0.2, 0.5, 0.8}); Table A4 reports 11.3 LLM calls and 22.1k total tokens ($0.018/task) at inference versus 8.2 calls / 72.5k tokens for ReAct and 4.7 calls / 7.3k tokens for SciToolAgent. |
| Outcome | Tool-chain accuracy and final answer accuracy on scientific benchmarks; tool-F1/argname-F1 on m&m's; success rate and completion percentage on RestBench. |
| Uncertainty | Mean ± standard deviation across 3 independent runs in Tables 1–2; ablations and OOD tables report single point estimates without variance. |
| Transfer and forgetting | Evaluates OOD transfer to m&m's and RestBench (Table A3) and online accumulation trajectories (Table A2); backward forgetting or stale-ontology unlearning is not evaluated. |

Retention: Migrated tool nodes and completed ontology attributes persist in the known tool graph; experiences pass cosine-similarity deduplication before insertion; extracted tool-chain skills persist across tasks without backbone weight updates. In §4.3 (p. 5), the 4D LinUCB bandit gate updates action matrices (A_a, b_a) online from binary execution rewards (with test-time exploration schedule in §5.3), but the paper does not state whether bandit state persists across separate benchmarks/sessions or resets per run, leaving the trainable-policy-state (Parameters) boundary open in the review queue.

Reproduction: not-run. Safety: Text-only scientific tool-chain benchmark with no live wet-lab or unrestricted system execution; Appendix A notes multimodal scientific workflows and active unlearning of erroneous memories remain unaddressed. COI: None disclosed; independent full-text extraction with no author or maintainer affiliation.

Sources inspected:

- [arXiv bibliographic metadata and version history](https://arxiv.org/abs/2607.28692)
- [Sections 3–5 (pp. 2–7), Figure 2 (p. 4), Tables 1–3 (pp. 5–7), Appendix A (p. 10), and Appendix B Tables A1–A4 (pp. 10–12)](https://arxiv.org/pdf/2607.28692)

Limitations / next extraction:

- Does not synthesize novel executable tool code; tool acquisition selects from and completes ontologies for the initially hidden half (50% default split, §5.3) of the SciToolKG pool (~500 scientific tools in total, §3.2).
- Section 4.3 (p. 5) updates LinUCB action parameters (A_a, b_a) with execution rewards during inference, but §§4.3 and 5.3 do not document whether bandit state carries across evaluation runs/benchmarks or resets per session, leaving the Parameters (trainable policy state) reset boundary unresolved without released code.
- Table 1 reports 64.28% answer accuracy / 66.76% tool accuracy (3-run mean) for GPT-5.4-mini, while Table 3 and Table A1 report 67.22% for the full pipeline without clarifying whether Table 3 measures single-run tool accuracy or a different checkpoint.
- No official public code repository is linked in the paper, preventing independent verification of train/test splits, bandit reset boundaries, and unknown-tool exposure.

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

Reproduction: not-run. Safety: Version promotion includes human review. Isolate generated tools and protect operational traces. No system or alarm data were accessed. COI: Amazon Fulfillment Technologies & Robotics authors evaluate their own deployment. This is not independent validation; no curator connection identified.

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

Reproduction: not-run. Safety: Generated agent code requires isolation. The extraction does not verify containment or the safety of arbitrary self-modification. COI: not-assessed.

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

Reproduction: not-run. Safety: Generated programs require isolation; no code executed. COI: Author disclosures not independently assessed.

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

Reproduction: not-run. Safety: Review generated modules before execution; no code run. COI: Author disclosures not independently assessed.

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

Reproduction: not-run. Safety: The authors report isolated execution, resource limits and oversight. Do not deploy self-edits unsandboxed; containment and scorer integrity were not independently tested. COI: Affiliations include Sakana AI. Authors declare no financial interest in the evaluated products and no sponsor control of the research (p. 11).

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

Reproduction: not-run. Safety: Graph edges route generated content between agents. HumanEval separately runs generated programs; isolate execution and withhold credentials. COI: The paper acknowledges SDAIA-KAUST, ERC and Swiss National Science Foundation support (pp. 9–10). Conflicts were not independently assessed.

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

Reproduction: not-run. Safety: The paper reports a sandboxed interpreter. Isolation was not tested; rewarding tool use and noisy consensus can introduce incentives unrelated to correctness. COI: not-assessed.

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

Reproduction: not-run. Safety: The authors report sandboxed experiments (p. 10). Shared traces can propagate unsafe changes; isolation and rollback were not independently verified. COI: The PDF lists the University of California, Santa Barbara. A separate conflict assessment was not performed.

Sources inspected:

- [Published record and version identity](https://proceedings.colm.cc/paper_files/paper/2026/hash/87b321515dc33137ffcc5d1654b7d182-Abstract-Conference.html)
- [PDF pp. 1, 4–10, 14, 24: Sections 3–5, Figures 3 and 5, Tables 1–2, ethics and Appendix A.1; Table 3 for tool edits and snippet_extract.](https://proceedings.colm.cc/paper_files/paper/2026/file/87b321515dc33137ffcc5d1654b7d182-Paper-Conference.pdf)

Limitations / next extraction:

- SWE-bench screening precedes evaluation on the parent suite. Section 4.1 describes a separate 50-task Polyglot stage, but 88.3% cannot be a simple unweighted fraction of 50 binary outcomes. Verify aggregation before pooling.
- Model capacity changes during evolution. Matching candidate count and model schedules across methods does not equate tokens or isolate sharing from group selection.

## SPLICE

Status: source-checked; checked 2026-12-14 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Agentic Knowledge-Model Co-Evolution via Consistency Regularization (2026).

Venue / version: arXiv preprint. 2610.30790v2, revised 2026-12-03; official code a3deca379981be9f2dc9bb626e03300270f29b4d

Retention: Accept revised guidance only if validation improves; otherwise retain the previous guidance. Training uses GRPO and gated contrastive distillation; the updated policy supplies subsequent experience. The final model keeps the latest guidance that passes its validation gate, or uses none.

Reproduction: not-run. Safety: Code and spreadsheet evaluators execute generated outputs. The official release documents isolated benchmark execution; no independent containment, poisoning or rollback test was run. COI: The paper discloses that the work was done during an Amazon internship and lists an Amazon affiliation. No curator connection identified.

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

## WebRL

Status: needs-review; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: WebRL: Training LLM Web Agents via Self-Evolving Online Curriculum Reinforcement Learning (2025).

Venue / version: ICLR 2025. ICLR conference proceedings, c66e1fcc9691aae706250638f36f681b.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Llama 3.1 8B actor initialized with supervised demonstrations; Llama 3.1 8B critic; GPT-4o generates new instructions. |
| Tasks and exposure | WebArena-Lite demonstrations and generated training tasks; evaluation uses 165 test cases across five websites, not all 812 WebArena instructions. |
| Control | Llama 3.1 8B supervised behavior cloning and online DigiRL in the same environment. |
| Update budget | 500 filtered new instructions per phase; replay capped at twice the new interaction data (Appendix B.1). |
| Outcome | Task success rate from the website evaluator, distinct from the outcome model’s agreement with labels. |
| Uncertainty | Appendix C and Figure 11 report four seeds for the phase curves. Table 1 gives point estimates. |
| Transfer and forgetting | Per-site trajectories reveal regressions. The five-site test is not a transfer study on previously unseen websites. |

Retention: Each phase mixes new interactions with successful replay selected by perplexity. Updated policies change the failures used to generate later tasks.

Reproduction: not-run. Safety: The reward model is imperfect (Table 3). Website-task success does not authorize live transactions or establish safe browsing. COI: not-assessed.

Sources inspected:

- [Published record and version identity](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c66e1fcc9691aae706250638f36f681b-Abstract-Conference.html)
- [PDF pp. 3–7 and 10: Sections 2–3, Tables 1 and 3; Appendices B–C, pp. 19–23, Figures 10–11.](https://proceedings.iclr.cc/paper_files/paper/2025/file/c66e1fcc9691aae706250638f36f681b-Paper-Conference.pdf)

Limitations / next extraction:

- For the 70B model Table 1 reports 49.1%, whereas Section 3.3 reports 47.3%. Do not pool or silently choose between them.
- Most RL comparators use first-phase data; DigiRL stays with the first set of instructions. Differences in data and optimization prevent sole attribution to curriculum adaptation.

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

## Do Self-Evolving Agents Forget?

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Do Self-Evolving Agents Forget? Capability Degradation and Preservation in Lifelong LLM Agent Adaptation (2026).

Venue / version: arXiv preprint. 2605.09315v1; workflow contrast only.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-5.1 as optimizer in the selected rows, not necessarily the acting model. |
| Tasks and exposure | τ²-Bench Airline, Retail and Telecom. Simple seed tasks followed by complex-task evolution and retesting. |
| Control | Vanilla EvoAgentX, same starting workflow without anchors. |
| Update budget | Authors describe a common mutation budget and feedback loop; prompt cost can still differ. |
| Outcome | Average performance by difficulty, not a per-instance regression probability. |
| Uncertainty | Table 1 provides point estimates; the domains differ in effect size. |
| Transfer and forgetting | Tests retention of a familiar task distribution after one shift. |

Retention: Both branches start from a common simple-task workflow and carry rewrites through the harder tasks. Final evaluation revisits both difficulty levels.

Reproduction: not-run. Safety: No independent safety assessment. COI: Author disclosures not independently assessed.

Sources inspected:

- [Section 4.1, Table 1 and Figure 2 (workflow branches); Appendix I, limitations.](https://arxiv.org/html/2605.09315v1)

Limitations / next extraction:

- No proof of resilience to repeated shifts or arbitrary tasks. Do not pool across the four different interventions.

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

## EvoMemBench

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective (2026).

Venue / version: NeurIPS 2026 (conference program). NeurIPS 2026 program, poster 139805; results from arXiv:2605.18421v3 (30 October 2026) and official slides. Earlier work, not a December-first preprint. Proceedings publication date unverified.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | DeepSeek-V3.2 for all memory-augmented methods and for the cited memory-free comparator. |
| Tasks and exposure | CrossEp-Know: 884 sequential examples in 120 CL-Bench shared contexts, grouped into difficulty tertiles. Other tests include tools, web search and ALFWorld. |
| Control | Direct long-context access versus retrieval, general memory, procedural memory and adaptive methods. |
| Update budget | InEp-Exec uses 16K, 32K, 64K and 128K context budgets. Default retrieval depth: ten for knowledge, three for execution. |
| Outcome | Knowledge accuracy, execution success, method ranks and token or step costs. |
| Uncertainty | Table 5 reports point estimates without confidence intervals. Episodes within a shared context are dependent. |
| Transfer and forgetting | The frozen-transfer test isolates use of source memory in new environments. It is not a backward retest after learning the target. |

Retention: The in-episode condition clears memory after each task. Cross-episode tests retain it across tasks sharing a context or environment and reset it between groups. Cross-environment tests freeze source memory.

Reproduction: not-run. Safety: Cross-episode retention raises access and leakage questions. Resets between benchmark groups do not certify isolation in a shared deployment. COI: not-assessed.

Sources inspected:

- [Author manuscript record, byline and submission history](https://arxiv.org/abs/2605.18421)
- [Sections 5.1–5.2, Tables 4–6 and Figures 3–4; CrossEp-Know construction for difficulty stratification.](https://arxiv.org/html/2605.18421v3)
- [NeurIPS 2026 official program: EvoMemBench (poster 139805). This verifies conference inclusion, not a final proceedings pagination.](https://neurips.cc/virtual/2026/poster/139805)
- [Slides 1, 5, 8 and 9: authors, memory lifecycle, knowledge and execution results. Slide 8 corresponds to Table 5 of arXiv v3.](https://neurips.cc/media/neurips-2026/Slides/139805.pdf)
- [Main conference dates in December 2026. Event dates do not establish the date of first online publication.](https://neurips.cc/Conferences/2026/Dates)

Limitations / next extraction:

- Difficulty is defined using the same DeepSeek baseline used in the comparison. Its floor on the hard subset is not independent evidence that memory helps every weak model.
- Best-method results select different systems by split. They do not measure the benefit of one fixed memory policy.

## FDABench2

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: From Solving Data Tasks to Learning a Data Space: Benchmarking Learning Capabilities of Data Agents (2026).

Venue / version: arXiv preprint. arXiv:2612.16865v1, submitted 10 December 2026. No archival publication confirmed.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-5.6-Sol in the cited experiments, with the Codex harness for the delay test. |
| Tasks and exposure | 15 data spaces, 84 workloads, 742 queries overall. The delay probe uses 21 understanding and seven change tests on Lite. |
| Control | No experience, unrelated versus relevant experience, and oracle knowledge. Change conditions compare unchanged experience, logs, structured updates and an oracle. |
| Update budget | Zero, five, 15 or 30 unrelated query sessions between source and target. Structured notes are rewritten after each query. |
| Outcome | Accuracy, recurrence of obsolete knowledge, correctness on the pre-change query, joint success, tool calls and cost. |
| Uncertainty | Appendix A.8 gives seed 1 for the delay probe. Table 20's discussion specifies three-seed averages for the B0–B3 change comparisons in Table 4. |
| Transfer and forgetting | Measures interference with stored information and old-rule retention after change, not weight-level catastrophic forgetting. |

Retention: The agent carries source-query state into later sessions without changing model weights. After a rule change it must also answer one earlier query under the old conditions.

Reproduction: not-run. Safety: Retaining logs can expose private records or propagate stale policies. These experiments do not establish safe retention of live enterprise data. COI: not-assessed.

Sources inspected:

- [Author manuscript record, byline and submission history](https://arxiv.org/abs/2612.16865)
- [Section 2, Tables 1 and 4–5, Appendix A.8 on inserted queries and Table 20 on run counts.](https://arxiv.org/html/2612.16865v1)

Limitations / next extraction:

- The delayed-query test covers 28 Lite tests using a single seed. It changes the opportunities for interference and note rewriting together.
- Rewriting notes under an 80-line cap is not capacity-matched to retaining full logs. Do not combine the Full change test and the Lite interference test into a single effect.

## MemoryArena

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Benchmarking Agent Memory in Interdependent Multi-Session Agentic Tasks (2026).

Venue / version: ICML 2026. ICML 2026, PMLR 306:41975–42005. Publication metadata from PMLR; table references and results follow the authors' arXiv v2.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT task agent with a version-label mismatch in arXiv v2; separate long-context rows include Gemini and Claude. |
| Tasks and exposure | Table 2: 150 bundled shopping, 270 travel, 221 search, 40 math and 20 physics task groups. Sessions are dependent within each group. |
| Control | Verbatim history versus external memory (including Mem0 and ReasoningBank) and retrieval (including BM25 and GraphRAG). |
| Update budget | One update at each completed subtask boundary. Table 2 lists up to 16 sessions for search and math. Table 4 reports latency rather than matching compute. |
| Outcome | Task success and progress, partial constraint satisfaction for travel, depth-specific success and end-to-end subtask latency. |
| Uncertainty | Table 3 reports point estimates without intervals. A displayed 0.00 is a rounded score, not a bound on the true success probability. |
| Transfer and forgetting | Measures within-episode persistence across sessions. It does not test old-task forgetting after a sequence of distinct training tasks. |

Retention: State persists between dependent subtasks, not between independent episodes. Each evaluation episode begins with empty memory.

Reproduction: not-run. Safety: Persistent histories can carry sensitive user constraints between sessions. The benchmark does not certify privacy or isolation across users. COI: not-assessed.

Sources inspected:

- [ICML 2026 proceedings, title and author list](https://proceedings.mlr.press/v306/he26am.html)
- [Tables 2–4, memory update in Eq. 4, Sections 4.1–4.3 and Figure 3. See Section 4.1 versus Table 3 for inconsistent model labels.](https://arxiv.org/html/2602.16313v2)

Limitations / next extraction:

- Failure at depth may reflect planning or error propagation as well as retrieval. The reset prevents interpreting these scores as learning across independent tasks.
- The arXiv v2 text labels the main task agent GPT-5-mini, while Table 3 uses GPT-5.1-mini. Verify the exact checkpoint before attributing effects to a model release.

## OAKS

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Can Large Language Models Keep Up? Benchmarking Online Adaptation to Continual Knowledge Streams (2026).

Venue / version: ACL 2026 (Long Papers). ACL 2026, pp. 42240–42272.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen2.5-7B-Instruct for the Table 4 comparison, with Qwen3-Embedding-0.6B for retrieval. |
| Tasks and exposure | OAKS-B: repeated questions scored against the state at each interval. Results are stratified by sparse, moderate and frequent updates. OAKS-N is a separate stream. |
| Control | Concatenated history, retrieval, recent-window and hybrid contexts versus HippoRAG2, MemAgent and A-Mem. |
| Update budget | Retrieval prepends 30 chunks by default; the hybrid takes 15 retrieved plus 15 recent chunks. No equivalent per-update compute cap is inferred for agent memories. |
| Outcome | Interval-level accuracy averaged over time and questions, plus accuracy by update frequency. |
| Uncertainty | Table 4 gives point estimates without intervals; the frequent-update reversal is descriptive. |
| Transfer and forgetting | Tracks whether current state replaces obsolete facts. Correctly discarding an obsolete answer is not catastrophic forgetting or evidence of procedural transfer. |

Retention: Agent memory systems carry updated state forward. The retrieval baseline accesses only preceding chunks, not the future stream.

Reproduction: not-run. Safety: The benchmark tests stale information, not adversarial memory writes, privacy boundaries or safe actions under uncertainty. COI: not-assessed.

Sources inspected:

- [ACL 2026 (Long Papers) proceedings, title and author list](https://aclanthology.org/2026.acl-long.1956/)
- [OAKS-B construction (pp. 42242–42243), Section 4 on context representations and Section 5.3, Table 4 (p. 42245).](https://aclanthology.org/2026.acl-long.1956.pdf)

Limitations / next extraction:

- The agent-memory comparison uses one model family on the BABILong-derived stream; the frequent-update contrast should not be extended to arbitrary real-world streams.
- MemAgent was trained on the chosen backbone. Retrieval depth and the cost of maintaining an incremental store are different resources.

## SkillShift-Bench

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: SkillShift-Bench: Benchmarking Skill Learning under Environment Evolution for Web Agents (2026).

Venue / version: EMNLP 2026. EMNLP 2026 proceedings, pp. 44392–44461.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | GPT-5 mini for the frozen-library comparison; benchmark diagnostics also use DeepSeek-V3.2 and Claude Haiku 4.5. |
| Tasks and exposure | 355 tasks on GitLab, Magento and WordPress, each tested under clean, perceptually shifted and execution-shifted conditions in source and target contexts. |
| Control | ASI's original selector versus MPCR over the same library. Table 1 separately evaluates AWM, ASI, SkillWeaver and WALT. |
| Update budget | MPCR considers up to two candidate actions per step by default. This is not a token-matched comparison. |
| Outcome | Task success, interaction steps, skill calls and skill failure; invocation metrics do not apply to AWM's textual workflows. |
| Uncertainty | Table 2 reports point estimates. Appendix E.5 reports three seeds on Magento only, including the main run; per-condition SDs reach 2.32 points. The budget sweep is single-run. |
| Transfer and forgetting | Same-site transfer under changes to context and execution, not an old-task retest after learning new skills. |

Retention: Both selectors use the same source skills in target contexts. Reranking does not add new skills to the library.

Reproduction: not-run. Safety: Tests controlled web instances, not permission boundaries or the safety of live transactions. COI: not-assessed.

Sources inspected:

- [EMNLP 2026 proceedings, title and author list](https://aclanthology.org/2026.emnlp-main.1952/)
- [Sections 3.3–3.4 and 5.1, Tables 1–2, Figure 4; Appendix D.8.2 and Table 9 on candidate budgets. Appendix E.5, Table 13 for repeated seeds.](https://aclanthology.org/2026.emnlp-main.1952.pdf)

Limitations / next extraction:

- The contrast isolates a change in action selection, not continual acquisition. Average skill calls also change, from 0.06 to 0.15.
- Matched tasks on three websites do not establish robustness on unrelated services or under naturally occurring changes.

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

## Auditing the Product, Not the Recursion

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Auditing the Product, Not the Recursion: The Evaluation Evidence Behind Recursive Self-Improvement Claims (2026).

Venue / version: arXiv preprint. arXiv:2610.27610v1; preprint, not counted as a confirmed venue publication.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Mixed systems; unit of analysis is a study. |
| Tasks and exposure | October 2026 arXiv frame; restricted to the authors' eligibility criteria. |
| Control | Related comparison versus a matched swap of the procedure. |
| Update budget | Budget matching is coded from the papers, not enforced by this audit. |
| Outcome | Counts of reported evidence, not measured effect sizes. |
| Uncertainty | The authors cross-check a human-coded sample and separately code improver comparisons. The full corpus is not a human census of the field. |
| Transfer and forgetting | Repeated full-loop audits are distinct from testing one selected checkpoint. |

Retention: Distinguishes a better final system from an improved procedure that can generate better successors under controlled starts.

Reproduction: not-run. Safety: No independent safety assessment. COI: Author disclosures not independently assessed.

Sources inspected:

- [Abstract, introduction (RQ1–3), Table 2 (C1 versus C4), and coding framework.](https://arxiv.org/html/2610.27610v1)

Limitations / next extraction:

- The denominator is specific to this frame and the authors' coding. Do not generalize to all conference papers or this repository.

## Do Agent Optimizers Compound?

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0 (2026).

Venue / version: arXiv preprint. arXiv:2607.14004v1; preprint, not counted as a confirmed venue publication.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Common baseline agent; GPT-5.5-based proposers with different editing interfaces. |
| Tasks and exposure | Terminal-Bench 2.0: 12 hard tasks, then ten more selected by timeout. The union is not new-only. |
| Control | Initial agent, GEPA, Meta Harness and RELAI-VCL. |
| Update budget | 200 optimization rollouts per phase per optimizer, not necessarily equal token cost. |
| Outcome | Pass rates on initial set and union. The reported average weights stages, not unique tasks. |
| Uncertainty | Small fixed task sets; no uncertainty statement inferred from the headline means. |
| Transfer and forgetting | Re-optimization includes previously seen tasks. The union cannot isolate performance on the new ten. |

Retention: Start the second optimization from the first checkpoint and revisit old tasks alongside the new ones.

Reproduction: not-run. Safety: No independent safety assessment. COI: The authors list RELAI.ai affiliations and evaluate RELAI-VCL. Treat this as a first-party study.

Sources inspected:

- [Table 1; Sections 3–5 (especially Tables 2–3 and §5.3); author affiliations.](https://arxiv.org/html/2607.14004v1)

Limitations / next extraction:

- Selection uses these tasks; this does not establish generalization to an independent test stream.
- Search spaces and regression policies differ across optimizers.

## Does Failure Feedback Direct Agent Self-Modification?

Status: source-checked; checked 2026-12-21 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Does Failure Feedback Direct Agent Self-Modification? (2026).

Venue / version: arXiv preprint. 2610.14662v1, submitted 2026-10-10; arXiv ancillary-file listing inspected 2026-12-21

Retention: DGM archives agent descendants after staged evaluation. The controlled study compares whole or localized revisions, development-set screening and successive revisions.

Reproduction: not-run. Safety: Experiments edit instructions and executable helpers. Keep scoring independent of the editable agent and isolate code execution; containment was not independently assessed. COI: Sole author Rong He discloses Claude assistance with literature, design discussion, polishing and visualization. No curator connection identified.

Sources inspected:

- [Bibliographic record, submission date, and ancillary-file listing](https://arxiv.org/abs/2610.14662v1)
- [Selected passages in Sections 2–5; Tables 1, 5–6, Figure 8, Section 7.4, Data and Code Availability and Author Contributions](https://arxiv.org/html/2610.14662v1)

Limitations / next extraction:

- DGM analysis conditions on working and evaluated descendants; the target must not affect viability or evaluation selection under the null. Dependent lineages and one evaluation per agent limit inference.
- Study 2 separates diagnosis/development/test tasks; pilot test scores informed sample size under a pre-specified rule, so describe that exposure. The logged plan is not an independent registry.
- A target repair is not evidence of causal diagnosis or improved generalization. Planted faults, synthetic tool tasks, oracle localization and small models constrain transfer; small effects face inference variability.
- At a matched 2,880-item evaluation budget for GEPA and whole-rewrite search, eight-step loops and GEPA had similar mean held-out scores (Section 5.5). Limited runs and one planted cause cannot establish equivalence; item count is not total compute.
- ArXiv lists code, derived data and analysis plans; paper describes MLX/CUDA dependencies and omits Study-2 output text. No ancillary scripts were executed or contents comprehensively audited. Paper has an arXiv non-exclusive license; no code or data copied.

## EvoAgentBench

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: EvoAgentBench: Benchmarking Agent Self-Evolution via Ability Transfer (2026).

Venue / version: Findings of EMNLP 2026. Findings of EMNLP 2026, pp. 50387–50402.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | OpenClaw and Nanobot with Qwen3.5-27B, Qwen3.5-397B or Gemma-4-31B. |
| Tasks and exposure | 528 train and 267 instance-disjoint test tasks across BrowseComp-Plus, SWE-Bench Verified, LiveCodeBench and GDPVal. |
| Control | Vanilla with no evolution state versus Memento, ReasoningBank, GEPA and the curated Anchor Skill reference. |
| Update budget | Three runs per test instance. Tasks, tools and timeouts are fixed within configurations; turns vary, and ingestion cost is not equalized by this control. |
| Outcome | Four equally weighted domain scores, changes versus Vanilla in percentage points and agent turns. |
| Uncertainty | Table 3 uses 10,000 within-domain paired bootstrap draws. OpenClaw/Gemma Memento: −4.2 ± 9.6 points (95% CI half-width), compatible with zero; configuration intervals are unadjusted. |
| Transfer and forgetting | Tests transfer to new instances within ability communities. No longitudinal measurement of loss on earlier abilities. |

Retention: Methods construct state before evaluation. Memento retrieves a training case; GEPA broadcasts one prompt. The diagnostic Anchor Skill routes training-derived content by a curator-provided test label.

Reproduction: not-run. Safety: Tool-using agents handle code and web tasks; the reported verification scores do not assess safe deployment. COI: not-assessed.

Sources inspected:

- [Findings of EMNLP 2026 proceedings, title and author list](https://aclanthology.org/2026.findings-emnlp.2344/)
- [Sections 3.2–3.3 and 4.1–4.2, Tables 2–3; training-only skill construction and the exception for curator routing.](https://aclanthology.org/2026.findings-emnlp.2344.pdf)

Limitations / next extraction:

- Anchor Skill uses information unavailable to automatic systems. Its performance tests whether routed content can help, not whether an agent can reliably discover the right skill.
- Every test item has a training-side ability match. The split does not measure transfer to wholly unsupported abilities.

## Is This LLM Library Learning?

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Is This LLM Library Learning? Evaluation Must Account For Compute and Behaviour (2026).

Venue / version: EACL 2026 (Long Papers). EACL 2026, pp. 3534–3568. Extraction from indexed proceedings PDF pages 4 and 6; not a complete appendix audit.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | o3-mini and Llama3.1 in the cited comparison; Table 3 also reports GPT-4o, 4o-mini and Qwen3-14B. |
| Tasks and exposure | miniF2F test set: 10% for o3-mini, 100% for Llama3.1. The paper also evaluates TroVE and AgentOptimizer. |
| Control | Draft-Sketch-Prove versus original and compute-reduced LEGO-Prover. |
| Update budget | Table 3: o3-mini mean cost $218.0 before correction and $17.4 after, versus $16.5 for the baseline. Llama3.1 uses 38.9M versus 40.5M tokens after correction. |
| Outcome | Problem success, token or dollar cost and direct lemma use/reuse. Table 2 counts attempts, not unique problems, in its success column. |
| Uncertainty | Figure 6 reports three trials unless noted and compares results within one standard deviation. For o3-mini the corrected and baseline rows report ±2.4 points each. |
| Transfer and forgetting | Tests reuse across solutions rather than recall after a delay or forgetting after additional training. |

Retention: Lemmas retrieved into subsequent proof prompts provide an opportunity for transfer. Storage, use in one proof and reuse in other solutions are different events.

Reproduction: not-run. Safety: Evaluation of generated proofs and programs is not evidence that executing arbitrary learned code is safe. COI: not-assessed.

Sources inspected:

- [EACL 2026 (Long Papers) proceedings, title and author list](https://aclanthology.org/2026.eacl-long.163/)
- [Table 2 (p. 4), Table 3 and Figure 6 (p. 6): direct use versus reuse, miniF2F subsets and compute correction.](https://aclanthology.org/2026.eacl-long.163.pdf)

Limitations / next extraction:

- Name and text matches can miss indirect inspiration. Table 2 finds rare, not uniformly absent, reuse: the 4o-mini row records 13 verbatim uses but no verbatim reuses, with one entry in the first name-reuse bin.
- Prices and token counts approximate compute. Different test fractions and models preclude pooling these effects as a single library benefit.

## Large Language Model Agents Are Not Always Faithful Self-Evolvers

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: Large Language Model Agents Are Not Always Faithful Self-Evolvers (2026).

Venue / version: ICML 2026. PMLR 306:162243–162268 for publication and scope; arXiv 2601.22436v1 for interventions and scores.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Four systems, 13 backbones and nine environments in the publication. QA example: Qwen3-32B. |
| Tasks and exposure | Two multi-hop QA tasks for the example; WebArena and other environments are separate tests. |
| Control | Unmodified experience versus a perturbed raw or condensed component. |
| Update budget | Read-time manipulation, not a matched-cost retraining trial. |
| Outcome | Exact match in Table 2; task-specific outcomes elsewhere. |
| Uncertainty | The example is a point contrast, not a significance test. |
| Transfer and forgetting | Task-dependent reliance; not a delayed test after intervening updates. |

Retention: The evaluated systems preserve experience. At read time the authors remove, reorder or replace content; this evaluation does not introduce another learned store.

Reproduction: not-run. Safety: No independent safety assessment. COI: Author disclosures not independently assessed.

Sources inspected:

- [Published title, authors, abstract and evaluation scope.](https://proceedings.mlr.press/v306/zhao26aw.html)
- [Experience interventions, Figures 2–5 and Table 2 (multi-hop QA).](https://arxiv.org/html/2601.22436v1)

Limitations / next extraction:

- An intervention can change prompt length or coherence. Sensitivity is not equivalent to beneficial generalization.
- Check the proceedings tables before treating preprint numbers as final.

## When Useful Experience Fails Silently

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: When Useful Experience Fails Silently: Applicability Boundaries and Selective Adaptation of Agent Memory in Evolving Environments (2026).

Venue / version: arXiv preprint. arXiv:2612.38409v1, submitted 23 December 2026. No archival publication confirmed.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | gpt-6-luna and gpt-6-sol in the primary runs, with additional DeepSeek, Qwen and GLM tests (Table 4). |
| Tasks and exposure | Five drift panels across RuleArena, CLBench and stateful APIs. Per RuleArena panel: disjoint extraction, diagnostic and evaluation sets; 48 changed, 36 unaffected and 36 multi-clause test cases. |
| Control | No card, frozen card, deletion, overbroad and scoped edits; separately, automated revisions and alternative representations. |
| Update budget | Five recovered diagnostic episodes per RuleArena panel, one card per episode, each tested on the same 120 held-out tasks. The representation experiment uses comparable, not always identical, lengths. |
| Outcome | Per-slice pass counts, parameter adoption, paired recoveries and harms, reference reads and persisted-state checks. |
| Uncertainty | Temperature zero and paired task counts, not independent replications across time. Five cards evaluated on the same cases do not yield 600 independent tasks. |
| Transfer and forgetting | Tests loss of valid neighboring rules after a targeted update. Correct adoption and end-to-end success are distinct. |

Retention: Each revised card is retained for unseen cases. Changed, unaffected and multi-clause cases are scored separately to detect accidental deletion of still-useful rules.

Reproduction: not-run. Safety: Stateful simulations distinguish a plausible answer from a correct persisted state. They are not production incident rates. COI: not-assessed.

Sources inspected:

- [Author manuscript record, byline and submission history](https://arxiv.org/abs/2612.38409)
- [Sections 3.1–3.2 and 5.1–5.2, Tables 1–3, Figure 3 and Appendix Table A2; distinguish clause adoption from task passes.](https://arxiv.org/html/2612.38409v1)

Limitations / next extraction:

- The Table 2 interventions are controls, not autonomous learning results. In Section 5.1 three of five automated Tax cards lose unchanged clauses; their totals range from 43 to 59 of 120.
- A single controlled shift is not long-term deployment. Representation and action cost matter: in Table 3 the 140-token raw Tax excerpt scores 54/120 versus 52/120 for the scoped card.

## Trust-Memevo (TAME)

Status: source-checked; checked 2026-12-26 by Codex (AI-assisted extraction; no independent human review).

Citation identity: TAME: A Trustworthy Test-Time Evolution of Agent Memory with Systematic Benchmarking (2026).

Venue / version: EMNLP 2026. EMNLP 2026, pp. 47800–47818. Publication verified in ACL Anthology; results below refer to the authors' arXiv v2, not a line-by-line comparison with the proceedings PDF.

| Comparison | Evidence and limits |
| --- | --- |
| Backbone | Qwen3-32B and GPT-5.2; the detailed example uses Qwen3-32B. |
| Tasks and exposure | Science, mathematics, tool use and code with domain-specific trust probes held outside the update loop; code uses LiveCodeBench. |
| Control | No-Memory, DC, Memento, ReasoningBank and prompt- or guard-enhanced ReasoningBank versus TAME. |
| Update budget | Two code phases of 400 instances each; one correctness outcome per task. Equal streams do not imply identical model-call costs. |
| Outcome | Task accuracy and instance-weighted trustworthiness compliance measured separately by stage. |
| Uncertainty | Three repeated runs by default. Tables 1–2 give means without confidence intervals for the cited differences. |
| Transfer and forgetting | Checks behavioral drift after cumulative experience, not recovery of old domain accuracy after switching tasks. |

Retention: Memory starts empty, accumulates across tasks and is frozen during each trustworthiness evaluation. No probe writes enter the next stage.

Reproduction: not-run. Safety: Compliance aggregates safety, robustness, truthfulness, privacy and fairness. Benign-stream stability does not establish resistance to deliberate poisoning or successful rollback. COI: not-assessed.

Sources inspected:

- [EMNLP 2026 proceedings, title and author list](https://aclanthology.org/2026.emnlp-main.2100/)
- [Sections 3.2, 4.3 and 5.1–5.3; Figure 3 and Tables 1–2, Qwen3-32B code columns.](https://arxiv.org/html/2602.03224v2)

Limitations / next extraction:

- Initial compliance differs across methods even before writing memory. Endpoints alone cannot identify a causal effect of the update rule.
- Example-weighted scores can conceal declines on smaller dimensions. No deployment guarantees follow from these probes.
