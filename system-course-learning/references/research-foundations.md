# Research Foundations

Use this file as a compact evidence map when revising the skill. Keep claims modest: these sources support learning-design principles, not a guarantee that every output will improve learning for every learner.

## Evidence Map

| Skill behavior | Evidence basis | How to apply it |
| --- | --- | --- |
| Retrieval-first review | Practice testing / test-enhanced learning | In after-class review, weekly review, and review reminders, ask for a small retrieval attempt before giving the full answer. |
| Source-cued retrieval cards | Practice testing plus cognitive load management | Show the lecture/source and a short recall cue so the learner can search memory in the right context without receiving the answer. |
| Source-grounded evidence lookup | Source-cued retrieval, feedback, cognitive load management, and evidence/uncertainty controls | Use machine retrieval or file/source lookup to find source material for explanations, post-answer feedback, review-card generation, and source audits, but do not let it reveal answers before learner retrieval or replace evidence-based mastery updates. |
| Spaced review | Distributed practice | Schedule active concepts across short and medium intervals instead of rereading everything at once. |
| Review asset plus scheduled card hooks | Retrieval practice, spacing, cognitive load management, and durable handoff design | After a full lecture or paper session, compress the material into a review asset, but schedule only a small high-value/shaky subset in `course-progress.md` so daily review is actionable. |
| Small pre-class chunks | Cognitive load theory | Explain 1-3 pages, one dense visual, or one hard concept at a time before asking the learner to perform. |
| Grounding-first abstraction learning | Concreteness fading, cognitive load management, and transfer research | For new abstract concepts, start with a concrete anchor or auto story bridge, map the reusable structure, then fade to the formal term, formula, metric, or framework. Do not wait for the learner to complain that the idea is abstract. |
| Unknown abstract concept detector | Cognitive load management, disciplinary language, and transfer research as local design guidance | In unfamiliar fields, assume the learner cannot yet identify which concepts are abstract. Proactively ground relationships, rules, guarantees, hidden mechanisms, metrics, formulas, model behavior, architecture, representations, and overloaded terms. |
| Auto Story Bridge / Concept fable entry | Concreteness fading, analogical encoding, curiosity/prediction-error as a local design hypothesis, and self-explanation research | Use a short story bridge proactively for high-abstraction or invisible-system concepts when it helps the learner form a mental model. Use the full fable/delayed-reveal version when requested, then force a formal story-to-concept map, analogy limits, assumptions, nearby-concept boundaries, and a tiny self-explain prompt. |
| Case comparison for transfer | Analogical encoding and worked-examples research | For high-value or high-abstraction concepts, use one near example and one farther example only when it helps reveal the common structure; do not let examples replace the abstraction. |
| Domain-jargon entry | Disciplinary language, technical vocabulary, and cognitive load research | Treat jargon as system map labels rather than isolated words. Build a layer map, explain each blocking term by role and input/action/output, then use small disambiguation checks to repair term boundaries. |
| Jargon disambiguation checks | Jargon quizzing plus retrieval-practice research | Use 2-3 low-pressure multiple-choice, matching, or "which layer?" checks after explanation to distinguish easily confused terms. Do not overclaim conceptual mastery from term-definition quiz performance. |
| Research-paper / field-entry reading | Active paper-reading guidance and disciplinary language research | Set a reading goal, identify the paper or document's purpose, then extract motivation, method/system, evidence, limits, and how it changes the learner's domain map. |
| Paper review assets | Active paper reading plus feedback and transfer practice | Convert completed paper reading into claim/evidence/uncertainty, method map, term roles, limits, and a few retrieval/transfer cards instead of a linear citation summary. |
| Visual inspection before chart claims | Multimedia learning and split-attention risks | Inspect diagram, chart, formula, screenshot, or table pages before explaining claims that depend on visual details. |
| 60-second self-explain | Self-explanation research | Use short sentence starters or partial rewrites after teaching, not as a quiz-first barrier. |
| Diagnostic feedback | Feedback research | Tell the learner what is correct, what is missing, why it matters, and the next tiny fix. |
| Transfer repair after examples | Self-explanation and transfer practice | When AI supplies an example, ask the learner for one nearby example so feedback becomes owned knowledge rather than passive reading. |
| Clean review artifact | Cognitive load and durable handoff design | Save the learning signal, not the whole automation transcript: goal, learner answer, diagnosis, correction, repair, status, and next review. |
| Bilingual ladder | Local design hypothesis informed by cognitive load and language scaffolding | Use concise Chinese for understanding and English for reusable technical output; do not present this as a standalone proven intervention. |
| Career bridge | Local transfer design | Connect concepts to Applied AI, DS, ML, Data Engineering, or interviews only when the link is natural and specific. |

