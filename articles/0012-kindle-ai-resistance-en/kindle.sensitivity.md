# Sensitivity analysis: kindle.mext

(output of mext sensitivity: Extensions recomputed after removing contestable premises. Only the candidates below are removed; rules and the facts in W that are not candidates stay (facts in W become candidates when [ai] fact-kind marks them as assumptions or author claims, when supplied, or with --facts). “Holds” means being in every preferred Extension)

Base theory: 1 Extension(s) (1 preferred). 51 candidates. Searched all candidates up to size 2 (for conclusions with no dependency found, sets meeting every collected support set were tried up to size 4). “—” means none was found within that scope; larger sets may still matter.

## Candidate premises

| ID | kind | name | content | line | AI review | supplied |
|---|---|---|---|---|---|---|
| p1 | evaluation | e1 | the user wants an AI to summarize and explain a Kindle book the user bought@wanting AI help with one's own purchased book is an ordinary and legitimate request today | 12 | doubtful |  |
| p2 | claim | c1 | #fair use claim^Claim 1 [c1] | 11 |  |  |
| p3 | evaluation | e2 | （creating text or images for an AI to read raises the possibility of leakage & formal opening of AI use by publishers would reduce that risk）@the risk is attributable to the publishers' not opening AI use | 18 | doubtful |  |
| p4 | claim | c3 | #unopened state creates risk^Claim 3 [c3] | 16 |  |  |
| p5 | claim | c2a | #fair use as it ought to be^Claim 2 [c2a] | 23 |  |  |
| p6 | evaluation | e3 | the user takes screenshots of the purchased book and has an AI read them@a user facing a function the publisher has not opened is justified in working around it by the means at hand | 34 | doubtful |  |
| p7 | claim | c2b | #resistance^Claim 2, Claim 4 [c2b] | 30 |  |  |
| p8 | evaluation | e4 | the user removes DRM from the purchased book and has an AI read it@the same logic of resistance reaches removing DRM, since the book was bought and is read only by the user's AI | 41 | doubtful |  |
| p9 | claim | c5 | #extension to DRM removal^Claim 5 [c5] | 39 |  |  |
| p10 | claim | c5limit | #boundary^Claim 5 [c5limit] | 45 |  |  |
| p11 | claim | inf | #infringement^17 U.S.C. 106, 501 [inf] | 52 |  |  |
| p12 | claim | infdist | #distribution^17 U.S.C. 106(3), (5), 501 [infdist] | 57 |  |  |
| p13 | claim | fu | #fair use^17 U.S.C. 107 [fu] | 62 |  |  |
| p14 | claim | v1201 | #circumvention^17 U.S.C. 1201(a)(1)(A) [v1201] | 70 |  |  |
| p15 | claim | exempt | #exemption^37 C.F.R. 201.40(b)(6) [exempt] | 75 |  |  |
| p16 | claim | terms | #terms^Kindle Store Terms of Use [terms] | 82 |  |  |
| p17 | claim | unlawful | #unlawful^17 U.S.C. 501, 1201 [unlawful] | 86 |  |  |
| p18 | evaluation (the whole judgment, all applications) | e5+e9+e13+e17 | the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience | 96 | doubtful | **supplied** |
| p19 | evaluation (one application) | e5 (application at L96) | the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience | 96 | doubtful | **supplied** |
| p20 | evaluation (the whole judgment, all applications) | e6+e10+e14+e18 | the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking | 97 | doubtful | **supplied** |
| p21 | evaluation (one application) | e6 (application at L97) | the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking | 97 | doubtful | **supplied** |
| p22 | evaluation | e7 | the only less restrictive means are reading the book oneself and Amazon's own AI function for selected titles@neither lets the user's chosen AI read an arbitrary purchased book | 98 | ok | **supplied** |
| p23 | evaluation | e8 | the screenshots are kept private and only read by the user's AI@private screenshots read by the user's AI do not harm the rights holder | 99 | ok | **supplied** |
| p24 | claim | ra | #conditions a^resistance exception [ra] | 95 |  |  |
| p25 | evaluation (one application) | e9 (application at L104) | the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience | 104 | doubtful | **supplied** |
| p26 | evaluation (one application) | e10 (application at L105) | the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking | 105 | doubtful | **supplied** |
| p27 | evaluation | e11 | viewing the pages one by one with Computer Use is possible but takes far too long@a lawful but very slow means is not adequate | 106 | doubtful | **supplied** |
| p28 | evaluation | e12 | the full text is kept private but a persistent full-text file raises the possibility of leakage@a private full-text file harms the rights holder only through a small leakage risk | 107 | doubtful | **supplied** |
| p29 | claim | rb | #conditions b^resistance exception [rb] | 103 |  |  |
| p30 | evaluation (one application) | e13 (application at L113) | the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience | 113 | doubtful | **supplied** |
| p31 | evaluation (one application) | e14 (application at L114) | the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking | 114 | doubtful | **supplied** |
| p32 | evaluation | e15 | （converting screenshots into full text is a less restrictive means that one AI declined to do & petitioning in the triennial rulemaking is a lawful channel for seeking an exemption）@neither the refused means nor the slow rulemaking is available to the user now | 115 | doubtful | **supplied** |
| p33 | evaluation | e16 | the DRM-free file is kept private but it is a copy ready for distribution@a private DRM-free file harms the rights holder only through a small leakage risk | 116 | doubtful | **supplied** |
| p34 | claim | rc | #conditions c^resistance exception [rc] | 112 |  |  |
| p35 | evaluation (one application) | e17 (application at L121) | the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience | 121 | doubtful | **supplied** |
| p36 | evaluation (one application) | e18 (application at L122) | the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking | 122 | doubtful | **supplied** |
| p37 | claim | rd | #conditions d^resistance exception [rd] | 120 |  |  |
| p38 | fact (author's claim) | f3 | the user has no intention of putting what the AI reads on the internet | L17 | author-claim |  |
| p39 | fact (author's claim) | f4 | creating text or images for an AI to read raises the possibility of leakage | L18 | author-claim |  |
| p40 | fact (author's claim) | f5 | formal opening of AI use by publishers would reduce that risk | L18 | author-claim |  |
| p41 | fact (author's claim) | f6 | the publisher has not opened AI use of the book | L24 | author-claim |  |
| p42 | fact (author's claim) | f8 | the author takes the justification to be a logic of resistance continuous with revolutions and labor disputes | L33 | author-claim |  |
| p43 | fact (assumption) | f9 | the user removes DRM from the purchased book and has an AI read it | L41 | assumption |  |
| p44 | fact (assumption) | f10 | the user gives the removed or converted material to others or puts it on the internet | L46 | assumption |  |
| p45 | fact (assumption) | f13 | the only less restrictive means are reading the book oneself and Amazon's own AI function for selected titles | L98 | assumption |  |
| p46 | fact (assumption) | f14 | the screenshots are kept private and only read by the user's AI | L99 | assumption |  |
| p47 | fact (author's claim) | f16 | viewing the pages one by one with Computer Use is possible but takes far too long | L106 | author-claim |  |
| p48 | fact (assumption) | f17 | the full text is kept private but a persistent full-text file raises the possibility of leakage | L107 | assumption |  |
| p49 | fact (assumption) | f20 | petitioning in the triennial rulemaking is a lawful channel for seeking an exemption | L115 | assumption |  |
| p50 | fact (assumption) | f21 | the DRM-free file is kept private but it is a copy ready for distribution | L116 | assumption |  |
| p51 | fact (assumption) | f23 | keeping the material private would serve the purpose of having the AI read the book | L123 | assumption |  |

## Dependencies of each conclusion

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | base | removing alone defeats it | removing a set defeats it (minimal sets) | removing makes its negation hold | a minimal support set (example) | scope searched |
|---|---|---|---|---|---|---|
| the use can be called fair use〔the use〕 | holds (skeptically) | p1, p2 | — | — | p1, p2 | all candidates up to size 2 |
| the publishers' leaving AI use unopened creates a risk of leakage〔the use〕 | holds (skeptically) | p3, p4, p38, p39, p40 | — | — | p3, p4, p38, p39, p40 | all candidates up to size 2 |
| taking screenshots and having an AI read them is fair use as it ought to be〔the use〕 | holds (skeptically) | p3, p4, p5, p38, p39, p40, p41 | — | — | p3, p4, p5, p38, p39, p40, p41 | all candidates up to size 2 |
| the logic of resistance justifies taking screenshots and having an AI read them〔the use〕 | holds (skeptically) | p3, p4, p6, p7, p38, p39, p40, p41, p42 | — | — | p3, p4, p6, p7, p38, p39, p40, p41, p42 | all candidates up to size 2 |
| the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕 | holds (skeptically) | p3, p4, p6, p7, p8, p9, p38, p39, p40, p41, p42, p43 | — | — | p3, p4, p6, p7, p8, p9, p38, p39, p40, p41, p42, p43 | all candidates up to size 2 |
| ¬the logic of resistance justifies giving the material to others or putting it on the internet〔the use〕 | holds (skeptically) | p10, p44 | — | — | p10, p44 | all candidates up to size 2 |
| the screenshot use meets the conditions of the resistance exception〔the screenshot use〕 | holds (skeptically) | p18, p20, p22, p23, p24, p41, p45, p46 | — | — | p18, p20, p22, p23, p24, p35, p36, p41, p45, p46 | all candidates up to size 2 |
| the full-text use meets the conditions of the resistance exception〔the full-text use〕 | holds (skeptically) | p18, p20, p27, p28, p29, p41, p47, p48 | — | — | p18, p20, p27, p28, p29, p35, p36, p41, p47, p48 | all candidates up to size 2 |
| the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕 | holds (skeptically) | p18, p20, p32, p33, p34, p41, p49, p50 | — | — | p18, p20, p32, p33, p34, p35, p36, p41, p49, p50 | all candidates up to size 2 |

## Evaluations the AI marked doubtful

- p1 “the user wants an AI to summarize and explain a Kindle book the user bought@wanting AI help with one's own purchased book is an ordinary and legitimate request today”: **removing it alone defeats**: “the use can be called fair use〔the use〕”
- p3 “（creating text or images for an AI to read raises the possibility of leakage & formal opening of AI use by publishers would reduce that risk）@the risk is attributable to the publishers' not opening AI use”: **removing it alone defeats**: “the publishers' leaving AI use unopened creates a risk of leakage〔the use〕”, “taking screenshots and having an AI read them is fair use as it ought to be〔the use〕”, “the logic of resistance justifies taking screenshots and having an AI read them〔the use〕”, “the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕”
- p6 “the user takes screenshots of the purchased book and has an AI read them@a user facing a function the publisher has not opened is justified in working around it by the means at hand”: **removing it alone defeats**: “the logic of resistance justifies taking screenshots and having an AI read them〔the use〕”, “the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕”
- p8 “the user removes DRM from the purchased book and has an AI read it@the same logic of resistance reaches removing DRM, since the book was bought and is read only by the user's AI”: **removing it alone defeats**: “the logic of resistance justifies removing DRM from a purchased book and having an AI read it〔the use〕”
- p18 “the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience”: **removing it alone defeats**: “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕”, “the full-text use meets the conditions of the resistance exception〔the full-text use〕”, “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕”. but removing its 4 applications one at a time leaves “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕”, “the full-text use meets the conditions of the resistance exception〔the full-text use〕”, “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕” standing (the judgment is a weakness shared by several paths)
- p20 “the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking”: **removing it alone defeats**: “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕”, “the full-text use meets the conditions of the resistance exception〔the full-text use〕”, “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕”. but removing its 4 applications one at a time leaves “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕”, “the full-text use meets the conditions of the resistance exception〔the full-text use〕”, “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕” standing (the judgment is a weakness shared by several paths)
- p27 “viewing the pages one by one with Computer Use is possible but takes far too long@a lawful but very slow means is not adequate”: **removing it alone defeats**: “the full-text use meets the conditions of the resistance exception〔the full-text use〕”
- p28 “the full text is kept private but a persistent full-text file raises the possibility of leakage@a private full-text file harms the rights holder only through a small leakage risk”: **removing it alone defeats**: “the full-text use meets the conditions of the resistance exception〔the full-text use〕”
- p32 “（converting screenshots into full text is a less restrictive means that one AI declined to do & petitioning in the triennial rulemaking is a lawful channel for seeking an exemption）@neither the refused means nor the slow rulemaking is available to the user now”: **removing it alone defeats**: “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕”
- p33 “the DRM-free file is kept private but it is a copy ready for distribution@a private DRM-free file harms the rights holder only through a small leakage risk”: **removing it alone defeats**: “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕”

## Conclusions that appear when a premise is removed (non-monotonicity)

(none)

## Judgments shared by several paths

- p18 “the publisher has not opened AI use of the book@withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience” (4 applications: p19, p25, p30, p35): removing the applications one at a time leaves “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕”, “the full-text use meets the conditions of the resistance exception〔the full-text use〕”, “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕” standing, but removing the whole judgment defeats it. The judgment is a weakness shared by several paths. **This premise was supplied by the transcriber** (not in the source; another reading may not show this shared weakness)
- p20 “the author publicly argued for the use and for publishers to open AI use@public argument makes the act itself open and change-seeking” (4 applications: p21, p26, p31, p36): removing the applications one at a time leaves “the screenshot use meets the conditions of the resistance exception〔the screenshot use〕”, “the full-text use meets the conditions of the resistance exception〔the full-text use〕”, “the DRM removal use meets the conditions of the resistance exception〔the DRM removal use〕” standing, but removing the whole judgment defeats it. The judgment is a weakness shared by several paths. **This premise was supplied by the transcriber** (not in the source; another reading may not show this shared weakness)

Note: when the same evaluation is applied at several places, “evaluation (the whole judgment)” and “evaluation (one application)” are separate candidates. The former means not adopting the judgment (as review reject); the latter removes one path of application. If removing one path leaves the conclusion but removing the whole judgment defeats it, the judgment is a weakness shared by several paths.

Note: “removing a set” lists minimal sets whose removal defeats a conclusion that survives any single removal (they appear when independent paths lead to the same conclusion). “A minimal support set” is one example obtained by removing candidates in order as long as the conclusion survives; others may exist. ^basis (names of statutes or principles) is a label, not an independently proved premise, so it is not a candidate.
