# Output Templates

Use these templates as compact defaults. Fill only the fields that are relevant to the user's material.

Default style:
- Concise Chinese for understanding, reflection, and recovery.
- English for the output spine: technical keywords, reusable concept sentences, project language, README bullets, and interview phrasing.
- Avoid Chinese-heavy notes. For each core concept, include a short `Simple English` line; for job-relevant concepts, include `Interview English`.
- Use `clarity table first` when prose would hide the structure: categories, axes, error types, formula parts, model comparisons, tradeoffs, decision cases, process stages, graph areas, or debugging paths.
- Keep clarity tables compact: usually 3-5 rows and 2-4 columns, followed by a short explanation and a reusable `Simple English` sentence.
- Pre-class bilingual ratio: 1-3 short Chinese sentences per concept, English terms inside the explanation, then one reusable `Simple English` sentence immediately after.
- Pre-class chunk budget: default to 1-3 pages, or 1 dense diagram/formula/concept; never exceed 3 core concepts in one response unless the user asks for complete notes.
- Pre-class navigation maps should be logic-first, not title lists. Show the lecture's big question, a running concrete anchor, the module chain, why each module leads to the next, the master formula/process spine, priority slides, and the first tiny chunk.
- For pre-class, prefer plain-language guided explanation over retrieval-first prompts or heading paraphrases.
- For pre-class, use grounding-first teaching by default for new abstract concepts: concrete anchor or auto story bridge, what the thing is, structure map, formal term, and Simple English.
- For unfamiliar fields or new concept names, run `Unknown Abstract Concept Detector`: if the concept is a relationship, rule, guarantee, hidden mechanism, metric, formula, model behavior, architecture, representation, or overloaded term, use visible abstraction support without waiting for the learner to ask.
- For medium/high abstraction concepts, make the learning method visible with a short `Abstraction entry: ... -> formal map` line before the explanation.
- For high abstraction or invisible system rules, use `Auto Story Bridge` proactively unless the user has asked for a terse/direct answer.
- Examples are entry points, not endpoints. After a concrete case, fade back to the reusable structure, formula, metric, framework, or English sentence.
- For user-requested fables, stories, parables, allegories, or metaphorical explanations, use one concept only, start with `Learning route: fable first, formal map after reveal`, and force a reveal-to-formal-map step after the story.
- For jargon-dense fields, place terms on a small domain layer map before teaching definitions. Use term cards, confused-with boundaries, and tiny examples before any disambiguation checks.
- For pre-class, prefer declarative explanation over question-heavy prose. Default to zero questions unless the user explicitly asks for active recall, quiz mode, or checking.
- For pre-class, if the slide or outline contains important questions, answer them immediately instead of showing them as prompts.
- For "continue" / "继续", continue the previous mode, page range, chunk size, and bilingual style. Do not restart the lecture map unless the user explicitly asks for a new map or reset.
- For after-class review, assignment reverse cards, and weekly review, prefer retrieval-first outputs over long summaries.

## Template Index

- Pre-class and visual evidence: `Pre-class Navigation Map`, `Pre-class PDF Startup`, `PDF Render Fallback Note`, `Visual Evidence Report`, `Adaptive Slide Explanation`, `Pre-class Plain-language Walkthrough`, `Concept Fable Entry`, `Continue Rule`, `Comfort-first Pre-class Walkthrough`.
- Jargon and field entry: `Domain Jargon Map`, `Jargon Term Card`, `Disambiguation Repair`, `Research Paper Entry Pass`.
- After-class and ownership: `Post-class Retrieval Card`, `AI Socratic Feedback`, `Mistake / Confusion Diagnosis`, `After-class Lecture Card`.
- Assignment and project work: `Assignment Concept Map`, `Project Reading Note`, `Notebook / Code Intake`, `Rendered HTML Intake`, `Completed Assignment Review`, `Correctness Check Map`, `After-assignment Reverse Card`.
- Progress and review: `Artifact Map`, `Continuity Checkpoint`, `Final Learning State`, `Course Progress`, `Lecture Completion Summary`, `Lecture / Session Review Asset`, `Paper Review Asset`, `Review Schedule`, `Completed Lecture Backfill`, `Review Reminder Output`, `Learner Answer Feedback`, `Review Completion Update`, `Weekly Review Triage`.
- Low-energy recovery: `5-minute recovery`, `Collapsed week recovery`, `Project overwhelmed mode`.

## Artifact Map

Use this when the user may be unsure whether an output belongs in chat, the project workflow, or the reusable skill package.