## Abstraction Learning Rule

Use this chain for pre-class concepts that are hard to picture:

```text
Concrete anchor or auto story bridge -> structure map -> formal representation -> near/far comparison -> tiny transfer
```

Guardrails:

- Concrete examples lower the entry barrier, but they are not the learning goal.
- Make the entry method visible when the learner has asked for abstraction support; hidden grounding rules are easy for the assistant to skip and hard for the learner to trust.
- Do not wait for the learner to ask for a story bridge when the concept is high abstraction or invisible system logic; choose the route automatically.
- In unfamiliar fields, do not rely on the learner to label concepts as abstract; the system must scan for hidden relationships, rules, guarantees, mechanisms, formulas, architectures, representations, and overloaded terms.
- Always strip away distracting story details and name the general relationship.
- Return to the formal language the learner will need for assignments, interviews, formulas, code, or project work.
- Use near/far comparisons only for high-value or high-abstraction concepts; otherwise a single tiny example is enough.
- Treat the bilingual ladder as a local design choice, not as a direct research claim about bilingual instruction.

## Auto Story Bridge And Concept Fable Entry Rule

Use the short version proactively when a high-abstraction or invisible-system concept needs a mental model:

```text
short story/scenario -> formal concept name -> role map -> limit -> Simple English
```

Use the full version when the learner explicitly asks to understand a graduate-level concept through a fable, parable, allegory, story, metaphorical explanation, or delayed reveal:

```text
fable intuition -> delayed reveal -> formal definition -> story-to-concept map -> analogy limits -> assumptions/boundaries -> tiny self-explain -> transfer sentence
```

Mechanisms:

- Narrative can lower the entry barrier and make a high-abstraction structure easier to hold in working memory.
- Delayed reveal can increase curiosity and attention, but it can also create an illusion of understanding if the story is not mapped back to formal structure.
- The learning value comes from the reveal and mapping step, not from the story alone.

Guardrails:

- Use one concept only.
- Start with a visible learning route line, but do not reveal the concept name too early when delayed reveal is part of the request.
- Do not use suspense when the user needs a direct assignment answer, proof, formula derivation, or source-grounded claim.
- After the reveal, strip away distracting story details and name the reusable formal relationship.
- Always include where the analogy breaks so the learner does not over-transfer the fable.
- End with a small self-explain prompt or transfer sentence, not a long quiz.

## Jargon And Field-Entry Rule

Use this chain when a field feels like acronyms, product names, vendor tools, or overloaded words:

```text
Domain layer map -> term role card -> confused-with boundary -> tiny example -> disambiguation check -> transfer sentence
```

Mechanisms:

- Jargon can support expert communication but block outsiders, especially when the same word carries field-specific meanings.
- Technical vocabulary learned through a second language can be incomplete or imprecise, so bilingual scaffolding should check meaning boundaries, not only pronunciation or translation.
- Brief jargon quizzes can improve definition-focused learning, but limited transfer means they must be paired with examples, system roles, and application prompts.
- Paper reading is easier when the learner has a goal and asks a small set of active-reading questions instead of reading linearly from start to finish.

Guardrails:

- Do not turn jargon learning into a long glossary.
- Do not treat product/tool names such as `Kafka`, `Spark`, `Snowflake`, or `Marquez` as if their English word roots explain their function.
- Separate ordinary English meaning from domain meaning, such as `metric` in product analytics versus pipeline monitoring.
- Use multiple-choice only as one small disambiguation tool after explanation; it is not a replacement for worked examples or transfer.
- For industrial fields such as Data Engineering, official docs, architecture overviews, and survey/review papers may be more useful entry points than the oldest primary paper.

## Source-Grounded Evidence Rule

