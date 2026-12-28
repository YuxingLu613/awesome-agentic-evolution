# Classification guide

[Resource index](../README.md#resource-map) · [Survey protocol](survey/PROTOCOL.md)

## Unit of analysis

Classify the **retained behavioral change**, not the system's marketing name,
implementation language, application domain, or components it merely uses.
Describe one loop as: current agent → feedback → candidate update → selection
or retention → future behavior. Record rejected candidates and regression tests
when the source provides them. A paper, its code, and its project page normally
constitute one resource, not three observations.

## Six internal targets plus a coupled-adaptation relation

| Target | What must actually change and persist | Do not infer it from |
| --- | --- | --- |
| Parameters | Weights, adapters, or trainable policy state | A frozen model generating new text |
| Memory | Agent-specific experience, reflections, traces, or summaries reused later | A fixed context window or a static retrieval store |
| Knowledge | Reusable facts, external evidence, schemas, or a knowledge base updated with provenance | Experience called “knowledge”; static RAG |
| Skills | Reusable task procedures, instructions, or behavioral routines, possibly expressed as code | A skill selector using an unchanged library |
| Tools | Newly created or revised callable interfaces, executable subagents, or utility modules | Calling a fixed tool; a code implementation of an already-counted skill |
| Topology | Agent prompts, roles, routing, control flow, or orchestration designs retained after evaluation | A transient plan or one answer revision |
| Co-evolution | Coupled adaptation of an agent and a curriculum, evaluator, environment, population, or update mechanism | Multiple agents; an unchanged evaluator; ordinary search over candidates |

Co-evolution describes a **relationship**, unlike the six internal targets.
The README retains a dedicated section for work whose central contribution is
coupled adaptation. Record which parties change and how feedback connects them;
also record the applicable internal targets. Other sections may carry a
secondary Co-evolution tag. Do not add category counts: multi-target coverage
counts are non-exclusive.

## Boundary tests

1. **Memory versus Knowledge:** is it a record of this agent's experience, or
   a reusable factual asset with external provenance? A filename such as
   `knowledge.md` is not evidence of Knowledge evolution.
2. **Memory versus Skills:** a retrieved episode remains Memory; a distilled
   procedure executed across tasks is Skills. Annotate both only when the
   source exposes distinct retained artifacts, not two names for one object.
3. **Skills versus Tools:** a procedure's code representation does not earn a
   second tag. Use Tools for the callable capability/interface under study,
   Skills for the reusable task procedure. State the unit in the evidence card.
4. **Topology versus outputs:** changing an agent's future routing or prompt is
   Topology; repairing its current output is not. Persisting repair data for
   model training may instead be Parameters.
5. **Training versus deployment:** record *when* the update happens separately
   from *what* changes. Test-time updates do not imply held-out evaluation.
6. **Method versus evaluation:** place measurement protocols, poisoning audits,
   and recovery analyses in Benchmarks and Evaluation when measurement is the
   principal contribution. Tagged targets describe the method, not the attack
   surface of an audit.

Choose one primary category based on the central retained artifact. Put that
label first on the `Targets` line. Additional labels require their own updated
artifact and source locator. If that cannot be established, record a question
in the [review queue](survey/REVIEW_QUEUE.md), not a speculative tag expansion.

## Decisions recorded on 2026-12-27

Source-located artifact-level decisions resolving the Memory/Skills and Tools
review-queue items plus Knowledge coverage audits. Follow the
[evidence cards](survey/EVIDENCE.md) for source locations, ablations, and limits.

| Boundary | Decision | What the comparison tests |
| --- | --- | --- |
| [MemSkill](https://github.com/ViktorAxelsen/MemSkill) | Keep primary placement under Memory; retain Skills and add Parameters. Trace-specific episodic memory resets every trace; cross-trace retention lives in the designer-evolved skill bank and three PPO-trained MLP controller networks (base LLM and embedder stay frozen). | arXiv:2602.02474v3 §§3.1–3.5, Fig. 2, Table 2 separately ablate the PPO controller (`w/o Ctrl`) and the skill designer (`w/o Des`, `Ref.-only`). |
| [From Memory to Skills (MSCE)](https://arxiv.org/abs/2607.16621) | Keep primary placement under Skills with Memory and add Knowledge (zero trainable parameter updates). Separates L1/L2 trace and policy memory, L3 declarative environmental cognition (explicitly excluding imperative procedures), and gated callable skill cards. | Findings of EMNLP 2026 §§4.1–4.4, Tables 3–4 separately ablate Skill Crystallization, L3 environmental cognition, and wrapping L1 traces directly as skills (`Direct Memory-as-Skill`). |
| [Mem²Evolve](https://buaa-irip-llm.github.io/Mem2Evolve/) | Keep Tools and Memory; remove redundant Skills and Co-evolution tags. Two persistent stores evolve—Asset Memory (MCP tools and callable specialist agent specs) and Experience Memory (agent and tool lessons)—under a fixed LLM and fixed LLM-as-a-Judge. | ACL 2026 §§3.1–3.3, Table 3 separately ablate Tool Creation, Expert Agent Creation, Tool Memory, and Agent Memory; no third skill library or external evolving environment/evaluator is present. |
| [SciToolAgent-Evo](https://arxiv.org/abs/2607.28692) | Keep Tools, Knowledge, Memory and add Skills; leave `Parameters` boundary open in `REVIEW_QUEUE.md`. Does not synthesize new tool code: migrates initially hidden tools (50% default split, §5.3) from the ~500-tool SciToolKG pool (§3.2) into an ontologized tool graph (Tools/Knowledge) alongside a tool-chain skill library (Skills) and contrastive experience pool (Memory). Section 4.3 updates LinUCB action state `(A_a, b_a)` with execution reward, but §§4.3 and 5.3 leave the cross-run/cross-benchmark reset boundary unspecified and no public code is released, so `Parameters` is not added speculatively. | arXiv:2607.28692v1 §§3.2, 4.1–4.3, 5.3, Table 3 and Table A1 separately ablate tool migration, skills, experiences, and the LinUCB gate without isolating cross-session bandit carry-over. |
| [CoEvoKG](https://github.com/lazzy1225/CoEvoKG) | Keep Knowledge and Co-evolution; add Parameters. Co-evolves the entity-indexed KG chain pool with GRPO solver and REINFORCE++ proposer policy weights on a shared backbone. | arXiv:2608.01904v1 §§3.1–3.5, Table 2 build-up ablation separates KG task generation, path/difficulty rewards, and verified graph write-back. |
| [ProofEvolve](https://arxiv.org/abs/2608.26334) | Keep Knowledge; remove Topology. Proof DAG archives are local to a single theorem and reset between targets, while the cross-target persistent artifact is the Lean-verified theorem schema library under a fixed LLM and fixed search loop. | arXiv:2608.26334v1 §§4.1–4.3, §5.6 isolate cross-problem reuse of kernel-checked schemas with per-target reset and random-retrieval controls. |

## Decisions recorded on 2026-12-26

Read the primary label as an address, not as the full mechanism. Follow
the [evidence cards](survey/EVIDENCE.md) for controls and source locations.

| Boundary | Decision | What the comparison tests |
| --- | --- | --- |
| AgentSquare | Topology only. The search edits module designs and their composition, not necessarily stored episodes, executable tools or a distinct skill library. | ICLR 2025 Table 2 removes module evolution or recombination. Neither contrast resets memory contents. |
| APEx | Keep the trajectory store as Memory; add Skills for distilled procedures alongside Parameters for planner updates. | EMNLP 2026 Table 3 separately removes each input and test-time RL. Removing access differs from undoing training. |
| Agent Workflow Memory | Skills: the reusable unit is a procedure distilled from trajectories, despite the name. | Offline demonstrations and online accumulation expose the learner to different information. |
| DynaSaur | Tools: named functions enter a retrievable action library. | The accumulation comparison is on validation, not the test set. |
| AFlow | Topology: the search retains executable control flow. | Search on validation tasks precedes evaluation; an execution trace is not itself a new tool. |
| [SkillHone](https://aclanthology.org/2026.emnlp-industry.105/) | Skills plus Memory. A rejected change still alters the persistent decision history. | §2.3, Algorithm 1: the history and the accepted skill bundle have different write rules. |
| [CORAL](https://proceedings.colm.cc/paper_files/paper/2026/hash/7d4d1ddc0a06af78f40e396f7d92d493-Abstract-Conference.html) | Co-evolution with shared Memory and Skills. | §3.3 distinguishes attempts and notes from distilled routines. Configurable scheduling alone is not evidence of learned topology. Do not infer a separate evolving API from scripts in a skill folder. |

## Decisions recorded on 2026-09-08

These are editorial interpretations of the linked sources, not new empirical
claims. Source-level screening is not a complete experimental audit.

| Resource | Decision | Basis |
| --- | --- | --- |
| [A-Evolve](https://arxiv.org/abs/2602.00359) | Attach its position paper to the existing A-Evolve entry | Abstract names A-Evolve and links its code; not a second method |
| [EvoUndo](https://arxiv.org/abs/2608.28363) | Move from Topology to safety/recoverability evaluation | Abstract studies recoverability across counterfactual states and one-shot mutations |
| [WebWorld](https://arxiv.org/abs/2608.30530) | Move from Topology to Parameters | Certified web-code transitions become SFT supervision; browser feedback does not itself establish harness evolution |
| [GeoForge](https://arxiv.org/abs/2608.10494) | Move from Knowledge to Memory, with Skills and Topology | Abstract describes trajectory-derived experience, SOPs, and workflow-graph memory, not a world-fact corpus |
| [Agent0](https://arxiv.org/abs/2511.16043) | Co-evolution + Parameters; remove Tools | Curriculum and executor learn jointly; integrated tools are not stated to evolve |
| [Voyager](https://arxiv.org/abs/2305.16291) | Keep Skills + Co-evolution; remove duplicate Tools tag | Retained executable skills are one artifact; the adaptive curriculum remains separately described |
| [AgentFactory](https://aclanthology.org/2026.acl-demo.81/) | Tools; remove duplicate Skills tag | Its explicit unit of retained improvement is callable Python subagents |

Other primary-first reorderings repair metadata consistency without claiming
that all inherited secondary tags have been re-audited. See the review queue.
