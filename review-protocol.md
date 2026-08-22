# Daily Guided Review Protocol

This protocol keeps daily review short, bilingual, and useful for real learning. The goal is not blind guessing, passive rereading, or fast check-off. The goal is:

```text
Daily Reminder Card -> learner retrieval -> diagnostic feedback -> complete reference answer -> learner repair -> evidence-based progress update -> archive
```

For saved daily reviews, use a private, gitignored learner-state directory:

```text
learner-state/daily-review.md
  -> learner fills the same file
  -> AI writes learner-state/reference-answer.md
  -> learner says 复习完毕 / review_done
  -> AI updates course-progress.md and archives the round under learner-state/archive/
```

The fixed files are live work surfaces, not permanent history. Archive only after the round is closed.

## Stage 1: Daily Reminder Card

Use this stage for scheduled automation and manual daily review checks.

Rules:
- Read `course-progress.md` as the source of truth.
- Select 1-2 concepts where `Due date <= today` and status is not `solid` or `done`.
- When selecting a row, carry over `Concept`, `Source`, optional `Asset / Card`, `Stage`, `Due date`, `Status`, `Priority`, `Retrieval points`, `Key English terms`, and `Retrieval prompt`; display only the learner-useful fields.
- Priority: overdue > due today > shaky/restudy > high priority > diagnostic retrieval > second retrieval.
- When due date, status, priority, and stage tie, preserve the original `Review Schedule` order.
- If too many concepts are due, show only 1-2 and say the rest remain scheduled.
- If more due items exist, name the next highest-priority remaining item with its `Source`; do not list the whole backlog.
- If automation memory is available, check the last 48 hours before final selection. Avoid concepts that were already selected, reviewed, or replaced in that recent window when at least 2 other due non-solid concepts are available. This prevents the daily automation from repeating yesterday's review just because `course-progress.md` was not updated after an assisted or notes-supported session.
- Do not update learner/course progress files during the reminder stage. Automation memory bookkeeping may happen only as separate run logging.
- Do not summarize lectures.
- Do not open or summarize a full review asset during the reminder stage unless the automation prompt explicitly permits it. The selected `course-progress.md` row should contain enough compact cue data for today's card.
- Do not give the full answer before the learner attempts retrieval.
- Do not judge mastery from the reminder alone; `shaky`, `improving`, and `solid` require learner-answer evidence.
- Every card must include a short source cue, such as `来源 / Source: AB Testing`, and a short recall cue when useful.
- If an `Asset / Card` field is present, show it as a locator, not as an answer.
- Use stored `Retrieval points` and `Key English terms` internally when available, but do not show a separate `Key English terms` section in the learner-facing daily file unless the learner explicitly asks. If older schedule rows do not have those fields, derive a short cue only from the row's `Retrieval prompt` and `Source`; do not invent a full model answer.
- If a concept bundles more than 4 subtopics, show a `Today's sub-focus` line or split it into future cards instead of treating the whole bundle as one mastery unit. Prefer one mechanism chain for the day, such as `effect size -> sample size -> power`, instead of asking for every subpart at once.
- The `Simple English` line must be an attempt prompt, not a model answer.
- If no concept is due, say no review is due and name the next upcoming due date if visible.
- Scheduled automation should write or refresh `learner-state/daily-review.md` by default. Do not create a new top-level file each day.
- If `learner-state/daily-review.md` already contains learner-filled bullets, blanks, or notes for the current card and no feedback has been generated, do not overwrite it. Switch to Stage 2 and treat the Markdown content as learner answer evidence.
- During Stage 1, reset `learner-state/reference-answer.md` to a short placeholder such as `等待你完成今日复习后生成。` so yesterday's answer cannot leak into today's retrieval.
- Keep the learner-facing daily file low-noise: do not include `Answer instruction`, `Remaining due queue`, or a backlog list. The next due item may stay in chat or automation memory if needed, but not in the fixed daily file by default.

Use this shape:

```text
今天复习 [N] 个概念：

[Concept]

来源 / Source:
Asset / Card, if present:
记忆线索 / Recall cue:
Stage / Due date:
Today's sub-focus, if the concept is large:

你要覆盖这几个点：
- ...
- ...
- ...

最后试写一句 Simple English:
- Try one sentence yourself. Do not read a model answer first.

复习完成后回复：复习完毕
Backup trigger: review_done
```

Default file targets:

```text
Live prompt: learner-state/daily-review.md
Live reference answer: learner-state/reference-answer.md
Archive after completion: learner-state/archive/YYYY-MM-DD-[concept].md
```

## Stage 2: Learner Answer Feedback

Use this stage after the learner has answered a review prompt. This is not the same as completion update.

