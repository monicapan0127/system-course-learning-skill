# Quality Checklist

Use this checklist to judge whether a System Course Learning output is actually useful for long-term learning.

## Core Quality Bar

- Retrieval first: the output asks for or uses the learner's own closed-book attempt before summarizing.
- Small enough to use: the output focuses on the few concepts that matter for class, assignment, project, or interview.
- Concept mapped: important tasks are connected to input, method, output, evaluation, and likely mistake.
- Jargon mapped: domain-specific terms are placed in a system layer and role before they are drilled or translated.
- AI feedback is diagnostic: it identifies concept errors, logic gaps, missing assumptions, or misinterpretations.
- Ownership preserved: AI does not replace the learner's explanation, validation, retelling, or tiny ownership check (`关答案小练习` / `关掉答案小练习`).
- Feedback closes the loop: after AI diagnostic feedback, the learner is prompted for `My fix after feedback`.
- High-risk claims are grounded: papers, formulas, statistical conclusions, assignment requirements, and model-performance claims include `Claim / Evidence / Uncertainty` when needed.
- Source-grounded evidence lookup is bounded: retrieved sources support explanation and feedback, but do not replace learner retrieval practice or evidence-based mastery updates.
- Next tiny action exists: the user knows exactly what to do next.
- Career bridge is natural: Applied AI / DS / DE links are included only when they fit.

## Lecture Output Check

