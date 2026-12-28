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

## Decisions recorded on 2026-12-28

These are primary-source editorial decisions resolving four Priority 1
[review-queue](survey/REVIEW_QUEUE.md) rows on Co-evolution, bi-level context
artifacts, within-output repair, and compression infrastructure. Follow the
[evidence cards](survey/EVIDENCE.md) for full controls and source locations.

| Boundary | Decision | What the comparison tests |
| --- | --- | --- |
| [COBRA-Skills](https://github.com/Jerry-LuP/COBRA-Skills) | Keep primary placement under Skills; remove `Co-evolution` and do not add `Parameters`. Target model, teacher model, 50-item optimization split, and benchmark evaluator stay fixed; the `2560→64→1` MLP + LinearUCB scorer is reinitialized and refitted from scratch per offline round to allocate evaluations, returning only a single `SKILL.md` for deployment. | arXiv:2609.11682v1 Alg. 1 (p. 4), §§3.1–3.3, Table 4 (p. 10), App. A.1–A.2 (pp. 16–18) isolate bandit allocation (`w/o Bandit`) and candidate evolution (`w/o Evolution`, `Best-of-30`) over an unchanged evaluator. |
| [skill-up](https://github.com/alibaba/skill-up) | Keep primary placement under Skills; remove `Co-evolution`. `skill-up` is a declarative Go evaluation CLI paired with a conversational `skill-upper` Skill and approval-gated observation plugins; skill and regression-case edits are user-invoked/maintainer-approved rather than an automated reciprocal adaptation loop. | `alibaba/skill-up` (`6415c4c29f7c`) `skills/skill-upper/SKILL.md` Step 8 (explicitly separates fixing an invalid eval from comparing old vs. new Skill on the same suite) and `plugins/dsh-skill-up/DEMO.md` (single-run demo with hand-authored regression case). |
| [HELIX](https://github.com/HKUDS/HELIX) | Move from Co-evolution to Topology (`Topology` only); remove `Co-evolution`. Although §§1–2 frame `build–update–rebuild`, only single-round fixed-model (`MiniMax-M2.7-highspeed`) harness composition and sibling training-data export are executed; §9.5 explicitly states that the paper does not train an updated model, and §7.3 confirms no router is evaluated. | arXiv:2608.13951v1 §§3.1–3.5, §5.4 (p. 13), §6.1–6.3, §7.3 (p. 19), §9.5 (p. 22), Tables 3–5 (pp. 17, 23) compare fixed-model harness recipes and materialize 438 training rows without closing the update–rebuild loop. |
| [SafeEvolve](https://github.com/MaoPopovich/SafeEvolve) | Keep primary placement under Co-evolution with Parameters and Skills; add Topology for the independently evolved safety system prompt `P*`. Separate headline Table 1 (sequential staged `Fix Evolved Skills` + SFT/GRPO) from reciprocal online harness updates during GRPO (Table 7), which degrade malicious-query safety. | arXiv:2609.02786v1 Alg. 1 (p. 19), Tables 1–2 (p. 8), Table 5 (p. 20), Table 6 (OPSD harness-removed control, p. 20), and Table 7 (online vs. fixed evolved prompt/skills during RL, pp. 20–21) isolate harness-only, policy-only, staged, and online coupled paths. |
| [Meta Context Engineering (MCE)](https://github.com/metaevo-ai/meta-context-engineering) | Keep primary placement under Skills with Knowledge; add Topology for evolved callable context-routing code (`retrieve_context.py`), and do not add `Co-evolution`. Meta-level `SKILL.md` evolves offline only (fixed or absent online); base-level `context/*.md` encodes rollout-distilled domain rules/schemas (not an external provenance store), while `retrieve_context.py` evolves into a 1,440-line rule router on Symptom2Disease (defaulting to concatenation on FiNER/USPTO-50k) under a fixed generator and validation metric. | ICML 2026 (PMLR 306, ye26g.pdf) §§3.1–3.4 (pp. 3–5), Table 3 (p. 8), App. A (p. 14), App. C (p. 20), App. D (pp. 25–30), App. E.1–E.4 (pp. 30–38). |
| [RubSE](https://tyxiong23.github.io/rubse) | Remove `Memory` and mark `needs-review` for archival/exclusion from cross-cycle method counts. `H_t` is explicitly a per-instance avoid-list that resets for every UI screenshot under frozen VLMs; per Boundary Test 4, within-instance output repair does not establish persistent Topology or cross-episode Memory evolution. | arXiv:2608.24138v1 §§3.1–3.3 (pp. 3–5), Fig. 3 (p. 4), Tables 1–2 (pp. 6–7), App. B.1–B.4 (pp. 13–16); no cross-instance retention or transfer experiment exists. |
| [SkillZip](https://arxiv.org/abs/2608.11079) | Keep under Skills as supporting skill-maintenance/compression infrastructure (not a standalone task-feedback evolver). Upstream `SkillOpt` supplies accepted patches `Δ_t`, while SkillZip performs evaluation-free typed MDL consolidation persistently across rounds (`Zip-on-Write`) or one-shot without observing tasks, rollouts, or verifiers. | arXiv:2608.11079v2 §III.A (p. 3), §V.B (p. 6), Table I (p. 7), Table II (p. 8), Fig. 6 (pp. 8–9) compare compressed vs. uncompressed SkillOpt skills and SkillReducer without accessing downstream feedback. |
| [SkillZip Pro](https://arxiv.org/abs/2608.30785) | Keep under Skills as supporting multi-file skill-bundle compression infrastructure. Separates cross-cycle Persistent canonical directory rewrites (One-Shot or Continual Zip-on-Write) from per-run cached Transient execution views; upstream SkillOpt or authored patches supply learned content while SkillZip Pro compresses progressively loaded bundles without task rollouts. | arXiv:2608.30785v1 §§III–V (pp. 2–9), Tables II–IV, IX–X, XIII–XXIII (pp. 10–20) isolate routing fidelity, multi-entry public independence, continual repacking, cross-model transfer, and paired production token/accuracy effects. |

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