Rules:
- Diagnose the learner's actual answer before updating any file.
- If the learner filled answers directly inside `learner-state/daily-review.md`, treat those filled bullets, blanks, or notes as learner answer evidence. Do not require the learner to copy the answer into chat.
- Before writing feedback, run an internal Prompt Coverage Check against the original reminder card: list every required retrieval point, source cue, recall cue, and Simple English attempt prompt; mark each item as answered, partially answered, missing, or corrected.
- Treat a very short answer or one filled-in `Simple English` sentence as valid retrieval evidence, not as a failure to participate. Use Micro-Answer Review: diagnose the sentence, give the complete reference answer, and keep the status conservative unless the mechanism is also explained.
- Give a complete reference answer after the learner attempts retrieval. Do this automatically; do not wait for the learner to ask for `完整答案`.
- The complete reference answer must explicitly cover every required retrieval point and every Simple English prompt from the original card before compressing or summarizing.
- Do not copy or lightly paraphrase the learner's answer as the model answer. Use the learner answer as evidence for diagnosis, then synthesize an independent reference answer with the missing mechanisms, examples, distinctions, or decision logic filled in.
- Preserve the original card order when building the reference answer, especially after the learner says the answer was incomplete or asks whether every prompt was covered.
- Do not give only fragmentary corrections.
- Do not mark a concept `solid` just because the learner answered a lot.
- If the learner has a key concept error, default to `improving` or `shaky` until they repair it.
- Use an evidence ladder when recommending status: `phrase recall` means the learner can produce a reusable sentence; `mechanism recall` means they can explain the causal chain or decision logic; `transfer recall` means they can apply it to a nearby example. A phrase-level answer can move an item to `improving`, but `solid` requires mechanism-level or transfer-level evidence.
- If AI gives a transfer example, ask the learner for one nearby example unless the learner is low-energy or explicitly wants to stop.
- For large concepts, record which subparts were repaired and which subparts still need retrieval.
- For product metric questions, supporting metrics must explain their diagnostic mechanism: what changed, where in the funnel or behavior chain the issue appears, and what possible cause it suggests.
- For statistics or A/B testing questions, answer the exact decision sentence when the card asks for one, such as what to do when p-value is smaller than alpha and why.
- Keep feedback concise, but make it complete enough to reuse for future review. Concise means no filler; it does not mean skipping required bullets.
- When writing `learner-state/reference-answer.md`, include only learner-useful answer material: `对的地方`, `还差一点的地方`, `完整参考答案`, `Simple English`, `你自己再改一句`, and `关答案小练习`. Do not include `建议状态` or `下一次复习建议` in that file. Keep status and next due date for `course-progress.md` during Stage 3.

If the learner challenges completeness:
- Acknowledge the gap directly.
- Reconstruct the original reminder requirements in order.
- Provide a corrected answer mapped to those requirements.
- Do not update progress until the corrected feedback is given and the learner has a chance to repair.

Use this shape:

```text
对的地方:
- ...

还差一点的地方:
- ...

完整参考答案:
- ...

Simple English:
- ...

你自己再改一句:
- 不看上面的答案，把最关键的一处修正用自己的话重说一遍。

关答案小练习:
- 暂时不看答案，完成一个很小的迁移任务。
```

`关答案小练习` is an ownership check: after reading feedback, the learner briefly looks away from the answer and does one tiny transfer task to check independent understanding.

## Stage 3: Review Completion Update

Use this stage only when the learner says `复习完毕`, `复习好了`, `复习结束`, `复习完成`, `复习完了`, or `review_done`.

Important meaning:

```text
复习完毕 = please close this review round and update progress honestly from evidence.
复习完毕 != automatically mark the concept solid.
```

Rules:
- If there is no learner answer evidence, do not update yet. Ask for one very short closed-book answer first.
- If the learner gave only a short sentence-level answer and feedback has already been provided, the completion cue may close the round with a conservative update. Mark the item `improving`, record the reviewed date, and schedule a short repair retrieval for the missing mechanism instead of forcing another answer in the same tired moment.
- If the learner answered but has important errors, give or use diagnostic feedback first, then default to `improving` or `shaky`.
- If the learner repaired the answer after feedback, `solid` may be used.
- For bundled concepts, do not mark the whole concept `solid` from one repaired subpart; either split the card or record a remaining sub-risk.
- If the learner does not want to break status down, default to `improving` and schedule the next practical retrieval.
- Record `Last reviewed`, update `Status`, advance `Stage`, and schedule the next due date only after the evidence check.
- After updating progress, archive the completed round by combining the daily prompt, the learner's filled answer, the complete reference answer, and a short progress-update summary into `learner-state/archive/YYYY-MM-DD-[concept].md`. Then the two fixed live files may be overwritten by the next daily run.
- Do not archive raw automation logs, long transcripts, automation memory, auth tokens, cache directories, or private app data.

Status guide:
- `shaky`: key mechanism, definition, data type, formula, or use case is still wrong or missing.
- `improving`: main idea or phrase-level recall is present, but at least one important mechanism, example, or decision rule still needs repair.
- `solid`: the answer is accurate enough to reuse and includes mechanism-level or transfer-level evidence, or the learner successfully repaired the important mistakes after feedback.
- `done`: the concept is stable across repeated reviews and no longer needs active scheduling.

## Automation Model And Thread Guidance

For `Course Review Reminder`, use a strong model by default:
- Recommended: `gpt-5.5` with `medium` reasoning.
- Acceptable for reminder-only generation: `gpt-5.4` with enough reasoning.
- Do not use Mini models for learner-answer diagnosis, status updates, or skill maintenance.

Scheduled reminders should be standalone fresh-thread runs when the automation system supports it. If thread behavior cannot be configured directly, the prompt must still say the run is standalone and must read only the required files.

Keep artifacts separate:
- `course-progress.md`: learner progress and review schedule.
- ignored private maintenance note: raw skill or automation failures.
- automation thread: today's review interaction.
- Fixed live review files: `learner-state/daily-review.md` and `learner-state/reference-answer.md`.
- Clean review archive: after completion, compress the round into `Review goal -> learner answer -> diagnosis -> corrected answer -> learner repair -> status update`, saved under `learner-state/archive/`.

Automation memory should distinguish `selected`, `answered`, `feedback given`, `completed/progress updated`, and `assisted/not closed-book`. Use those categories to avoid unhelpful 48-hour repetition without letting automation memory override `course-progress.md` mastery status.

## Mojibake Safety

If Chinese text displays as mojibake, treat it as a quality failure. Verify whether the file itself is corrupted or only the terminal display is corrupted before copying text into user-facing output. Never use mojibake as a template.