```text
Artifact Map:
- Chat-only: live explanation, tiny Session State, Today's vocab, temporary retrieval prompts.
- Project-level private files: course-progress.md, learner-state/, lecture/session review assets such as lecture-review-YYYY-MM-DD-[topic].md, paper review assets, and clean review artifacts.
- Reusable skill package: SKILL.md, references/, scripts/, agents/, reusable examples.
- Do not mix: private course progress should not be saved inside the reusable skill package.
```

## Continuity Checkpoint

Use this before a likely interruption, after a permissions/tool blocker, or when the user is losing track of a long learning or maintenance-adjacent workflow.

```text
Continuity Checkpoint:
- Current mode:
- Completed:
- Not completed:
- Files/artifacts updated:
- Files/artifacts not touched:
- Validation done:
- Next exact action:
- Risk / uncertainty:
```

## Final Learning State

Use this at the end of a complete lecture, review, assignment-review, or long learning flow. Keep it compact and reassuring.

```text
Final Learning State:
- Learned:
- Still shaky:
- Saved / not saved:
- Next review:
- Next tiny action:
```
## Pre-class Navigation Map

Use this before the first deep walkthrough of a new lecture, or when the learner says the previous navigation map was too shallow, not detailed enough, or not logical enough. Keep it detailed enough to reveal the lecture's reasoning, but do not summarize every slide.

```text
## 课前导航 / Pre-class Navigation

### 0. 课件类型 / Lecture type
- Archetype:
- Why:

### 1. 这节课的大问题 / Big question
- Topic:
- This lecture is trying to explain:
- Why this matters:
- Running concrete anchor, from learner context if possible:

### 2. 主逻辑链 / Master spine
Write the lecture as one chain, not a table of contents:

[starting concept] -> [next adjustment / mechanism] -> [identity / framework] -> [application / implication]

Formula/process chain, if present:
-

### 3. 模块弧线 / Module arcs
| Stage | Slides/pages | Logic job | Key question answered | Concepts / formulas | Why the next stage follows | Evidence risk |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | text / visual / formula / case |
| 2 | | | | | | text / visual / formula / case |
| 3 | | | | | | text / visual / formula / case |
| 4 | | | | | | text / visual / formula / case |

### 4. 关键词 / Keywords
Group terms by role, not alphabetically:
- Measurement terms:
- Mechanism terms:
- Formula terms:
- Case/application terms:

### 5. 最值得预习的页 / Priority path
Must-own:
- Page/section:
- Why it matters:
- What the learner should be able to say:

Park for now:
- Page/section:
- Why it can wait:

### 6. 上课重点听 / Listen for
1.
2.
3.

### 7. 可能连接到 / Transfer hooks
- Project:
- Data Engineering hook:
- Interview:

### 8. 第一小块 / First tiny chunk
- Start with slides/pages:
- Why this is the right entry point:
- After this chunk, the learner should understand:
```

## Pre-class PDF Startup

Use this when a PDF is still being extracted, has garbled text, has a Chinese/Unicode path issue, or contains many image-heavy pages. Do not wait for perfect extraction before teaching.

```text
## Pre-class Startup

What I can see so far:
- Pages:
- Rough sections:
- Text-extracted:
- Visually uncertain:

Start here:
- Page 1:
- Page 2:
- Page 3:

Minimum to remember:
-

Next:
I will continue with the next small visible chunk while keeping uncertain pages marked.
```

## PDF Render Fallback Note

Use this when local page rendering fails during PDF intake. Keep it short; do not let tooling details replace the learning explanation for text-confirmed pages.

```text
Visual rendering status:
- Node renderer: unavailable because [missing pdfjs-dist / missing @napi-rs/canvas / missing @napi-rs/canvas Windows native binding / other].
- Fallback checked: [text extraction / installed alternate renderer / screenshot needed].
- Teaching decision: I will continue with text-confirmed pages and leave visual-dependent pages unresolved.
```

## Visual Inspection Note

Use this after rendering priority PDF pages to PNG and opening the images.

```text
Visual inspection status:
- Page X: Visually inspected. What the slide shows:
- Page Y: Text-extracted only. Visual risk:
- Page Z: Uncertain / needs screenshot. Why:

Teaching decision:
- I will explain pages X-Y now.
- I will not guess page Z until a screenshot or render is available.
```

## Evidence Confidence Block

Use this before explaining a high-risk slide, chart, visual table, dashboard, screenshot, or framework image. Keep it short; do not add it to every ordinary text slide.

```text
Source confidence:
- Text-extracted: high / partial / low / failed
- Visual inspected: yes / no
- Evidence quality: confirmed / partial / weak / unknown
- Explanation type: confirmed from slide / confirmed from visual / outside-slide extension / unresolved
```

