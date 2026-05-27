# Optional RAG Project Boundary

Use this reference only when deciding whether to add a retrieval pipeline, RAG layer, or agent portfolio framing to `system-course-learning`.

## Positioning

The stable product is not a generic RAG chatbot. It is an agentic learning workflow with an optional evidence lookup layer.

```text
Agent/workflow layer: choose the learning action, such as pre-class explanation, review reminder, feedback, repair, or status update.
Evidence lookup layer: retrieve source material that supports the action.
Learning-state layer: keep `course-progress.md` as the source of truth for progress, review schedule, open loops, and mastery status.
```

Use the phrase `RAG-assisted learning agent` only when there is a real retrieval pipeline or explicit evidence lookup mechanism. Before that, use `agentic learning workflow` or `source-grounded learning workflow`.

## Safest MVP

Build in this order:

1. Source map
   - Identify documents, lectures, pages/slides, review assets, and `course-progress.md` rows.
   - Preserve metadata: course, lecture, page/slide, section, concept, source path, evidence quality, and visual risk.

2. Chunk store
   - Split source material by page, slide, heading, concept, or review card.
   - Keep chunks small enough to cite and inspect.
   - Store chunks in a project-level artifact, not in the reusable skill package.

3. Retrieval test
   - Given 5-10 real learner questions, check whether the top results find the right lecture/source.
   - Prefer visible source IDs over smooth answers.
   - Mark misses as retrieval failures, not learner failures.

4. Optional embeddings/vector index
   - Add embeddings only after chunk quality and metadata are useful.
   - Start local when possible, such as FAISS, Chroma, or a simple JSONL plus embedding cache.
   - Do not introduce cloud services unless the user explicitly wants a deployable app.

5. Source-grounded generation
   - Answer with cited source context, uncertainty, and outside-source labels.
   - Use retrieved evidence after the learner's attempt for diagnostic feedback and repair.

## Research-To-Rule Chain

Research finding:
- Practice testing and distributed practice support memory better than passive rereading.
- Source cues and small chunks can reduce irrelevant search load, but over-helping can weaken retrieval effort.
- Feedback improves learning when it identifies the gap and gives a repair path.
- Cognitive load matters: a tool-heavy pipeline can become more work than the learning task.

Learning mechanism:
- Human retrieval effort should stay intact.
- Machine retrieval should reduce source-finding friction, not provide premature answers.
- Feedback should use evidence to repair misconceptions after the learner attempts recall.
- The MVP should minimize setup load and avoid infrastructure before source quality is proven.

Skill rule:
- In Review Reminder mode, show source and recall cue but not the full answer.
- Use source lookup or RAG mainly for grounding explanations, post-answer feedback, review-card creation, source audits, and portfolio bridges.
- Keep `course-progress.md` as learning-state truth; retrieved chunks are content evidence, not mastery evidence.
- Require a source map and retrieval test before calling the project a RAG pipeline.

User workflow:
- Pre-class: use source lookup to find the right page/chunk, then teach in small bilingual chunks.
- Review reminder: use source metadata to cue memory without revealing the answer.
- Learner feedback: after the learner answers, retrieve source evidence to diagnose and repair.
- Completion update: update status only from learner evidence, not from what the retriever found.
- Portfolio: describe the system as RAG-assisted only after the retrieval mechanism exists and has been tested.

Failure mode check:
- Do not turn the system into passive rereading with better search.
- Do not give answers before learner retrieval in review reminders.
- Do not claim `solid` because the source chunk was retrieved correctly.
- Do not add vector DB, cloud infra, or UI scope before chunk/source quality is tested.
- Do not call it a production RAG app when it is still a workflow plus manual/file-based lookup.

Assumptions and limits:
- Learning-science evidence supports retrieval practice, spacing, feedback, and cognitive-load control; it does not prove that any specific RAG stack improves learning.
- RAG helps only if retrieved sources are accurate, inspectable, and used at the right moment in the learning loop.
- Visual slides still need visual inspection when the claim depends on charts, diagrams, screenshots, or image text.

## When To Use Retrieved Evidence

Use it for:

- source lookup when the learner asks "where did this come from?"
- pre-class grounding and page navigation
- post-answer feedback after a closed-book attempt
- review asset generation after lecture completion
- checking whether a resume/project claim is supported by course or project evidence
- portfolio wording that avoids overclaiming

Avoid it for:

- revealing the full answer inside Review Reminder mode
- judging mastery without learner answer evidence
- replacing visual inspection for diagram-heavy or screenshot-heavy slides
- creating a large infrastructure project when the learner only needs a study workflow

## Feasibility Gate

Before implementing code, answer:

```text
What sources are in scope?
Can text be extracted reliably?
Which pages require visual inspection?
What metadata is needed for each chunk?
What 5-10 real queries will test retrieval quality?
Where will chunks/indexes live?
How will generated answers cite or label their source?
How will review reminders avoid answer leakage?
What will stay manual for the MVP?
```

If these answers are unclear, build a source map and retrieval test set first.

## Resume Wording Boundary

Use conservative wording until the retrieval mechanism exists:

```text
Built an agentic course-learning workflow that manages lecture intake, guided explanation, retrieval scheduling, and progress handoff.
```

Use stronger wording only after chunking, retrieval, and source-grounded generation exist:

```text
Extended an agentic learning workflow with a local RAG layer to retrieve lecture evidence, generate source-grounded explanations and review prompts, and maintain spaced-review learning state.
```

Avoid:

```text
Built a production RAG platform.
```

unless there is a deployable app, tested retrieval quality, evaluation, and operational handling.
