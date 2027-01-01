# Resource inventory

Generated from [README](../../README.md) and [evidence records](reviews.json).
Do not edit directly: run `node scripts/build-survey-catalog.mjs`.

234 distinct entries. Source profiles describe linked artifacts.
Evidence status refers to the full card in reviews.json. A study without a card
can still have a [full-text comparison](CORE.md) for a specific question.

The four status columns partition each row. Comparisons count cards with all seven comparison fields, including unresolved cases. They are not another status or a count of successful interventions.

| Section | Entries | Not extracted | Needs review | Source-checked | Evidence-reviewed | Comparisons |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Start Here | 10 | 10 | 0 | 0 | 0 | 0 |
| Resource Map | 167 | 118 | 4 | 45 | 0 | 39 |
| Benchmarks and Evaluation | 50 | 32 | 0 | 18 | 0 | 13 |
| Articles and Technical Posts | 3 | 3 | 0 | 0 | 0 | 0 |
| Related Awesome Lists | 4 | 4 | 0 | 0 | 0 | 0 |
| Total | 234 | 167 | 4 | 63 | 0 | 52 |

## Method coverage

By primary placement only, including background methods. Co-evolution is a relationship, not a seventh internal artifact.

| Primary placement | Entries | Not extracted | Needs review | Source-checked | Evidence-reviewed | Comparisons |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Parameters | 15 | 9 | 1 | 5 | 0 | 5 |
| Memory | 36 | 27 | 0 | 9 | 0 | 6 |
| Knowledge | 12 | 4 | 0 | 8 | 0 | 6 |
| Skills | 44 | 35 | 1 | 8 | 0 | 7 |
| Tools | 9 | 2 | 1 | 6 | 0 | 7 |
| Topology | 35 | 30 | 0 | 5 | 0 | 5 |
| Co-evolution | 16 | 11 | 1 | 4 | 0 | 3 |

## Start Here