- It avoids a long page-by-page rewrite.
- For pre-class, it teaches in plain language before checking recall.
- For pre-class, it does more than paraphrase slide headings or the table of contents.
- For unfamiliar fields or new concept names, the output does not assume the learner can identify what is abstract; it uses `Unknown Abstract Concept Detector` and grounds relationships, rules, guarantees, hidden mechanisms, metrics, formulas, model behavior, architecture, representations, and overloaded terms.
- For pre-class, new abstract concepts start with a concrete anchor before formal terminology, formulas, metrics, or frameworks.
- For medium/high abstraction concepts, the output visibly marks the method with `Abstraction entry: ... -> formal map` or an equivalent route line before explanation.
- For high abstraction or invisible system rules, the output proactively uses `Auto Story Bridge` unless the user asked for a terse/direct answer.
- For pre-class, concrete examples are explicitly faded back into a reusable structure, formula, metric, framework, or `Simple English` sentence.
- For user-requested fables, parables, allegories, stories, or metaphorical explanations, the output visibly starts with a fable-first route line, then the narrative is followed by a formal reveal, definition, story-to-concept mapping, analogy limits, assumptions/boundaries, nearby-concept distinctions, a small self-explain prompt, and `Simple English`.
- For high-abstraction concepts, it includes a small structure map such as `input -> action/process -> output -> evaluation`.
- For jargon-dense material, it builds a small domain layer map before turning terms into a glossary.
- For tool-organized technical decks, it reshuffles the material by stable system role when that would make the learner's mental model clearer.
- Blocking terms use role-based cards: plain meaning, system layer, problem solved, input/action/output, confused-with boundary, and `Simple English`.
- Disambiguation checks, including multiple-choice, are low-pressure and used after explanation to repair boundaries between similar terms.
- Term checks are paired with examples or transfer prompts; they are not treated as proof of full conceptual mastery.
- Industrial/tooling names are handled as system labels, not ordinary vocabulary: acronyms, vendor services, open-source projects, file formats, protocols, product names, and metaphors are classified only when it reduces confusion.
- When the learner offers an analogy, the output refines it into a mapping from learner objects/actions to formal system roles, names one limit, and then returns to the formal terms.
- When jargon fatigue appears, the output pauses new slide progress and compresses the current chunk into one running story, 5-8 blocking terms on the domain map, what not to memorize yet, and one reusable English spine.
- For research-paper or field-entry requests, it starts with a reading goal and converts sources into domain map updates, jargon roles, evidence, limits, and next practice.
- For pre-class, confusing structured concepts use a compact clarity table before or alongside prose.
- For Type I/II error, alpha/beta/power, confusion matrices, metric comparisons, formula components, model tradeoffs, or process stages, it uses a table/matrix unless the concept is truly trivial.
- Tables are explanatory, not decorative: each table is followed by a short plain-language explanation and `Simple English`.
- For pre-class, it respects the chunk budget: 1-3 pages, 1 dense visual/formula/concept, or at most 3 core concepts.
- For pre-class, it uses the bilingual ratio: short Chinese scaffold, English terms inside the explanation, immediate `Simple English`, and `Interview English` only when useful.
- For pre-class, it uses declarative explanation, not repeated rhetorical questions.
- For pre-class, it asks zero questions unless the user explicitly requested active recall or quiz mode.
- For pre-class, any important question mentioned by the slide or assistant is answered immediately.
- For "continue" / "继续", it keeps the previous mode, page range, chunk size, and style instead of restarting the map.
- When the user is distressed, it validates briefly and continues teaching the next tiny concept without asking anything.
- For PDF pre-class, it gives a useful starting explanation even when extraction is incomplete or visual inspection is still needed.
- For image-heavy PDF pages, it renders and visually inspects priority pages when local tooling is available.
- It labels pages as `Text-extracted`, `Visually inspected`, or `Uncertain / needs screenshot`.
- For high-risk visual pages, it treats text and visual inspection as first-class evidence channels instead of using the slide title as content.
- For source-grounded/RAG-style project work, it starts with source maps, chunks, metadata, and retrieval tests before embeddings, vector DB, cloud services, or UI scope.
- For source-grounded/RAG-style project work, it keeps `course-progress.md` as learning-state truth and treats retrieved chunks as content evidence only.
- For Review Reminder mode, any source/evidence lookup provides source cues only; it does not reveal the full answer before the learner attempts retrieval.
- It classifies evidence quality as `confirmed`, `partial`, `weak`, or `unknown` when the page is visually risky.
- It includes a short visual evidence report for inspected charts, dashboards, funnels, framework images, screenshots, or visual tables.
- It labels outside-slide examples, metrics, frameworks, or solutions as `Outside-slide extension, not directly from the slide`.
- It adapts explanation depth to the slide type instead of forcing every slide into the same template.
- For case slides, it explains diagnosis, evidence to check, targeted action, and validation metric before turning the page into an interview answer.
- Case tables include causal explanation after the table; they are not only `If X, then Y` mappings.
- It is not Chinese-heavy: core concepts include English terms and a reusable `Simple English` sentence.
- Job-relevant concepts include a short `Interview English` sentence without becoming all-English teaching.
- It includes concrete examples and a `Minimum to remember` line for difficult concepts.
- For after-class, it includes a `Post-class Retrieval Card` or retrieval-first `Lecture Card`.
- For after-class, AI feedback is followed by `My fix after feedback` and one ownership check (`关答案小练习` / `关掉答案小练习`).
- It has one visual, formula, code, business, or project transfer prompt.
- It names one confusion to repair next.

## Assignment Output Check

- Before solving, it creates an `Assignment Concept Map` or `Project Reading Note`.
- It does not jump to final answers unless the user is explicitly checking them.
- Before showing a solution path, it gives one small answer-hidden first step.
- It identifies likely mistakes before implementation.
- For non-PDF files, it classifies both file type and artifact role before choosing the workflow.
- For `.ipynb`, it inspects outputs, metrics, errors, figures, reproducibility risks, and explanation quality, not only code source.
- For rendered `.html`, it strips script/style/navigation noise, extracts headings/questions/code/outputs/conclusions, and notes encoding corruption without blocking review.
- For `.ipynb`, `.html`, reports, or screenshots, it visually inspects plots, chart outputs, dashboard panels, or image tables when the conclusion depends on them.
- If the artifact appears completed, it defaults to review, concept map, or correctness checking rather than treating it as an unsolved assignment.
- For `review`, `concept map`, or `check correctness`, it inspects the artifact first and ends with one tiny ownership check instead of requiring closed-book retrieval first.
- For correctness checks, it labels status as `confirmed correct`, `likely correct but needs source/spec confirmation`, `incorrect or risky`, or `cannot verify from rendered artifact alone`.
- For statistical assignments, it checks data type, test selection, hypotheses, one-sided vs two-sided logic, p-value comparison, conclusion in context, and association vs causation wording.
- After finishing, it creates a `Reverse Card`.
- After AI feedback, it includes `My fix after feedback` and a tiny ownership check (`关答案小练习` / `关掉答案小练习`).
- It includes an interview-safe explanation of what the user owned and validated.

