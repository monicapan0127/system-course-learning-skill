# Real Use Log

Use this file only for skill maintenance notes from real learning runs. Do not store private course progress here; use the project-level `System Course Learning Workflow/course-progress.md` for learner state.

## Entry Template

```text
Date:
Context:
What happened:
Expected behavior:
Evidence:
Diagnosis:
Skill change needed:
Follow-up validation:
```

## 2026-07-08 Pre-class Navigation Map depth

Date: 2026-07-08
Context: During ECON511 Lecture 6 pre-class work from `6.pptx`, the first navigation map was too directory-like. The learner asked for the map to be more expanded, detailed, and logical, and asked to use China rather than Australia as the running example.
What happened:
- The workflow produced a useful but shallow map: it listed slide groups and major topics, but did not fully explain the lecture's reasoning chain or why one module leads to the next.
- A later repair used a better chain, such as `GNE -> GDP -> GNI -> GNDI -> CA -> FA -> external wealth`, but that behavior was not yet explicit enough in the reusable skill rules.
Expected behavior:
- A `Pre-class Navigation Map` should be a logic map, not a table of contents.
- It should show the lecture-level big question, a learner-relevant running concrete anchor, the master formula/process spine, module arcs, why each section leads to the next, priority slides, and the first tiny teaching chunk.
- If the learner corrects the anchor case, such as asking for China instead of Australia, subsequent maps and explanations should adopt that anchor.
Evidence:
- User wording: `Navigation Mapk可以再展开一些，要详细要有逻辑` and earlier `举例从中国开始而不是澳洲`.
Diagnosis:
- Behavior/instruction issue in the pre-class intake and template layer.
- The existing instruction said to create a compact navigation map but did not define the minimum logic depth needed for unfamiliar economics lectures.
Skill change needed:
- Add a `Pre-class Navigation Map Depth Rule` to `SKILL.md`.
- Update the `Pre-class Navigation Map` template so future outputs include big question, running anchor, master spine, module arcs, priority path, and first tiny chunk.
Follow-up validation:
- Validate the installed skill.
- Forward-test can be skipped for this narrow template/instruction patch; the real ECON511 example already supplies a concrete expected behavior.

## 2026-05-28 Unknown abstract concept detector

Date: 2026-05-28
Context: After ETL study was finished, the user noted that future unfamiliar domains will contain abstract concepts they cannot identify in advance and should not have to request help for.
What happened:
- Previous updates covered visible abstraction entry and automatic story bridge, but still needed a general detector for unfamiliar fields beyond known ETL examples.
Expected behavior:
- In any unfamiliar field, the system scans new concepts for hidden relationships, rules, guarantees, mechanisms, formulas, architectures, representations, model behavior, metrics, and overloaded domain terms.
- If a concept matches those signals, the system uses visible abstraction support automatically.
- The learner does not need to know or request that the concept is abstract.
Evidence:
- The user's ETL friction generalized from one topic to a broader problem: unfamiliar domains contain abstract concepts before the learner has enough schema to name them.
Diagnosis:
- Behavior/quality update.
- The workflow needed a domain-general detector, not a list of ETL-specific examples.
Skill change needed:
- Add `Unknown Abstract Concept Detector` to `SKILL.md`.
- Update templates, quality checklist, research foundations, and agent metadata.
Follow-up validation:
- Validate repo and installed copies.
- Commit only skill-related files, leaving unrelated `review-protocol.md` changes unstaged.

## 2026-05-28 Auto story bridge without user prompt

Date: 2026-05-28
Context: The user pointed out that normal learning cannot depend on them remembering to ask for fable-style learning.
What happened:
- The visible abstraction update still made full fable use depend too much on explicit user phrasing.
- The user wants the system to decide when story-based grounding is helpful during normal study.
Expected behavior:
- Use `Auto Story Bridge` proactively for high-abstraction or invisible-system concepts unless the user asks for a terse/direct answer.
- Keep normal-use story bridges short, then immediately map to the formal concept.
- Keep the longer delayed-reveal fable for explicit fable/story requests or concept-challenge moments.
Evidence:
- Prior ETL friction showed that concepts such as orchestration, idempotency, lineage, executors, and data contracts need a mental model before formal labels.
Diagnosis:
- Behavior/quality update.
- The workflow needed automatic route selection, not only visible route labels.
Skill change needed:
- Add automatic route selection to `SKILL.md`.
- Update templates, quality checklist, research foundations, and agent metadata so story bridging can trigger without user prompting.
Follow-up validation:
- Validate repo and installed copies.
- In future study, high-abstraction concepts should show `Abstraction entry: auto story bridge -> formal map` when that route is chosen.