Use this chain when turning the learning workflow into a source-grounded assistant or optional RAG project:

```text
source map -> chunks with metadata -> retrieval test -> optional embeddings/index -> source-grounded generation -> learning-state update from learner evidence
```

Mechanisms:

- Retrieval practice still needs human effort before the answer is revealed.
- Source metadata and small chunks reduce irrelevant search load when the learner or assistant needs evidence.
- Diagnostic feedback is stronger when it can compare the learner answer with the relevant source.
- Infrastructure can add extraneous load if it appears before source quality and retrieval usefulness are proven.

Guardrails:

- Do not call file lookup a full RAG pipeline unless chunking, retrieval, and source-grounded generation exist.
- Do not use the retriever to answer Review Reminder cards before the learner attempts recall.
- Do not infer mastery from retrieved content; mastery requires learner answer evidence and repair when needed.
- Do not add vector DB/cloud services before a source map and small retrieval test set are working.

## Core Sources

- Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249-255. https://doi.org/10.1111/j.1467-9280.2006.01693.x
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354-380. https://doi.org/10.1037/0033-2909.132.3.354
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology. *Psychological Science in the Public Interest, 14*(1), 4-58. https://doi.org/10.1177/1529100612453266
- Fyfe, E. R., McNeil, N. M., Son, J. Y., & Goldstone, R. L. (2014). Concreteness fading in mathematics and science instruction: A systematic review. *Educational Psychology Review, 26*(1), 9-25. https://doi.org/10.1007/s10648-014-9249-3
- Kaminski, J. A., Sloutsky, V. M., & Heckler, A. F. (2008). The advantage of abstract examples in learning math. *Science, 320*(5875), 454-455. https://doi.org/10.1126/science.1154659
- Gentner, D., Loewenstein, J., & Thompson, L. (2003). Learning and transfer: A general role for analogical encoding. *Journal of Educational Psychology, 95*(2), 393-408. https://doi.org/10.1037/0022-0663.95.2.393
- Atkinson, R. K., Derry, S. J., Renkl, A., & Wortham, D. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181-214. https://doi.org/10.3102/00346543070002181
- Chi, M. T. H., de Leeuw, N., Chiu, M. H., & LaVancher, C. (1994). Eliciting self-explanations improves understanding. *Cognitive Science, 18*(3), 439-477. https://doi.org/10.1207/s15516709cog1803_3
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science, 12*(2), 257-285. https://doi.org/10.1016/0364-0213(88)90023-7
- Mayer, R. E., & Moreno, R. (2003). Nine ways to reduce cognitive load in multimedia learning. *Educational Psychologist, 38*(1), 43-52. https://doi.org/10.1207/S15326985EP3801_6
- Hattie, J., & Timperley, H. (2007). The power of feedback. *Review of Educational Research, 77*(1), 81-112. https://doi.org/10.3102/003465430298487
- Lucy, L., Dodge, J., Bamman, D., & Keith, K. A. (2023). Words as gatekeepers: Measuring discipline-specific terms and meanings in scholarly publications. *Findings of the Association for Computational Linguistics: ACL 2023*, 6929-6947. https://doi.org/10.18653/v1/2023.findings-acl.433
- Shulman, H. C., & Bullock, O. M. (2020). Don't dumb it down: The effects of jargon in COVID-19 crisis communication. *PLOS ONE, 15*(10), e0239524. https://doi.org/10.1371/journal.pone.0239524
- Gablasova, D. (2015). Learning technical words through L1 and L2: Completeness and accuracy of word meanings. *English for Specific Purposes, 39*, 62-74. https://doi.org/10.1016/j.esp.2015.04.002
- Pan, S. C., Cooke, J., Little, J. L., McDaniel, M. A., Foster, E. R., Connor, L. T., & Rickard, T. C. (2019). Online and clicker quizzing on jargon terms enhances definition-focused but not conceptually focused biology exam performance. *CBE-Life Sciences Education, 18*(4), ar54. https://doi.org/10.1187/cbe.18-12-0248
- Carey, M. A., Steiner, K. L., & Petri, W. A., Jr. (2020). Ten simple rules for reading a scientific paper. *PLOS Computational Biology, 16*(7), e1008032. https://doi.org/10.1371/journal.pcbi.1008032