## Weekly Review Check

- It treats weekly review as triage, not rereading or restudying all slides.
- It reads from `course-progress.md` when available.
- It selects 5-10 due, overdue, shaky, or high-value concepts for retrieval.
- Each key concept has at least two retrieval contexts.
- If the learner is low-energy, it downgrades to `1 guided review prompt + 1 retry date`.
- It chooses one main restudy hole and one natural concept to connect to assignment/project/interview.
- It updates or proposes next review dates.
- It moves consistently solid concepts out of the active queue or into long-term review.

## Course Progress Check

- It lets a future AI continue without guessing the current lecture, mode, source, and next step.
- It records `Latest Session`, `Covered Materials`, `Active Concepts`, `Review Schedule`, `Open Loops`, and `AI Handoff Notes`.
- For full lectures, dense walkthroughs, interview-prep decks, or paper sessions, it records or points to a compact review asset instead of leaving the asset detached from the review queue.
- It includes learner-owned understanding, not only an AI-generated summary.
- It names shaky points and one next tiny action.
- It keeps lecture summaries useful for retrieval instead of rewriting every slide.
- It adds or updates only a small number of key concepts per session, usually 3-8.
- It keeps personal progress in `course-progress.md`, outside the reusable skill package.
- For already-completed lectures without prior concepts, it uses Completed Lecture Backfill: keep status completed, mark understanding as unknown, and schedule diagnostic retrieval before claiming shaky points.

## Review Asset Check

- After a full lecture or dense session completion cue such as `学完啦`, it creates a compact review asset by default unless the user explicitly wants chat-only or low-energy wrap-up.
- The asset contains the learning spine/map, retrieval cards, term/formula cards when useful, reusable English or interview answers, common confusions, and a next retrieval plan.
- For research papers, the asset includes `Claim / Evidence / Uncertainty`, method/system map, evidence/results, limits, figure/table takeaways when relevant, term roles, and transfer prompts.
- The asset is not merely a pretty note: 3-8 high-value or shaky cards/concepts are represented in `course-progress.md` Review Schedule.
- The remaining cards stay parked in the asset for weekly review, exam cram, or interview prep instead of overloading the daily queue.
- Each scheduled row contains enough cue data for Daily Guided Review: source, optional asset/card id, retrieval points or today's sub-focus, key English terms, and one closed-book prompt.

## Review Schedule Check

- Each active concept has a stage: first retrieval, second retrieval, long-term review, restudy, or done.
- Each active concept has a due date and one closed-book retrieval prompt.
- Status is explicit: new, shaky, improving, solid, or done.
- When a review asset exists, scheduled rows reference selected asset cards or sub-focuses instead of scheduling the whole asset.
- The schedule uses practical spacing: same-day wrap-up, 1-2 day retrieval, 5-7 day retrieval, and 2-3 week review only for shaky or high-value concepts.
- It avoids giving every concept a mechanical identical interval when concept priority or status differs.
- Concepts that are solid twice leave the active queue or move to long-term review.
- Concepts that are shaky twice become targeted restudy items before another retrieval.

## Reminder Load Check

- A daily review reminder shows 1-2 concepts by default.
- It prioritizes overdue, due today, shaky/restudy, high-value, first retrieval, then second retrieval.
- It preserves Review Schedule order when due date, status, priority, and stage tie.
- Each card shows `来源 / Source`, a short recall cue, and stage/due date so retrieval is cued without becoming a lecture recap.
- It gives guided retrieval cards with an answer frame and key English terms, not long explanations or lecture summaries.
- It does not provide the model answer before the learner attempts retrieval.
- It does not judge mastery from the reminder alone.
- It explicitly allows Chinese or mixed Chinese-English recall and asks for one `Simple English` attempt.
- It ends with the short completion cue: `复习完后回复：复习好了` or `review_done`.
- If too many concepts are due, it keeps the rest scheduled and names the next highest due item instead of creating a giant catch-up list.
- If no concepts are due, it says so and optionally names the next upcoming review date.
- If a concept bundles more than 4 subtopics, it either shows today's sub-focus or splits future cards instead of treating one repaired subpart as whole-concept mastery.
- For large concepts, today's sub-focus is a mechanism chain rather than another mini-wall of terms, for example `effect size -> sample size -> power`.

