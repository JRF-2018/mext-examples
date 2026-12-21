# Comparison of two readings: having an AI read a Kindle book, and the logic of "resistance"

**Read this first.** Both readings are by Claude Sonnet 5.5, in separate sessions that did not see each other's work. The comparison is by Claude Opus 5.5. All three are AIs made by Anthropic, and the subject includes the behaviour of Anthropic's AI (Claude). The opinion is by the operator of this site. This is not legal advice, and it does not say which reading is better.

## 0. Conclusion

- One opinion was read twice: **A** is [No. 11](../0011-kindle-ai-resistance/), from the Japanese original; **B** is [No. 12](../0012-kindle-ai-resistance-en/), from an AI's English translation. The two articles seem to disagree in two places. May an AI turn the whole book into text under U.S. law? Does the logic of resistance pass at all?
- **Both disagreements come from choices made by the reader, not from the opinion.** Each article had also tried the other's choice as an alternative. Put side by side, the results agree in every case both of them tried (§3.1, §3.2).
- **The weak points of the opinion's own argument are the same in both.** Three bridges carry it: "in this day and age" makes the request legitimate; publishers' not opening AI use gives the user a right to act; what holds for screenshots holds for removing DRM. Both readings wrote all three as evaluations, and both marked all three doubtful.
- **One difference is about the opinion's structure.** In B, Claim 5 (removing DRM) falls if Claim 2 (screenshots) falls. In A it survives. The opinion's wording supports B here.

## 1. The two readings

| | A (No. 11) | B (No. 12) |
|---|---|---|
| Source text | the Japanese original | an AI's English translation, not checked by the author |
| Theories | two: the opinion, and the law of Japan and the U.S. | one: the opinion, U.S. law, and the conditions of resistance |
| Resistance | one exception with eight requirements | four conditions, applied to four steps |
| Evaluations in the opinion's theory | 9 (1 ok, 8 doubtful) | 14 (2 ok, 10 doubtful, 2 reject) |

The four cases are the same in both: (a) screenshots shown to an AI for search or summary, (b) the whole text made from the screenshots, (c) DRM removed and the file read by an AI, (d) the material given to others or put online.

**What I changed.** I re-solved everything with mext 0.10.5. For the table in §2, I added two facts to A: that the user has an AI read screenshots, and that the user removes the DRM. B writes these cases into its theory; A gives them only in scenarios, so without them A's Claims 2 and 5 would not fire. The file is `reading-a.alt-cases.mext`. Nothing else in either reading was touched.

## 2. Matches

Status and decisive premises are from `a.vs.b.compare-result.md` (mext output). The matching is my judgment; reasons are in `a.vs.b.compare`.

| Claim | Status A / B | What it rests on in A | What it rests on in B |
|---|---|---|---|
| 1. It can be called fair use | holds / holds | the request is legitimate today; a legitimate request is fair use | the request is legitimate today |
| 2. Screenshots are fair use "as it ought to be" (A: and a necessary resistance) | holds / holds | not opening creates risk, so the user may resist | the risk is attributable to the publishers |
| 3. Leaving AI use unopened creates risk | holds / holds | the author's two factual statements only | the risk is attributable to the publishers |
| 5. The logic reaches removing DRM | holds / holds | "the same type of resistance" | "the same logic", **plus** everything Claim 2 rests on |

"Holds" means only that the conclusion follows in that transcription. No counter-argument is written against Claims 1 to 3 in either one.

## 3. Where they part

### 3.1 May an AI make the full text, under U.S. law?

No. 11 found nothing in U.S. law against it. No. 12 said it infringes, on a strict reading of the amount used.

