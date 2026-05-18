# Example: Daily Guided Review Reminder

## Input Summary

Automation checks `course-progress.md` and finds three due concepts. It selects only the two highest-priority concepts for today.

## Ideal Output

```text
今天复习 2 个概念：

1. A/B test power
- Source: Lecture 7 AB Testing
- Status: new
- 你要覆盖哪几点:
  - power 和 Type II error 的关系
  - sample size / effect size / alpha 怎样影响 power
  - 为什么 traffic 会影响 experiment duration
- Key English terms:
  - statistical power
  - Type II error
  - effect size
  - sample size
  - experiment duration
- 你可以用中文或中英混合回答。先不要追求英文完美，重点是把逻辑说清楚。
- 最后试写一句 Simple English:
  - Power means ...

2. Data leakage
- Source: Machine Learning lecture
- Status: shaky
- 你要覆盖哪几点:
  - leakage 是什么
  - 为什么它会让 validation performance 看起来虚高
  - 一个 code/data pipeline 例子
- Key English terms:
  - data leakage
  - validation set
  - feature engineering
  - train/test split
- 你可以用中文或中英混合回答。
- 最后试写一句 Simple English:
  - Data leakage happens when ...

剩下 due 的内容先不塞给你，之后继续排。

复习完后回复：复习好了
Backup trigger: review_done
```

## Why This Is Good

- It keeps daily load to 1-2 concepts.
- It gives an answer frame before retrieval, so the learner is not guessing blindly.
- It allows Chinese or mixed Chinese-English recall.
- It asks for one reusable `Simple English` sentence.
- It leaves full corrected answers for after the learner's attempt.
