# Comparison of readings: A = reading-a.alt-cases.mext, B = reading-b.mext

(output of mext compare. Correspondences come from [match] in the comparison file (judgments by an AI or a person) and from identical texts (automatic). It compares two transcribed theories and does not say which reading is right: a difference is either a choice of transcription or a different reading of the source)

- Comparison file: a.vs.b.compare
- A: reading-a.alt-cases.mext
- B: reading-b.mext

## 1. Overview

| | A | B |
|---|---|---|
| atoms | 80 | 131 |
| rules | 88 | 138 |
| defaults | 19 | 35 |
| claims | 10 | 17 |
| Extension | 1 | 1 |
| preferred | 1 | 1 |
| evaluations | 9 | 14 |
| ok | 1 | 2 |
| doubtful | 8 | 10 |
| unreviewed | 0 | 0 |
| reject | 0 | 2 |
| supplied premises | 3 | 8 |
| final conclusions | 7 | 12 |
| of which hold | 4 | 7 |
| of which have no opposing proposition | 3 | 12 |
| lint warnings | 0 | 0 |
| lint notes | 5 | 10 |

## 2. Corresponding conclusions

Decisive premises are contestable premises whose removal alone defeats the conclusion (claims themselves excluded). Shared ones are premises matched in [match] that are decisive in both readings.

| # | conclusion in A | conclusion in B | status A / B | decisive in A | decisive in B | shared decisive | differences | basis of the match |
|---|---|---|---|---|---|---|---|---|
| 1 | 当該利用はフェアユースと言ってよいのではないか〔本件行為〕 | the use can be called fair use〔the use〕 | holds (skeptically) / holds (skeptically) | p1 “筆者の時代認識が要求の正当性を支える” [doubtful], p3 “正当な要求であることから、フェアユース…” [doubtful] | p1 “wanting AI help with one's own purchase…” [doubtful] | p1=p1 | only A turns on connectives not explicit in the source | [same] Claim 1, "Shouldn't we call it fair use?" Both keep the hedge (A: "...may we not call it fair use"; B: "can be called fair use") |
| 2 | スクリーンショットを撮って AI に読ませることは、あるべきフェアユースであり、必要な抵抗である〔本件行為〕 | taking screenshots and having an AI read them is fair use as it ought to be〔the use〕 | holds (skeptically) / holds (skeptically) | p8 “不開放がリスクを生んでいるなら、利用者…” [doubtful], p20 “出版社が AI での利用を正式に開く場…”, p21 “出版社は AI での利用をまだ開いてい…” and 1 more | p3 “the risk is attributable to the publish…” [doubtful], p38 “the user has no intention of putting wh…”, p39 “creating text or images for an AI to re…” and 2 more | — | — | [target differs] Claim 2. A keeps "fair use as it ought to be" and "a necessary resistance" in one conclusion; B splits them (c2a, c2b). c2b is an intermediate conclusion in B |
| 3 | 出版社が AI での利用を開かないままでいることが、かえってリスクを生んでいる〔本件行為〕 | the publishers' leaving AI use unopened creates a risk of leakage〔the use〕 | holds (skeptically) / holds (skeptically) | p20 “出版社が AI での利用を正式に開く場…” | p3 “the risk is attributable to the publish…” [doubtful], p38 “the user has no intention of putting wh…”, p39 “creating text or images for an AI to re…” and 1 more | — | only B depends on doubtful evaluations | [same] Claim 3, leaving AI use unopened creates risk. A keeps the Japanese "kaette" (contrary to what one would expect); B follows the translation "itself" |
| 4 | 主張2の抵抗の論理は、購入した本の DRM を外して AI に読ませる場合にも及ぶ〔本件行為〕 | the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕 | holds (skeptically) / holds (skeptically) | p11 “スクリーンショットの場合と同じ型の抵抗…” [doubtful], p20 “出版社が AI での利用を正式に開く場…”, p24 “O5／「購入した本の DRM を外して…” | p3 “the risk is attributable to the publish…” [doubtful], p6 “a user facing a function the publisher …” [doubtful], p8 “the same logic of resistance reaches re…” [doubtful] and 6 more | p11=p8 | — | [same] Claim 5, the logic of resistance reaches removing DRM |

0 of 4 corresponding pairs differ in status.
Relations written in [match]: same 3, target differs 1.

Do not rank readings by the number of decisive premises or of conclusions that hold. A reading that writes its evaluations out shows more dependencies; a reading that folds judgments into definitions or conclusion texts looks sturdier.

## 3. Final conclusions with no counterpart

A conclusion found in only one reading was either not transcribed by the other or written in another form (an intermediate conclusion, a premise, a different proposition). If there is a counterpart, write it in [match].

- only in A (3): “出版社は AI での利用を開くべきである〔本件行為〕” (holds (skeptically)), “本件行為は非難に値する〔本件行為〕” (does not hold), “¬本件行為は非難に値する〔本件行為〕” (does not hold)
- only in B (9): “¬the logic of resistance justifies giving the material to others or putting it on the internet〔the use〕” (holds (skeptically)), “the use is fair use under section 107〔the use〕” (does not hold), “the circumvention falls within an adopted exemption〔the use〕” (does not hold), “the use breaches the Kindle terms〔the use〕” (does not hold), “the use is unlawful under current U.S. copyright law〔the use〕” (does not hold), “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕” (holds (skeptically)), “the full-text use meets the conditions of the resistance exception〔the full-text use〕” (holds (skeptically)), “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕” (holds (skeptically)), “the giving use meets the conditions of the resistance exception〔the giving use〕” (does not hold)

## 4. Corresponding premises

How the two readings review the same judgment, and which conclusions it decides.

| premise in A | premise in B | kind | review A / B | conclusions it decides A / B | basis of the match |
|---|---|---|---|---|---|
| p1 “筆者の時代認識が要求の正当性を支える” [doubtful] | p1 “wanting AI help with one's own purchase…” [doubtful] | evaluation | doubtful / doubtful | 1 / 1 | the same judgment: "in this day and age" makes the request legitimate |
| p8 “不開放がリスクを生んでいるなら、利用者がスクリーンショットで AI に読ませる…” [doubtful] | p6 “a user facing a function the publisher …” [doubtful] | evaluation | doubtful / doubtful | 1 / 1 | the same bridge: from the publisher's side to the user's right to act |
| p11 “スクリーンショットの場合と同じ型の抵抗である” [doubtful] | p8 “the same logic of resistance reaches re…” [doubtful] | evaluation | doubtful / doubtful | 1 / 1 | the same bridge from screenshots to DRM removal |

