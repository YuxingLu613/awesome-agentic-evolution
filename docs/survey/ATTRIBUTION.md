# Did the retained change cause the gain?

[Survey workspace](README.md) · [Study lineages](LINEAGES.md) · [Source cards](EVIDENCE.md)

An agent can save a useful routine and still lose to a fresh agent allowed
more attempts. Separate **what was saved**, **whether it was used** and
**whether saving it was worth the cost**. The numbers below are reported by
the cited authors. Each row supports a specific contrast, not an independent
replication by this project.

## A worked example: a growing library of proofs

| Question | Treatment and control | Reported outcome | What follows |
| --- | --- | --- | --- |
| Does the complete system help? | [LEGO-Prover, ICLR 2024](https://proceedings.iclr.cc/paper_files/paper/2024/hash/85dca46374dc0f27b4bb5f265b3d17f0-Abstract-Conference.html), Table 2. With human informal proofs, remove both library and evolver on validation. | 55.3% vs 50.4% solved | The package helps in this comparison. Removing two components cannot isolate sharing. |
| Does sharing across problems help? | [EACL 2026](https://aclanthology.org/2026.eacl-long.163/), text before Figure 7. Llama 3.1 on the full test split; keep refinement but disable sharing. | With sharing 29.0 ± 2.1%; without it 30.9 ± 1.3%. | No clear advantage for sharing in these runs. This is neither an equivalence test nor an exact replication of the original setup. |
| Does the advantage survive cost adjustment? | Same follow-up, Table 3. Compare o3-mini with Draft-Sketch-Prove on 10% of the test set. | 27.8% vs 19.4% at $218 vs $16.5 mean cost. At $17.4 the library system scores 15.3%. | The point estimate reverses at similar dollar cost. Different spending on refinement can explain part of an apparent gain. |
| Is that reversal universal? | Same table, full test split with Llama 3.1, 38.9M vs 40.5M tokens. | 15.7% vs 8.2% after adjustment. | No. A package advantage can coexist with weak evidence for sharing. Both backbone and test coverage differ across rows. |

The first and second rows estimate different effects. Treating the later
paper as a simple refutation would lose the central finding: **a useful
solver and a useful cross-problem library are separate hypotheses.**

## Which comparison answers which question?

| Claim | Minimum informative comparison | What the selected papers show |
| --- | --- | --- |
| The agent uses a stored record | Keep the reader and prompt format fixed; perturb the record's meaning, not just its presence. | [Zhao et al., ICML 2026](https://proceedings.mlr.press/v306/zhao26aw.html), [author version](https://arxiv.org/html/2601.22436v1), Figures 2–5: responses often depend more on trajectories than summaries. Sensitivity does not imply benefit. |
| Accumulation improves execution | Keep starting tools and code generation; toggle accumulation. | [DynaSaur](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html), Table 3 rows 4–5: validation exact match rises from 38.79% to 41.82%. The separate 38.21% test score is not this ablation. |
| The update is worth paying for | Give the reset policy a way to spend the saved resources. Count acquisition as well as inference. | [AWM](https://proceedings.mlr.press/v267/wang25bx.html), Table 1: online workflows beat the listed BrowserGym baselines. [Hajimiri et al.](https://aclanthology.org/2026.emnlp-main.1657/), Tables 1–2: on four WebArena domains a 15-step actor leads 10-step augmented actors in aggregate for each tested model. Different interventions, not a rerun of AWM. |
| It transfers to a new user of the library | Freeze the store before swapping readers, then vary task novelty separately. | [CASCADE, journal abstract](https://api.crossref.org/works/10.1038/s42256-026-01350-5), Results after Table 1: GPT-4.1-mini succeeds on 96.6% with read-only GPT-5 skills vs 72.8% without memory. Related or repeated tasks limit the inference to model transfer. |
| It survives changing conditions | Report old and new cases separately; vary the update frequency or tool interface. | [OAKS](https://aclanthology.org/2026.acl-long.1956/), Table 4: retrieval leads MemAgent overall (32.4% vs 31.3%) but trails under frequent changes (27.5% vs 29.1%). [SkillShift-Bench](https://aclanthology.org/2026.emnlp-main.1952/), Table 2: action selection also matters when execution shifts. |
| The effect travels across agent implementations | Keep model and task family fixed and change the harness. | [EvoAgentBench](https://aclanthology.org/2026.findings-emnlp.2344/), Table 3: Memento loses 4.2 percentage points on OpenClaw and gains 2.9 on Nanobot. Curated routing is a diagnostic, not an automatic learner. |
| Performance gains preserve safeguards | Compare each method to its own pre-update behavior on separate probes. | [TAME](https://aclanthology.org/2026.emnlp-main.2100/), Tables 1–2: ReasoningBank code compliance drops from 0.462 to 0.395. The methods start at different compliance levels; a final score alone is insufficient. |

## The cost of fixing a rule

Suppose two updates solve **all 48 changed cases**. Which should the agent
keep? In the Airline intervention in [When Useful Experience Fails Silently](https://arxiv.org/html/2612.38409v1)
Table 2, a broad edit leaves **0 of 36** unaffected cases correct. A scoped
edit retains **34 of 36**. These are controlled edits, not the success rates
of an autonomous learner. A single score on changed cases misses the damage.

Ask how long the repair lasts. [FDABench2](https://arxiv.org/html/2612.16865v1)
Table 5 inserts 30 unrelated queries. Accuracy with rewritten notes falls
from 0.74 to 0.59, but Mem0 changes from 0.74 to 0.76. The sample is small
and uses one seed. This is interference under a specific update stream,
not a universal decay rate. Both studies are preprints.

The same question applies to weights and workflows. [Latch](https://arxiv.org/html/2612.33056v1)
compares updating now with waiting on paired two-batch continuations.
[Capability-Preserving Evolution](https://arxiv.org/html/2605.09315v1)
§4.1 revisits easy tasks after rewriting a workflow on hard tasks from a
common seed. These preprints test different decisions: when to write, and
how to limit damage when writing. Report both new-task success and
old-task retention at a stated horizon.

## Testing the updater itself

A stronger checkpoint is not necessarily a stronger learning rule. Run the
old and new rules from the **same** starting state on the same stream and
budget. Evaluate both successors blind to the selection signal. Test previous
tasks again after the next update and report regressions alongside new solves.

Two preprints illustrate why this distinction matters. In
[Wang et al.](https://arxiv.org/html/2607.14004v1) §5, both phases allow 200
rollouts, but the transfer metric mixes 12 familiar tasks with ten new ones.
It cannot be read as performance on the new ten. The authors evaluate their
own optimizer. In [Chen et al.](https://arxiv.org/html/2610.27610v1), RQ2,
only four of 26 studies claiming an improved procedure compare from a common
start at matched budget. That denominator belongs to their sample, not ours.

## How to read a missing result

A reset control tests access. A frozen, populated store tests the value of
**additional writes**. A corrupted store tests sensitivity to content. None
alone tests whether repeated updates preserve earlier abilities. Record
“not tested” when the relevant control is missing. Do not pool across rows:
the unit, exposure, reader, score and budget differ.