## Review Completion Check

- It does not guess review quality when the learner only says `复习好了` or `review_done`.
- If retrieval evidence is already available, it updates status from that evidence without asking another unnecessary question.
- It treats a one-sentence `Simple English` attempt as valid Micro-Answer Review evidence, then distinguishes phrase recall from mechanism recall and transfer recall.
- It does not mark `solid` from phrase recall alone; phrase recall can support `improving`, while `solid` requires mechanism-level or transfer-level evidence.
- If a short-answer round already received feedback, completion can close the round conservatively as `improving` with a short repair retrieval instead of forcing more same-session output.
- If quality is unclear, it asks one lightweight status question and then updates `course-progress.md`.
- If the learner does not want to break status down, it defaults to `improving` and schedules the next practical retrieval.
- If AI supplied a transfer example during feedback, the learner gets one nearby example prompt unless low-energy.
- Durable review notes are clean artifacts, not raw automation transcripts.

## Continuity / Recovery Check

- It leaves a `Continuity Checkpoint` before likely token, permission, tool, or context interruptions in long learning or maintenance-adjacent workflows.
- The checkpoint states current mode, completed work, unfinished work, files/artifacts updated, files/artifacts not touched, validation done, next exact action, and risk/uncertainty.
- If the user sounds confused about workflow state, file locations, review state, or next step, it pauses tool actions and explains the state map in plain language before continuing.
- It separates chat-only outputs, project-level private files, and reusable skill-package files.
- It does not save private course progress inside `system-course-learning/`.
- At the end of a complete lecture, review, assignment-review, or long learning flow, it reports `Final Learning State` with learned, still shaky, saved/not saved, next review, and next tiny action.
- If terminal output appears mojibake, it verifies actual UTF-8 file content before editing and does not rewrite working Chinese text based only on display corruption.

## Maintenance Check

- Windows validation examples stay UTF-8-safe, such as `PYTHONUTF8=1` or `$env:PYTHONUTF8='1'`.
- PDF extraction and rendering examples include PowerShell-safe invocation when the workflow mentions Windows, OneDrive, or Chinese path segments.

## Low-Energy Check

- It reduces scope immediately.
- It outputs only `1 guided review prompt + 1 next tiny action` when the user is tired or rushed.
- It avoids scolding, catch-up guilt, and giant repair plans.

## Failure Signals

