# How agents learn to improve themselves

[Full-text comparisons](CORE.md) · [Study lineages](LINEAGES.md) · [Evaluation designs](ATTRIBUTION.md) · [Survey map](README.md)

A web agent fails to book a trip. It can save the page it misunderstood,
write a rule about refundable fares, or build a function that checks a fare
before purchase. Each choice gives the next agent a different starting point.
A more ambitious agent uses that failure to design a practice case for the
whole team. Now the experience changes what other agents will learn.

This is the central idea of **self-evolution**: an agent uses the consequences
of its actions to change how it will act or learn next. Designers still choose
the initial objectives, interfaces and permissions. What moves into the system
is the work of proposing, testing and retaining some of its own changes.

Three decisions connect the field. **What should experience become?** A
record, a rule and an executable operation generalize in different ways.
**Who inherits it?** The same agent, a successor model and a population
have different uses for a solution. **Who shapes the next challenge?**
When the learner changes what a teacher, partner or judge learns in return,
self-evolution becomes reciprocal.

The comparisons below follow these decisions. Numbers refer to the authors’
experiments within each linked study. Each link leads to the method, result,
PDF location and primary source.

## What experience becomes

The six [update targets](../TAXONOMY.md) describe where a change lives.
Their most useful difference for a designer is **how the change reaches the
next decision**.

