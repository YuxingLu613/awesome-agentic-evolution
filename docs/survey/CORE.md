# Self-evolution across studies

[Synthesis](SYNTHESIS.md) · [Protocol](PROTOCOL.md#full-text-contrasts) · [Source data](core.json) · [Inventory](catalog.md)

**133 papers**: 111 methods and building blocks, 22 evaluation and analysis papers. Each entry follows one experimental question through the paper. Compare numbers within entries and mechanisms across them.

Results are author-reported. The unit of review here is a specific contrast, checked against the full text with AI assistance. Page numbers count from the start of the PDF. The source data record the PDF, digest, available version, date and extractor. [Full evidence cards](EVIDENCE.md) track separate review and reproduction decisions.

- [Parameters](#parameters) (13)
- [Memory](#memory) (24)
- [Knowledge](#knowledge) (10)
- [Skills](#skills) (23)
- [Tools](#tools) (9)
- [Topology](#topology) (18)
- [Co-evolution](#co-evolution) (14)
- [Longitudinal and adaptation evaluation](#longitudinal-and-adaptation-evaluation) (14)
- [Reliability and evaluation controls](#reliability-and-evaluation-controls) (8)

## Parameters

### [ARISE-RL: Reward-Gated Self-Evolution](https://arxiv.org/abs/2609.01058)

A generator follows solver difficulty, and a solver learns against tool-grounded rubrics. Both policies distill memory-assisted trajectories when their group reward exceeds unaided rollouts.

**Comparison.** On VitaBench, Qwen3.5-9B reached a four-domain mean pass rate of 0.417 with ARISE-RL versus 0.371 without reward gating, averaging four runs.

Temporary memory can teach both sides of a curriculum. Comparing gated and ungated distillation separates the selection rule from access to examples.

*PDF: §§3.1–3.2, pp. 4–6; Tables 2–3, p. 8 · arXiv:2609.01058v1*

### [Benchmark-as-Teacher](https://arxiv.org/abs/2608.16211)

Stage scores steer the next mixture of practice states. BiCuRL applies GRPO to continuations, evaluates each candidate and starts the next round from the retained checkpoint.

**Comparison.** On AutoMedBench-Lite, Qwen3.5-9B scored 53.4 Overall points with BiCuRL versus 31.9 with final-reward GRPO, averaging seven track means.

Stage feedback doubles as curriculum design. A separate untouched evaluation would measure how much of this controller-guided progress travels beyond the selection set.

*PDF: §2.2, pp. 4–5; Table 2, p. 7; §5.2, p. 10 · arXiv:2608.16211v1*

### [CAFE: Self-Improving Search Agents Need Co-Evolving Feedback](https://arxiv.org/abs/2608.24794)

One model learns to request and use feedback online. Preference pairs from successful and unsuccessful rollouts update its critic offline, reshaping subsequent agent training.

**Comparison.** Across seven QA datasets, Qwen2.5-7B-Instruct averaged 52.5% exact match with rollout-derived DPO versus 51.2% with rollout-derived SFT, holding both online components and five iterations fixed.

Comparing two critic updates under the same agent schedule makes the feedback policy itself a measurable target of evolution.

*PDF: §§2.2–2.3, pp. 4–5; setup, p. 6; Table 3, p. 7 · arXiv:2608.24794v2*

### [DeepSearch-World](https://aclanthology.org/2026.emnlp-main.1117/)

The current policy generates search trajectories in a virtual environment. Verified successes become ReAct demonstrations for subsequent checkpoints before real-tool reinforcement learning.

**Comparison.** For DeepSearch-World-9B, adding real-tool GRPO raised the three-run mean Search-QA score from 53.2% to 58.2%, but moved simulated DeepSearch-Val from 31.6% to 31.9%.

Real tools expose a transfer gap hidden in simulation. The main text reports 11 evolution rounds; Appendix B.3 specifies 15.

*PDF: §3.3, pp. 4–5; training, pp. 6–7; Table 3b, p. 9; Appendix B.3, p. 15* · [Open question](REVIEW_QUEUE.md)

### [EvolveR](https://proceedings.mlr.press/v306/wu26bf.html)

EvolveR distills trajectories into principles, scores their use by past outcomes and prunes weak entries. GRPO updates the policy that retrieves and applies them.

**Comparison.** Across seven QA benchmarks, Qwen2.5-3B averaged 0.382 exact match with the full loop versus 0.340 with distillation and RL but no retrieval, and 0.357 with retrieval but no RL.

Knowing how to consult a principle and having the principle available contribute separately. The ablations expose both routes within one system.

*PDF: §§3.2–3.3, pp. 4–6; Table 1, p. 7; Table 4, p. 9*

### [FlowBalance](https://arxiv.org/abs/2609.03241)

FlowBalance scores policy rollouts again with privileged training context. A verifier determines whether hindsight guidance should reinforce or discourage a trajectory when updating the policy.

**Comparison.** At step 180 on HMMT25, Qwen3-4B achieved 32.00% mean pass@1 with FlowBalance versus 26.67% with GRPO and 30.67% with FlowRL across five seeds.

The deployment policy sees only the problem. This reasoning experiment shows how training-time guidance can outlast its source, upstream of interactive agent evaluation.

*PDF: §2.2, p. 5; §§3.1–3.3, p. 6; setup, p. 9; Table 1, p. 10 · arXiv:2609.03241v1*

### [GenRubric](https://arxiv.org/abs/2608.29856)

GenRubric uses independent rubrics to score the responses each rubric induces. Agreement across rubrics and criterion-level discrimination guide reinforcement learning of a reusable rubric generator.

**Comparison.** Across 700 expert-rubric queries, Qwen3-8B-Base reached 0.452 mean Spearman rank correlation after supervised training plus RL versus 0.324 after supervised training alone and 0.281 with direct RL.

The feedback instrument can evolve independently of the actor. Expert ranking agreement measures the instrument; downstream policy improvement remains a separate experiment.

*PDF: Figure 1 and reward design, pp. 3–4; evaluation, p. 5; Table 2, p. 6 · arXiv:2608.29856v1*

### [Latch](https://arxiv.org/abs/2612.33056)

Paired future verifier returns train an update-versus-wait predictor. When updating wins, a deeper latent path teaches the shallow path; otherwise the adapter persists unchanged.

**Comparison.** On MuSiQue with Llama 3.1 8B, LATCH reached 32.5% exact match against 29.4% for ALWAYS and 23.9% for PERIODIC updates.

Waiting becomes a learned action: delayed gains can justify skipping a locally attractive update. The predictor optimizes a finite horizon.

*PDF: §§4.3–4.4, pp. 5–6; Table 1, p. 7 · arXiv:2612.33056v1*

### [PCPO: Population-Curated Policy Optimization](https://arxiv.org/abs/2609.38757)

A persistent program archive ranks candidates by execution reward and structural diversity relative to current proposals. PCPO combines elite replay with fresh GRPO updates to the generator.

**Comparison.** On the adaptec2 chip placement case, Qwen3-8B with PCPO reduced best-of-16 half-perimeter wirelength to 78.83 million units versus 80.11 million for GRPO.

A diverse archive gives the policy alternatives when current samples converge. Best-of-16 measures search quality at a fixed proposal budget.

*PDF: §§5.1–5.2, pp. 6–7; Table 1, p. 8 · arXiv:2609.38757v1*

### [RecurSE: Bounded Recursive Self-Evaluation for LLM Rubric Judges](https://arxiv.org/abs/2608.24231)

A synchronized checker scores the judge’s reasoning against meta-rubrics. Sequence-level updates change the shared policy, which supplies the checker snapshot for the next round.

**Comparison.** On SV-FULL, Qwen3.5-9B rule accuracy rose from 92.1% at base to 95.3% at the designated Best checkpoint, then fell to 89.7% at Final.

The endpoint improves on SV-HARD while losing ground on SV-FULL. A co-evolving evaluator needs a stopping rule that tracks breadth as well as difficulty.

*PDF: §§3.1–3.3, pp. 4–5; Table 2, p. 7 · arXiv:2608.24231v1*

### [Self-Rewarding Language Models](https://proceedings.mlr.press/v235/yuan24d.html)

The model judges multiple responses to new instructions. Its preferred and rejected answers form pairs for DPO, and the updated model judges the next round.

**Comparison.** On AlpacaEval 2.0, GPT-4 judged Llama 2 70B’s win rate against GPT-4 Turbo at 9.94% for M1, 15.38% for M2 and 20.44% for M3.

An external judge follows the trajectory of a self-rewarding model. Preference gains and task correctness answer different questions.

*PDF: §§2.2–2.3, p. 3; setup, p. 4; Table 1, p. 5*

### [STaR](https://proceedings.neurips.cc/paper_files/paper/2022/hash/639a9a172c044fbb64175b5fad42e9a5-Abstract-Conference.html)

STaR keeps rationales ending in correct answers, retries failures with an answer hint and fine-tunes on successful explanations. The updated model generates the next rationale pool.

**Comparison.** On GSM8K, GPT-J test accuracy reached 10.7% with rationalization versus 10.1% without it and 5.8% for direct fine-tuning.

Hints recover training cases the model cannot yet solve unaided. The rationalization variant also changes training coverage from 25.0% to 30.3%.

*PDF: §§3.1–3.2, pp. 3–4; Table 2, p. 8*

### [WebWorld](https://aclanthology.org/2026.emnlp-main.612/)

Browser replay checks each proposed repair against an interaction contract and prior behavior. Certified edits accumulate into trajectories that train the next web-generation model.

**Comparison.** In the equal-size WebWorld-9B ablation, the full certificate raised HTMLBench score from 44.9 to 49.3 points and test-case pass rate from 31.0% to 40.6% versus No certificate.

Holding the training budget fixed reveals how verification changes the quality of inherited demonstrations. Each training cell uses one seed.

*PDF: §§2.3–2.5, pp. 3–4; Table 1, p. 5; Table 3, p. 6*

## Memory

### [A-Mem](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html)

A-Mem links each new conversational note to related memories. The new evidence prompts revisions to neighboring notes’ context, keywords and tags, replacing those notes before later retrieval.

**Comparison.** On LoCoMo with GPT-4o-mini, adding memory evolution to link generation raised temporal F1 from 31.24 to 45.85 and multi-hop F1 from 21.35 to 27.02.

The largest contrast here concerns time: later conversations can change how an agent interprets earlier observations even when links already exist.

*PDF: §§3.2–3.3, pp. 4–5; Tables 1 and 3, pp. 6–7*

### [APEx: Distillation of Agent Procedural Experience](https://aclanthology.org/2026.emnlp-main.1105/)

APEx retains instance memories and learns a distiller that creates, refines or skips reusable skills using quality and change rewards. A planner selects experience for tool execution.

**Comparison.** With a Qwen2.5-VL-7B executor, APEx averaged 69.5% accuracy across FVQA, SimpleVQA, HotpotQA and 2Wiki versus 67.7% without memories, 66.4% without skills and 59.4% without either.

Examples and procedures can partly substitute for each other. Removing both costs much more than either isolated ablation suggests.

*PDF: §§3.1–3.2, pp. 3–4; §4.1, p. 5; Table 3, p. 8*

### [AutoMem](https://arxiv.org/abs/2608.14621)

AutoMem diagnoses failures at individual memory modules and tests proposed architecture edits. Validation outcomes promote or demote design advice in a search ledger that guides later proposals.

**Comparison.** On GAIA with Qwen3.5-122B-A10B, AutoMem reached 71.5% accuracy using 128.4k mean tokens per task versus MemoryBank at 67.8% and 200.4k tokens.

Memory design can itself evolve. On xBench the same backbone gains one accuracy point over MemoryBank but takes longer per task.

*PDF: §§4.2–4.3, pp. 7–9; Table 2, p. 10 · arXiv:2608.14621v1*

### [CHIME: Credit-Aware Hierarchical Memory Evolution](https://arxiv.org/abs/2609.02074)

CHIME attributes outcomes to planning, execution or external factors. It adjusts retrieved entries’ values and filters, merges or inserts new experience in the responsible memory banks.

**Comparison.** On BFCL-v4, frozen Qwen3.5-Flash reached 73.91% evaluation accuracy with CHIME memory from DeepSeek-V4-Flash, matching its own memory and exceeding the no-memory baseline of 70.86%.

Keeping the recipient fixed while swapping the memory donor tests portability. In the reverse direction, imported memory trails the recipient’s own experience.

*PDF: §3.2, pp. 3–4; RQ6, p. 7; Table 6, p. 8 · arXiv:2609.02074v1*

### [CrystalMem](https://arxiv.org/abs/2608.00303)

CrystalMem credits retrieved entries from query outcomes, compresses low-value entries when space shrinks and verifies reconstructed entries before restoring detail as capacity returns.

**Comparison.** Across SF, ALFWorld and SynDrift with Qwen2.5-7B, restored capability averaged 68.4 points for CrystalMem versus 60.7 for CURATOR over five seeds.

A contraction and recovery cycle measures what survives forgetting. The useful artifact may be a trace from which detail can be reconstructed.

*PDF: §§4.3–4.4, pp. 5–6; Algorithm 1, p. 7; Table 5, p. 9 · arXiv:2608.00303v1*

### [DiagEvo](https://arxiv.org/abs/2609.00768)

DiagEvo organizes diagnosed errors by skill, tracks which causes remain active and reopens mastered ones after renewed failure. These states steer self-play questions for the solver.

**Comparison.** On Qwen3-8B-Base, enabling memory-state updates raised mean accuracy from 70.1% to 72.3% across five math benchmarks and from 37.1% to 38.8% across four general reasoning benchmarks.

Here memory decides what to practice next. Reopening old mistakes turns the curriculum into a mechanism for detecting regression.

*PDF: §§2.1–2.3, pp. 3–5; Tables 1–2, pp. 6–7 · arXiv:2609.00768v2*

### [Evolve](https://arxiv.org/abs/2603.10600)

An agent reviews completed trajectories, attributes outcomes to decisions and stores subtask tips. A language model selects relevant tips to guide later attempts on unseen tasks.

**Comparison.** On AppWorld Test-Normal, GPT-4.1 with selected subtask tips reached 64.3% scenario-goal completion versus 50.0% without memory. Task-goal completion rose from 69.6% to 73.2%.

A scenario passes only when every variant succeeds. The larger scenario gain points to more consistent behavior across related tasks.

*PDF: §§3.1–3.3, pp. 4–8; §4.1, p. 9; Tables 1–2, p. 10 · arXiv:2603.10600v1*

### [EvoRec](https://arxiv.org/abs/2611.01977)

EvoRec traces user feedback to recommendation errors, verifies personalized repairs by replay and consolidates recurring verified strategies into a shared reflection tree.

**Comparison.** Among 5,216 Kuaishou users receiving memory, Qwen3-4B decision agents with a Qwen3-32B reflector reached 27.42% next-day Hit@50 versus 26.57% without tree evolution and 25.61% with flat reflection.

Personalization and shared learning act at different scales. This comparison measures users reached by memory, 18.5% of the proprietary evaluation cohort.

*PDF: §3.3, pp. 4–5; setup, pp. 6–7; Table 5, p. 8 · arXiv:2611.01977v1*

### [ExpeL](https://arxiv.org/abs/2308.10144)

ExpeL compares successful and failed trajectories to extract reusable insights. It stores successful examples separately and adapts the insights with demonstrations from the target task.

**Comparison.** On FEVER with GPT-3.5-Turbo, ExpeL achieved 70% success when GPT-4 adapted HotpotQA insights using target demonstrations, 65% when adaptation omitted them and 63% for ReAct.

Both transfer agents used fixed demonstrations during execution. Showing them to the editor also helped tailor source lessons to the target task.

*PDF: §§4.2–4.4, pp. 4–5; §§5.1 and 5.4, pp. 7–8; Table 1, p. 9 · arXiv:2308.10144v3*

### [In-Context Abstraction Learning (ICAL)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/8ac50fd0a4eeeb1f077b17bb7c5353c3-Abstract-Conference.html)

ICAL abstracts demonstrations into programs with explanatory annotations. After execution failures, human feedback guides revisions; the agent retries and stores successful examples for future tasks.

**Comparison.** On unseen TEACh validation tasks with ground-truth perception, GPT-3.5-Turbo-1106 reached 35.1% success with ICAL versus 29.9% without human feedback and 29.4% without abstraction.

A small amount of human guidance can improve what later agents inherit. With estimated perception, the same pipeline reaches 10.5% success.

*PDF: §§3.2–3.3, pp. 5–6; Table 1, p. 8*

### [KOPE: Experience-Driven Workflow and Experience Graph Memory](https://arxiv.org/abs/2608.25570)

KOPE records each optimization decision alongside compilation, correctness and timing outcomes. A graph links successor cases so subsequent proposals can retrieve both useful changes and failed alternatives.

**Comparison.** On CANN Bench with GLM-5.2 and fixed target kernels, enabling Experience Graph Memory increased the pass rate from 55.2% (585/1,060) to 84.6% (897/1,060).

Coverage and acceleration have different denominators. Pass rate covers every case, while paired timing comparisons cover only 412 cases.

*PDF: Experience Graph Memory, p. 3; ablation settings, p. 5; Table 3, p. 7 · arXiv:2608.25570v1*

### [LifeMem](https://aclanthology.org/2026.emnlp-main.1024/)

LifeMem groups interaction traces by workflow and distills a skill for each cluster. A later task can draw on examples from the same environment and procedures learned across environments.

**Comparison.** With GPT-4o-mini, mean final performance was 28.84 without memory, 42.84 with trajectories alone, 37.61 with GPT-4.1 skills alone and 44.13 with both. On FEVER after HotpotQA, skills alone scored 0.47 versus 0.49 with both and 0.40 without memory.

Examples carried much of the benefit on the original task stream. When the task changed but the Wikipedia interface stayed familiar, the procedure alone nearly matched the full memory.

*PDF: §§4.1–4.3, pp. 3–5; §5.4, p. 6; Tables 3–4, pp. 7–8; Table 9, p. 16*

### [Living-Harness](https://arxiv.org/abs/2607.26598)

Living-Harness checks repairs derived from failed episodes against execution constraints. Accepted changes update both an episodic record of when to intervene and state-graph edges specifying what to do.

**Comparison.** On MultiWOZ-2.4 Taxi, Gemini 3 Pro reached 68.72% Pass@1 with retrieval from the frozen GPT-5.2 harness versus 30.26% without it.

Transferring an entire operating procedure lets a second backbone benefit immediately. The transferable unit combines episodes with state-conditioned actions.

*PDF: Evolution-SOP for Procedural Repair, p. 4; metrics, p. 5; Table 3 and harness transfer, pp. 6–7 · arXiv:2607.26598v2*

### [MemSkill](https://arxiv.org/abs/2602.02474)

Task rewards train a controller to select memory skills. A designer clusters hard cases and revises or expands the reusable skill bank for the next controller cycle.

**Comparison.** On LoCoMo with Llama 3.3 70B Instruct, MemSkill reached 53.82 LLM-judge points versus 47.45 with refinement alone, 46.50 with fixed primitives and 48.43 with random selection.

The gap between refinement and expansion distinguishes two forms of growth: improving an existing procedure and acquiring a new operation.

*PDF: §§3.3–3.5, pp. 4–6; setup, p. 6; Table 2, p. 8 · arXiv:2602.02474v3*

### [MetaMem](https://aclanthology.org/2026.findings-acl.270/)

A judge compares sampled answers with references. MetaMem reflects on those judgments and filters conflicting additions, deletions and revisions to persistent guidance for using factual memories.

**Comparison.** On LongMemEval, Qwen3-30B-A3B-Instruct reached 71.90% average accuracy with MetaMem versus 70.02% without intermediate self-reflection and 68.33% without evolution.

An agent can learn how to interpret evidence as well as what to store. Here that learning draws on reference answers during optimization.

*PDF: §3.2, pp. 3–5; evaluation, p. 5; Table 2, p. 7*

### [MindForge](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f82cb74b5d40004cb96d1426fc12fccf-Abstract-Conference.html)

MindForge records failed attempts and partner interactions for later retrieval. Its procedural store preserves reusable code for acquired skills as agents pursue progressively harder milestones.

**Comparison.** In Minecraft, Llama 3.1 70B MindForge reached the iron-tool milestone in two of three trials with mixed-expertise collaboration versus zero of three without collaboration.

Social learning can alter which milestones become reachable. The comparison covers the collaboration system as a whole across three trials.

*PDF: §§4.3–4.4, pp. 5–6; Table 3, p. 9*

### [R2-MAD: Remember and Reweight](https://aclanthology.org/2026.findings-emnlp.1753/)

After each training debate, agents store round states, responses and correctness labels. Subsequent debates retrieve cases by agreement patterns and use past outcomes to weight peer advice.

**Comparison.** Across MATH500, two MMLU-Pro subjects and TruthfulQA, Qwen2.5-7B-Instruct averaged 0.607 accuracy with R2-MAD versus 0.576 without retrieved examples and 0.585 without confidence weighting.

Whom to trust and which precedent to recall are separable. On Qwen3-8B the average barely changes when retrieved examples leave the prompt.

*PDF: §§4.2–4.3, pp. 4–5; split, p. 6; Table 2, p. 8*

### [Recuris](https://arxiv.org/abs/2608.24876)

Recuris localizes failed actions in structured traces and proposes targeted memory-control edits. A gate admits repairs that solve the source failure while respecting regression criteria on development tasks.

**Comparison.** On 86 held-out τ²-Retail tasks with doubao-seed-2-0-pro, Run C success moved from 54.07% at M0 to 71.51% at M2 and 63.37% at the final package.

Evaluating each generation on one untouched split reveals both compounding gains and later reversals. A local repair can survive admission yet weaken broader competence.

*PDF: §2.3, pp. 8–9; §3.1, p. 10; Table 5, p. 19; split sizes, p. 33 · arXiv:2608.24876v1*

### [Reflexion](https://proceedings.neurips.cc/paper_files/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html)

Reflexion converts evaluator outcomes and the previous trajectory into a written diagnosis. The actor retrieves these diagnoses on later attempts at the same problem.

**Comparison.** On the 50 hardest HumanEval Rust problems, GPT-4 reached 68% pass@1 with Reflexion versus 60% with test generation alone and 52% with self-reflection alone.

Execution tests give reflection a concrete target. This contrast measures memory across attempts, a different timescale from transfer to new problems.

*PDF: §3, Algorithm 1, p. 4; Table 3, p. 8*

### [ReMe](https://aclanthology.org/2026.findings-acl.829/)

ReMe records successful trajectories and promotes lessons from failures when a retry succeeds. Repeated retrieval outcomes determine which low-utility entries leave the pool.

**Comparison.** On BFCL-V3 with Qwen3-8B, adding utility-based deletion to selective addition and reflection raised Pass@4 from 64.66% to 68.00% and Avg@4 from 45.00% to 45.17%.

Pruning changed the chance of at least one success more than average performance across attempts. The two metrics reveal different benefits of forgetting.

*PDF: §3.4, p. 5; Table 3 and §4.3, p. 7*

### [RoMeRL](https://arxiv.org/abs/2608.02508)

RoMeRL keeps up to four representative trajectories per task, separating successes from failures and stable from adaptive examples. Later outcomes update the utility used for retrieval.

**Comparison.** On LifelongAgentBench OS, GPT-5.4-mini with frozen RoMeRL memory raised its validation score from 67.0 to 81.6 and reduced mean steps from 3.23 to 2.22 versus the base agent.

A compact memory can change both success and execution length on another backbone. Gains are smaller on the already strong database baseline.

*PDF: §5.1, pp. 6–8; Table 3, p. 9 · arXiv:2608.02508v3*

### [SelfMem](https://arxiv.org/abs/2607.03726)

SelfMem treats transcript reading, writing and review as actions. Workspace diagnostics guide revisions to persistent records before the agent receives the questions, without answer labels.

**Comparison.** On BEAM at 1M context, GPT-5.4-nano with SelfMem raised the fraction of questions scoring at least 0.5 from 38.30% with RAG to 52.57%, using GPT-5.4-mini as judge.

The agent learns what to preserve through inspection of the source itself. This comparison evaluates the entire writing process, including its additional model calls.

*PDF: §§3.5–3.7, p. 5; metrics, p. 6; Table 1, p. 7 · arXiv:2607.03726v1*

### [SimSkill](https://arxiv.org/abs/2609.03753)

SimSkill explores traffic simulations through repeated execution and critique. It consolidates reusable lessons from episodes into procedures and semantic pages, then freezes both stores during evaluation.

**Comparison.** On 40 held-out SUMO V1 tasks, Qwen3.7-Max solved 23 with SimSkill, 20 with procedures alone, 19 with semantic memory alone and 16 with the same framework without memory.

Here procedural and semantic gains add up exactly at the cohort level. GLM-5.2 saw no headline improvement over the plain agent.

*PDF: Figure 4 and §3.4, p. 14; protocol, p. 22; §5.3, p. 26; Figure 8, p. 27 · arXiv:2609.03753v3*

### [Tree-of-Experience](https://arxiv.org/abs/2608.09044)

Tree-of-Experience stores verified solution suffixes under canonical number states. An exact arithmetic check determines validity, letting subsequent puzzles reuse paths that reach compatible subproblems.

**Comparison.** On Game of 24 with DeepSeek-V4-Flash, adding Tree-of-Experience to Tree of Thoughts lifted accuracy from 64.9% to 85.3% while lowering mean model calls per puzzle from 51.7 to 11.0.

A reusable subproblem is a finer unit of inheritance than a solved task. Exact verification makes this form of reuse particularly attractive in deterministic domains.

*PDF: Experimental setup, p. 5; Table 2, p. 6; Game of 24 implementation, pp. 9–10 · arXiv:2608.09044v2*

## Knowledge

### [Adaptive Reflective Interactive Agent (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/)

ARIA asks experts about selected cases, converts their explanations into timestamped knowledge items and resolves conflicts with earlier entries before reuse.

**Comparison.** On 11,846 chronological TikTok Pay cases at 100 queries, GPT-4o ARIA reached 0.8333 sensitivity and 0.7423 specificity versus 0.8013 and 0.7218 for Simple Uncertainty.

With only 156 positives, the value of expert attention appears in both detection and rejection rates at a fixed query budget.

*PDF: §§4.2–4.3, pp. 4–5; Table 1, p. 6*

### [CoEvoKG](https://arxiv.org/abs/2608.01904)

CoEvoKG writes retrieved evidence from correct, path-supported solutions back to graph chains, enriching the material from which the proposer generates subsequent search tasks.

**Comparison.** Across six QA benchmarks, Qwen2.5-7B-Instruct reached 54.1% macro accuracy with verified write-back versus 53.5% with graph task generation and path/difficulty rewards alone.

Graph memory serves the next curriculum. The incremental gain measures write-back after the task generator and reward structure are already in place.

*PDF: §3.4, p. 5; Tables 1–2, pp. 6–7 · arXiv:2608.01904v1*

### [ContDa](https://aclanthology.org/2026.findings-acl.1082/)

ContDa probes new tools, uses their responses to refine descriptions and records fallback and overlap relations in documentation carried into the next toolset.

**Comparison.** Under StableToolBench mixed changes, GPT-4o-mini with ContDa averaged 17.46% success versus 15.78% with original documentation; the forgetting rate also rose from 4.97% to 5.55%.

Newly solved tasks and lost competencies can grow together. Tracking both reveals the turnover behind a higher average.

*PDF: §§4.1–4.3, pp. 4–6; Eqs. 3–5 and Table 2, pp. 7–8*

### [EvoOntology](https://arxiv.org/abs/2609.15779)

EvoOntology traces failures to content, schema or tool interfaces, patches one layer at a time and promotes ontology versions through paired validation against the parent.

**Comparison.** On DDR-Bench across four backbones, trajectory-wise scores averaged 89.5% with EvoOntology versus 78.3% when every candidate patch was accepted.

The admission rule shapes long-run performance: an early ontology regression can change the failure cases that guide later repairs.

*PDF: Figure 2 and paired validation, pp. 3–4; gate ablation, pp. 6–7, Table 5 · arXiv:2609.15779v2*

### [InterPreT](https://www.roboticsproceedings.org/rss20/p034.html)

InterPreT translates language feedback into executable predicates with GPT-4, then clusters observed transitions to learn reusable symbolic operators for planning.

**Comparison.** Across three simulated domains on the Combined test, GPT-4-based InterPreT averaged 73% success versus 68% for IM + Object + Scene + Precond and 38% for CaP.

Predicates and operators support recombination across new goals and objects. The average includes substantial variation between household domains.

*PDF: Figure 2 and operator learning, pp. 4–5; Table II, p. 8*

### [Knowledge-Centric Self-Improvement](https://arxiv.org/abs/2607.19592)

Successive agents turn execution outcomes into claims, debate their transfer across tasks and distill surviving claims into a knowledge bundle reusable by fresh agents.

**Comparison.** On 20 held-out ARC-AGI-1 problems both recipients initially failed, Haiku 4.5 averaged 28.3% solved with task-specific memos from GPT-5.4-mini’s frozen bundle versus 13.3% unaided across three seeds.

Changing both the tasks and the recipient model tests whether a useful strategy travels independently of the agent that discovered it.

*PDF: §3.1 and Figure 2, p. 4; §4.4 and Table 4, pp. 8–9 · arXiv:2607.19592v1*

### [LEGO-Prover](https://proceedings.iclr.cc/paper_files/paper/2024/hash/85dca46374dc0f27b4bb5f265b3d17f0-Abstract-Conference.html)

LEGO-Prover extracts lemmas during proof search, generalizes them or resolves requests for missing subgoals, and indexes formally verified results for later retrieval.

**Comparison.** On miniF2F validation with human informal proofs and 100 attempts, ChatGPT-based LEGO-Prover proved 55.3% versus 50.4% without the growing library and its evolver.

A prover can turn a solved subgoal into shared infrastructure. This ablation measures library construction and retrieval together.

*PDF: §§3.1–3.3, pp. 4–6; Table 2, p. 7*

### [ProofEvolve: Neuro-Symbolic Evolution for Formal Automated Theorem Proving](https://arxiv.org/abs/2608.26334)

ProofEvolve abstracts local hypotheses into reusable proof schemas, retains kernel-accepted proofs and retrieves relevant prior work when proposing solutions to later theorems.

**Comparison.** In a single-attempt retrieval ablation on 744 screened Lean Workbook theorems, Qwen3.5-397B-A17B-FP8 averaged 53.4% solved with eight relevant proofs versus 49.6% with eight random proofs and 49.5% zero-shot over three runs.

A verified library supplies trustworthy components; retrieval determines whether they fit the next problem. Random retrieval controls for example count.

*PDF: §4.3, p. 6; §5.6, pp. 10–11 · arXiv:2608.26334v1*

### [RA-CRF](https://aclanthology.org/2026.findings-emnlp.1819/)

RA-CRF retrieves repair patterns for execution errors, documents intended edits and admits repair paths into a reusable knowledge graph only after passing regression tests.

**Comparison.** On BigCodeBench Full, DeepSeek-V3 reached 59.91% Pass@1 after one repair round, matching the no-graph-updates ablation at 59.91%; round three reached 65.52%.

Equal first-round scores make later rounds the natural place to compare a growing graph against a frozen one under the same repair budget.

*PDF: §§3.4–3.5, pp. 5–6; Tables 1 and 3, pp. 7–8*

### [VISA: Agentic Self-Evolving Data Synthesis for Multimodal Instruction Following](https://arxiv.org/abs/2608.26013)

VISA retains accepted examples, verifier functions and difficulty profiles from model probes, using this memory to steer subsequent rounds of multimodal instruction synthesis.

**Comparison.** On MM-IFEval, Qwen3.5-4B fine-tuned on data generated with reflection plus memory scored 63.1 on average versus 61.2 with reflection alone.

Here the evolving agent builds a curriculum. The downstream learner inherits the benefit through its training data.

*PDF: §§3.4–3.5, pp. 3–4; Table 2, p. 6 · arXiv:2608.26013v2*

## Skills

### [Agent Workflow Memory (AWM)](https://proceedings.mlr.press/v267/wang25bx.html)

Online AWM evaluates browser trajectories, abstracts reusable sequences from successful attempts and adds those workflows to memory for subsequent navigation tasks.

**Comparison.** On the cross-template WebArena subset, GPT-4o AWM achieved 33.2% task success versus 20.5% for BrowserGym with accessibility trees and 32.1% for human-authored SteP.

Sampling one instance per template tests whether a workflow can serve a new goal on a familiar website.

*PDF: Figure 2 and §2.3, p. 3; §3.1.3 and Table 2, pp. 4–6*

### [Coalition-Aware Skill Reliability](https://arxiv.org/abs/2608.22610)

CASS evaluates a candidate skill bank by removing sampled groups of skills on a fixed probe, then keeps or rolls back the bank using paired changes in value.

**Comparison.** On LoCoMo with Llama-3.3-70B-Instruct extracting skills, the authors report 41.48 F1 versus 39.45 for their MemSkill reproduction, and 56.58% versus 54.78% by LLM judge.

Skill utility depends on neighbors. Group removal tests whether a new procedure complements the library that will actually use it.

*PDF: §4.1 and Figure 4, p. 5; Table 2, p. 6 · arXiv:2608.22610v1*

### [CoEvoSkills](https://proceedings.colm.cc/paper_files/paper/2026/hash/68bad5506f0f9eea7ae75f01ae00d5e2-Abstract-Conference.html)

CoEvoSkills alternates skill repairs with stronger surrogate tests, re-executes candidates in fresh environments and retains the best oracle-scored bundle of instructions and code.

**Comparison.** On SkillsBench, GPT-5.2 passed 65.0% with Claude Opus 4.6 skills, 29.6% without skills and 69.8% with its own evolved skills.

Switching the executor while keeping the task reveals how much of a solution another model can inherit. Novel tasks pose a separate transfer question.

*PDF: Algorithm 1, p. 5; §§4.1–4.3 and Table 3, pp. 7–9*

### [ERSkill](https://arxiv.org/abs/2608.12720)

ERSkill learns retrieval procedures and a router from execution traces, keeping promising procedures in one pool and deploying them only after validation with the router.

**Comparison.** On LoCoMo with GPT-5.4-nano, ERSkill reached 38.68 F1 versus 34.01 without skill evolution, 32.42 without routing and 35.25 without separate frontiers.

A skill can raise the best attainable score before the router learns when to invoke it. Separate pools preserve this option.

*PDF: §2.3, p. 4; Table 4, p. 7 · arXiv:2608.12720v2* · [Open question](REVIEW_QUEUE.md)

### [Evo-Harness](https://aclanthology.org/2026.emnlp-main.969/)

Evo-Harness extracts lessons from failed executions and compiles them into persistent guidance at two levels: cross-task patterns and procedures for recurring task types.

**Comparison.** With Claude Opus 4.6, Evo-Harness passed 34.02% on CL-Bench and 67.00% on SWE-bench Lite; topic-only guidance reached 33.70% and 64.33%, general-only guidance 30.28% and 66.67%.

The useful level of abstraction changes by environment: topical procedures retain most gains on CL-Bench, while general guidance travels well across software issues.

*PDF: §§3.2–3.3, pp. 4–5; Table 3, p. 7*

### [From Memory to Skills](https://aclanthology.org/2026.findings-emnlp.1637/)

MSCE weights terminal outcomes with step reflections, updates a hierarchy of memories and turns eligible policies into callable skills with triggers, verification rules and scope conditions.

**Comparison.** On EvoAgentBench mathematical reasoning, GPT-5.2 with MSCE reached 47.00% Pass@1 versus 39.00% without skill crystallization and 31.00% with flat memory.

Turning a remembered policy into a callable procedure gives the agent an explicit decision about when to act and how to check completion.

*PDF: §§4.3–4.4 and §5.1, pp. 5–6; Table 3, p. 9*

### [GRASP](https://aclanthology.org/2026.emnlp-main.452/)

GRASP proposes skill edits from grouped failures, reruns the current library on a development probe and accepts net improvements within a regression budget.

**Comparison.** On MedAgentBench, gpt-oss-120b with GRASP averaged 88.8% held-out accuracy over three seeds versus 70.8% for proposer selection and 67.2% for random selection at matched compute.

Running the same probes but withholding their scores from selection distinguishes the value of a decision rule from the cost of collecting feedback.

*PDF: §§2.2–2.3 and Eq. 1, p. 3; Table 4, p. 7*

### [Meta Context Engineering (MCE)](https://proceedings.mlr.press/v306/ye26g.html)

MCE evolves the skill used to construct context. A meta-agent recombines past designs and their evaluation histories, selecting skills by the resulting context functions’ validation performance.

**Comparison.** On offline FiNER with DeepSeek V3.1 generating answers, evolving skills yielded 75% accuracy versus 71% with a fixed skill and 73% without skill guidance.

The reusable object can be a recipe for building context. Its quality becomes measurable through the contexts that subsequent agents construct.

*PDF: Figure 1 and §3.2, p. 4; model setup, p. 5; Table 3, p. 8*

### [OpenSkill](https://aclanthology.org/2026.emnlp-main.1118/)

OpenSkill builds virtual tests from observable inputs, diagnoses failed assertions and retrieves missing knowledge to refine a skill in place before transferring the final version to an executor.

**Comparison.** On ScienceWorld, GPT-5.2 achieved 85.3% average reward with OpenSkill versus 83.1% with Skill Creator and 78.0% without skills.

Separating construction tests from target evaluation offers a practical route to building skills before a task owner can supply labels.

*PDF: §2.2, pp. 3–4; §3.3 and Table 2, p. 6*

### [PRACTICE](https://arxiv.org/abs/2608.30760)

PRACTICE contrasts successful and failed embodied trajectories to train a skill editor, then distills a teacher’s feedback on student edits into an evolving policy and skill library.

**Comparison.** On EB-ALFRED, the Qwen3-VL-32B-Instruct executor averaged 49.7% success after online distillation of the 8B editor versus 45.3% after failure-aware supervised training.

The editor and its inventory mature together: the final stage expands the library from 17 to 29 cards while changing how edits are proposed.

*PDF: §§3.3–3.4, pp. 4–5; Table 3, p. 7 · arXiv:2608.30760v1*

### [RethinkSkill](https://arxiv.org/abs/2608.02636)

RethinkSkill revises a persistent skill using successful, failed or mixed trajectories. Validation governs continuation, and only a distinct, strictly better artifact becomes the best checkpoint.

**Comparison.** On SpreadsheetBench with GPT-5.5, one call with the evolved skill reached 85.77% success versus 50.53% with the parent and 54.80% for maximum-budget oracle parallel sampling.

Spreadsheet procedures alter how the task is executed. On SearchQA the evolved skill leads oracle sampling by just 0.43 points.

*PDF: Figure 1 and Eqs. 2–3, p. 3; Figure 3 and scaling analysis, p. 7 · arXiv:2608.02636v1*

### [Retrospective Harness Optimization](https://aclanthology.org/2026.findings-emnlp.2439/)

RHO compares parallel trajectories for inconsistent outcomes and weak self-validation, then ranks proposed harnesses against the original on representative tasks and deploys the preferred version.

**Comparison.** With GPT-5.5, full diagnosis versus raw trajectories yielded held-out pass rates of 78% versus 60% on SWE-Bench Pro and 76% versus 75% on Terminal-Bench 2.

Diagnosing experience before rewriting the harness adds much more on repository tasks than on terminal tasks in these runs.

*PDF: §§4.2–4.3, pp. 4–5; Table 4, p. 7*

### [SAGE](https://aclanthology.org/2026.acl-long.69/)

SAGE trains the agent on linked tasks, rewarding it for writing a skill that a subsequent successful solution actually uses within the same scenario.

**Comparison.** On AppWorld Test Normal, Qwen2.5-32B-Instruct with skill-integrated rewards achieved 72.0% task completion and 60.7% scenario completion versus 69.8% and 55.4% with outcome rewards.

A downstream success can reward the earlier skill author. Same-scenario retrieval lets the training loop focus on making skills reusable.

*PDF: §§3.2.2–3.2.4, pp. 4–5; setup, p. 6; Table 5, p. 9*

### [Search2Skill](https://arxiv.org/abs/2608.05245)

Search2Skill rewards useful search decisions and skill generation, then distills retrieved evidence into a persistent library of procedures for subsequent questions.

**Comparison.** With search disabled on held-out MMLU-Pro History, Qwen3-8B achieved 62.2% accuracy using abstracted skills versus 58.3% for caching the same retrieved evidence and 57.5% for direct inference.

Holding the information source fixed reveals the value of transforming a search result into guidance the next question can reuse.

*PDF: Figure 3 and dataset mapping p. 4; Tables 2–3 pp. 5–6 · arXiv:2608.05245v1*

### [SESA: Self-Evolving Search Agents](https://arxiv.org/abs/2607.29468)

SESA trains a solver through asymmetric self-play, distills recurring failures near its competence boundary into deduplicated strategies and lets only the solver retrieve them.

**Comparison.** Across seven held-out search benchmarks, Qwen3-8B averaged 59.5% accuracy with SESA-On, 58.5% with identical weights but retrieval disabled and 56.3% with memory-free SSP.

Switching retrieval off after training separates what the policy has absorbed from what the external bank still contributes at inference.

*PDF: Figure 2 and failure distillation, pp. 3–4; Table 2, p. 6 · arXiv:2607.29468v1*

### [SkillAdam](https://arxiv.org/abs/2609.08944)

SkillAdam keeps a history of issues and attempted fixes, using paired validation outcomes to shrink the next skill edit budget when changes vary widely across cases.

**Comparison.** On DeepPlanning with Claude Sonnet 4.5, mean accuracy across Shopping and Travel reached 28.3% versus 21.7% without adaptive edit budgeting and 19.2% after also removing optimization memory.

Edit budgets adapt to the volatility of recent validation outcomes. Travel accuracy rose from 1.7% to 11.7% when adaptive budgeting was added to issue tracking.

*PDF: §4.1 and Eq. 18, pp. 5–6; Tables 3–4, pp. 10–11 · arXiv:2609.08944v1*

### [SkillGLoW: Procedural-Family Skill Consolidation](https://arxiv.org/abs/2609.02217)

GLoW groups task-specific skill cards into procedural families, compresses shared routines and commits a revised library only after downstream execution verifies its value.

**Comparison.** On 60 unseen ALFWorld tasks, GPT-5.4-mini with the frozen global library achieved 75.0% hard success versus 66.7% without skills.

The split changes the objects and instances while preserving task categories, a direct test of reuse within a procedural family.

*PDF: Figure 2 and Algorithm 1, pp. 3–4; §4.5 and Table 4, p. 7 · arXiv:2609.02217v1*

### [SkillHone](https://aclanthology.org/2026.emnlp-industry.105/)

SkillHone records diagnoses, candidate edits, redacted evaluation evidence and decisions across sessions, allowing later optimizers to retrieve rejected alternatives alongside the accepted skill.

**Comparison.** On raw open-web GAIA, Qwen3.6-35B-A3B reached 64.6% accuracy with SkillHone versus 51.2% keeping only the latest skill and 58.2% with a single editor accessing unredacted evaluation assets.

A skill tells the executor what to do. Its decision history tells the next editor which alternatives have already been tried.

*PDF: Algorithm 1, p. 4; §3.4 and Table 2, p. 6*

### [SkillProx](https://arxiv.org/abs/2608.07449)

SkillProx uses execution failures and prior rejections to edit a skill, then tests which sections and reference groups can be compressed or removed within validation tolerances.

**Comparison.** On SpreadsheetBench with Qwen3.6-27B, full SkillProx averaged 54.5% accuracy versus 52.0% without shrinkage and 53.0% without closed-loop diagnosis.

Forgetting can be deliberate: measuring the utility of sections and reference groups gives consolidation its own feedback signal.

*PDF: §§4.2–4.4, p. 4; Table 3, p. 6 · arXiv:2608.07449v1*

### [TRACE](https://arxiv.org/abs/2608.22793)

TRACE groups trajectories by the skills invoked, contrasts successes with failures and revises or splits procedures in a bank the actor consults at each turn.

**Comparison.** On 30 hidden CAR-bench tasks with GPT-5.6-Sol, TRACE succeeded on all three trials for 70% of tasks versus 50% for the baseline, using 141,684 versus 82,179 tokens per trial.

The hidden set tests consistency at higher inference cost. Public test trajectories also informed skill building, making the hidden split especially useful.

*PDF: Figure 2 and evolution algorithm, pp. 3–4; split design, p. 5; §3.3 and Table 2, p. 6 · arXiv:2608.22793v2*

### [When Self-Evolution Backfires](https://arxiv.org/abs/2608.05810)

Verifier-as-Gatekeeper screens distilled skills individually using replay and critique, then promotes only those improving joint held-out performance into the active pool for future rounds.

**Comparison.** On Terminal-Bench 2 Test-25, Claude Sonnet 4.5 reached 56% Pass@1 with the frozen Hy3 pool from round five versus 48% with three seed skills.

Freezing the library before switching models tests portability. Testing additions together also exposes conflicts that individual skill checks can miss.

*PDF: Figure 2, p. 4; configurations, p. 5; Table 3, p. 7 · arXiv:2608.05810v2*

### [WikiSkill](https://arxiv.org/abs/2608.27454)

WikiSkill compiles execution traces into a persistent record of patterns and decisions, proposes revisions from that record and rolls back skill changes that reduce validation performance.

**Comparison.** On SpreadSheet with Qwen-3.5-9B, skills developed with Qwen-3.6-27B yielded 50.5% accuracy versus 33.6% for self-evolved skills and 24.3% without skills.

Skill authorship and execution can be assigned to different models. A smaller executor can benefit from a stronger developer’s procedural knowledge.

*PDF: §3.2, p. 5; Tables 1–2 and transfer analysis, pp. 8–10 · arXiv:2608.27454v1*

### [XSkill (multimodal agents)](https://proceedings.mlr.press/v306/jiang26aq.html)

XSkill compares multimodal rollouts with ground truth, grounds decisions in image observations and consolidates reusable experiences and tool-use skills for future tasks.

**Comparison.** On VisualToolBench with Gemini-2.5-Pro, XSkill reached 30.49% Average@4 versus 27.45% without experience, 26.64% without skills and 25.35% with tools alone.

Experience preserves the visual cue that motivated an action, while skills preserve the procedure. Their joint value emerges under the same tool access.

*PDF: §2.2, p. 4; model setup, p. 6; Table 3, p. 7*

## Tools

### [AgentFactory](https://aclanthology.org/2026.acl-demo.81/)

A meta-agent saves working Python subagents with calling instructions. Later requests retrieve related programs and execution failures drive repairs.

**Comparison.** On the second batch of 15 related tasks, Opus 4.6 used 2,971 orchestrator output tokens per task with AgentFactory, 6,210 with textual experience and 7,022 with ReAct.

A reusable subagent moves work out of the orchestrator. Count calls inside the subagent before pricing the whole service.

*PDF: Fig. 1 p. 3; §§5.1–5.2 and Table 1 p. 6*

### [CRAFT](https://proceedings.iclr.cc/paper_files/paper/2024/hash/af31604708f3e44b4de9fdfa6dcaa9d1-Abstract-Conference.html)

CRAFT abstracts successful programs into functions, checks them on examples, removes duplicates and combines retrieval signals to select tools for new problems.

**Comparison.** GPT-3.5-Turbo reached 88.4% accuracy on TabMWP versus 80.6% with vanilla code generation and 89.2% with BM25 retrieval. On MATH algebra, CRAFT scored 68.1% versus BM25’s 35.9%.

The value of retrieval depends on how closely the language of the question identifies the operation it needs.

*PDF: Fig. 2 pp. 3–4; Table 2 p. 6*

### [DynaSaur](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html)

The agent turns actions into executable functions and stores them across episodes. Evaluation can freeze the resulting library while the agent still writes new code.

**Comparison.** GPT-4o GAIA validation accuracy reached 41.82% with accumulation versus 38.79% without it, retaining both initial tools and action implementation. The frozen library drew on 200 GAIA test examples.

The reversed split supplies a within-benchmark reuse test. Keep this result separate from the standard test leaderboard.

*PDF: Fig. 1 p. 3; Table 3 p. 4; §4.3.1 p. 5*

### [GATE](https://aclanthology.org/2026.acl-long.87/)

A tool manager tracks calls between successful functions and updates the graph by composing, merging and pruning tools as the solver tackles new objectives.

**Comparison.** In Minecraft, GPT-4o with GATE reached diamond tools in 29 ± 2 iterations versus 125 ± 19 without the tool graph. Both conditions succeeded in all three runs.

Organizing a library can shorten the route to a milestone even when both agents ultimately reach it.

*PDF: Fig. 2 p. 3; Minecraft setup p. 5; Table 1 p. 6* · [Open question](REVIEW_QUEUE.md)

### [LATM](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed91353f700d113e5d848c7e04a858b0-Abstract-Conference.html)

A stronger model writes a reusable function, repairs execution errors and checks validation examples. A cheaper model then reuses the function and example calls.

**Comparison.** With GPT-3.5 Turbo as user, word sorting accuracy rose from 59.2% with chain of thought to 98.3% with LATM. GPT-4 on five-object logical deduction scored 86.6% versus 88.8% with chain of thought.

A recurring operation can amortize a strong teacher’s work. The executor and task determine the return.

*PDF: Fig. 2 p. 4; Table 2 p. 7*

### [LearnAct](https://proceedings.colm.cc/paper_files/paper/2024/hash/86d1ab582afb247ccaa84bec4a7e24f7-Abstract-Conference.html)

A learner selects failed training episodes, revises callable actions and their instructions, and passes the learned action set to the language agent for new instances.

**Comparison.** GPT-4 averaged 82.8% success on robotic planning with LearnAct versus 72.1% with Voyager. On Blockworld the same comparison favored LearnAct with GPT-4 (73.9% vs 66.4%) and Voyager with GPT-3.5 (10.0% vs 18.6%).

The same learning rule can help one executor and hinder another. Check how well the executor recognizes action preconditions.

*PDF: Algorithm 1 p. 4; Table 2 p. 8*

### [Mem²Evolve](https://aclanthology.org/2026.acl-long.952/)

The agent validates new tools and specialists for reuse. A separate store distills execution traces into advice that shapes the next round of asset creation.

**Comparison.** Across eight benchmarks with GPT-5-chat, average pass@1 reached 70.24% with both stores, 59.96% without tool creation and 67.11% without tool memory.

A system can improve both the operations it has available and the way it builds the next one.

*PDF: Fig. 2 p. 4; Table 2 p. 6; Table 3 p. 7*

### [SciToolAgent-Evo](https://arxiv.org/abs/2607.28692)

Contrastive rollouts feed a critic that distills reusable skills and experience. An ontology guides requests for tools beyond the current inventory.

**Comparison.** With GPT-5.4-mini on OpenSciToolBench, overall accuracy was 67.22%, versus 52.35% without knowledge accumulation and 51.53% without tool migration.

Knowledge can reveal a missing operation. The ability to acquire that operation determines whether the knowledge becomes useful.

*PDF: Fig. 2 p. 4; Table 3 p. 7 · arXiv:2607.28692v1*

### [Tool-Making and Self-Evolving LLM Agents in Low-Latency Systems](https://aclanthology.org/2026.emnlp-industry.154/)

An offline agent compiles steps in operating procedures into tools, repairs them against labeled alarms and deploys reviewed versions for repeated calls.

**Comparison.** In production alarm triage with Qwen3 32B, normalized median latency fell from 100 to 58 when a subagent called tools instead of writing code. Accuracy on 1,500 historical alarms was 98.2% versus 97.2%.

Keeping the model and call hierarchy fixed reveals the service value of moving repeated computation out of the request path.

*PDF: Fig. 1 p. 2; §5.1 and Tables 3–4 p. 5*

## Topology

### [A-SR: Self-Evolving Agentic LLMs for Symbolic Regression](https://arxiv.org/abs/2608.04872)

A-SR tracks successful formulas, failed fits and recurring motifs within a search. Validity and progress signals determine which evidence each role sees in subsequent rounds.

**Comparison.** On 45 mixed LLM-SRBench tasks with Llama3.1-8B-Instruct, online A-SR achieved 35.56% out-of-distribution Acc@0.01 versus 24.44% without routed memory.

Routing raised the fraction of equations crossing the accuracy threshold. The retained experience spans search steps within each problem.

*PDF: Memory routing p. 4; Table 3 p. 7; Tables 9 and 11 pp. 14–15 · arXiv:2608.04872v2*

### [ADAS](https://proceedings.iclr.cc/paper_files/paper/2025/hash/36b7acf6f6010652b3f2a433774a66fe-Abstract-Conference.html)

Meta Agent Search writes agent programs, evaluates them on validation examples and archives their code and scores. Later designs draw on the growing collection.

**Comparison.** With GPT-3.5, the Dynamic Role-Playing Architecture found on MGSM reached 69.5% accuracy on held-out GSM8K versus 43.6% for LLM Debate; on MMLU it scored 62.4% versus 65.6%.

The same interaction pattern travels more easily between arithmetic tasks than from arithmetic to broad factual reasoning.

*PDF: §3 pp. 4–5; §4.2 p. 7; Table 2 p. 8*

### [AFlow](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5492ecbce4439401798dcd2c90be94cd-Abstract-Conference.html)

AFlow expands a tree of executable workflows. Repeated validation runs feed scores and edit histories back into selection, and the best workflow survives for deployment.

**Comparison.** On HumanEval, both DeepSeek-V2.5 and GPT-4o-mini reached 94.7% pass@1 with the workflow optimized using each as executor. Swapping workflows gave 93.9% for DeepSeek-V2.5 and 90.8% for GPT-4o-mini.

The cost of transferring a workflow differed by direction. Comparing each recipient with its own tailored workflow reveals a gap that the two matched scores hide.

*PDF: Figure 3 p. 5; search algorithm pp. 6–7; Table 2 and Figure 4 p. 9*

### [AgentSquare](https://proceedings.iclr.cc/paper_files/paper/2025/hash/0ae94013da7cd459402fd77874e09ee3-Abstract-Conference.html)

AgentSquare tests newly written modules in the environment and uses recorded performance to predict promising recombinations. The winning agent seeds the next episode.

**Comparison.** On ALFWorld with GPT-4o, AgentSquare reached a success rate of 0.695 versus 0.649 without module evolution and 0.616 without module recombination.

A reusable component gains value through its partners: here, removing recombination cost more than removing the ability to invent new modules.

*PDF: Figure 3 p. 5; §§3.4–3.6 pp. 6–7; Table 2 p. 9*

### [AutoDesign](https://arxiv.org/abs/2608.13560)

AutoDesign proposes harness edits from rollout traces and evaluator scores. It retains the revised harness when training quality rises and development quality holds or improves.

**Comparison.** Across 100 PosterBench papers with Claude Code and Claude 4.8, AutoDesign scored 78.32/100 versus 70.87 for Claude Design; layout rose from 8.08 to 8.55 but coverage fell from 9.90 to 9.40.

The harness redistributes attention across design objectives. Readers can see that trade-off more clearly in dimension scores than in an aggregate preference.

*PDF: Algorithm 1 p. 7; Table 1 p. 11; human evaluation p. 14 · arXiv:2608.13560v1*

### [CineForge: Self-Improving Agents for Long-Horizon Video Generation](https://arxiv.org/abs/2608.29621)

CineForge groups recurring production failures across stories, compiles targeted patches and replays them against diagnostic cases and fresh scripts before versioning the production policy.

**Comparison.** On 45 held-out scripts using GLM 5.1 and Seedance 2.0, the round-three policy reached 4.380 weighted CineScope points versus 4.024 for CineForge-Produce and 4.183 with VideoWeaver.

Independent scripts serve different jobs: discovering recurring faults, admitting a fix, and testing how the revised pipeline renders new stories.

*PDF: Policy updates p. 6; Table 3 p. 10; Table 5 and backbone settings pp. 20–21 · arXiv:2608.29621v1*

### [Darwin Gödel Machine](https://proceedings.iclr.cc/paper_files/paper/2026/hash/aa5f5e6eb6f613ec412f1d948dfa21a5-Abstract-Conference.html)

Darwin Gödel Machine lets coding agents edit their own implementation. Benchmark success and previous offspring counts guide parent selection from an archive of executable descendants.

**Comparison.** On the SWE-bench study subset with Claude 3.5 Sonnet, DGM solved 50.0% of tasks versus 39.7% for greedy parent selection and 23.0% when retaining only the latest valid agent.

Keeping multiple lineages preserves stepping stones. The archive also changes search expenditure, so accuracy and cost tell complementary parts of the story.

*PDF: Algorithm and evaluation pp. 4–6; Table 1 p. 25; Table 3 and costs p. 32*

### [EMAS: Evolving Multi-Agent System](https://arxiv.org/abs/2608.07196)

EMAS accumulates recurring diagnoses across distinct executions before revising prompts or topology. Paired validation on the same examples determines which system version becomes the next starting point.

**Comparison.** On Game24 with Qwen3.6-27B, mean accuracy loss per transition over 20 revisions was 0.28 percentage points for EMAS, 0.70 with single-diagnosis triggers and 7.93 without validation gating.

A system that improves reliably needs two decisions: when failures warrant an edit and when the edited team should replace its predecessor.

*PDF: §§3.5–3.6 pp. 5–6; Table 2 p. 9; Table 12 p. 18 · arXiv:2608.07196v1*

### [From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis](https://arxiv.org/abs/2608.25661)

OpsHarness mines diagnostic workflows, rules and tools from incident traces. It promotes changes that help on source cases and avoid regressions on a separate testbed.

**Comparison.** Across six OpenRCA and RCAEval subsets with GPT-5.5, final top-one accuracy on the latest 20% of cases reached 66.0% versus 52.8% for OpsHarness without evolution.

Chronological replay asks a practical question for operations teams: how much does investigating yesterday’s incidents help diagnose tomorrow’s failures on the same system?

*PDF: Knowledge and tool updates pp. 5–7; chronological split p. 7; Table II p. 8 · arXiv:2608.25661v1*

### [GPTSwarm](https://proceedings.mlr.press/v235/zhuge24a.html)

GPTSwarm samples communication graphs and uses REINFORCE with task utility to adjust edge probabilities. The learned distribution generates future teams of connected agents.

**Comparison.** On 20 Mini Crosswords with GPT-3.5-Turbo, ten iterations raised best-state word accuracy from 0.465 to 0.575. A uniform graph distribution with nearly identical expected edge count scored 0.510.

The density control isolates the value of who talks to whom. The same puzzle pool served for optimization and evaluation.

*PDF: §2.3.3 p. 4; §3.2 and Figure 4 pp. 5–6*

### [HarnessEvolve](https://arxiv.org/abs/2609.00829)

HarnessEvolve compares failures with verified successful trajectories, clusters recurring divergences and edits the harness. Quality and performance checks filter snapshots before validation selects the next version.

**Comparison.** On in-house CloudCoreNetwork-QA with domain-tuned Qwen3.6-27B, full accuracy reached 86.9% versus 57.8% without reference trajectories and 68.6% without error clustering.

Successful traces tell the optimizer where to intervene. Separately, transferring OpenClaw skills across frameworks tests whether the resulting advice travels.

*PDF: Diagnosis and gates pp. 4–7; Table 3 p. 8; Table 4 p. 9 · arXiv:2609.00829v1*

### [HarnessLens](https://arxiv.org/abs/2608.27311)

HarnessLens edits configurable components from execution traces, selects tasks likely to expose the target behavior and keeps patches supported by both behavioral evidence and confirmation scores.

**Comparison.** On BIRD Mini-Dev (Challenging) with OpenCode and DeepSeek-V4-Flash-Preview, held-out pass@1 reached 45.83% versus 37.50% with the metric-only gate or the original harness.

A verification set can test the intended behavior directly. That makes aggregate gains easier to connect to a particular harness edit.

*PDF: Evolution and models pp. 5–6; Tables 1–2 pp. 7–8; blind testing p. 14 · arXiv:2608.27311v1*

### [JIT-Agent](https://arxiv.org/abs/2608.25593)

JIT-Agent learns to generate task-specific harnesses from preference pairs and successful repairs. Reward, latency and cost guide improvements to the generator and its harness bank during training.

**Comparison.** On xBench-DS with DeepSeek-V4-Flash, JIT-Agent scored 82.0/100 using 212K tokens per case versus NanoBot’s 78.0/100 using 527K tokens.

A durable generator can produce a temporary scaffold for each task. The comparison measures the entire generator, including its training.

*PDF: Training and inference pp. 6–7; Table 3 p. 8; cost analysis p. 9 · arXiv:2608.25593v2*

### [MANTA: Multi-Agent Network Topology Adaptation](https://arxiv.org/abs/2607.28527)

MANTA audits coordination failures to revise the current graph. A reflector periodically turns recent execution summaries into a long-term playbook that guides later topology choices without answer labels.

**Comparison.** With Gemma 4 31B across BrowseComp, StableToolBench, PlanCraft and WorkBench, MANTA averaged 76.1% success versus 73.1% with a frozen playbook and 71.1% without topology mutation.

The playbook carries coordination principles across runs while graph mutations adapt a single run. Freezing each separately reveals the value of both timescales.

*PDF: §§3.3–3.5 pp. 4–5; §5.2 p. 6; Table 2 p. 7 · arXiv:2607.28527v2*

### [Meta^n: Recursive Self-Improvement through Emergent Depth](https://arxiv.org/abs/2608.24735)

Metaⁿ builds an additional layer from earlier code and execution traces. Scored stacks compete in an evolutionary archive, passing instructions and callable helpers to subsequent layers.

**Comparison.** On CO-Bench with Gemma 4 31B-IT, the full stack scored 0.845 in the component ablation versus 0.751 without inter-layer context, 0.825 without code-library injection and 0.714 at depth one.

Instructions transmitted between layers contributed more in this comparison than access to callable helpers. The channel connecting improvements matters alongside recursion depth.

*PDF: Figure 3 p. 5; §2.4 p. 6; model settings p. 7; Table 3 p. 10 · arXiv:2608.24735v2*

### [MetaVideoAgent](https://arxiv.org/abs/2608.04587)

MetaVideoAgent aggregates trajectory reviews to locate recurring faults, investigates repairs and edits student code. Engineering checks, a local probe and evolution-split evaluation govern promotion.

**Comparison.** On held-out VA-EvoBench Course Lecture videos with GLM-5.2 as student, accuracy reached 59.66% versus 48.74% without Deep Research, with 38.84 versus 9.61 frames per question.

The evolved policy changes how much visual evidence the student reads. Frame budgets help distinguish better retrieval decisions from broader coverage.

*PDF: Figure 2 and pipeline pp. 4–5; Table 2 p. 7; Table 4 p. 15; Table 10 p. 20 · arXiv:2608.04587v1*

### [Open-Ended Optimization (OEO)](https://arxiv.org/abs/2608.09629)

Open-Ended Optimization lets a model decide which rollouts to inspect, how to revise a skill and which saved version to return within a fixed evaluation contract.

**Comparison.** On 124 LiveMath items with a GPT-5.5 optimizer and Qwen3.5-4B target, OEO scored 0.6532 versus 0.2742 for one static rewrite and 0.6210 for GEPA.

Optimizer capability changes the value of procedural scaffolding. A strong optimizer can choose its own search schedule; weaker ones benefit from structure.

*PDF: Table 1 p. 4; Table 2 p. 5; Tables 3–4 p. 6 · arXiv:2608.09629v1*

### [VideoHarness-RSI: Recursive Harness Self-Improvement for Long-Video Understanding](https://arxiv.org/abs/2608.24302)

VideoHarness-RSI searches executable programs that retrieve and pack visual evidence. Each candidate runs on development questions, and only a strict accuracy improvement replaces the incumbent.

**Comparison.** On 882 held-out LVBench questions with frozen Qwen3-VL-8B-Instruct, CardinalityLedger achieved 54.8% accuracy using 19,210 visual tokens on average versus 49.2% for AKS-90 using 19,583.

At similar total visual budgets, staged calls beat one wide call. Reusing the selected program on Video-MME and MLVU tests portability.

*PDF: Equation 5 and §4.2 p. 4; Table 2 p. 6; Table 3 p. 7 · arXiv:2608.24302v2*

## Co-evolution

### [Agent0](https://arxiv.org/abs/2511.16043)

Agent0 trains a curriculum policy on executor uncertainty and tool use, then trains the executor on filtered questions with majority-derived labels. Both policies carry forward into subsequent rounds.

**Comparison.** With Qwen3-8B-Base, Agent0 averaged 58.2 points across seven math benchmarks versus 46.8 without curriculum-agent training and 48.7 without the tool-use reward.

The task generator learns which problems can elicit new tool use. Agreement among sampled answers supplies supervision whose reliability depends on the executor.

*PDF: Alternating updates pp. 4–6; Tables 1 and 3 pp. 7–8 · arXiv:2511.16043v2*

### [CORAL](https://proceedings.colm.cc/paper_files/paper/2026/hash/7d4d1ddc0a06af78f40e396f7d92d493-Abstract-Conference.html)

CORAL agents evaluate candidate programs in separate workspaces and publish attempts, notes and reusable skills to a shared hub. Other agents draw on that evolving record to redirect search.

**Comparison.** On Kernel Engineering with Claude Code and Opus 4.6, four collaborating agents reduced execution time to 1,103 cycles versus 1,180 for the best of four independent runs.

Independent parallel search is the natural control for collaboration: it gives four explorers the same chance to discover a useful lead independently.

*PDF: Shared memory pp. 5–6; Table 3 p. 9; §4.4.3 pp. 9–10*

### [Double Ratchet](https://arxiv.org/abs/2607.12790)

Double Ratchet evolves executable grading rules from recurring misses and reference-anchored judgments. The selected metric grades training outputs, guiding revisions to a separate reusable skill bank.

**Comparison.** On the 40-item MBPP+ hard subset with Claude Opus 4.7, the last ten rounds averaged 0.652 task score versus 0.592 for the ground-truth skill loop across three seeds.

Grade the evaluator separately from the agent. The skill loop uses the locked set for rollback, and even a permissive grader can accompany high scores.

*PDF: Split and rollback p. 3; Algorithm 1 pp. 4–5; Table 2 p. 7; Table 4 p. 9 · arXiv:2607.12790v2*

### [Environment Evolution for Terminal Agents](https://arxiv.org/abs/2609.04128)

Environment Evolution builds verified task lineages through successive edits and solvability checks. The learner’s pass rate unlocks harder descendants while GRPO updates its terminal policy.

**Comparison.** Across 200 RL steps with Qwen3.6-27B, peak Terminal-Bench 2.1 Verified accuracy reached 71.5% versus 62.9% for weakness-driven Co-evolution and 60.0% for Environment Ensemble.

The task lineage can evolve before training. Learner feedback then controls exposure to difficulty, a distinct design choice from generating tasks around current errors.

*PDF: Figure 2 p. 4; evaluation p. 6; Figure 5 p. 8; Figure 7 and results pp. 9–10 · arXiv:2609.04128v1*

### [Group-Evolving Agents (GEA)](https://proceedings.colm.cc/paper_files/paper/2026/hash/87b321515dc33137ffcc5d1654b7d182-Abstract-Conference.html)

Group-Evolving Agents selects parent teams by performance and behavioral novelty. Offspring combine experience across branches, returning executable coding agents to the archive for further evolution.

**Comparison.** On SWE-bench Verified with Claude Haiku 4.5 then Sonnet 4.5, the best GEA agent reached 71.0% success versus 56.7% for DGM under the same count of evolved agents.

A shared ancestry can raise the quality of several descendants at once. The fifth-ranked GEA agent also surpassed the strongest DGM agent in this comparison.

*PDF: Algorithm 1 p. 4; §3.2 p. 5; settings and results pp. 6–7; Table 1 p. 9*

### [HELIX](https://arxiv.org/abs/2608.13951)

HELIX recombines named runtime components, evaluates sibling harnesses on matched tasks and retains trace-linked outcomes as preference and training examples for a proposed model update.

**Comparison.** On 55 SWE-bench Verified instances with MiniMax-M2.7-highspeed, the OpenCode session/hooks/config/tools and Pi core hybrid resolved 86 of 110 attempt slots versus 81 for Pi Mono.

Sibling runs yield training pairs as well as solutions. The experiments measure the fixed-model stage; retraining and rebuilding remain the next test.

*PDF: Harness construction pp. 9–11; §5.4 p. 13; Table 3 p. 17; Table 5 p. 23 · arXiv:2608.13951v1*

### [J-Zero](https://arxiv.org/abs/2608.26582)

J-Zero updates a challenger and solver from judged responses. Preference pairs derived from role differences and task decomposition train the judge, so all three models evolve together.

**Comparison.** With Qwen3-4B-Base and an 8B Skywork judge, J-Zero averaged 20.81 points on unverifiable benchmarks versus 16.37 with a frozen judge; verifiable scores were 54.38 versus 52.72.

Updating the evaluator mattered more on open-ended tasks. Role-based and decomposition-based preferences supply two ways to teach the judge from the same interactions.

*PDF: Training pp. 3–6; Tables 1–2 pp. 7–8; Table 3 p. 9 · arXiv:2608.26582v2*

### [MEGA: Self-Evolving Agent Optimization Infrastructure via Wisdom Graph](https://arxiv.org/abs/2608.10504)

MEGA organizes skills and other procedural knowledge in a graph. Fixed-seed evaluations update each item’s confidence and estimated transfer value, changing which items later workflows retrieve together.

**Comparison.** With Gemini 3 Flash and five attempts per task on 84 SkillsBench tasks, MEGA’s graph curator achieved a 46.5% pass rate versus 41.7% for SkillNet.

All curators could access benchmark-provided gold skills. This comparison measures the value of assembling available expertise rather than discovering it from scratch.

*PDF: Figure 1 p. 6; verdict feedback p. 22; §7.1 and Table 4 p. 23*

### [SBCO: Self-Supervised, Verifier-Grounded Harness Optimization](https://arxiv.org/abs/2608.10157)

SBCO alternates between learning executable checks for individual planning constraints and revising a planning policy. Precision and recall screen verifiers for a reusable bank.

**Comparison.** On Travel with Mistral, transferring the GPT-5.4-mini policy and verifiers raised the composite score from 32.2 to 42.1/100, close to 41.8 for SBCO trained from scratch on Mistral.

Transferring the checking code and policy together tests whether planning expertise can move between models while task constraints stay fixed.

*PDF: Verifier optimization p. 3; Algorithm 1 p. 4; Tables 2–3 p. 6 · arXiv:2608.10157v1*

### [SPLICE](https://arxiv.org/abs/2610.30790)

SPLICE replays tasks under alternative knowledge revisions and favors gains shared across views. Consistent degradations provide a contrast for distillation as the model and knowledge evolve.

**Comparison.** On WebShop with Qwen3.5-4B, common-gain selection in the knowledge-only variant achieved 58.20% test accuracy versus 44.40% for mean gain. Joint evolution reached 70.20%.

Consistency across edits helps choose reusable advice before training. Joint evolution then asks how much more the model can absorb from that advice.

*PDF: Knowledge and model updates pp. 3–5; Table 1 p. 6; Table 2 p. 7 · arXiv:2610.30790v2*

### [Task-CoEvolve](https://arxiv.org/abs/2608.20169)

Task-CoEvolve updates validation sampling weights from past harness outcomes. Variable and undersampled tasks receive more trials, and estimated full-set scores guide which harness survives.

**Comparison.** On USPTO, Symptom2Disease and LawBench with GPT-OSS-120B, mean test accuracy across tasks was 49.3% versus 47.2% with a fixed subset and 48.2% with random resampling at 1,560 evaluations each.

A changing curriculum can teach the selector instead of the solver: informative cases are those that distinguish the competing harnesses.

*PDF: Figure 2 and estimator pp. 4–5; Table 1 p. 6; Table 4 p. 9 · arXiv:2608.20169v2*

### [VERSE](https://arxiv.org/abs/2610.02616)

VERSE probes proposed executor edits against failing tasks. Between rounds the optimizer revises its own prompts and tools from verification results, while external verification primitives stay fixed.

**Comparison.** On 107 newer SWE-rebench tasks with Qwen3.8-27B, optimizer self-evolution raised validation-selected avg@3 accuracy from 28.35% to 37.69% for Meta-Harness but lowered it from 35.51% to 30.22% for AHE.

The effect of optimizer self-revision changes direction across hosts in these single runs. Replicating the host-by-update comparison would clarify which optimizer designs benefit from revising themselves.

*PDF: Figure 4 p. 6; models and budget p. 7; Table 2 p. 8 · arXiv:2610.02616v1*

### [WebEvolver](https://aclanthology.org/2025.emnlp-main.454/)

WebEvolver trains a world model on observed web transitions. The policy acts in that simulator, and successful synthetic trajectories join real demonstrations to update the navigation policy.

**Comparison.** On 473 text-only WebVoyager queries with Llama-3.3-70B, WebEvolver reached 42.49% task success versus 38.98% for Synthetic Traj. Adding depth-two world-model look-ahead raised success to 51.37%.

A learned simulator supports two distinct improvements: supplying practice before deployment and anticipating the consequences of actions while browsing.

*PDF: §3.3 p. 5; sampling and training pp. 6–7; Table 1 p. 7*

### [WebRL](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c66e1fcc9691aae706250638f36f681b-Abstract-Conference.html)

WebRL generates new instructions from failed web tasks, filters difficulty using a critic and replays successful trajectories by actor confidence. Online reinforcement learning carries the updated policy into each phase.

**Comparison.** On WebArena-Lite with Llama 3.1 8B, WebRL achieved 42.4% task success versus 30.3% for DigiRL and 20.6% for supervised behavior cloning.

Failure and success play complementary roles: failures seed the next curriculum, while moderately familiar successes help carry earlier behavior forward.

*PDF: Curriculum and replay pp. 4–5; Table 1 p. 7; replay filtering Table 2 p. 9* · [Open question](REVIEW_QUEUE.md)

## Longitudinal and adaptation evaluation

### [AgentStream](https://arxiv.org/abs/2608.00155)

AgentStream feeds past trajectories and rewards back into the agent. It either partitions state by benchmark or shares it across ordered or shuffled domains.

**Comparison.** Of 45 configurations, 34 beat the vanilla baseline with isolated stores, compared with 28 in sequential streams and 28 under interleaving.

Partitioning experience by domain offers a practical baseline for deciding when to share it.

*PDF: Figs. 1–2 pp. 3–4; Table 2 p. 8 · arXiv:2608.00155v2*

### [AI4AI-Bench](https://arxiv.org/abs/2608.20318)

Agents edit training recipes in frozen research repositories. The benchmark evaluates resulting models and classifies which parts of the learning process the submitted edits change.

**Comparison.** Among 263 classifiable changed submissions, 122 touched a learning component and 141 altered run settings only. Just 23 changed the update rule itself.

Changes to training duration and changes to the learning rule represent different kinds of progress in automated research.

*PDF: Table 1 p. 4; Table 4 p. 9 · arXiv:2608.20318v1*

### [Are Self-Evolving Agents Continual Learners?](https://arxiv.org/abs/2610.25858)

The study periodically retests task families under drift, separating adaptation inside a block from the effects of other blocks on the same family.

**Comparison.** Across four Gemini 3.6 Flash streams, GEPA gained 6.2 percentage points in plasticity versus ReasoningBank’s 3.3. Stability favored ReasoningBank at −1.9 versus −4.3 for GEPA.

A shared prompt reaches more tasks per edit. Query-specific retrieval limits how widely a mistaken update travels.

*PDF: Eqs. 9 and 11 p. 5; Table 1 p. 7 · arXiv:2610.25858v1*

### [ASPIRE](https://arxiv.org/abs/2608.31111)

Given a broad writing goal, creators redesign a research harness. ASPIRE freezes the successor and evaluates it with the original runtime model on hidden items.

**Comparison.** With Qwen3.5-4B on 20 items, three runs gave a task macro score of 28.64 for Qwen-Agent versus 27.22 for the best executable successor, from GPT-5.6 Sol.

Defining an objective that predicts downstream usefulness is itself a skill the evolving system must learn.

*PDF: §3.1 p. 4; §4.4 p. 13; Table 2 p. 14 · arXiv:2608.31111v1*

### [Continual Skill Bench](https://arxiv.org/abs/2608.03874)

A dependency graph orders domain tasks so earlier solutions can help later ones. Agents maintain explicit skills, rely on in-context examples or start each task independently.

**Comparison.** GPT-5.3-Codex on Finance earned raw rewards of 0.435 independently, 0.482 with in-context learning and 0.495 with skill maintenance. On Law, the corresponding scores were 0.585, 0.615 and 0.629.

The history-only arm reveals how much benefit a transferable skill adds beyond seeing prior examples.

*PDF: Fig. 2 and task ordering p. 4; Table 2a p. 6 · arXiv:2608.03874v3*

### [Do Self-Evolving Agents Forget?](https://arxiv.org/abs/2605.09315)

Starting from a common workflow, EvoAgentX rewrites prompts and orchestration on complex cases. CPE retains key behavioral constraints at the same mutation budget.

**Comparison.** With the GPT-5.1 optimizer on τ²-Bench, CPE averaged 52.8% versus 41.8% on simple tasks and 33.4% versus 23.9% on complex ones after evolution.

Retaining the successful policy’s invariants can guide exploration on harder tasks while protecting routine work.

*PDF: Fig. 2, Table 1 and setup p. 6 · arXiv:2605.09315v1*

### [EmbodiedCLBench](https://arxiv.org/abs/2610.13021)

Agents practice two basic household tasks and carry either trajectories or written skills into an advanced task combining familiar actions.

**Comparison.** In HERMES with Qwen3.8-Flash, advanced task success was 44.0% with trajectories and 33.0% with skills. GPT5.6-Terra reversed that preference, 16.0% versus 34.0%.

Skill compression helps when the receiving model can reconstruct the details that a trajectory would spell out.

*PDF: Evaluation settings and Table 1 p. 6 · arXiv:2610.13021v1*

### [Evo-Bench](https://arxiv.org/abs/2608.09096)

An evolver inspects validation trajectories and scores to revise a CodeAct harness. A fixed policy runs the resulting harness on a separate evaluation suite.

**Comparison.** For the DeepSeek-V4-Flash policy, the overall score rose from 29.7 to 43.5 with GLM-5.2 as evolver. Search rose from 11.7 to 45.4 while General stayed at 48.4.

A harness can extend one task family while leaving another unchanged. The task mix determines the value of the upgrade.

*PDF: Harness design p. 4; Table 3 p. 11 · arXiv:2608.09096v2*

### [EvoHarnessBench](https://arxiv.org/abs/2609.04280)

MemToolAgent adapts while the tool inventory grows. The evaluation gives each variant the same cumulative inventory after varying the tools visible during adaptation.

**Comparison.** On EnterpriseOps-Gym, adapting with just the required tools yielded a 39.1% pass rate in 17.9 hours versus 38.6% in 23.9 hours with cumulative exposure.

Training on a small working set can save time even when the deployed agent must navigate a much larger inventory.

*PDF: Cumulative harness p. 4; Table 3 p. 8 · arXiv:2609.04280v3*

### [EvoMemBench](https://arxiv.org/abs/2605.18421)

EvoMemBench carries past episodes into new tool tasks, testing whether memory preserves API constraints and argument choices. A long-context reader sees history directly.

**Comparison.** On DeepSeek-V3.2, BM25 memory scored 88.0% versus 36.0% success with long context on Vehicle Control. In Trading Bots the same comparison was 66.0% versus 54.0%.

Retrieving the right prior interaction can matter more than fitting every interaction into context.

*PDF: CROSSEP-TOOL p. 5; Table 6 p. 9 · arXiv:2605.18421v3*

### [MemoryArena](https://proceedings.mlr.press/v306/he26am.html)

MemoryArena splits a single objective across sessions. A memory agent, retriever or long context carries earlier decisions into dependent subtasks.

**Comparison.** With GPT-5.1-mini as task agent, average success was 0.17 with BM25, 0.16 with GPT-5.1-mini long context and 0.13 with Mem0 across MemoryArena.

Preserving a commitment through one project is a different capability from carrying a general strategy into a new project.

*PDF: Multi-session interactions p. 5; Table 3 p. 7*

### [PACE-Bench](https://aclanthology.org/2026.findings-emnlp.1674/)

Agents revise designs from simulation feedback after a change in physics. PACE-Bench compares immediate reflection with systems that store prior experience.

**Comparison.** On Qwen3-8B, pass@2 was 15.6% for vanilla, 26.6% for Reflexion and 19.5% for ACE. On Qwen3-14B, ACE reached 25.0% versus vanilla’s 32.0%.

A design rule learned under one physical regime may need a fresh test when the regime changes.

*PDF: Environment mutations pp. 4–5; Table 2 p. 6*

### [SEAGym: An Evaluation Environment for Self-Evolving LLM Agents](https://arxiv.org/abs/2606.17546)

SEAGym takes snapshots during harness updates, selects by validation and tests the frozen agent on both familiar and shifted distributions, with replay for earlier tasks.

**Comparison.** With DeepSeek-V4-Flash at the best validation snapshots, AHE and TF-GRPO both gained 17.1 percentage points on validation. Out of distribution, AHE gained 6.3 points and TF-GRPO lost 2.5 versus their respective initial agents.

Equal validation gains can hide opposing transfer trajectories. Include a second operating domain in release tests.

*PDF: Table 1 p. 5; setup p. 6; Table 2 p. 7 · arXiv:2606.17546v1*

### [SkillShift-Bench](https://aclanthology.org/2026.emnlp-main.1952/)

MPCR uses recent execution evidence to choose between primitive actions and learned skills. SkillShift-Bench fixes the skill library across changes to websites and execution conditions.

**Comparison.** Across six transfer settings MPCR averaged 41.26% success versus 37.90% for ASI. Mean skill calls per task rose from 0.06 to 0.15.

Improving when an agent invokes a skill can unlock an existing library without collecting another demonstration.

*PDF: Executor selection p. 6; Table 2 p. 9*

## Reliability and evaluation controls

### [Are Online Skill and Memory Modules Always Worth Their Tokens?](https://aclanthology.org/2026.emnlp-main.1657/)

The study compares online induction of workflows, skills and memories against a base agent allowed more interactions. Token accounting includes the auxiliary modules.

**Comparison.** With Gemini 3 Flash across four WebArena domains, Vanilla-IB achieved 44.78% at 73.6k tokens per task, versus ASI’s 41.02% at 107.3k and ReasoningBank’s 39.33% at 82.6k.

Spend the same engineering attention on the actor’s interaction budget as on its learning module.

*PDF: Baselines p. 4; Table 1 p. 5*

### [Cheap Verifiers, Large Blind Spots](https://arxiv.org/abs/2609.01345)

A synthetic cascade learns from corrections or its own selected outputs. An independent gold signal tracks errors hidden from the verifier that steers the updates.

**Comparison.** At ρ = 0.7 over 20 seeds, delivered error was 0.249 with correction and 0.296 with self-training. The corrective verifier estimated only 0.046.

Use a second measurement channel when the feedback mechanism also selects what the learner gets to see.

*PDF: Loop hypotheses p. 11; Fig. 5 and Table 1 p. 12 · arXiv:2609.01345v2*

### [Do Agent Optimizers Compound?](https://arxiv.org/abs/2607.14004)

Optimizers revise a harness for 200 rollouts on 12 tasks, then receive another 200 on the union with ten new tasks. The study also evaluates before reoptimization.

**Comparison.** On the 22-task union with GPT-5.5, RELAI-VCL rose from 72.7% to 77.3% after reoptimization and prompt-only GEPA from 54.5% to 72.7%. The baseline scored 56.8%.

The authors’ mixed evaluation captures continuity of service. Separate old and new cases to measure transfer alone.

*PDF: Table 1 p. 2; GEPA variant p. 5; §§5.2–5.3 p. 7 · arXiv:2607.14004v1*

### [Does Failure Feedback Direct Agent Self-Modification?](https://arxiv.org/abs/2610.14662)

A Qwen editor revises either a clean playbook or one with a planted faulty rule. The study varies failure evidence and scores the revised policy across all questions.

**Comparison.** With one failed example shown, 23 of 28 revisions beat the planted parent after prefix continuation on 180 BIG-Bench Hard questions, versus 2 of 27 for the clean parent.

A single example often exposes a shared bad rule. When errors have different causes, one repair has less reach.

*PDF: Table 3 p. 10; Fig. 5b p. 11 · arXiv:2610.14662v1*

### [Is This LLM Library Learning?](https://aclanthology.org/2026.eacl-long.163/)

The authors count reuse of proved lemmas and reduce LEGO-Prover’s search budget to compare it with Draft-Sketch-Prove at similar cost.

**Comparison.** On 10% of miniF2F, o3-mini LEGO-Prover scored 27.8% at $218.0 and 15.3% at $17.4 versus 19.4% for DSP at $16.5. On the full set with Llama3.1, cost-adjusted LEGO-Prover led 15.7% to 8.2%.

An executor that benefits from a library under generous search may lose that advantage under a tighter serving budget.

*PDF: Table 2 p. 4; Table 3 p. 6; Table 8 p. 14*

### [Large Language Model Agents Are Not Always Faithful Self-Evolvers](https://proceedings.mlr.press/v306/zhao26aw.html)

Interventions remove, corrupt or replace ExpeL’s retrieved examples and distilled guidance. The study tests which form of experience changes the answer.

**Comparison.** On 100 examples per dataset with Qwen3-32B, removing raw experience changed exact match from 62 to 65 on 2Wiki-MultiHopQA and from 48 to 43 on MuSiQue.

Availability, reliance and benefit answer three distinct questions about a memory system.

*PDF: Intervention design and Table 2 p. 8*

### [Phantom Gains](https://arxiv.org/abs/2608.20290)

The authors vary the filter for retained training examples and test each problem against repeated frozen-model evaluations. An external teacher supplies a positive control.

**Comparison.** Across three AIME seeds with Qwen3-8B, majority-vote SFT changed accuracy by +3.3, −1.5 and +0.7 points. The teacher arm gained 13.0, 14.7 and 15.8 points.

Teacher feedback reached more low-baseline problems. Self-filtering mainly improved problems the model already solved sometimes.

*PDF: Setup p. 4; matched AIME ladder, Table 2 p. 8 · arXiv:2608.20290v1*

### [When Useful Experience Fails Silently](https://arxiv.org/abs/2612.38409)

The study changes a local rule, then freezes, deletes or revises the old memory clause. Probes cover changed, unaffected and protected cases separately.

**Comparison.** On RuleArena-Tax, scoped revision solved 25/48 changed cases and 35/36 unaffected ones, versus 27/48 and 0/36 for broad revision. The frozen card solved 0/48 and 35/36.

A useful correction states where it applies. Preserving an exception can be worth more than recovering two additional changed cases.

*PDF: Table 1 p. 4; Table 2 p. 5 · arXiv:2612.38409v1*