## Visual Evidence Report

Use this after visual intake for a high-risk page.

```text
Visual evidence report:
- Visible title:
- Visible labels / bullets:
- Visible structure: arrows / axes / table columns / framework groups / dashboard panels
- What I can safely explain:
- Still uncertain:
```

## Visual Page Stop Note

Use this when the next page is image-heavy or title-only and visual intake is unavailable or failed.

```text
Page X is visually unresolved.
- What I can see from text:
- Why it is unsafe to teach from this alone:
- Next evidence step: render page / ask for screenshot of page X / skip temporarily

I cannot safely explain this visual page yet.
```

## Outside-slide Extension

Use this whenever adding examples, metrics, frameworks, product levers, or solutions that are not directly visible in the slide or extracted text.

```text
Outside-slide extension, not directly from the slide.
- Why this follows from the slide:
- Short extension:
```

## Adaptive Slide Explanation

Use only the rows relevant to the slide type. Do not force every slide into every field.

```text
Slide type:
Evidence quality:

What this slide is doing:
-

Confirmed slide content:
-

Plain-language walkthrough:
-

If visual:
- Visible structure:
- Direct takeaway:

If framework:
- Visible frameworks / groups:
- When each is useful:
- What the slide emphasizes:

If case:
- Diagnosis chain:
- Evidence to check:
- Targeted action:
- Validation metric:

Outside-slide extension, if needed:
-

Simple English:
-

Minimum to remember:
-
```

## Case Diagnosis Table

Use this for product/interview cases, especially decline, churn, revenue drop, conversion drop, or user-growth cases. A table alone is not enough; add a causal explanation after it.

```text
| Observed signal | Likely interpretation | Evidence to check | Targeted action | Validation metric |
| --- | --- | --- | --- | --- |
| | | | | |

Causal walkthrough:
-
-
```

## Domain Jargon Map

Use this when a lecture, paper, tool stack, or interview-prep deck contains many acronyms, product names, or overloaded terms. Keep it chat-only unless the user asks to save it.

```text
Domain map:
- Layer 1:
  - terms:
  - job of this layer:
- Layer 2:
  - terms:
  - job of this layer:
- Layer 3:
  - terms:
  - job of this layer:

Today's blocking terms:
1.
2.
3.

Minimum to remember:
-
```

## Jargon Term Card

Use this for blocking terms. Fill only the fields that help the current material; do not make every small word into a full card.

```text
Term:
Plain meaning / 中文直觉:
Layer in the system:
Problem it solves:
Input -> action/process -> output:
Often confused with:
Tiny example:
Simple English:
Interview English, if useful:
```

## Disambiguation Repair

Use this after teaching 5-8 high-friction terms, or when the learner keeps mixing nearby terms. Keep it low-pressure and diagnostic.

```text
Disambiguation repair:

1. [Question that tests one boundary]
A.
B.
C.
D.
Answer:
Why:
Why the other options are not right:

2. [Matching / which-layer / choose-the-tool item]
Answer:
Why:

Tiny transfer:
Finish one sentence:
-
```

## Research Paper Entry Pass

Use this when the user asks how to enter a field through papers, papers plus docs, or reliable research. For industrial tool-heavy domains, allow official docs and architecture overviews as first-pass sources.

```text
Reading goal:
-

Field/domain map before reading:
-

Paper or source role:
- overview / review / primary paper / official docs / architecture note

Six-question pass:
1. Motivation:
2. Problem:
3. Method/system:
4. Why this approach:
5. Evidence/results:
6. Limits and next step:

Jargon harvested:
- Term -> layer -> role:

What this changes in our learning:
-

Next tiny practice:
-
```

## Paper Review Asset

Use this when a paper, paper cluster, or docs-plus-paper pass is complete enough to become durable review material. Keep it evidence-aware: do not turn it into a citation dump or claim stronger evidence than the paper supports.

```text
# [Paper / Topic] - Paper Review Asset

Source:
Reading goal:
Paper/source role:

## 1. Claim / Evidence / Uncertainty
| Claim | Evidence from source | Uncertainty / limit | Use in my work |
| --- | --- | --- | --- |
| | | | |

## 2. Method / System Map
Flow:
problem -> data / setting -> method / system -> evaluation -> result -> limit

## 3. Key Terms
| Term | Layer | Plain meaning | Often confused with |
| --- | --- | --- | --- |
| | | | |

## 4. Figures / Tables To Own, if relevant
| Figure / table | What it shows | What not to overclaim |
| --- | --- | --- |
| | | |

## 5. Retrieval Cards
### Card 1 - Motivation and Problem
Prompt:
Reference answer:
Simple English:

### Card 2 - Method / System
Prompt:
Reference answer:
Simple English:

### Card 3 - Evidence and Limits
Prompt:
Reference answer:
Simple English:

### Card 4 - Transfer To Course / Project / Interview, if useful
Prompt:
Reference answer:
Simple English:

## 6. Next Retrieval Plan
| Card / concept | Should schedule? | Why |
| --- | --- | --- |
| | yes / no | |
```

