# What earlier surveys already establish

[Survey workspace](README.md) · [Search scope](SEARCH.md) · [Within-study contrasts](ATTRIBUTION.md)

A taxonomy of evolving components, a distinction between training and inference,
and a checklist of evaluation practices already exist. The open question here
is narrower: **for a particular agent, which experiment ties a later outcome
to a specific retained change?** The last column gives our reading task,
not a claim that the cited review overlooked it.

| Survey and inspected version | Coverage and source locator | Question to carry into the primary study |
| --- | --- | --- |
| [A Survey of Self-Evolving Agents: What, When, How, and Where to Evolve on the Path to Artificial Super Intelligence](https://mlanthology.org/tmlr/2026/gao2026tmlr-survey/) · TMLR 2026, journal article | Gao et al., published January 2026. Abstract, Figure 3 (overview of Sections 3–7) and Table 1 (paradigm comparison). | Gao et al. distinguish changes within a test instance from changes across instances. For each method, trace the exact state that survives a reset and identify the later decision that uses it. |
| [Lifelong Learning of Large Language Model Based Agents: A Roadmap](https://ieeexplore.ieee.org/document/11328884/) · IEEE TPAMI 2026, journal article | IEEE Xplore abstract and record, 48(5):5552–5571, May 2026, DOI 10.1109/TPAMI.2025.3650546. Author version: arXiv:2501.07278v2, abstract. | This roadmap connects agent modules to continual learning. For each claimed improvement, distinguish tests on new tasks from retests of previously solved tasks after subsequent updates. |
| [Beyond Scaling: A Survey of Data-Efficient Learning for LLM Agents](https://ijcai.org/proceedings/2026/893) · IJCAI 2026, Survey Track | Wang et al., pp. 8050–8059. Section 3.2, Table 2 (knowledge reuse); Section 5 (experience reuse and cost-aware evaluation). | The survey recommends accounting for reuse rates and cost per gain. Check whether a comparison actually matches update, inference and verification resources, including the initial cost of building a reusable library. |
| [A Review on Test-Time Scaling for Agentic Large Language Models](https://ijcai.org/proceedings/2026/859) · IJCAI 2026, Survey Track | An et al., pp. 7731–7739. Abstract, Table 1 (test-time cost), Sections 5.1–5.2 (evolution and memory). | This review includes both extra computation and changes carried across tasks. Look for an equally resourced retry or search baseline that resets learned state before the next task. |
| [Endogenous Observations in Agent Self-Evolution: A Survey](https://aclanthology.org/2026.findings-emnlp.1196/) · EMNLP 2026, Findings | Zhang et al., pp. 25257–25276. Figure 1 (three channels), Section 5 and Table 1 (cross-channel comparison), Section 6 (counterfactual tests). | The survey asks how agents obtain reliable supervision. Trace which signal proposes an update, which admits it to persistent state and whether an independent evaluator tests it later. |
| [From Storage to Experience: A Survey on the Evolution of LLM Agent Memory Mechanisms](https://aclanthology.org/2026.findings-acl.2069/) · ACL 2026, Findings | Luo et al., pp. 41622–41652. Abstract, Figure 1 and Equations 5–6 (cross-trajectory abstraction). | The survey tracks the transformation of experience. Examine whether each retained object is still a personal record, a general rule or a callable procedure, and what evidence shows its later use. |
| [Beyond Static Agents: A Six-Dimensional Taxonomy and Survey of Self-Evolving LLM Agents for Healthcare](https://ieeexplore.ieee.org/document/11641551/) · IEEE Access 2026, journal article | IEEE Xplore abstract and publication record, volume 14, pp. 121451–121478, 4 August 2026, DOI 10.1109/ACCESS.2026.3720396. Scope: 18 healthcare papers. | The healthcare review distinguishes multi-agent architectures from coordination that actually changes. Check whether roles, routing or population membership persistently change across tasks, and keep evidence of real-world safety separate from benchmark gains. |
| [Self-Improvements in Modern Agentic Systems: A Survey](https://arxiv.org/abs/2607.13104v2) · arXiv 2026, preprint | Ren et al., arXiv:2607.13104v2, 16 December 2026. Figure 1; Section 8.1.1, Table 6 (162 selected empirical papers; reporting coverage, not a quality score). | Ren et al. already code five reporting dimensions, including independent evaluation and regression tests. Trace a specific claim across versions and follow-up studies, separating evidence of a stored artifact from evidence that disabling its reuse changes outcomes at matched cost. |
| [Diving into Reliable Self-Evolving Agents: A Survey](https://doi.org/10.20944/preprints202609.0913.v1) · Preprints.org 2026, preprint | Wang et al., v1, 11 September 2026. Section 6.3 (comparing improvers) and Table 9 (controls for each level of change). | From the same checkpoint and with the same budget, does the revised update rule produce agents that outperform those from the original rule on held-out tasks? |
| [A Comprehensive Survey of Self-Evolving AI Agents: A New Paradigm Bridging Foundation Models and Lifelong Agentic Systems](https://arxiv.org/abs/2508.07407v2) · arXiv 2025, preprint | Fang et al., arXiv:2508.07407v2, 31 August 2025, abstract (four components and domain-specific strategies). | This framework describes where feedback enters a system. Check whether agents change in a fixed setting or whether the environment, evaluator or population also adapts in response. |
| [A Survey on Self-Evolution of Large Language Models](https://arxiv.org/abs/2404.14387v2) · arXiv 2024, preprint | Tao et al., arXiv:2404.14387v2, 3 June 2024. Section 2.2 and Figure 2 (iterative framework). | This framework follows the experience cycle. Verify whether refinement changes future model parameters or external state, or only repairs the current answer. |

## The closest overlap

[Ren et al., v2, §8.1.1, Table 6](https://arxiv.org/html/2607.13104v2#S8.T6)
already examined reporting of repeated updates, evaluation independence,
budgets, resources and retention. They identified explicit regression or
retention checks in **19 of 162** selected empirical studies. This is a count
of reporting practices in their sample. It does not mean that 143 methods
forgot, nor that 19 methods worked.

A complementary unit is the **individual comparison**, linked to its precise
version and any later intervention. For example, removing a proof library and
its generator together tests a package. Preventing sharing across problems
tests a narrower claim. [The two experiments](ATTRIBUTION.md#a-worked-example-a-growing-library-of-proofs)
do not warrant the same conclusion. The next review should look for a
similarly discriminating pair for each major class, especially coupled
adaptation and topology.

Publication dates above identify the inspected records, not each review's
last search date. Verify search windows and final versions from full text
before making a manuscript-level claim about novelty or temporal coverage.
