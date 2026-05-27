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