## 2026-05-28 Visible abstraction entry

Date: 2026-05-28
Context: After adding `Concept Fable Entry`, the user pointed out that previous abstraction-learning methods had been added to the files but were not visibly used during real study, such as the ETL walkthrough.
What happened:
- The workflow had grounding-first and fable rules, but they could remain hidden as background principles.
- The user could not tell whether the assistant recognized a concept as abstract or whether the abstraction method was being used.
Expected behavior:
- Medium/high abstraction concepts should show a visible `Abstraction entry: ... -> formal map` route before explanation.
- User-requested fables should start with `Learning route: fable first, formal map after reveal` and then actually use the fable workflow.
- When unsure whether a concept feels abstract to the learner, treat it as abstract and ground it visibly.
Evidence:
- ETL-related concepts such as orchestration, idempotency, schema evolution, lineage, executors, and data contracts are abstract system guarantees or coordination patterns, not physical objects.
Diagnosis:
- Behavior/quality update.
- The earlier rule existed but was too easy to miss at use time.
Skill change needed:
- Add an abstractness detector and visible route-line requirement to `SKILL.md`.
- Add visible abstraction-entry requirements to templates, quality checklist, research guardrails, and agent metadata.
Follow-up validation:
- Validate repo and installed copies.
- In future learning turns, treat visible route lines as the smoke test that abstraction support is actually active.

## 2026-05-28 Concept fable entry

Date: 2026-05-28
Context: The user proposed a prompt that asks the assistant to choose a graduate-level concept from a domain, explain it indirectly through a fable, reveal the concept near the end, and then explain the real concept clearly.
What happened:
- The prompt is useful for entering abstract concepts, but could create a false feeling of understanding if the story is not mapped back to the formal concept.
- The user asked to add the method to the shared learning workflow.
Expected behavior:
- Use story/fable mode only when requested or clearly helpful for a high-abstraction concept.
- The fable should create intuition, then reveal the concept and return to a formal definition, mapping table, assumptions, analogy limits, nearby-concept boundaries, a small self-explain prompt, and `Simple English`.
Evidence:
- Existing workflow already uses grounding-first teaching, analogy repair, and concreteness fading.
- The added method extends those rules from small examples into a deliberate narrative-entry template.
Diagnosis:
- Behavior/resource/scientificity update.
- The change belongs in `system-course-learning` as an optional concept-entry mode, not as the default teaching mode for every slide.
Skill change needed:
- Add `Concept Fable Entry` rules to `SKILL.md`.
- Add a reusable template, quality checks, research guardrails, and agent metadata wording.
Follow-up validation:
- Validate repo and installed copies.
- Forward-test with a user-style fable prompt when time permits.

## 2026-05-28 Source-grounded learning boundary

Date: 2026-05-28
Context: The user asked whether the existing `system-course-learning` work should be reframed or extended as a RAG/agent project, then asked `update-skill` to choose the most stable MVP change with scientificity and feasibility.
What happened:
- The conversation exposed a useful but risky framing: `system-course-learning` is a strong agentic learning workflow, but should not be overclaimed as a full RAG pipeline before a real retrieval mechanism exists.
- The word `retrieval` could mean learner retrieval practice or machine retrieval, which creates a boundary risk in review reminders.
Expected behavior:
- The skill should keep the learning workflow as the agent layer and add evidence lookup as a support layer only when useful.
- The MVP should start with source maps, chunks, metadata, and retrieval tests before embeddings, vector DB, cloud services, or UI scope.
- Review Reminder mode must preserve closed-book learner retrieval and must not leak full answers through machine retrieval.
Evidence:
- Existing workflow already separates Review Reminder, Learner Answer Feedback, and evidence-based status updates.
- Existing research foundations support retrieval practice, source cues, feedback, spacing, and cognitive-load control, but do not prove a specific RAG stack.
Diagnosis:
- Behavior/resource/scientificity update.
- The change belongs in `system-course-learning` as an optional source-grounded evidence boundary, not as a replacement for the core learning loop.
Skill change needed:
- Add a compact source-grounded evidence lookup boundary to `SKILL.md`.
- Add a dedicated `references/rag-assisted-mvp.md` for optional RAG architecture, feasibility gates, research-to-rule chain, and resume wording boundaries.
- Update validation and quality checklist wording so future runs avoid RAG overclaiming and answer leakage.
Follow-up validation:
- Validate repo and installed copies.
- Forward-test with a user-style prompt about converting the workflow into a RAG/agent project.

