# Daily Guided Review Protocol

This protocol keeps daily review short, bilingual, and scientifically useful. The goal is guided retrieval, not blind guessing and not passive rereading.

## Daily Selection

- Default load: 1-2 concepts per day.
- Priority: overdue > due today > shaky/restudy > high priority > first diagnostic retrieval > second retrieval.
- If too many concepts are due, show only 2 and leave the rest scheduled or reschedule them.
- If no concept is due but `Current State` has `Still shaky` or `Next tiny action`, give exactly 1 micro-review from that item.
- If nothing is due or shaky, say no review is due and name the next upcoming date if useful.

## Guided Review Card

Use this shape for each selected concept:

```text
[Concept]

你要覆盖哪几点:
- ...
- ...

Key English terms:
- ...

你可以用中文或中英混合回答。先不要追求英文完美，重点是把逻辑说清楚。

最后试写一句 Simple English:
- ...
```

Do not give the full correct answer before the learner attempts retrieval.

## Feedback After The Learner Answers

Use natural feedback language:

```text
对的地方:
-

还差一点的地方:
-

可以这样理解:
-

Simple English:
-

你自己再改一句:
-

关答案小练习:
-
```

`关答案小练习` is also called `关掉答案小练习` or `ownership check`: after reading the feedback, temporarily look away from the answer and do one tiny transfer task to check independent understanding. It is not anti-AI; it is an ownership check.

## Completion

When the learner says `复习好了`, `复习结束`, `复习完成`, `复习完了`, or `review_done`, update `course-progress.md` from the best available evidence:

- If the learner's retrieval answer or recent feedback already shows quality, set each concept to `shaky`, `improving`, or `solid` without asking another status question.
- If the learner only says the completion cue and quality is unclear, ask one lightweight status question before updating.
- If the learner does not want to break it down, default to `improving` and schedule the next practical retrieval.

End reminders with:

```text
复习完后回复：复习好了
```

Backup English trigger:

```text
review_done
```