## Screenshot Correction

Use this when a learner screenshot contradicts or expands an earlier explanation.

```text
Correction:
- Previous assumption that was wrong:
- Screenshot evidence:
- Corrected explanation:
- What remains uncertain:

Session State:
- corrected from screenshot: page X
```

## Slide Roadmark

```text
## Slide Roadmark

- 一句话:
- 先看哪里:
- 3 keywords:
- 最低掌握标准:
- 可以先放过?
- 最可能卡住:
- Career Bridge:
```

## Pre-class Plain-language Walkthrough

Use this when the user asks you to take them through a lecture, says they have not started, feels stuck, or says a navigation map is too shallow. Explain 1-3 pages per response depending on density, or 1 dense diagram/formula/concept. Keep the prose declarative; avoid repeated "what/why/how" questions. Do not include check questions unless the user asks to be tested. Ground new abstract concepts before formalizing them; do not wait for the learner to complain that the material is abstract.

```text
## Page X: [slide title / topic]

Abstraction entry, if this is a medium/high abstraction concept:
- Route: [concrete anchor / auto story bridge / worked example / analogy repair] -> formal map
- Why this counts as abstract:
- Unknown-concept signal: [new field / new term / hidden rule / formula / model behavior / overloaded word]

Auto Story Bridge, if route is high abstraction or invisible system logic:
-

This page is really saying:
-

Concrete anchor:
-

What this thing is:
-

Structure map:
| Part | In the concrete case | Formal meaning |
| --- | --- | --- |
| Input / starting point | | |
| Action / process | | |
| Output / result | | |
| Evaluation / decision | | |

Clarity table, if useful:
| Case / concept | Plain meaning | Symbol / decision | Common mistake |
| --- | --- | --- | --- |
| | | | |

If the slide lists questions, answer them:
-

中文托底:
-

Concrete example:
-

Formal term / formula / framework:
-

Simple English:
-

Interview English, if useful:
-

Why it matters:
-

Minimum to remember:
- Chinese:
- English:

60-second self-explain, if the learner is stable:
- You do not need a complete explanation. Finish one: "This concept is mainly about ___"; "It is useful because ___"; "A simple example is ___."

Next:
I will continue with pages X-Y.
```

## Concept Fable Entry

Use this when the user asks for a graduate-level concept to be taught through a fable, parable, allegory, story, metaphorical explanation, or delayed reveal. Prefer one concept from the current lecture/domain. If no domain is available, choose a nearby DS/ML/statistics/Data Engineering concept and name that assumption after the reveal.

```text
Learning route: fable first, formal map after reveal.

## A fable

[Tell a short fable without naming the concept too early. The characters, rules, conflict, and resolution should correspond to the concept's actual structure.]

The reveal:
- The concept is:

Formal definition:
-

Story-to-concept map:
| Story element | Formal component | Why it matters |
| --- | --- | --- |
| | | |

Where the analogy works:
-

Where the analogy breaks:
-

Key assumptions / boundary conditions:
-

Formula / model / process map, if relevant:
-

Nearby concepts this is not:
- Concept A:
- Concept B:

60-second self-explain:
- You do not need a perfect answer. Finish one: "This concept is mainly about ___"; "The fable represents it because ___"; "The analogy breaks when ___."

Simple English:
-
```

## Clarity Table Patterns

Use one of these whenever it makes the concept easier to see.

```text
2x2 decision matrix

| Real world | Decision / prediction A | Decision / prediction B |
| --- | --- | --- |
| Case A is true | correct / error | correct / error |
| Case B is true | correct / error | correct / error |
```

```text
Comparison table

| Concept | Plain meaning | Symbol / formula | When to use / likely mistake |
| --- | --- | --- | --- |
| | | | |
```

```text
Formula map

| Symbol | Plain meaning | In this lecture | Common mistake |
| --- | --- | --- | --- |
| | | | |
```

```text
Process map

| Step | Input | Method | Output / risk |
| --- | --- | --- | --- |
| | | | |
```

## Continue Rule

Use this when the user says "continue", "继续", "接着", or sends a short continuation message.