## 2026-05-20 Course Review Reminder repair

Date: 2026-05-20
Context: Course Review Reminder automation generated a daily review card, learner answered Deep Learning basics, and the system updated `course-progress.md` too optimistically.
What happened:
- Automation had been configured as `gpt-5.4-mini` with `low` reasoning.
- `review-protocol.md` contained mojibake in the Chinese review template.
- Deep Learning basics were marked `solid` and moved to long-term review before the learner repaired important CNN/RNN/epoch wording errors.
- Feedback identified issues but did not require a complete reusable reference answer before progress update.
- The user wants scheduled review runs to behave like standalone fresh threads because review content and skill debugging often diverge.
Expected behavior:
- Daily reminder only produces retrieval cards and never updates files or judges mastery.
- Learner answers trigger diagnostic feedback, a complete reference answer, Simple English, a rewrite prompt, and a closed-answer mini practice.
- `复习完毕` is a completion/update cue, not proof of mastery.
- `solid` is only used when the answer is accurate or repaired after feedback.
Evidence:
- `course-progress.md` showed `Deep learning basics: ANN, dropout, CNN, RNN` as `solid` with long-term review on `2026-06-03`.
- Automation config showed `model = "gpt-5.4-mini"` and `reasoning_effort = "low"`.
- Review protocol template contained unreadable Chinese text.
Diagnosis:
- Behavior issue plus resource/template corruption plus automation model/config issue.
- The system treated completion and answer length as mastery evidence.
Skill change needed:
- Split review behavior into Daily Reminder Card, Learner Answer Feedback, and Review Completion Update.
- Add strict evidence-based status rules for `shaky`, `improving`, and `solid`.
- Replace mojibake review templates.
- Recommend GPT-5.5 / medium reasoning for Course Review Reminder.
Follow-up validation:
- Validate installed skill.
- Confirm installed and workspace mirror hashes match.
- Dry-run Deep Learning case: CNN/RNN/epoch errors must produce feedback and `improving`, not `solid`.

## 2026-05-20 Automation registration drift

Date: 2026-05-20
Context: After local Course Review Reminder repair, the user opened the Codex Automations page and it showed only creation templates, not the expected `Course Review Reminder` automation.
What happened:
- Local files existed under `.codex/automations/course-review-reminder/`, including `automation.toml` and `memory.md`.
- The Codex UI did not show a registered Course Review Reminder entry.
- No `automation_update` tool was exposed in the session to verify or create the UI registration.
Expected behavior:
- A repaired automation must be visible and active in the Codex Automations UI before it is treated as scheduled.
- Local TOML and memory files are repair artifacts, not proof of an active UI automation.
- Thread behavior, schedule, model, reasoning effort, workspace, next run, and last/test run must be verified separately.
Evidence:
- User screenshot showed the Automations page with template cards and a `+ 新建自动化功能` button, but no Course Review Reminder.
- Local search found the Course Review Reminder files but no registered UI state visible from available tools.
Diagnosis:
- Automation registration drift: local config existed, but UI registration was not verified and likely absent.
- Previous repair over-focused on local config and did not create a user-readable UI setup/verification checklist.
Skill change needed:
- `update-skill` must classify automation UI registration as a separate state from installed/local/GitHub sync.
- `system-course-learning` must pause learning/review mode when automation visibility is unclear and explain the state map.
- Add a project-level setup checklist for manually creating/verifying Course Review Reminder in Codex UI.
Follow-up validation:
- Verify the setup checklist exists.
- Validate installed skills after sync.
- Final reports must distinguish local automation artifact, Codex UI registration, and actual run evidence.

## 2026-05-21 Daily review source-cue and clean artifact friction

