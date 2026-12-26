# Survey workspace

**Which improvements in LLM agents last, and how much of a later gain
comes from the retained update?** Start with a decision the agent makes
twice. Name the state it carries from one attempt to the next, then find an
experiment that changes access to that state without quietly increasing
the budget. The result may support reuse but not retention after more updates.

| Reading path | Start with | Check before drawing a conclusion |
| --- | --- | --- |
| What survives? | [Study lineages](LINEAGES.md) and [classification rules](../TAXONOMY.md) | Distinguish retry, new task, new reader and new environment. |
| What made the difference? | [A worked proof-library example and seven contrasts](ATTRIBUTION.md) | Identify the treatment, controls, budget and exposure. |
| What did the field already establish? | [Ten earlier surveys](RELATED.md) | Check the cited version and whether it measures reporting or effectiveness. |
| Where is the primary evidence? | [Matrix and individual cards](EVIDENCE.md) | Distinguish author reports, human review and experimental reproduction. |
| What still needs work? | [Coverage by primary placement](catalog.md#method-coverage) and [review queue](REVIEW_QUEUE.md) | An unextracted resource is neither verified nor rejected. |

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

The intended contribution is a comparison of **retained artifacts, feedback
quality, and evidence for persistence**, rather than another list of systems.
This is a proposed framing, not a claim of novelty over existing surveys.

| Chapter | Research question | Evidence to extract | Planned output |
| --- | --- | --- | --- |
| 1. Scope and review method | What separates persistent evolution from transient correction? | Unit of analysis, search dates, inclusion/exclusion reasons | Search and screening log; scope diagram |
| 2. What evolves | Which of the six internal artifacts is updated? | Primary/secondary targets, representations, granularity | Taxonomy with counterexamples |
| 3. How updates are proposed and retained | Which operators and gates preserve useful changes? | Reflection, RL, search, distillation, selection, rollback | Operator × artifact comparison |
| 4. Coupled adaptation | What changes alongside the agent, and why? | Coupling direction, evaluator/curriculum drift, frozen controls | Co-evolution relationship table |
| 5. Does improvement persist? | Is the gain attributable to retained state? | Reset baselines, ID/OOD transfer, task order, forgetting, compute | Matched-protocol evidence tables |
| 6. Reliability and governance | When do updates contaminate, regress, or evade evaluation? | Threat model, isolation, provenance, recovery, external side effects | Failure taxonomy and mitigation evidence |
| 7. Open problems | Which conclusions generalize beyond one model or benchmark? | Replication gaps, incompatible protocols, costs, uncertainty | Evidence-backed research agenda |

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

The [search cutoff](SEARCH.md) and [generated coverage](catalog.md) describe
a scoping collection. The comparison count measures recorded fields, not
causal identification. The two historical knowledge precursors, contextual
surveys, software releases and evaluation resources must not inflate the
number of LLM-agent methods. A filled card is a starting point for review,
**not independent human verification or reproduction**.

The [Roadmap](../../ROADMAP.md) still requires verified core research entries,
stable taxonomy reviews, active section leads, comparable evidence tables, and
a differentiated contribution before a living-survey claim. None of those
gates is satisfied merely by reorganizing the repository.

## Ownership and credit

Use focused PRs for extraction and review. Each record names the actual
extractor, date, and evidence locations; AI-assisted extraction is labeled as
such and does not invent a human reviewer. Public review links and substantive
synthesis contributions support the CRediT process in
[COMMUNITY](../../COMMUNITY.md#credit-and-authorship). Git commit authorship is
not a substitute for paper attribution or future survey authorship assessment.