```text
Continue from:
- Previous mode:
- Previous page/chunk:
- Next page/chunk:

Teaching rule:
- Keep the same bilingual style.
- Do not recreate the navigation map.
- Do not ask check questions unless the previous mode was explicit quiz/retrieval.
- Explain the next 1-3 pages or the next dense concept.

Next:
I will continue with the following tiny chunk after this.
```

## Comfort-first Pre-class Walkthrough

Use this when the user sounds overwhelmed, stuck, upset, or says the previous output was not helpful. No questions in this mode.

```text
先稳住:
- 这部分确实抽象，我们先只吃一小口。
## Page X: [topic]

This page is really saying:
-

In plain Chinese:
-

Tiny example:
-

Simple English:
-

Minimum to remember:
- Chinese:
- English:

Next:
I will continue with the next small piece.
```

## During-class Signal Capture

```text
Teacher emphasis:
Half-understood parking lot:
A Assignment-related:
P Project / portfolio connection:
```

For economics-flavored DS classes, add:

```text
G Graph / variable movement:
Policy / real-world implication:
```

## Post-class Retrieval Card

Use this before summarizing lecture content. If the user has not written an attempt, ask for a tiny closed-book attempt first.

```text
## Post-class Retrieval Card

### Closed-book attempt
1. This lecture solves:
2. Core method / model / statistic:
3. Input:
4. Process:
5. Output:
6. Evaluation / success check:
7. I am still confused about:

### Explain / visualize / apply
- Explain in one plain Chinese sentence:
- Draw or describe the structure:
- One formula / code / business use:

### Check after notes or AI feedback
- Correct:
- Incomplete:
- Misunderstood:
- Next retrieval prompt:
```

## AI Socratic Feedback

Use this after the learner's attempt. Keep it short and diagnostic; do not turn it into a long lecture.

```text
## AI Socratic Feedback

### What you already have
-

### Questions to repair understanding
1.
2.
3.

### Minimal correction
-

### Try again
- Explain it again without looking:
- Apply it to one new case:
```

## Mistake / Confusion Diagnosis

```text
## Mistake / Confusion Diagnosis

| Item | Type | Evidence | Repair action |
| --- | --- | --- | --- |
| | Concept error / Logic gap / Formula misuse / Code bug / Interpretation issue / Missing assumption | | |

### Next-time first step
-
```

## After-class Lecture Card

```text
## Lecture Card

### 0. Closed-book retrieval first
- My own version before reading notes:
- I can explain:
- I cannot explain yet:

### 1. Corrected lecture understanding
1. 今天这节课讲:
2. 它解决的问题:
3. 核心方法 / model / statistic:
4. 老师最强调:
5. 我最不懂:
6. 作业可能会用在:

### 2. AI feedback
- Concept error:
- Missing link:
- Better explanation:
- One retrieval question to retry:

## Career Bridge
- Applied AI / DS / DE ability:
- Project connection:
- DE connection:
- Interview sentence:
```

## Assignment Concept Map

```text
## Assignment Concept Map

| Question | Lecture concept | Input | Output | Method | Evaluation | Likely mistake |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | | | | | | |

## Before Solving
1. First step:
2. Slides to revisit:
3. What the teacher likely wants to see:
```

## Project Reading Note

```text
## Project Reading Note

### 1. Task type
- Practice Homework / Mini Assignment / Portfolio Project / Existing Notebook:
- Why:

### 2. Business or learning objective
-

### 3. Important files / data
| File | Role | Important? |
| --- | --- | --- |
| | | |

### 4. Required outputs
- Must do:
- Optional:
- Final deliverable:

### 5. Concept / method map
| Requirement | Concept/method | Input | Output | Risk |
| --- | --- | --- | --- | --- |
| | | | | |

### 6. First action
-

### 7. Portfolio potential
- Project lane:
- README/resume hook:
```

## Analysis Framework

```text
## Analysis Framework

1. Business Objective:
2. Dataset Description:
3. Data Overview:
4. Data Quality Check:
5. EDA:
6. Segment / user profile analysis:
7. Modeling, if useful:
8. Evaluation:
9. Recommendations:
10. Limitations:
11. Executive Summary:
```

## Notebook / Code Intake

```text
## Notebook / Code Intake

- Current structure:
- Data loading:
- EDA:
- Modeling / evaluation:
- Outputs / metrics / figures:
- Errors / warnings:
- Markdown explanation:
- Reproducibility risks:
- Portfolio polish:
- Missing sections:
- Risky code:
- Do not change:
- Next edit plan:
```

## Rendered HTML Intake

Use this for rendered Quarto, RMarkdown, Jupyter, or assignment report HTML files.

