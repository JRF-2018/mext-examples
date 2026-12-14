# Summary: kindle.alt-rawls.mext

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 1 Extension(s) (1 preferred).
- Scope of verification: 14 evaluations (unreviewed 0, ok 2, doubtful 10, reject 2; doubtful and unreviewed evaluations do not stop inference). 18 facts in W (excluding the targets of claims; description 4, assumption 8, author-claim 6; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). 8 premises supplied by the transcriber ([ai] supplied; not in the source). Of 12 final conclusions, 4 hold and 12 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 51 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 14 places, flipping 9 changes a final conclusion or its dependencies (explicit 0, reading 9, unrecorded 0; records are AI judgments; see mext connectives).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| the use can be called fair use〔the use〕 | holds (skeptically) | **none** | p1 “wanting AI help with on…” [doubtful] | depends on doubtful evaluations. no counter-argument in the theory |
| taking screenshots and having an AI read them is fair use as it ought to be〔the use〕 | holds (skeptically) | **none** | p3 “the risk is attributabl…” [doubtful], p38 “the user has no intenti…”, p39 “creating text or images…” and 2 more (claims excluded) | depends on doubtful evaluations. no counter-argument in the theory |
| the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕 | holds (skeptically) | **none** | p3 “the risk is attributabl…” [doubtful], p6 “a user facing a functio…” [doubtful], p8 “the same logic of resis…” [doubtful] and 6 more (claims excluded) | depends on doubtful evaluations. no counter-argument in the theory |
| ¬the logic of resistance justifies giving the material to others or putting it on the internet〔the use〕 | holds (skeptically) | **none** | p44 “the user gives the remo…” | no counter-argument in the theory |
| the use is fair use under section 107〔the use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the circumvention falls within an adopted exemption〔the use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the use breaches the Kindle terms〔the use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the use is unlawful under current U.S. copyright law〔the use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the screenshot use meets the conditions of the resistance exception〔the screenshot use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the full-text use meets the conditions of the resistance exception〔the full-text use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the giving use meets the conditions of the resistance exception〔the giving use〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p3 “the risk is attributable to the publishers' not o…” [doubtful]: removing it alone defeats “taking screenshots and having an AI read them is fair use as it ought to be〔the use〕” and 1 more. AI’s reason: empirical guess and attribution: the leakage risk comes from the copies the use… (L19)
- p1 “wanting AI help with one's own purchased book is …” [doubtful]: removing it alone defeats “the use can be called fair use〔the use〕”. AI’s reason: leap in norm: legitimacy is a social judgment; section 107 asks four factors, a… (L13 / Source: Claim 1 "Wanting an AI to summarize and explain a Kindle book you have bought is, in this day and age, a quite legitimate request. Shouldn't we call it fair use?")
- p6 “a user facing a function the publisher has not op…” [doubtful]: removing it alone defeats “the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕”. AI’s reason: leap in norm: this is the step from "the function is not offered" to "a right a… (L35)
- p8 “the same logic of resistance reaches removing DRM…” [doubtful]: removing it alone defeats “the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕”. AI’s reason: leap in norm: the opinion states the extension without a reason. The new featur… (L42)

## Tracing derivations

```
python3 -m mext explain kindle.alt-rawls.mext E1 "the use can be called fair use〔the use〕"
python3 -m mext explain kindle.alt-rawls.mext E1 "taking screenshots and having an AI read them is fair use as it ought to be〔the use〕"
python3 -m mext explain kindle.alt-rawls.mext E1 "the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕"
python3 -m mext explain kindle.alt-rawls.mext E1 "¬the logic of resistance justifies giving the material to others or putting it on the internet〔the use〕"
```