| What changes | How the next agent inherits it | When this pays off | Experiment that separates the mechanism |
| --- | --- | --- | --- |
| Parameters | A revised policy acts without consulting a log | The behavior recurs often across inputs | [EvolveR](CORE.md#evolver) removes retrieval and training separately. |
| Memory | The agent retrieves a case when the situation recurs | Local details matter and exceptions change | [CHIME](CORE.md#chime-credit-aware-hierarchical-memory-evolution) swaps the author of the memory while keeping its reader fixed. |
| Knowledge | A planner consults a reusable relation, predicate or proof | A principle applies under a new surface form | [ProofEvolve](CORE.md#proofevolve-neuro-symbolic-evolution-for-formal-automated-theorem-proving) holds the number of prior proofs constant and changes relevance. |
| Skills | A procedure specifies when and how to act | A sequence of decisions recurs across cases | [Search2Skill](CORE.md#search2skill) compares a procedure with caching the evidence that produced it. |
| Tools | The agent invokes a tested operation | Repeating the computation is costly or error-prone | [DynaSaur](CORE.md#dynasaur) keeps code generation available and varies accumulation. |
| Topology | The system routes work between roles differently | Coordination determines which expertise reaches a decision | [GPTSwarm](CORE.md#gptswarm) compares wiring at similar expected edge counts. |

Consider the transition from remembering a case to learning a procedure.
On held-out MMLU-Pro History questions with search disabled, [Search2Skill](CORE.md#search2skill) reports
62.2% accuracy for induced skills, 58.3% for the same evidence cached
and 57.5% for direct answers. The cache preserved the material. The skill
also preserved a way to use it. [From Memory to Skills](CORE.md#from-memory-to-skills) makes that transition explicit:
a successful policy earns a trigger, a scope of application and a way to
verify execution.

Some capabilities need more than one home. In [EvolveR](CORE.md#evolver), agents both retrieve
distilled principles and learn a policy for applying them. Across seven QA
benchmarks, keeping both produced 0.382 exact match, compared with 0.340
without retrieval and 0.357 without reinforcement learning. The model learns
**how to consult** a body of experience that remains separately editable.
[Mem²Evolve](CORE.md#memevolve) takes this division further: an agent can call an existing tool
or use its experience to build the tool it lacks.

## A short memory for acting, a longer history for learning

Two readers have different needs. An executor needs a concise rule it can
apply now. The agent editing that rule needs to know which alternatives
failed, what they broke and why a previous version survived. Sending the
entire history to both wastes context. Throwing away the rejected alternatives
makes the next editor repeat work.

Three independent designs converge on this division of labor:

- [SkillHone](CORE.md#skillhone) keeps diagnoses and rejected edits available to later editors. On
  open-web GAIA, the authors report 64.6% accuracy with this history and
  51.2% when keeping only the latest skill.
- [Darwin Gödel Machine](CORE.md#darwin-gödel-machine) keeps executable ancestors. On its SWE-bench subset, the archive
  policy solved 50.0% of cases, greedy parent choice 39.7%, and keeping only
  the latest valid agent 23.0%. An older branch can still be a good parent.
- [MANTA: Multi-Agent Network Topology Adaptation](CORE.md#manta-multi-agent-network-topology-adaptation) revises connections during a task and accumulates a playbook
  across tasks. Freezing the playbook and suppressing graph changes each
  reduce success. Fast coordination and slower learning work together.

The next design question is how much history belongs on each path. A useful
experiment would fix the executor’s prompt budget and vary only the editor’s
access to rejected changes. Count repeated mistakes, time to recover after a
regression and performance on tasks whose requirements have changed.

## Who inherits an improvement?

A new task may keep the same executor. A new executor may face the same task.
The evidence is easiest to read as a set of transfers.

| What moves | What changes | What the comparison reveals |
| --- | --- | --- |
| Retrieved experience in [CHIME](CORE.md#chime-credit-aware-hierarchical-memory-evolution) | Memory donor | On BFCL-v4, Qwen3.5-Flash reached 73.91% with its own or DeepSeek’s memories, versus 70.86% without them. The reverse transfer fell short of the recipient’s own memory. |
| Skill bundle in [CoEvoSkills](CORE.md#coevoskills) | Skill author | On SkillsBench, GPT-5.2 passed 29.6% unaided, 65.0% with Claude Opus 4.6 skills and 69.8% with its own. |
| Workflow in [AFlow](CORE.md#aflow) | Executor used during search | On HumanEval, each model reached 94.7% pass@1 with its own tailored workflow. Swapping workflows gave 93.9% for DeepSeek-V2.5 and 90.8% for GPT-4o-mini. |
| Role structure in [ADAS](CORE.md#adas) | Task family | A design discovered on MGSM led debate on GSM8K (69.5% vs 43.6%) and trailed on MMLU (62.4% vs 65.6%). |

For a service replacing its foundation model, the practical question is
whether its accumulated expertise can move with it. A migration test should
compare the new model with an empty store, the inherited store, and experience
it collected itself under a stated budget. Run the swap in both directions.
A strong teacher may produce procedures that a weaker reader cannot execute;
a weaker teacher may record details that a stronger reader would otherwise skip.

### A head start or a faster learner?

Imagine replacing every agent on a team but keeping its lab notebook.
The first test measures what the new team can do with that notebook.
The next tests ask whether the team now learns more from each experiment.
A library of finished solutions can give the team a head start. A record
of failed trials and the tests that exposed them might change which
experiments the team runs next.

To separate these effects, give identical recipients an empty store, a
donated store or a store they built themselves. In each case compare a
frozen store with one the recipient can revise. Measure the initial score,
then track progress on fresh tasks at matched feedback and compute budgets.
Compare learning from matched starting scores as well: a team near the
ceiling has less room to improve. Finally, pass the revised store to a
third team. What compounds across generations is the part of the gain
that another learner can use and build on.

## From self-evolution to co-evolution

An agent can learn in company without its partners changing at all.
**Co-evolution starts when one participant’s update changes the learning
conditions of another, and the response feeds back.** The participants may be
roles inside one system. The [co-evolution collection](CORE.md#co-evolution)
also includes designs near this boundary, useful for seeing where the return
path enters.

| Relationship | What travels in each direction | Revealing comparison |
| --- | --- | --- |
| Explorer ↔ explorer | A branch publishes a solution or failed lead. Others redirect their searches and return new evidence. | [CORAL](CORE.md#coral) compares four collaborators with the **best of four** independent searches. The resulting kernel ran in 1,103 versus 1,180 cycles. |
| Teacher ↔ solver | The solver exposes its uncertainty. The teacher changes the problems the solver will train on. | [Agent0](CORE.md#agent0) reports 58.2 average math points with both roles learning, 46.8 without curriculum-agent training. |
| Skill ↔ test | A failing test motivates a repair. The revised skill exposes where the next test should be stronger. | [CoEvoSkills](CORE.md#coevoskills) uses an oracle to select bundles. [OpenSkill](CORE.md#openskill) builds virtual tests from visible inputs. They differ in who supplies the signal for accepting a change. |
| Judge ↔ solver | Changing solutions produce preference pairs. A revised judge then changes which outputs receive credit. | [J-Zero](CORE.md#j-zero) reports 20.81 versus 16.37 points on unverifiable tasks with a learning versus frozen judge; the corresponding verifiable scores were 54.38 and 52.72. |

An evolving environment is a particularly instructive boundary case.
[Environment Evolution](CORE.md#environment-evolution-for-terminal-agents) constructs task lineages before the learner reaches them.
Performance unlocks harder descendants. The **schedule** responds to the
learner. In [Agent0](CORE.md#agent0), the **generator** also learns from the solver.
A frozen syllabus, adaptive selection from that syllabus and a teacher that
creates new problems are three different designs for a curriculum.

Over longer horizons, a population also has to preserve useful diversity.
[Group-Evolving Agents](CORE.md#group-evolving-agents-gea) selects parents by behavior as well as performance. A natural next
test asks whether an archive can recover an old competence after several
generations under a new objective. Open-ended progress would be especially
compelling if the population kept finding distinct, useful strategies on
problems that none of its members had seen during selection.

## How to tell what changed

A useful evaluation follows an improvement through its life. Four experiments
answer different parts of the question.

1. **Formation.** Starting from the same agent, which feedback should it trust?
   In [GRASP](CORE.md#grasp), selecting skill edits with a development probe reached 88.8%
   held-out accuracy, compared with 70.8% for proposer choice and 67.2%
   for random selection at matched compute. Selection is part of the learning
   algorithm.
2. **Use.** Freeze the learned state and vary access to it. In [ProofEvolve](CORE.md#proofevolve-neuro-symbolic-evolution-for-formal-automated-theorem-proving),
   retrieving eight relevant proofs yielded 53.4% solved versus 49.6% for
   eight random proofs and 49.5% without examples in the single-attempt
   ablation. [SkillShift-Bench](CORE.md#skillshift-bench) fixes the library instead and improves the choice
   of when to call it. These experiments suggest different remedies for a
   weak library: improve its contents, retrieval or execution.
3. **Persistence.** Retest earlier capabilities after subsequent changes.
   On the same 86 held-out retail tasks, [Recuris](CORE.md#recuris) reports 54.07%, 71.51%
   and 63.37% at the initial, second and final checkpoints of one run.
   A team deploying the latest version would gain over the original and lose
   ground relative to an earlier release. [The drift study](CORE.md#are-self-evolving-agents-continual-learners) separates the speed of
   adaptation from interference across blocks.
4. **Return on compute.** Ask what more search would buy. In [the library audit](CORE.md#is-this-llm-library-learning),
   reducing LEGO-Prover’s cost changed the comparison with DSP from a lead
   to a deficit for o3-mini on a subset of miniF2F. The adjusted Llama3.1
   comparison on the full set still favored LEGO-Prover. Budget and
   executor belong beside each effect.

These experiments turn a broad question about durability into a diagnosis.
A growing library, a better retrieval rule, a more effective reader and an
extra minute of search can all produce similar-looking score curves. They
call for different engineering investments. The [worked examples](ATTRIBUTION.md)
show how to distinguish them.

## Where the field is heading

**Services will learn at different speeds.** An agent can change a retrieval
decision immediately, promote a tool after replay, and train a new policy
when the evidence justifies the cost. The [alarm triage study](CORE.md#tool-making-and-self-evolving-llm-agents-in-low-latency-systems)
gives a concrete reason to separate these clocks. Keeping Qwen3 32B and
the subagent structure fixed, moving code generation offline cut normalized
median latency from 100 to 58. A release decision should weigh the cost of
building and maintaining the tool against calls saved over its useful life.
[AgentFactory](CORE.md#agentfactory) illustrates why that calculation must include work done inside subagents.

**Portable expertise could outlive a model release.** A team that stores
procedures with their triggers, tests and known exceptions can measure what
survives a model upgrade. The first useful standard may be a small suite of
tasks that a new executor must pass with the inherited library, including
cases where it should decline to use a skill. [The rule revision study](CORE.md#when-useful-experience-fails-silently) shows why: revising a
rule broadly solved two more changed cases than a targeted edit but lost all
35 previously solved unaffected cases in the tax panel.

**The ability to improve may itself become transferable.** In [VERSE](CORE.md#verse),
letting the optimizer revise itself helped Meta-Harness and hurt AHE on the
same task set. That difference suggests a concrete research program: move
an experienced optimizer to a fresh agent, reset the agent’s solutions and
compare learning curves under equal feedback budgets. If the advantage
survives, the system has passed on a way to learn.

The long-term opportunity is a division of labor across generations. One
agent discovers a technique, another finds its limits, and a third turns it
into a reliable operation. The most valuable inheritance may be the ability
to tell when that operation needs to change.