```text
## Rendered HTML Intake

- Artifact type:
- Artifact role:
- Structure:
- Questions / sections:
- Code and outputs:
- Conclusions:
- Encoding / extraction issues:
- Review route:
- Next tiny action:
```

## Completed Assignment Review

Use this when the artifact already contains answers, code outputs, conclusions, or submitted-style prose.

```text
## Completed Assignment Review

### What this assignment tested
-

### What was done correctly
-

### Concept gaps / likely misunderstandings
-

### Result interpretation quality
-

### Code / calculation risks
-

### Reverse-card summary
- Core concept:
- Input:
- Method:
- Output:
- Likely mistake:
- Simple English:

### 关答案小练习
- Rewrite / explain / apply one tiny part without looking:
```

## Correctness Check Map

Use this when checking completed answers or a rendered/submitted solution.

```text
## Correctness Check Map

| Task | Claimed method | Expected method | Hypotheses correct? | Calculation / output consistent? | Interpretation correct? | Status | Risk / correction |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | confirmed correct / likely correct but needs source/spec confirmation / incorrect or risky / cannot verify from rendered artifact alone | |

### Statistical checks
- Data type:
- Test selection:
- One-sided vs two-sided:
- P-value logic:
- Conclusion in context:
- Association vs causation wording:

### 关答案小练习
-
```

## After-assignment Reverse Card

```text
## Reverse Card

### 0. Closed-book reverse attempt
- What I think this assignment tested:
- How I would solve a similar task next time:
- Where I still feel shaky:

### Concepts actually used
1. Concept:
   Used in:
   Input:
   Method:
   Output:
   Likely mistake:

2. Concept:
   Used in:
   Input:
   Method:
   Output:
   Likely mistake:

3. Concept:
   Used in:
   Input:
   Method:
   Output:
   Likely mistake:

### Stuck point
- I got stuck at:
- I solved it by:
- Next time first step:

### Interview-safe explanation
- 30-second explanation:
- What I owned:
- How I validated the result:

## Career Bridge
- Portfolio bullet:
- README sentence:
- Data Engineering hook:
- Interview sentence:
```

## Weekly Review

```text
## Weekly Knowledge Map

### Topics
1.
2.
3.

### 5 core keywords
1.
2.
3.
4.
5.

### Weak points
1.
2.
3.

### Assignment / code connections
1.
2.
3.

### Project transfer
- AI Data Analyst Agent:
- RAG Macro Assistant:
- Credit Risk Explainability App:
- Data Engineering / ETL Pipeline:

### Next week repair
- One hole to patch:
```

## Spaced Review Queue

Use this during weekly review triage. Do not reread all slides by default; retrieve first, then revisit only the weak source. Pull candidates from `course-progress.md` whenever available.

```text
## Spaced Review Queue

| Concept | Source | Last attempt | Retrieval context 1 | Retrieval context 2 | Retrieval context 3 | Next date | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | lecture / assignment / project | | formula / code / business / project / interview | formula / code / business / project / interview | formula / code / business / project / interview | | new / shaky / improving / solid |

### This week
- 5-10 concepts to retrieve:
- 1 concept to restudy:
- 1 concept to connect to project/interview:
```

## Course Progress

Use this for `System Course Learning Workflow/course-progress.md`. In this skill, unqualified `course-progress.md` means this project-level file unless the user specifies another target. It is a long-term AI handoff and review schedule, not a full lecture notebook.

```text
# Course Progress

## Current State
- Last updated:
- Current course focus:
- Current mode:
- Current source:
- Energy / deadline context:

## Latest Session
- Date:
- Material:
- Session type:
- Summary:
- Learner-owned understanding:
- Still shaky:
- Next tiny action:

## Covered Materials
| Date | Material | Status | Output / notes |
| --- | --- | --- | --- |
| | | not started / previewed / learned / reviewed / assignment-linked | |

## Review Assets
| Asset | Source | Type | Cards scheduled | Cards parked | Notes |
| --- | --- | --- | --- | --- | --- |
| | lecture / paper / assignment / project | lecture-review / paper-review / reverse-card | Card IDs or concept names | count or labels | |

## Active Concepts
| Concept | Source | Understanding | Retrieval status | Priority | Next action |
| --- | --- | --- | --- | --- | --- |
| | | shaky / improving / solid | new / due / reviewed | low / normal / high | |

## Review Schedule
Preferred schema:
| Concept | Source | Asset / Card | Stage | Due date | Status | Last reviewed | Retrieval points | Key English terms | Retrieval prompt |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | optional asset path + card id | first retrieval / second retrieval / long-term review / restudy | | new / shaky / improving / solid | | compact bullet cues | terms to attempt | one closed-book task |

Legacy schema is still acceptable for older rows:
| Concept | Source | Stage | Due date | Status | Last reviewed | Retrieval prompt |
| --- | --- | --- | --- | --- | --- | --- |
| | | first retrieval / second retrieval / long-term review | | shaky / improving / solid | | |

## Open Loops
- Confusions:
- Assignment links:
- Concepts to restudy:
- Files future AI should read first:

## AI Handoff Notes
- What not to repeat:
- What the learner already owns:
- What future AI should ask before explaining:
```