Date: 2026-05-21
Context: Course Review Reminder selected due items correctly, but the learner could not tell which lecture/session each retrieval prompt came from.
What happened:
- The Review Schedule already had `Source`, such as `AB Testing` and `Product I`.
- The reminder card displayed concept names and prompts but did not display `Source`, stage/due date, or a recall cue.
- The reminder risked giving a model-style `Simple English` sentence before the learner attempted retrieval.
- Raw automation transcripts were useful for debugging but too noisy for durable review notes or Notion-style knowledge capture.
Expected behavior:
- Each daily reminder card shows `来源 / Source`, a short `记忆线索 / Recall cue`, and stage/due date.
- Reminder cards provide retrieval prompts, not answers or mastery judgments.
- If more due items exist, the reminder names the next highest due item while leaving the rest scheduled.
- Large bundled concepts use a daily sub-focus or split future cards.
- Durable review artifacts compress the run into goal, learner answer, diagnosis, correction, repair, status update, and next review.
Diagnosis:
- Behavior/resource issue in the review protocol, not a new versioned workflow contract.
- Learning-science reason: source cues reduce irrelevant search load while preserving retrieval practice; transfer repair and clean artifacts protect ownership and reduce cognitive load.
Skill change needed:
- Patch current v1.8 review protocol, templates, quality checklist, research foundations, and runtime installed copy.

## 2026-05-20 Per-run project page ambiguity

Date: 2026-05-20
Context: While creating Course Review Reminder in the Codex Automations UI, the user clarified that "new thread" means a new visible conversation/page under the project for each daily review run.
What happened:
- The system previously used phrases such as `fresh thread` and `standalone run`.
- Those phrases mixed two different requirements: prompt-level context isolation and UI-level project page creation.
- The visible automation modal did not show an obvious `new conversation each run` or equivalent setting.
Expected behavior:
- The assistant must ask or infer whether `thread` means model context, existing automation page, or project sidebar conversation/page.
- If the user wants one page per daily review, the assistant must look for a real UI/tool setting and not claim the prompt can guarantee it.
- If no such setting exists, report that all runs may accumulate in one automation page and offer prompt-level standalone behavior only as a partial workaround.
Evidence:
- User said the desired behavior is each review creating a new page under the project, not Day 1 through Day 10 all in one page.
Diagnosis:
- Terminology issue plus automation capability uncertainty.
- The skill needed a stronger distinction between project binding, prompt standalone behavior, and per-run project conversation/page routing.
Skill change needed:
- Update `update-skill` automation checks to distinguish context isolation from visible project-page separation.
- Update Course Review Reminder setup checklist with project binding and per-run project page verification.
- Update `system-course-learning` to switch to automation maintenance when this routing question appears.
Follow-up validation:
- Verify installed `update-skill` and `system-course-learning` mention per-run project conversation/page behavior.
- Do not mark Course Review Reminder fully configured until an actual run confirms whether Codex creates a new page.

## 2026-05-29 Micro-answer review and completion boundary

Date: 2026-05-29
Context: Daily Guided Review asked for two short Simple English attempts. The learner answered with one sentence per card, then sent `复习完毕`.
What happened:
- The answers were directionally correct but covered phrase-level recall more than full mechanism recall.
- Feedback correctly supplied complete reference answers and kept both concepts at `improving`.
- Completion update needed to close the round without forcing more output while still avoiding an inflated `solid` status.
Expected behavior:
- A one-sentence Simple English attempt counts as valid retrieval evidence.
- The feedback stage should diagnose the short answer, then provide a complete independent reference answer.
- The completion stage may close a short-answer round conservatively as `improving` and schedule a short repair retrieval for missing mechanism or transfer evidence.
- Automation memory should distinguish selected, answered, feedback given, completed/progress updated, and assisted/not closed-book.
Diagnosis:
- Behavior issue in review protocol boundaries, not a new skill or versioned workflow.
- The workflow needed an evidence ladder: phrase recall can support `improving`, while `solid` needs mechanism-level or transfer-level evidence.
Skill change needed:
- Patch `system-course-learning` review instructions and review protocol reference.
- Sync the project-level `review-protocol.md` used by the current Course Review Reminder.
- Validate the skill and, if release is requested, sync installed/runtime and publish through the normal source-of-truth workflow.
