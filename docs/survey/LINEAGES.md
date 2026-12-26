# What does the next agent inherit?

[Survey workspace](README.md) · [Extraction cards](EVIDENCE.md) · [Classification rules](../TAXONOMY.md)

A library can store examples, facts, procedures or callable interfaces.
Classify it by **what the next run can do with an entry**. A name like
“memory” or the presence of code does not settle the question. Links below
trace references and comparisons, not common experimental conditions.

## From an embodied agent to four different carriers

[Voyager](https://github.com/MineDojo/Voyager) keeps executable strategies for
Minecraft. On its four transfer tasks (Table 2), removing the library changes
the success count on only one task. A higher success rate and fewer attempts
are different hypotheses. Follow the references to see what changed:

| Later study and connection | What crosses the boundary? | Strongest useful distinction |
| --- | --- | --- |
| [InterPreT](https://www.roboticsproceedings.org/rss20/p034.html) §II.B | **Knowledge**: predicates and action models that let a planner predict outcomes | The code describes the world. Table II tests planning in simulation; Figure 5 is a separate, small hardware test. |
| [LearnAct](https://proceedings.colm.cc/paper_files/paper/2024/hash/86d1ab582afb247ccaa84bec4a7e24f7-Abstract-Conference.html) §5 | **Tools**: new functions available to the actor | Tables 2–3 compare against an adapted Voyager on instances of the same types, not the original Minecraft score. |
| [ICAL](https://proceedings.neurips.cc/paper_files/paper/2024/hash/8ac50fd0a4eeeb1f077b17bb7c5353c3-Abstract-Conference.html) refs. 70, 76 | **Memory**: annotated demonstrations retrieved as context | Table 2 separates seen episodes from unseen ones. The unseen success rate is 20.9%, not the pooled 22.7%. |
| [MindForge](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f82cb74b5d40004cb96d1426fc12fccf-Abstract-Conference.html) §4.4 | **Memory and Skills**: experience about partners and callable routines | Team progress (Table 3) is not the same outcome as solo performance after collaboration (Table 5). Neither alone identifies reciprocal adaptation. |

## When a library appears to help

- [DynaSaur](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html)
  §5.3 points back to [LATM](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed91353f700d113e5d848c7e04a858b0-Abstract-Conference.html) and [CRAFT](https://proceedings.iclr.cc/paper_files/paper/2024/hash/af31604708f3e44b4de9fdfa6dcaa9d1-Abstract-Conference.html). Ask three separate
  questions: does a tool help, does accumulation help, and does the proposed
  retriever help? In CRAFT Table 2, TabMWP exact match rises from 80.6% for
  vanilla generation to 88.4% with CRAFT, but a BM25 lookup in the same library
  scores 89.2%. That row does not establish a better retriever.
- [LEGO-Prover](https://proceedings.iclr.cc/paper_files/paper/2024/hash/85dca46374dc0f27b4bb5f265b3d17f0-Abstract-Conference.html) §2 connects tool libraries to formal reasoning. The
  retained entries are **verified lemmas**, not new calls. Its Table 2
  ablation removes library support. A [later test](https://aclanthology.org/2026.eacl-long.163/)
  disables sharing *between* problems. A solver can still benefit from
  breaking down the current proof even when no other problem benefits.
- [Agent Workflow Memory](https://proceedings.mlr.press/v267/wang25bx.html)
  induces routines from web trajectories. [XSkill](https://proceedings.mlr.press/v306/jiang26aq.html) §3.1 adapts
  that baseline to multimodal tools. Judge the adaptation within its own
  Table 2: compare Average@4 against Average@4, not web task success.

## Where knowledge meets policy learning

Two **historical controls, outside the LLM-agent core**, show why the data
boundary matters. [KNOWBOT](https://aclanthology.org/N15-1086/) Table 2
reports 57% with all dialogues and 45% without the target question's own
dialogues. [IntKB](https://aclanthology.org/2020.coling-main.490/) Figure 2
tests learning with simulated approvals, not the cost of real human review.

In [RA-CRF](https://aclanthology.org/2026.findings-emnlp.1819/), an updated
graph becomes usable only after the first round. Compare three rounds with a
frozen graph, not one frozen round with three adaptive rounds.
[EvolveR](https://proceedings.mlr.press/v306/wu26bf.html) Table 4 instead
separates policy training from retrieving distilled principles. Its 3B mean
exact match is 0.382 jointly, 0.325 with RL alone and 0.357 with principles
but no RL. The two contrasts do not establish an additive effect.

## Transfer has more than one axis

| Hold fixed | Change | Interpretation |
| --- | --- | --- |
| The problem | Retry history, as in [Reflexion](https://github.com/noahshinn/reflexion) | Cumulative solves capture recovery; new-task learning needs another split. |
| The type of problem | Instance, as in LearnAct | Near transfer does not certify long-term retention. |
| Access to a fixed skill store | Reader model, as in [CASCADE, journal abstract](https://api.crossref.org/works/10.1038/s42256-026-01350-5) | A new reader can exploit a donor's procedures even when the tasks are familiar. Test unseen task families separately. |
| The agent configuration | Partner or curriculum | Compare with a frozen partner and matched task exposure before attributing progress to co-evolution. |

To test a lineage, choose a training boundary, snapshot the artifact and
compare the same reader with the snapshot, an empty store and a plausible
alternative. Record downstream successes **and** acquisition cost. Otherwise a
better donor, longer context or more search may explain the difference.