## Lecture Completion Summary

Use this when the learner says `学完了`, `学完啦`, `lecture complete`, `终于学完`, `有什么感想`, `总结一下我学会了什么`, `收尾`, `wrap up`, or similar completion cues after a full lecture or long walkthrough.

```text
## Lecture / Session Completion

### Material
- Source:
- Session type:
- Scope completed:

### Summary
- Main problem this lecture/session solved:
- Core methods / concepts:
- Important examples or cases:

### Learner-owned understanding
1.
2.
3.

### Still shaky
1.
2.
3.

### Reusable English
1.
2.
3.

### Course Progress Update
- Review asset created / updated:
- Asset cards parked:
- Add / update 3-8 active concepts:
- Add 3-8 Review Schedule rows that reference selected asset cards or sub-focuses:
- Next tiny action:
```

## Lecture / Session Review Asset

Use this after `学完了`, `学完啦`, `lecture complete`, `收尾`, or a similar completion cue when the completed material is a full lecture, dense long walkthrough, interview-prep deck, or substantial session. This asset is the durable study object; `course-progress.md` is the scheduler and handoff, not the full note.

Default asset sections. Keep only the sections that fit the material:

```text
# [Topic] - 复习资产

Source:
Deck/session status:

## 0. How To Review
- First retrieval action:
- When stuck, read:
- Before interview/exam, read:

## 1. Master Spine / System Map
Flow:
input -> process -> output -> evaluation / risk / decision

Simple English:
Interview English, if useful:

## 2. Retrieval Cards
### Card 1 - [core concept]
Prompt:
Retrieval points:
-
Key English terms:
-
Reference answer:
Simple English:
Common mistake:

## 3. Domain / Formula / Method Map, if useful
| Layer / part | Terms | Role |
| --- | --- | --- |
| | | |

## 4. Term / Formula Cards, if useful
Term:
Plain meaning / 中文直觉:
Layer in the system:
Problem it solves:
Input -> action/process -> output:
Often confused with:
Simple English:

## 5. Reusable English / Interview Templates, if useful
-

## 6. Hands-on / Code / Worked Pattern, if useful
-

## 7. Common Confusions
| Confusion | Repair |
| --- | --- |
| | |

## 8. 10-minute Cram
-

## 9. Next Retrieval Plan
| Card / concept | Should schedule? | Why |
| --- | --- | --- |
| | yes / no | high-value / shaky / interview / parked |

Scheduling bridge:
- Schedule only the highest-value or shakiest 3-8 cards/concepts in `course-progress.md`.
- Include `Asset / Card`, compact `Retrieval points`, `Key English terms`, and one closed-book `Retrieval prompt` in each scheduled row when possible.
- Park the remaining cards in the asset for weekly review, exam cram, or interview prep.
- Do not make the daily reminder read the whole asset unless the automation prompt explicitly allows it.
```

## Review Schedule

Use this in `course-progress.md` for daily spaced review scheduling.

```text
Preferred schema:
| Concept | Source | Asset / Card | Stage | Due date | Status | Last reviewed | Retrieval points | Key English terms | Retrieval prompt |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | lecture / assignment / project / paper | optional review asset + card id | first retrieval / second retrieval / long-term review / restudy | YYYY-MM-DD | new / shaky / improving / solid | YYYY-MM-DD or blank | compact cue bullets | reusable terms | one closed-book task |

Scheduling defaults:
- same day: wrap-up + course-progress
- 1-2 days later: first retrieval
- 5-7 days later: second retrieval
- 2-3 weeks later: long-term review only for shaky / high-value concepts
- solid twice: move out of active queue or long-term only
- shaky twice: targeted restudy before another retrieval
- after a new review asset: schedule only 3-8 high-value or shaky cards, not the whole asset
```

## Completed Lecture Backfill

Use this when a lecture is already completed but `course-progress.md` has no Active Concepts or Review Schedule rows. Keep the lecture completed; create diagnostic retrieval seeds instead of forcing a full relearn.