The two theories write fair use the same way: the four factors of [17 U.S.C. §107](https://www.law.cornell.edu/uscode/text/17/107), all required. What differs is the case description each reader typed in. A stated that the amount was reasonable for the purpose. B left that out.

| Case (b), full text | The amount is reasonable | The amount is not |
|---|---|---|
| A | not an infringement (the main result) | infringement (tried as a variant) |
| B | not an infringement (tried as `alt-necessity`) | infringement (the main result) |

(No. 11: `kindle-law.scenarios.md`, cases `b` and `b-3要素不利`. No. 12: `kindle.scenarios.md` and `kindle.alt-necessity.scenarios.md`.)

So the disagreement sits on one judgment: is copying the whole book reasonable when the purpose is to have an AI read the whole book? Neither reader settles it, and I do not either. **Classification: a difference of judgment, placed in the facts of the scenario.** That place matters. A judgment written as a fact is not reviewed as ok or doubtful, so neither article's list of doubtful evaluations shows the one judgment its headline depended on. No. 12 said so openly in its §2.3.

### 3.2 Does the logic of resistance pass?

In No. 11 it passes nowhere as the opinion stands. In No. 12 it passes for (a), (b) and (c). The opinion gives no list of conditions, so each reader made one.

| | A's list | B's list |
|---|---|---|
| Legitimate aim or real grievance | the aim is legitimate (from Claim 1) | the rule resisted imposes a **substantial and clear injustice** |
| No other means | yes | yes, joined with "less restrictive" |
| Least restrictive means | yes | yes |
| Harm in proportion, no harm to others | two requirements | one condition |
| Openness | reasons stated publicly | the act is open and aims at changing the rule |
| **Accepting the consequences** | **required** | left out, because strikes and revolutions do not require it |

The last row decides everything. The opinion says nothing about accepting consequences. Four pairs of runs show it:

| Setting | A | B |
|---|---|---|
| Accepting the consequences is required, and the opinion is silent | none pass | none pass (`alt-rawls`) |
| Required, and the actor declares it | (a) and (b) pass; (c) passes only if no less harmful means would do | (a), (b), (c) pass |
| Not required | (a), (b), (c) pass (`alt-minimal`) | (a), (b), (c) pass (the main result) |
| For (c), a less harmful means is held to be available | (c) fails | (c) fails (`alt-strict`) |

In every setting, (d) fails. The opinion itself excludes it.

**Classification: a choice by the transcriber.** The opinion's failure in No. 11 and its success in No. 12 are both results of the list, and neither should be quoted as "mext says resistance is (un)justified". What does belong to the opinion is that it appeals to a logic of resistance without saying which conditions that logic has. It says it wants to test how far the logic holds; an answer needs the list first.

One caution. The rows agree in outcome, not in reasons. A's `alt-minimal` drops the requirements on means, proportion and consequences together, while B keeps means and harm and lets them pass on doubtful evaluations.

### 3.3 Where the leakage argument breaks

Claim 3 says: text and images made for an AI raise the risk of leakage; opening AI use would lower it; so leaving it unopened creates risk. Both readers saw that this does not give the user a right to make copies. They put the break in different places.

- A let Claim 3 stand on the author's facts, and doubted the **next** step: from "not opening creates risk" to "so the user may resist".
- B doubted a step **inside** Claim 3: that the risk is attributable to the publishers. It also doubted the later step, "a user is justified in working around it".

The translation may have pushed them apart. The original says that leaving AI use unopened *kaette* creates risk: contrary to what one would expect. The translation says it is "*itself* creating risk", which sounds like a claim about whose fault it is. B then wrote a premise about attribution, which A never needed. **Classification: mostly a difference of grain, and possibly a trace of the translation.** The practical result is the same: the argument supports a demand on publishers better than it supports the user's own copying.

### 3.4 If screenshots are not justified, is removing DRM?

B made Claim 2 a requirement of Claim 5. A did not: it built Claim 5 from Claims 3 and 4 and one evaluation. So if you reject the bridge "publishers have not opened it, so the user may act", Claims 2 and 5 both fall in B, while in A only Claim 2 falls.

The opinion says "**the logic of resistance in Claim 2** extends to the case of removing the DRM". That makes Claim 5 an extension of Claim 2, so B's structure is closer to the text. **Classification: a link that A left out.** In No. 11, Claim 5 looks slightly more independent than the opinion makes it.

## 4. Shared weak points

| Bridge in the opinion | Review A / B |
|---|---|
| "In this day and age" makes the request legitimate (Claim 1) | doubtful / doubtful |
| Publishers have not opened AI use, so the user may work around it (Claims 2 and 3) | doubtful / doubtful |
| What holds for screenshots holds for removing DRM (Claim 5) | doubtful / doubtful |

These are the best candidates for weak points of the opinion itself, because they appear in both readings. The evidence is weaker than it looks: both readers are the same model and follow the same manual, so they may share a blind spot or a habit. [No. 13](../0013-fukugyo-two-ais/) (in Japanese) compares readings by AIs of two different companies.

## 5. What the comparison adds

**Reading one article, you could not tell which results belong to the opinion.** Side by side, they separate. The three bridges are in both, so they are the opinion's. The verdict on resistance and the verdict on full-text copying flip with the reader's choices, so they are not.

**What stays unsettled**

- Whether copying a whole book for an AI to read is a reasonable amount. This is a legal question that neither article answers.
- Which conditions a logic of resistance needs, above all whether one must accept the consequences.

**Limits**

- I matched the claims by hand (as an AI). mext does not check whether a match is right.
- What both readers missed is still invisible.
- I did not re-check the statutes or cases. The two articles list what they checked and what came from memory.

**What a person should look at**

- Is "accepting the consequences" part of the resistance the author has in mind? He names revolutions and labour disputes.
- Does "itself" change the sense of Claim 3 against the Japanese original?
- Is my match for Claim 2 fair? A has one conclusion where B has two.

If you find a misreading, please tell us in the [GitHub Issues](https://github.com/JRF-2018/mext-examples/issues).

## Appendix: files

- The comparison: `a.vs.b.compare` (matches and reasons), `a.vs.b.compare-result.md` (mext output; only file paths were shortened).
- Reading A, in Japanese: `reading-a.matcha`, the same as No. 11's `kindle.matcha`; `reading-a.alt-cases.mext`, No. 11's `kindle.mext` with the two facts added.
- Reading B: `reading-b.matcha`, `reading-b.mext`, the same as No. 12's `kindle.*`.
- The alternatives are in the two articles: `kindle-law.*` and `kindle.alt-minimal.*` in No. 11; `kindle.alt-necessity.*`, `kindle.alt-rawls.*` and `kindle.alt-strict.*` in No. 12.