| Resource | Primary category / role | Source profile | Evidence status |
| --- | --- | --- | --- |
| [A Survey of Self-Evolving Agents: What, When, How, and Where to Evolve on the Path to Artificial Super Intelligence](https://arxiv.org/abs/2507.21046) | Start Here | paper-linked | not-extracted |
| [Lifelong Learning of Large Language Model Based Agents: A Roadmap](https://ieeexplore.ieee.org/document/11328884/) | Start Here | paper-linked | not-extracted |
| [Beyond Scaling: A Survey of Data-Efficient Learning for LLM Agents](https://ijcai.org/proceedings/2026/893) | Start Here | paper-linked | not-extracted |
| [A Review on Test-Time Scaling for Agentic Large Language Models](https://ijcai.org/proceedings/2026/859) | Start Here | paper-linked | not-extracted |
| [Endogenous Observations in Agent Self-Evolution: A Survey](https://aclanthology.org/2026.findings-emnlp.1196/) | Start Here | paper-linked | not-extracted |
| [From Storage to Experience: A Survey on the Evolution of LLM Agent Memory Mechanisms](https://aclanthology.org/2026.findings-acl.2069/) | Start Here | paper-linked | not-extracted |
| [Beyond Static Agents: A Six-Dimensional Taxonomy and Survey of Self-Evolving LLM Agents for Healthcare](https://ieeexplore.ieee.org/document/11641551/) | Start Here | paper-linked | not-extracted |
| [Self-Improvements in Modern Agentic Systems: A Survey](https://arxiv.org/abs/2607.13104) | Start Here | paper-linked | not-extracted |
| [A Comprehensive Survey of Self-Evolving AI Agents: A New Paradigm Bridging Foundation Models and Lifelong Agentic Systems](https://arxiv.org/abs/2508.07407) | Start Here | paper-linked | not-extracted |
| [A Survey on Self-Evolution of Large Language Models](https://arxiv.org/abs/2404.14387) | Start Here | paper-linked | not-extracted |

## Resource Map

| Resource | Primary category / role | Source profile | Evidence status |
| --- | --- | --- | --- |
| [AgentEvolver](https://github.com/modelscope/AgentEvolver) | Parameters | repository-only | not-extracted |
| [ARISE-RL: Reward-Gated Self-Evolution](https://arxiv.org/abs/2609.01058) | Parameters | paper-linked | not-extracted |
| [Astar](https://arxiv.org/abs/2608.27287) | Parameters | paper-linked | not-extracted |
| [Benchmark-as-Teacher](https://github.com/AutoMedBench/Benchmark-as-Teacher) | Parameters | paper-linked | not-extracted |
| [CAFE: Self-Improving Search Agents Need Co-Evolving Feedback](https://arxiv.org/abs/2608.24794) | Parameters | paper-linked | not-extracted |
| [DeepSearch-World](https://aclanthology.org/2026.emnlp-main.1117/) | Parameters | paper-linked | needs-review |
| [EvolveR](https://proceedings.mlr.press/v306/wu26bf.html) | Parameters | paper-linked | source-checked |
| [FlowBalance](https://arxiv.org/abs/2609.03241) | Parameters | paper-linked | not-extracted |
| [GenRubric](https://github.com/foggpoy/GenRubric) | Parameters | paper-linked | not-extracted |
| [Latch](https://arxiv.org/abs/2612.33056) | Parameters | paper-linked | source-checked |
| [PCPO: Population-Curated Policy Optimization](https://arxiv.org/abs/2609.38757) | Parameters | paper-linked | source-checked |
| [RecurSE: Bounded Recursive Self-Evaluation for LLM Rubric Judges](https://arxiv.org/abs/2608.24231) | Parameters | paper-linked | not-extracted |
| [Self-Rewarding Language Models](https://arxiv.org/abs/2401.10020) | Parameters | paper-linked | source-checked |
| [STaR](https://arxiv.org/abs/2203.14465) | Parameters | paper-linked | source-checked |
| [WebWorld](https://arxiv.org/abs/2608.30530) | Parameters | paper-linked | not-extracted |
| [A Self-Evolving Multi-Agent Framework Defense against LLM Jailbreak Attacks](https://arxiv.org/abs/2608.26008) | Memory | paper-linked | not-extracted |
| [A-Mem](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html) | Memory | paper-linked | source-checked |
| [APEx: Distillation of Agent Procedural Experience](https://arxiv.org/abs/2609.02253) | Memory | paper-linked | source-checked |
| [Areev](https://github.com/AreevAI/areev) | Memory | repository-only | not-extracted |
| [AutoMem](https://arxiv.org/abs/2608.14621) | Memory | paper-linked | not-extracted |
| [CHIME: Credit-Aware Hierarchical Memory Evolution](https://arxiv.org/abs/2609.02074) | Memory | paper-linked | not-extracted |
| [CrystalMem](https://arxiv.org/abs/2608.00303) | Memory | paper-linked | not-extracted |
| [DiagEvo](https://arxiv.org/abs/2609.00768) | Memory | paper-linked | not-extracted |
| [earcon](https://github.com/370540009gg-cmd/earcon) | Memory | repository-only | not-extracted |
| [Evolve](https://github.com/AgentToolkit/altk-evolve) | Memory | paper-linked | not-extracted |
| [EvolveBank](https://github.com/C10udsea/evolvebank) | Memory | repository-only | not-extracted |
| [EvoRec](https://arxiv.org/abs/2611.01977) | Memory | paper-linked | source-checked |
| [ExpeL](https://github.com/LeapLabTHU/ExpeL) | Memory | paper-linked | source-checked |
| [GeoForge](https://arxiv.org/abs/2608.10494) | Memory | paper-linked | not-extracted |
| [In-Context Abstraction Learning (ICAL)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/8ac50fd0a4eeeb1f077b17bb7c5353c3-Abstract-Conference.html) | Memory | paper-linked | source-checked |
| [KOPE: Experience-Driven Workflow and Experience Graph Memory](https://arxiv.org/abs/2608.25570) | Memory | paper-linked | not-extracted |
| [Living-Harness](https://arxiv.org/abs/2607.26598) | Memory | paper-linked | not-extracted |
| [Luclas](https://github.com/LuclasM/Luclas) | Memory | repository-only | not-extracted |
| [Membrane](https://github.com/brightjade/membrane) | Memory | paper-linked | not-extracted |
| [MemOS](https://github.com/MemTensor/MemOS) | Memory | repository-only | not-extracted |
| [MemSkill](https://github.com/ViktorAxelsen/MemSkill) | Memory | paper-linked | not-extracted |
| [MetaMem](https://github.com/OpenBMB/MetaMem) | Memory | paper-linked | source-checked |
| [MindForge](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f82cb74b5d40004cb96d1426fc12fccf-Abstract-Conference.html) | Memory | paper-linked | source-checked |
| [MixUA](https://arxiv.org/abs/2611.10439) | Memory | paper-linked | not-extracted |
| [OpenViking](https://github.com/volcengine/OpenViking) | Memory | repository-only | not-extracted |
| [R2-MAD: Remember and Reweight](https://github.com/KylJin/R2-MAD) | Memory | paper-linked | not-extracted |
| [Recuris](https://github.com/Gen-Verse/Recuris) | Memory | paper-linked | not-extracted |
| [Reflexio](https://github.com/ReflexioAI/reflexio) | Memory | repository-only | not-extracted |
| [Reflexion](https://github.com/noahshinn/reflexion) | Memory | paper-linked | source-checked |
| [ReMe](https://aclanthology.org/2026.findings-acl.829/) | Memory | paper-linked | source-checked |
| [RoMeRL](https://github.com/YOUNG-fnxm/RoMeRL) | Memory | paper-linked | not-extracted |
| [Rudder](https://github.com/Undertone0809/rudder) | Memory | repository-only | not-extracted |
| [SelfMem](https://arxiv.org/abs/2607.03726) | Memory | paper-linked | not-extracted |
| [SimSkill](https://github.com/qiliuchn/SimSkill-V1) | Memory | paper-linked | not-extracted |
| [SSE-Bio](https://github.com/ZhaohanM/SSE-Bio) | Memory | paper-linked | not-extracted |
| [Tree-of-Experience](https://arxiv.org/abs/2608.09044) | Memory | paper-linked | not-extracted |
| [Adaptive Reflective Interactive Agent (ARIA)](https://aclanthology.org/2025.emnlp-industry.115/) | Knowledge | paper-linked | source-checked |
| [CoEvoKG](https://github.com/lazzy1225/CoEvoKG) | Knowledge | paper-linked | not-extracted |
| [ContDa](https://github.com/Bingo-W/ContDa) | Knowledge | paper-linked | source-checked |
| [EvoOntology](https://github.com/ruc-datalab/EvoOntology) | Knowledge | paper-linked | source-checked |
| [InterPreT](https://www.roboticsproceedings.org/rss20/p034.html) | Knowledge | paper-linked | source-checked |
| [IntKB](https://aclanthology.org/2020.coling-main.490/) | Knowledge | paper-linked | source-checked |
| [KNOWBOT](https://aclanthology.org/N15-1086/) | Knowledge | paper-linked | source-checked |
| [Knowledge-Centric Self-Improvement](https://github.com/recursive-knowledge/KSI) | Knowledge | paper-linked | not-extracted |
| [LEGO-Prover](https://proceedings.iclr.cc/paper_files/paper/2024/hash/85dca46374dc0f27b4bb5f265b3d17f0-Abstract-Conference.html) | Knowledge | paper-linked | source-checked |
| [ProofEvolve: Neuro-Symbolic Evolution for Formal Automated Theorem Proving](https://arxiv.org/abs/2608.26334) | Knowledge | paper-linked | not-extracted |
| [RA-CRF](https://aclanthology.org/2026.findings-emnlp.1819/) | Knowledge | paper-linked | source-checked |
| [VISA: Agentic Self-Evolving Data Synthesis for Multimodal Instruction Following](https://arxiv.org/abs/2608.26013) | Knowledge | paper-linked | not-extracted |
| [Agent Workflow Memory (AWM)](https://proceedings.mlr.press/v267/wang25bx.html) | Skills | paper-linked | source-checked |
| [AgentDescent](https://github.com/Birfy/agentdescent) | Skills | paper-linked | not-extracted |
| [cambium](https://github.com/debarshi29/cambium) | Skills | repository-only | not-extracted |
| [CASCADE](https://arxiv.org/abs/2512.23880) | Skills | paper-linked | source-checked |
| [Coalition-Aware Skill Reliability](https://arxiv.org/abs/2608.22610) | Skills | paper-linked | not-extracted |
| [COBRA-Skills](https://github.com/Jerry-LuP/COBRA-Skills) | Skills | repository-only | not-extracted |
| [CoEvoSkills](https://github.com/Zhang-Henry/CoEvoSkills) | Skills | paper-linked | not-extracted |
| [CoSkill](https://github.com/jinyuan-cookie/CoSkill) | Skills | paper-linked | not-extracted |
| [ERSkill](https://arxiv.org/abs/2608.12720) | Skills | paper-linked | needs-review |
| [Evo-Harness](https://github.com/A-EVO-Lab/a-evolve/tree/release/evo-harness) | Skills | paper-linked | not-extracted |
| [From Memory to Skills](https://arxiv.org/abs/2607.16621) | Skills | paper-linked | not-extracted |
| [GRASP](https://aclanthology.org/2026.emnlp-main.452/) | Skills | paper-linked | source-checked |
| [HypoForge](https://arxiv.org/abs/2608.25770) | Skills | paper-linked | not-extracted |
| [Learning Globally Reusable Skills for Coding Agents](https://arxiv.org/abs/2608.06153) | Skills | paper-linked | not-extracted |
| [Meta Context Engineering (MCE)](https://github.com/metaevo-ai/meta-context-engineering) | Skills | paper-linked | source-checked |
| [MUSE-Autoskill](https://arxiv.org/abs/2605.27366) | Skills | paper-linked | not-extracted |
| [OpenSkill](https://openlair.github.io/openskill/) | Skills | paper-linked | not-extracted |
| [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) | Skills | repository-only | not-extracted |
| [PILOT in the Loop](https://arxiv.org/abs/2608.26530) | Skills | paper-linked | not-extracted |
| [PRACTICE](https://arxiv.org/abs/2608.30760) | Skills | paper-linked | not-extracted |
| [RedEvoAgent](https://arxiv.org/abs/2608.27439) | Skills | paper-linked | not-extracted |
| [RethinkSkill](https://github.com/HKUST-KnowComp/rethinkskill) | Skills | paper-linked | not-extracted |
| [Retrospective Harness Optimization](https://github.com/wbopan/retro-harness) | Skills | paper-linked | not-extracted |
| [RewardHarness](https://github.com/TIGER-AI-Lab/RewardHarness) | Skills | paper-linked | not-extracted |
| [SAGE](https://aclanthology.org/2026.acl-long.69/) | Skills | paper-linked | not-extracted |
| [Search2Skill](https://arxiv.org/abs/2608.05245) | Skills | paper-linked | not-extracted |
| [self-evolve](https://github.com/DaizeDong/self-evolve) | Skills | repository-only | not-extracted |
| [SESA: Self-Evolving Search Agents](https://github.com/Zenghuang-Fu/SESA-Self-Evolving-Search-Agents) | Skills | paper-linked | not-extracted |
| [skill-up](https://github.com/alibaba/skill-up) | Skills | repository-only | not-extracted |
| [SkillAdam](https://github.com/ruc-datalab/SkillAdam) | Skills | paper-linked | source-checked |
| [SkillGLoW: Procedural-Family Skill Consolidation](https://arxiv.org/abs/2609.02217) | Skills | paper-linked | not-extracted |
| [SkillHEX](https://arxiv.org/abs/2608.05628) | Skills | paper-linked | not-extracted |
| [SkillHone](https://github.com/Tencent/SkillHone) | Skills | paper-linked | not-extracted |
| [SkillOpt](https://github.com/microsoft/SkillOpt) | Skills | paper-linked | not-extracted |
| [SkillOS](https://arxiv.org/abs/2605.06614) | Skills | paper-linked | source-checked |
| [SkillProx](https://github.com/Steven011018/SkillProx) | Skills | paper-linked | not-extracted |
| [SkillZip](https://arxiv.org/abs/2608.11079) | Skills | paper-linked | not-extracted |
| [SkillZip Pro](https://arxiv.org/abs/2608.30785) | Skills | paper-linked | not-extracted |
| [TRACE](https://github.com/Darwin-Agent/Car-bench-TRACE) | Skills | paper-linked | not-extracted |
| [Voyager](https://github.com/MineDojo/Voyager) | Skills | paper-linked | source-checked |
| [When Self-Evolution Backfires](https://arxiv.org/abs/2608.05810) | Skills | paper-linked | not-extracted |
| [WikiSkill](https://arxiv.org/abs/2608.27454) | Skills | paper-linked | not-extracted |
| [xskill](https://github.com/SkillNerds/xskill) | Skills | paper-linked | not-extracted |
| [XSkill (multimodal agents)](https://proceedings.mlr.press/v306/jiang26aq.html) | Skills | paper-linked | source-checked |
| [AgentFactory](https://github.com/zzatpku/AgentFactory) | Tools | paper-linked | source-checked |
| [CRAFT](https://proceedings.iclr.cc/paper_files/paper/2024/hash/af31604708f3e44b4de9fdfa6dcaa9d1-Abstract-Conference.html) | Tools | paper-linked | source-checked |
| [DynaSaur](https://proceedings.colm.cc/paper_files/paper/2025/hash/ffe44976d273c8e5bb4b9ae2ebe746e2-Abstract-Conference.html) | Tools | paper-linked | source-checked |
| [GATE](https://aclanthology.org/2026.acl-long.87/) | Tools | paper-linked | needs-review |
| [LATM](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed91353f700d113e5d848c7e04a858b0-Abstract-Conference.html) | Tools | paper-linked | source-checked |
| [LearnAct](https://proceedings.colm.cc/paper_files/paper/2024/hash/86d1ab582afb247ccaa84bec4a7e24f7-Abstract-Conference.html) | Tools | paper-linked | source-checked |
| [Mem²Evolve](https://buaa-irip-llm.github.io/Mem2Evolve/) | Tools | paper-linked | not-extracted |
| [SciToolAgent-Evo](https://arxiv.org/abs/2607.28692) | Tools | paper-linked | not-extracted |
| [Tool-Making and Self-Evolving LLM Agents in Low-Latency Systems](https://aclanthology.org/2026.emnlp-industry.154/) | Tools | paper-linked | source-checked |
| [A-Evolve](https://github.com/A-EVO-Lab/a-evolve) | Topology | paper-linked | not-extracted |
| [A-SR: Self-Evolving Agentic LLMs for Symbolic Regression](https://arxiv.org/abs/2608.04872) | Topology | paper-linked | not-extracted |
| [ADAS](https://github.com/ShengranHu/ADAS) | Topology | paper-linked | source-checked |
| [AegisEvo](https://github.com/ETOLucy/AegisEvo) | Topology | repository-only | not-extracted |
| [AFlow](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5492ecbce4439401798dcd2c90be94cd-Abstract-Conference.html) | Topology | paper-linked | source-checked |
| [AgentSquare](https://github.com/tsinghua-fib-lab/AgentSquare) | Topology | paper-linked | source-checked |
| [AutoDesign](https://github.com/Yaxin9Luo/AutoDesign) | Topology | paper-linked | not-extracted |
| [CausalForge](https://github.com/Jiyuan-Tan/CausalForge) | Topology | paper-linked | not-extracted |
| [CineForge: Self-Improving Agents for Long-Horizon Video Generation](https://arxiv.org/abs/2608.29621) | Topology | paper-linked | not-extracted |
| [Darwin Gödel Machine](https://github.com/jennyzzt/dgm) | Topology | paper-linked | source-checked |
| [EMAS: Evolving Multi-Agent System](https://github.com/cf3i/Evolving-Multi-Agent-System) | Topology | paper-linked | not-extracted |
| [EvoAgentX](https://github.com/EvoAgentX/EvoAgentX) | Topology | paper-linked | not-extracted |
| [Factory](https://github.com/watt-mind/factory) | Topology | repository-only | not-extracted |
| [From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis](https://arxiv.org/abs/2608.25661) | Topology | paper-linked | not-extracted |
| [GPTSwarm](https://github.com/metauto-ai/GPTSwarm) | Topology | paper-linked | source-checked |
| [HarnessEvolve](https://arxiv.org/abs/2609.00829) | Topology | paper-linked | not-extracted |
| [HarnessLens](https://github.com/jhxu5214/HarnessLens) | Topology | paper-linked | not-extracted |
| [JIT-Agent](https://bingreeky.github.io/JIT-site) | Topology | paper-linked | not-extracted |
| [MANTA: Multi-Agent Network Topology Adaptation](https://arxiv.org/abs/2607.28527) | Topology | paper-linked | not-extracted |
| [Meta-Harness](https://github.com/davidyang07/Meta-Harness) | Topology | repository-only | not-extracted |
| [Meta^n: Recursive Self-Improvement through Emergent Depth](https://github.com/minnesotanlp/meta-n) | Topology | paper-linked | not-extracted |
| [MetaVideoAgent](https://github.com/Alibaba-VELLDEPTH/MetaVideoAgent) | Topology | paper-linked | not-extracted |
| [Naive Prompt Optimization](https://arxiv.org/abs/2608.27266) | Topology | paper-linked | not-extracted |
| [Open-Ended Optimization (OEO)](https://arxiv.org/abs/2608.09629) | Topology | paper-linked | not-extracted |
| [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve) | Topology | repository-only | not-extracted |
| [PersonaEvolve](https://github.com/HATS-ICT/PersonaEvolve) | Topology | paper-linked | not-extracted |
| [Proteus](https://github.com/proteus-evolve/Proteus) | Topology | repository-only | not-extracted |
| [Raven](https://github.com/EverMind-AI/Raven) | Topology | repository-only | not-extracted |
| [Reef](https://github.com/Human-Agent-Society/reef) | Topology | repository-only | not-extracted |
| [ROSClaw](https://github.com/ros-claw/rosclaw) | Topology | repository-only | not-extracted |
| [RSIHub](https://github.com/simple-agent-lab/RSIHub) | Topology | repository-only | not-extracted |
| [RubSE](https://tyxiong23.github.io/rubse) | Topology | paper-linked | not-extracted |
| [Self-Improving Agent Ecosystem](https://github.com/Git-on-my-level/self-improving-agent-ecosystem) | Topology | repository-only | not-extracted |
| [VideoHarness-RSI: Recursive Harness Self-Improvement for Long-Video Understanding](https://arxiv.org/abs/2608.24302) | Topology | paper-linked | not-extracted |
| [yoyo](https://github.com/yologdev/yoyo-evolve) | Topology | repository-only | not-extracted |
| [Agent0](https://github.com/aiming-lab/Agent0) | Co-evolution | paper-linked | source-checked |
| [CORAL](https://github.com/Human-Agent-Society/CORAL) | Co-evolution | paper-linked | not-extracted |
| [Double Ratchet](https://github.com/amazon-science/Self-Evolving-Agents-Double-Ratchet) | Co-evolution | paper-linked | not-extracted |
| [Environment Evolution for Terminal Agents](https://arxiv.org/abs/2609.04128) | Co-evolution | paper-linked | not-extracted |
| [Group-Evolving Agents (GEA)](https://github.com/UCSB-AI/GEA) | Co-evolution | paper-linked | source-checked |
| [HELIX](https://github.com/HKUDS/HELIX) | Co-evolution | paper-linked | not-extracted |
| [J-Zero](https://arxiv.org/abs/2608.26582) | Co-evolution | paper-linked | not-extracted |
| [MEGA: Self-Evolving Agent Optimization Infrastructure via Wisdom Graph](https://arxiv.org/abs/2608.10504) | Co-evolution | paper-linked | not-extracted |
| [SafeEvolve](https://github.com/MaoPopovich/SafeEvolve) | Co-evolution | paper-linked | not-extracted |
| [SBCO: Self-Supervised, Verifier-Grounded Harness Optimization](https://arxiv.org/abs/2608.10157) | Co-evolution | paper-linked | not-extracted |
| [Self-Modifying Lean Proof Agents](https://arxiv.org/abs/2607.17352) | Co-evolution | paper-linked | not-extracted |
| [SPLICE](https://arxiv.org/abs/2610.30790) | Co-evolution | paper-linked | source-checked |
| [Task-CoEvolve](https://arxiv.org/abs/2608.20169) | Co-evolution | paper-linked | not-extracted |
| [VERSE](https://github.com/wzekai/VERSE) | Co-evolution | paper-linked | source-checked |
| [WebEvolver](https://github.com/Tencent/SelfEvolvingAgent/tree/main/WebEvolver) | Co-evolution | paper-linked | not-extracted |
| [WebRL](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c66e1fcc9691aae706250638f36f681b-Abstract-Conference.html) | Co-evolution | paper-linked | needs-review |

## Benchmarks and Evaluation

| Resource | Primary category / role | Source profile | Evidence status |
| --- | --- | --- | --- |
| [AgentStream](https://github.com/Jasper-Yan/AgentStream) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [AI4AI-Bench](https://arxiv.org/abs/2608.20318) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [Are Self-Evolving Agents Continual Learners?](https://arxiv.org/abs/2610.25858) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [ASPIRE](https://arxiv.org/abs/2608.31111) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [Continual Skill Bench](https://github.com/gtynnn060110-hash/continual-skill-bench-final) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [Do Self-Evolving Agents Forget?](https://arxiv.org/abs/2605.09315) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [EmbodiedCLBench](https://github.com/PKU-VaLuE-Lab/EmbodiedCLBench) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [Evo-Bench](https://github.com/RUCAIBox/Evo-Bench) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [EvoHarnessBench](https://arxiv.org/abs/2609.04280) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [EvoMemBench](https://arxiv.org/abs/2605.18421) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [Experience-driven Lifelong Learning](https://arxiv.org/abs/2508.19005) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [FDABench2](https://arxiv.org/abs/2612.16865) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [FinEvo-Bench](https://arxiv.org/abs/2608.06144) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [MemoryArena](https://proceedings.mlr.press/v306/he26am.html) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [OAKS](https://aclanthology.org/2026.acl-long.1956/) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [PACE-Bench](https://github.com/thunlp/PACE-Bench) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [reef-eval](https://github.com/Human-Agent-Society/reef-eval) | Longitudinal and adaptation evaluation | repository-only | not-extracted |
| [RSIBench-Data](https://github.com/evolvent-ai/RSIBench-Data) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [S3Gym](https://arxiv.org/abs/2608.31100) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [SEAGym: An Evaluation Environment for Self-Evolving LLM Agents](https://github.com/antropy-research/SEAGym) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [SkillShift-Bench](https://aclanthology.org/2026.emnlp-main.1952/) | Longitudinal and adaptation evaluation | paper-linked | source-checked |
| [StudyBench](https://github.com/thunlp/StudyBench) | Longitudinal and adaptation evaluation | paper-linked | not-extracted |
| [tide-eval](https://github.com/Human-Agent-Society/tide-eval) | Longitudinal and adaptation evaluation | repository-only | not-extracted |
| [Are Online Skill and Memory Modules Always Worth Their Tokens?](https://aclanthology.org/2026.emnlp-main.1657/) | Reliability and evaluation controls | paper-linked | source-checked |
| [Auditing the Product, Not the Recursion](https://arxiv.org/abs/2610.27610) | Reliability and evaluation controls | paper-linked | source-checked |
| [Cheap Verifiers, Large Blind Spots](https://arxiv.org/abs/2609.01345) | Reliability and evaluation controls | paper-linked | not-extracted |
| [Do Agent Optimizers Compound?](https://arxiv.org/abs/2607.14004) | Reliability and evaluation controls | paper-linked | source-checked |
| [Does Failure Feedback Direct Agent Self-Modification?](https://arxiv.org/abs/2610.14662) | Reliability and evaluation controls | paper-linked | source-checked |
| [EvoAgentBench](https://aclanthology.org/2026.findings-emnlp.2344/) | Reliability and evaluation controls | paper-linked | source-checked |
| [Is This LLM Library Learning?](https://aclanthology.org/2026.eacl-long.163/) | Reliability and evaluation controls | paper-linked | source-checked |
| [Large Language Model Agents Are Not Always Faithful Self-Evolvers](https://proceedings.mlr.press/v306/zhao26aw.html) | Reliability and evaluation controls | paper-linked | source-checked |
| [On the Fragility of Self-Improving Agents](https://github.com/SalesforceAIResearch/self-improve-fragility) | Reliability and evaluation controls | paper-linked | not-extracted |
| [Phantom Gains](https://arxiv.org/abs/2608.20290) | Reliability and evaluation controls | paper-linked | not-extracted |
| [Sealed Exogenous Acceptance Loop (SEAL)](https://arxiv.org/abs/2607.24300) | Reliability and evaluation controls | paper-linked | not-extracted |
| [When Useful Experience Fails Silently](https://arxiv.org/abs/2612.38409) | Reliability and evaluation controls | paper-linked | source-checked |
| [Auditing Harness Tampering](https://arxiv.org/abs/2609.00069) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [Auditing Self-Evolution in Financial Agents](https://arxiv.org/abs/2608.17684) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [ECLIPSE](https://arxiv.org/abs/2608.30441) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [EVOMAL: Self-Poisoning in Self-Evolving Coding Agents](https://arxiv.org/abs/2608.25776) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [EvoSkill Injection](https://arxiv.org/abs/2608.30429) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [EvoUndo](https://arxiv.org/abs/2608.28363) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [HarnessRisk](https://github.com/Baiyajing/HarnessRisk) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [PerMemSafe](https://github.com/Greysahy/permemsafe) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [SIR: Self-Improving Red Teaming](https://arxiv.org/abs/2608.30207) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [SkillJack](https://github.com/Tencent/AI-Infra-Guard/tree/main/Research/SkillJack) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [Trust-Memevo (TAME)](https://aclanthology.org/2026.emnlp-main.2100/) | Safety, poisoning, and recoverability | paper-linked | source-checked |
| [When Experience Becomes Instruction](https://arxiv.org/abs/2608.05563) | Safety, poisoning, and recoverability | paper-linked | not-extracted |
| [AgentBench](https://github.com/THUDM/AgentBench) | General agent benchmarks | paper-linked | not-extracted |
| [GAIA](https://huggingface.co/gaia-benchmark) | General agent benchmarks | paper-linked | not-extracted |
| [SWE-bench](https://github.com/SWE-bench/SWE-bench) | General agent benchmarks | paper-linked | not-extracted |

## Articles and Technical Posts

| Resource | Primary category / role | Source profile | Evidence status |
| --- | --- | --- | --- |
| [AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) | Articles and Technical Posts | web-only | not-extracted |
| [AlphaEvolve: How our coding agent is scaling impact across fields](https://deepmind.google/blog/alphaevolve-impact/) | Articles and Technical Posts | web-only | not-extracted |
| [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) | Articles and Technical Posts | web-only | not-extracted |

## Related Awesome Lists

| Resource | Primary category / role | Source profile | Evidence status |
| --- | --- | --- | --- |
| [Awesome Self-Evolving Agents — EvoAgentX](https://github.com/EvoAgentX/Awesome-Self-Evolving-Agents) | Related Awesome Lists | repository-only | not-extracted |
| [Awesome Self-Evolving Agents — XMUDeepLIT](https://github.com/XMUDeepLIT/Awesome-Self-Evolving-Agents) | Related Awesome Lists | repository-only | not-extracted |
| [Awesome Self-Improving Agents](https://github.com/selfimproving-agent/Awesome-Self-Improving-Agents) | Related Awesome Lists | repository-only | not-extracted |
| [Awesome Self-Evolution of LLM](https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/Awesome-Self-Evolution-of-LLM) | Related Awesome Lists | repository-only | not-extracted |