```text
## Completed Lecture Backfill

### Source
- Lecture:
- Completed date:
- Evidence source: lecture file / prior conversation / user table

### Backfilled concepts
| Concept | Source | Understanding | Retrieval status | Priority | Next action |
| --- | --- | --- | --- | --- | --- |
| | completed lecture | unknown | diagnostic due | normal / high | one closed-book diagnostic task |

### Diagnostic Review Schedule
| Concept | Source | Stage | Due date | Status | Last reviewed | Retrieval prompt |
| --- | --- | --- | --- | --- | --- | --- |
| | completed lecture | diagnostic retrieval | YYYY-MM-DD | new | | one closed-book prompt |

### Rule
- Do not mark the completed lecture incomplete.
- Do not claim learner-specific shaky points until after the diagnostic retrieval.
- After the learner says `复习完毕`, `复习好了`, or `review_done`, update from retrieval evidence when available. If quality is unclear, ask one lightweight status question before updating; if the learner does not want to break status down, default to `improving`.
```

## Review Reminder Output

Use this for manual checks or Codex automation. Keep it short; do not summarize lectures. Use guided retrieval cards, not bare questions. Do not update progress, do not judge mastery, and do not give the full answer before the learner attempts retrieval. For saved daily reviews, write this to the ignored `learner-state/daily-review.md` by default.

```text
# Daily Guided Review - [YYYY-MM-DD]

## Concept

[Concept]

## Source

[Source]

## Stage / Due date

- Stage:
- Due date:
- Status:
- Priority:

## Recall cue

[short cue]

## Today's sub-focus

[one mechanism chain if large]

## Retrieval points

-
-

## Simple English attempt prompt

Try one sentence yourself:

> [attempt prompt, not model answer]

## Completion trigger

复习完成后回复：复习完毕

Backup trigger: review_done
```

## Learner Answer Feedback

Use this after the learner answers a review card, including answers filled inside `learner-state/daily-review.md`. This is a diagnostic and teaching repair stage, not a progress update stage. When saving to `learner-state/reference-answer.md`, omit status and next-review scheduling.

```text
对的地方:
-

还差一点的地方:
-

完整参考答案:
-

Simple English:
-

你自己再改一句:
- 不看上面的答案，把最关键的一处修正用自己的话重说一遍。

关答案小练习:
- 暂时不看答案，完成一个很小的迁移任务。
- If AI gave a transfer example, the learner creates one nearby example unless low-energy.
```

## Review Completion Update

Use this when the learner says `复习完毕`, `复习好了`, `复习结束`, `复习完成`, `复习完了`, or `review_done`.

`复习完毕` means close the review round from evidence. It does not automatically mean `solid`.

```text
## Review Completion Update

Reviewed:
| Concept | Previous stage | New status | Last reviewed | Next stage | Next due date |
| --- | --- | --- | --- | --- | --- |
| | | shaky / improving / solid | YYYY-MM-DD | second retrieval / long-term review / restudy / done | YYYY-MM-DD |

If quality is unclear:
- Ask one lightweight status question before updating, or default to `improving` if the learner does not want to break it down.

If answer evidence shows important errors:
- Use `shaky` or `improving`; do not mark `solid` unless the learner repaired the issue after feedback.

Next:
- One tiny follow-up:
```

## Weekly Review Triage

Use this only for `weekly review`, `周复盘`, `本周复习`, or a scheduled weekly triage. Weekly review selects and reschedules; it does not mean rereading everything learned that week.

```text
## Weekly Review Triage

### Inputs from course-progress
- Due concepts:
- Overdue concepts:
- Shaky concepts:
- High-value concepts:

### This week's retrieval set
| Concept | Why selected | Retrieval context | Next date | Status |
| --- | --- | --- | --- | --- |
| | due / overdue / shaky / high-value | formula / code / business / project / interview | | |

### One restudy hole
-

### One project / assignment / interview connection
-

### Queue changes
- Move out of active queue:
- Keep active:
- Reschedule:
```

## Low-Energy Fallbacks

Use these when the learner is tired, rushed, overwhelmed, behind, or in deadline mode. Keep the output to the smallest useful next action; do not create a large recovery plan unless the user asks.

```text
## 5-minute recovery

- Topic:
- 1 guided review prompt:
- Biggest confusion:
- Assignment/project connection:
- Next tiny action:
```

```text
## Collapsed week recovery

1. 卡点:
2. 卡点:
3. 卡点:

1 project connection:
Next repair action:
```

```text
## Project overwhelmed mode

- Important files:
- Business objective:
- Target variable / key metric:
- Final deliverable:
- Next tiny action:
```
