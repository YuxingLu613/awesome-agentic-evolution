# Survey workspace

**How do LLM agents turn experience into new capabilities, and how do
those capabilities spread between agents?** Our starting point is a system
that can change its own behavior. We follow a useful change from its first
appearance to its reuse, transmission and eventual revision.

Start with [How agents learn to improve themselves](SYNTHESIS.md). Then
follow the [full-text comparisons](CORE.md) to the original experiments.

| Research question | Where to look |
| --- | --- |
| What can an agent learn to change? | [Six update targets](../TAXONOMY.md) and [experimental examples](CORE.md#parameters) |
| When does individual learning become reciprocal? | [Teacher, explorer, test and judge interactions](SYNTHESIS.md#from-self-evolution-to-co-evolution) |
| How does a new model inherit old expertise? | [Transfer comparisons](SYNTHESIS.md#who-inherits-an-improvement) and [study lineages](LINEAGES.md) |
| Which gains survive further learning, and why? | [Four experiments](SYNTHESIS.md#how-to-tell-what-changed) and [worked contrasts](ATTRIBUTION.md) |
| What opportunities follow for research and industry? | [Technical outlook](SYNTHESIS.md#where-the-field-is-heading) and [eleven prior surveys](RELATED.md) |
| How can I check a result? | [Full-text locations](CORE.md), [evidence cards](EVIDENCE.md), [inventory](catalog.md) and [open questions](REVIEW_QUEUE.md) |

## Identify the study before comparing results

Start with the [search record](SEARCH.md). Follow one study from its public
project or preprint to its publication. Use the version that actually
supports a claim: camera-ready and preprint tables can differ. A main track,
Findings, an industry paper and a demo are different publication contexts;
none tells us whether a retained update caused an improvement.

## Trace the artifact across domains

Use [study lineages](LINEAGES.md) to follow a research idea across domains.
Classify the object the next agent receives, then check whether the receiving
agent, the task, or both changed. A citation establishes intellectual context,
not a shared evaluation protocol.

## Read and work in this order

For a concrete example, start with the [matched comparisons](ATTRIBUTION.md).
One study can support a claim about reuse but leave the effect of that reuse
unresolved. Do not assign a single causal grade to an entire paper.

1. Use the [taxonomy](../TAXONOMY.md) to identify the retained update and its
   boundaries. Do not classify by paper title alone.
2. Search the [inventory](catalog.md) or [JSON export](catalog.json), then read
   the paper and associated implementation together.
3. Apply the [protocol](PROTOCOL.md), record source locations and limitations
   in [reviews.json](reviews.json), and regenerate the evidence matrix.
4. Resolve the [review queue](REVIEW_QUEUE.md) before using uncertain entries
   as examples or quantitative evidence.
5. Synthesize comparable groups. Keep paper-reported, reproduced, and
   deployment-only evidence separate.

## Research questions and outline

Our organizing question is how agents acquire, pass on and improve the
ability to learn. The six targets locate the update. Co-evolution explains
how feedback circulates. Experiments on persistence and attribution show
which mechanisms account for progress.

| Chapter | Research question | Evidence to extract | Planned output |
| --- | --- | --- | --- |
| 1. Scope and review method | What separates persistent evolution from transient correction? | Unit of analysis, search dates, inclusion/exclusion reasons | Search and screening log; scope diagram |
| 2. What evolves | Which of the six internal artifacts is updated? | Primary/secondary targets, representations, granularity | Taxonomy with counterexamples |
| 3. How updates are proposed and retained | Which operators and gates preserve useful changes? | Reflection, RL, search, distillation, selection, rollback | Operator × artifact comparison |
| 4. Coupled adaptation | What changes alongside the agent, and why? | Coupling direction, evaluator/curriculum drift, frozen controls | Co-evolution relationship table |
| 5. Does improvement persist? | Is the gain attributable to retained state? | Reset baselines, ID/OOD transfer, task order, forgetting, compute | Matched-protocol evidence tables |
| 6. Reliability and governance | When do updates contaminate, regress, or evade evaluation? | Threat model, isolation, provenance, recovery, external side effects | Failure taxonomy and mitigation evidence |
| 7. Outlook | Which capabilities can outlive their original model? | Costs over time, migration, reciprocal teaching and transfer of optimizers | Research directions and tests for deployment |

The [overlap analysis](RELATED.md) rules out a simple novelty argument based
on classifying update targets or counting budget disclosures. Extend the
comparison across studies that test the same intervention. A follow-up
changing both model and benchmark is informative, but not an exact replication.

## Tables to build before manuscript prose

- **Method table:** citation/version, artifact, feedback, update operator,
  retention gate, update timing, and backbone changes.
- **Evaluation table:** task family, train/development/test exposure, fixed-state
  control, compute budget, seeds, uncertainty, transfer, and forgetting.
- **Reproducibility table:** exact revision, dependency/environment record,
  released splits and logs, rerun status, and replication discrepancy.
- **Safety table:** attacker/control boundary, persistence channel, detection,
  acceptance authority, sandbox limitations, rollback, and residual risk.

Do not combine raw scores from different models, budgets, splits, or benchmark
versions into a leaderboard. A repository-only implementation can inform the
engineering section without supplying a verified effectiveness claim.

## Current maturity

The [search record](SEARCH.md) describes the scoping collection.
The [full-text selection](PROTOCOL.md#full-text-contrasts) supports a
mechanism-by-mechanism synthesis. For claims about effect size, start with
comparable splits, readers and budgets, then request a second reading of
the decisive tables. The [Roadmap](../../ROADMAP.md) tracks independent
human review, taxonomy stability and section leadership.

## Ownership and credit

Use focused PRs for extraction and review. Each record names the actual
extractor, date, and evidence locations; AI-assisted extraction is labeled as
such and does not invent a human reviewer. Public review links and substantive
synthesis contributions support the CRediT process in
[COMMUNITY](../../COMMUNITY.md#credit-and-authorship). Git commit authorship is
not a substitute for paper attribution or future survey authorship assessment.