- The output is mostly a summary.
- It treats a completed `.html` report or `.ipynb` notebook as a blank assignment to solve.
- It reads only notebook source cells and ignores outputs, errors, metrics, figures, or reproducibility risks.
- It lets path encoding or mojibake stop the review instead of trying an OS-safe read fallback and marking uncertainty.
- It checks a statistical answer without verifying test choice, hypotheses, p-value direction, and conclusion wording.
- The pre-class output is mostly a table of contents or "this section will cover..." with no concept explanation.
- The pre-class output restarts the navigation map when the user only said "continue".
- The pre-class output tries to cover too many pages or too many concepts in one response.
- The output explains a matrix-like or comparison-heavy concept entirely in prose when a small table would make it clear.
- The output includes a table but no explanation of how to read it.
- The pre-class output contains many question marks or question lists that make the learner feel tested instead of guided.
- The pre-class output asks a check question after the user has said they are overwhelmed, stuck, upset, or not being helped.
- The pre-class output says a question is important but leaves it unanswered.
- The output waits for the learner to know enough about a new field to identify which concepts are abstract.
- The pre-class output waits for the learner to say "abstract", "I do not understand", or "no physical object" before grounding a new abstract concept.
- The output waits for the learner to explicitly request a fable/story before using a story bridge for a high-abstraction concept that would benefit from one.
- The pre-class output claims to handle abstraction, but the learner cannot see any concrete anchor, route line, story, worked example, analogy repair, formal map, or `Simple English` handoff.
- The pre-class output gives a real-world example but never fades it back into a formal term, formula, metric, framework, or reusable English sentence.
- The output tells a charming fable or story but never reveals the formal concept, mapping, analogy limits, assumptions, or nearby-concept boundaries.
- The story contains details that do not map to the formal concept, causing misleading intuition that is never corrected after the reveal.
- The pre-class output jumps directly into KPI, A/B test, regularization, iid, causality, pipeline, orchestration, embedding, or other abstract terms without first giving a concrete anchor when the concept is first introduced.
- The output treats jargon as a dictionary list instead of placing terms in a domain/system layer.
- The output keeps following the slide's tool order when the learner needs the material regrouped by system role.
- The output uses multiple-choice questions as the whole fix for jargon confusion instead of also giving maps, term roles, examples, and feedback.
- The output overclaims that term-definition quizzes prove conceptual transfer or interview readiness.
- The output explains overloaded words such as `metric`, `significance`, `bias`, `executor`, or `streaming` without separating ordinary meaning, prior-course meaning, and current-domain meaning.
- The output treats vendor/tool names such as `Kafka`, `Hudi`, `Glue`, `Composer`, or `Marquez` as if their ordinary English meaning should explain the concept.
- The output discards a learner-proposed analogy instead of repairing it into a formal mapping with limits.
- The output keeps advancing slides after repeated term-confusion or distress instead of pausing for a running story and compact term map.
- The output approaches a research paper by summarizing linearly or listing citations without a reading goal, active questions, figure/table unpacking when relevant, and a workflow-level takeaway.
- The PDF pre-class turn spends the whole response on tool/extraction issues and gives no usable learning entry point.
- It explains image-heavy slides from extracted text alone when visual rendering was available.
- It says visual inspection is needed but never attempts rendering or asks for a specific screenshot.
- It reports `visual rendering unavailable` without naming a concrete renderer failure when the tool error is available, such as missing `@napi-rs/canvas` or a missing Windows native binding.
- It teaches a title-only slide as if the visual content were confirmed.
- It treats a slide title as enough evidence for detailed funnel, dashboard, framework, table, or screenshot content.
- It calls the workflow a full RAG pipeline before source mapping, chunking, retrieval testing, and source-grounded generation exist.
- It adds vector DB, cloud infra, or a UI before proving that source chunks and retrieval tests are useful.
- It lets retrieved source text answer a Review Reminder card before the learner tries closed-book recall.
- It treats a correctly retrieved source as evidence that the learner has mastered the concept.
- It adds examples, metrics, product levers, solutions, or frameworks that are not visible on the slide without labeling them as outside-slide extensions.
- It gives a smooth generic explanation where a visual page should have been rendered, skipped, or marked unresolved.
- It gives only an `If X, then Y` mapping table for a case slide without diagnosis, evidence to check, causal explanation, or validation metrics.
- It proposes solutions for a decline, churn, revenue, conversion, or user-drop case before diagnosing metric pattern, segment, and internal vs external causes.
- It uses `Minimum to remember` to hide shallow reasoning instead of summarizing after a real explanation.
- It treats a learner screenshot as optional extra context rather than corrective evidence.
- It receives a corrective screenshot but does not name the prior wrong assumption or re-explain the slide from the screenshot.
- It gives long Chinese-only explanations for concepts the learner needs to output in English.
- It saves English phrasing only for the end, making the learner understand in Chinese but unable to say it in English.
- The user cannot explain the concept after reading it.
- It creates more tasks than the user can do today.
- It forces a career bridge that does not fit.
- It hides uncertainty or makes the assignment feel solved before the user owns it.
- It gives smooth claims about papers, formulas, statistics, assignment requirements, or model performance without evidence or uncertainty.
- It gives AI feedback but never asks the learner to produce `My fix after feedback`.
- It completes an after-class or assignment flow without an ownership check (`关答案小练习` / `关掉答案小练习`).
