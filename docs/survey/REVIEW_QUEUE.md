# Evidence and classification review queue

Opened 2026-09-08 during repository organization. These are editorial questions,
not findings of invalidity. No resource was removed for lack of a new extraction
card. Claim a task in a focused PR and link the resulting evidence card/review.

## Priority 1 — Classification and scope

| Resource or group | Question to resolve | Completion evidence |
| --- | --- | --- |
| [GATE](https://aclanthology.org/2026.acl-long.87/) | Are tool creation and evaluation examples disjoint? | Reconcile Section 4 and Appendix A.2 split counts and check the MATH overlap before quantitative synthesis |
| [MemSkill](https://github.com/ViktorAxelsen/MemSkill) | Does the trained MLP selector checkpoint transfer unchanged across each `§§4.2–4.3` setting, or only the evolved skill bank? | Source locator or code check establishing selector-checkpoint provenance per transfer setting (LoCoMo→LongMemEval-S, HotpotQA, LLaMA→Qwen) |
| [SciToolAgent-Evo](https://arxiv.org/abs/2607.28692) | Does the `§4.3` LinUCB bandit state `(A_a, b_a)` carry over across evaluation sessions/benchmarks (qualifying as `Parameters` trainable policy state) or reset per run? | Primary-source or released-code evidence of the LinUCB reset boundary before adding or excluding `Parameters` |
| [MCE](https://arxiv.org/abs/2601.21557) | Are context artifacts factual knowledge, procedural skills, or harness functions? | Separate bi-level operators and offline versus online evaluation |
| [COBRA-Skills](https://github.com/Jerry-LuP/COBRA-Skills), [skill-up](https://github.com/alibaba/skill-up) | Does the retained process establish coupled adaptation, rather than skill search or an editable test suite alone? | Identify both changing parties and their coupling; keep or remove Co-evolution accordingly |
| [CORAL](https://arxiv.org/abs/2604.01658), [HELIX](https://arxiv.org/abs/2608.13951), [SafeEvolve](https://arxiv.org/abs/2609.02786) | Which feedback paths are reciprocal? CORAL's stored artifacts are now classified separately from the coupling claim. | Source-located coupling diagram and frozen controls |
| [Meta-Harness](https://github.com/davidyang07/Meta-Harness) | Distinguish this implementation from the research it builds upon; bound replay, isolation, and effectiveness claims | Upstream citation, exact revision, and inspected evaluation/limitations |
| [RubSE](https://arxiv.org/abs/2608.24138), [SkillZip](https://arxiv.org/abs/2608.11079), [SkillZip Pro](https://arxiv.org/abs/2608.30785) | Is the contribution cross-cycle agent improvement, within-output repair, or supporting compression infrastructure? | Persistence horizon and role decision; relocate if needed |
| [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve), [Astar](https://arxiv.org/abs/2608.27287) | Does the evolved program/model constitute an agent update or broader optimization background? | Explicit scope decision and downstream agent relevance |

## Priority 2 — Comparable evidence, not more links

- Audit [proof sharing](ATTRIBUTION.md#a-worked-example-a-growing-library-of-proofs)
  first: verify split, backbone, inference spend and the precise disabled
  component. Then seek a frozen curriculum for coupled systems and a
  same-budget graph ablation for topology. Use [coverage](catalog.md#method-coverage)
  to prioritize sparse categories, not to estimate effect prevalence.
- For ERSkill reconcile LongMemEval split exposure and the inconsistent
  author spelling in the source metadata before promoting the card.
- For SkillOS and EvoMemBench verify the proceedings text against the author
  version. The program confirms presentation, not final table identity.

- Reconcile [WebRL](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c66e1fcc9691aae706250638f36f681b-Abstract-Conference.html)
  Table 1 and §3.3 (70B: 49.1% vs 47.3%) and
  [DeepSearch-World](https://aclanthology.org/2026.emnlp-main.1117/)
  §§4.1, 4.3.1 and Appendix B.3 (11 vs 15 rounds). Check the underlying
  checkpoints; neither discrepancy is resolved by averaging.

- Audit the seven expanded [seed cards](EVIDENCE.md) against the full papers.
  [AgentSquare and APEx](../TAXONOMY.md#decisions-recorded-on-2026-12-26) and
  the [2026-12-27 Tools/Knowledge/Memory–Skills resolutions](../TAXONOMY.md#decisions-recorded-on-2026-12-27)
  have source-based editorial decisions, not human sign-off.
- 9/9 Tools extracted: 8 source-checked, 1 needs-review (GATE); 12/12 Knowledge
  source-checked. Prioritize sparse Parameters, Co-evolution, and longitudinal
  evaluation coverage using the [inventory](catalog.md), without expanding tags
  merely to balance category counts.
- Separate research evidence from repository-only demos; inspect whether
  released code, data, and logs actually implement the claimed loop.
- Recheck numeric gains, held-out claims, and “reproducible” wording before
  quoting inherited summaries in a manuscript.
- Resolve preprint/venue duplicates and study families that URL matching cannot
  detect. Related benchmark implementations may share lineage without being
  identical studies; record that relationship before combining counts.
- Assess harmful persistence and evaluator manipulation under a consistent
  threat model. Do not run self-modifying or red-team code as part of screening.

## Priority 3 — Synthesis and stewardship

- Compare the existing survey literature before deciding the manuscript's novelty.
- Assign section leads and record two monthly taxonomy reviews; no assignments
  are implied by this document.
- Record actual human evidence reviews and sustained contributions in public
  PRs/issues; do not nominate authors solely from commit counts or AI extraction.
- Turn resolved items into dated decisions in [TAXONOMY](../TAXONOMY.md) and
  [CHANGELOG](../../CHANGELOG.md). Keep disagreement and negative findings visible.
