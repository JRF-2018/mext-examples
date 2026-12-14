# matcha analysis: kindle

Source: kindle-opinion.en.md, an English translation by an AI (Claude Sonnet 5.5) of a Japanese opinion by the site operator (JRF). Transcriber: Claude Sonnet 5.5. The analysing AI is made by Anthropic and the subject includes the behaviour of Anthropic's AI (Claude); the author is the operator of this site. This is not legal advice.

## 1. Summary of the argument and scope

The opinion argues: (1) asking an AI to summarize a purchased Kindle book is legitimate, and may be called fair use; (2) until publishers open that function, screenshots read by an AI are fair use "as it ought to be" and a right and necessary means of resistance; (3) the reason: making text or images for an AI raises leakage risk, and a publisher's opening would lower it, so leaving it unopened itself creates risk; (4) the justification is better seen as a logic of resistance than as written fair use law; (5) the logic extends to removing DRM from a bought book for AI reading, but not to giving the material to others. The "What I observed" section reports that Claude would search from screenshots but declined to make full Markdown text, and that page-by-page viewing is too slow.

Transcribed: Claims 1-5 and "What I observed" (as facts used by the evaluations of Part 3). Not transcribed: the section "The author's position" (a disclaimer), the lead-in about Josh Centers' post (background; the post could not be fetched, so its content is only as the opinion reports it), and the source URLs.

The transcription has three parts, and only Part 1 is the opinion's own argument.
- Part 1 (L11-L47): the opinion's claims.
- Part 2 (L49-L90): U.S. law as a norm, supplied by me. The opinion does not state it. It has no facts; its cases are the [scenario] sections of kindle.mext.
- Part 3 (L90-L125): conditions of a resistance exception, supplied by me, applied to four steps: (a) screenshots read by an AI, (b) the whole text made from screenshots, (c) DRM removed, (d) giving the material to others or putting it online.

## 2. Correspondence table

| Source | Matcha (label) | Note |
|---|---|---|
| Claim 1 "quite legitimate request ... fair use?" | `c1` (L11-L13) | The original is a question; the conclusion is the weak "can be called fair use" |
| Claim 3 "no intention ... leakage goes up ... so leaving it unopened is itself creating risk" | `c3` (L16-L19) | The attribution step is an evaluation |
| Claim 2 "the way 'fair use' ought to be" | `c2a` (L23-L27) | De lege ferenda: "as it ought to be". Requires `$c3` because Claim 3 is written as "the reason" |
| Claim 2 "the right means of resistance ... necessary 'resistance'", Claim 4 | `c2b` (L30-L35) | Requires `$c3` and the author's framing as a fact |
| Claim 5 "extends to ... removing the DRM ..." | `c5` (L39-L42) | The extension has no stated reason; one evaluation |
| Claim 5 "does not include putting the removed material on the internet" | `c5limit` (L45-L47) | A negative conclusion |
| (supplied) 17 U.S.C. 106, 501, 107, 1201(a)(1), 37 C.F.R. 201.40(b)(6), Kindle terms | `inf` `infdist` `fu` `v1201` `exempt` `terms` `unlawful` | Part 2 |
| (supplied) civil-disobedience conditions | `ra` `rb` `rc` `rd` | Part 3 |
| "What I observed" (searching from screenshots possible; full Markdown declined; Computer Use too slow) | facts in `rb`, `rc` | Used as facts, not as claims |

## 3. Transcription judgments

- Claim 2 is split into two conclusions. "Fair use as it ought to be" (a normative claim about what the law should be) and "the right means of resistance" (a justification outside the law) are different propositions in the opinion (Claim 4 says so), so I did not merge them with the current-law conclusion `fu`. The opinion's Claim 1 conclusion (`c1`) is also kept apart from `fu`: the opinion argues from legitimacy, §107 asks about four factors.
- Claim 3 is written as a reason for Claim 2 (the opinion says "the reason"), so `$c3` is a requirement of `c2a` and `c2b`. The evaluation inside `c3` (the risk is attributable to the publishers) is the step I could not find argued in the opinion.
- Part 2 is norms-only: the facts of each case are given in scenarios. §107's four factors are written as AND. Statute and cases weigh them together (so the AND is the transcriber's reading; connective: reading).
- Part 3: the choice of conditions is mine. R1 a substantial and clear injustice, R2 no adequate less restrictive means, R3 an open act aimed at changing the rule, R4 no harm to third parties beyond what the grievance requires. Source of the selection: Rawls, A Theory of Justice, sec. 55-59 (civil disobedience: conscientious, public, aimed at change, last resort, proportionate), and the necessity tradition. I left Rawls' acceptance of legal consequences out of the base reading because strikes and revolutions, which Claim 4 cites, do not require it; kindle.alt-rawls.matcha adds it as R5.
- Evaluations in Part 3 are my judgments about whether the opinion's facts meet each condition. They are the weak points on purpose: they are surfaced as `@` so that they can be reviewed.
- Facts from the world that I supplied: "the only less restrictive means are reading the book oneself and Amazon's own AI function for selected titles" (from press reports of "Ask this Book", Dec. 2025; I did not verify against Amazon's own pages), "the triennial rulemaking is a lawful channel" (17 U.S.C. 1201(a)(1)(C)-(D)).

### Connectives

| Place | Connective | Explicit or reading |
|---|---|---|
| c3 requirements (L16-L19) | AND | reading (the opinion lists three points in order and ends "so") |
| c2a requirements (L23-L27) | AND | reading |
| c2b requirements (L30-L35) | AND | reading |
| fu (§107) four factors | AND | reading (the statute lists factors and does not say all must favour) |
| terms (two alternatives) | OR | explicit in the terms ("or" between prohibitions) |
| unlawful ($inf, $infdist, $v1201) | OR | reading (any one is a violation) |
| conditions a-d (R1-R4) | AND | reading (civil-disobedience theory states them as jointly necessary conditions, but which ones are necessary differs by author) |
| exempt (three conditions) | AND | explicit in 37 C.F.R. 201.40(b)(6) |

### Kinds of facts

| Fact | Kind |
|---|---|
| the user wants an AI to summarize and explain a Kindle book the user bought | description (the opinion's case) |
| the user has no intention of putting what the AI reads on the internet | author-claim |
| creating text or images for an AI to read raises the possibility of leakage; formal opening of AI use by publishers would reduce that risk | author-claim |
| the publisher has not opened AI use of the book | author-claim (press reports say Amazon opened its own AI feature for selected titles in Dec. 2025; the opinion's premise is about the user's chosen AI) |
| the user takes screenshots ... and has an AI read them | description |
| the author takes the justification to be a logic of resistance ... | author-claim |
| the user removes DRM ...; the user gives the material to others ... | assumption (hypothetical cases the opinion discusses) |
| the author publicly argued for the use ... | description (the opinion is a public post and memo) |
| viewing the pages one by one with Computer Use is possible but takes far too long | author-claim (the opinion's observation) |
| converting screenshots into full text ... one AI declined to do | description (the opinion's observation) |
| the only less restrictive means ...; petitioning in the triennial rulemaking ...; the screenshots are kept private ...; the full text is kept private ...; the DRM-free file is kept private ...; keeping the material private would serve ... | assumption (supplied by the transcriber) |

### Specialization

| Norm (source) | Specialized to | Not specialized, and why |
|---|---|---|
| The justification by resistance (Claim 2, 4) | (a)/(b) via `c2b`; (c) via `c5`; (d) via `c5limit` | Nothing dropped. The opinion treats (b) only inside Claim 2 ("text or images", Claim 3), so `c2b` covers (a) and (b) together |
| Resistance conditions R1-R4 (supplied) | Each of (a), (b), (c), (d) separately (`ra` to `rd`) | None |
| 17 U.S.C. 107, 106, 1201, 201.40(b)(6), Kindle terms (supplied) | By scenario: (a), (b), (c), (c with fair use granted), (c with an accessibility user), (d), (d without DRM removal) | Other law was not specialized: the first-sale doctrine (17 U.S.C. 109) does not reach a licensed e-book copy as the terms are written; DMCA 1201(a)(2) trafficking (tools) is not written, because the opinion does not discuss tools; state law (e.g. contract unconscionability) is not written. The nexus reading of 1201 (Chamberlain) is not written (see L69) |

## 4. Supplied premises

All of Part 2 and Part 3, and these evaluation texts, are supplied by me and are the most suspect parts. Listed for `[ai] supplied`: the evaluations `withholding an AI function from owners ... mere inconvenience`, `public argument makes the act itself open and change-seeking`, `neither lets the user's chosen AI read an arbitrary purchased book`, `private screenshots read by the user's AI do not harm the rights holder`, `a lawful but very slow means is not adequate`, `a private full-text file harms the rights holder only through a small leakage risk`, `neither the refused means nor the slow rulemaking is available to the user now`, `a private DRM-free file harms the rights holder only through a small leakage risk`, `the AI's reading needs the material to be given to others`, `giving copies to others does not harm the rights holder`.

## 5. Left out

The disclaimer section ("the author's position"), the lead-in about the Josh Centers post as background, URLs and dates of posts. Not transcribed: whether Claude's conduct in the Centers case was right, because the opinion states it only as a report (the post could not be read by me).

## 6. Prior prediction (written before solving; not to be rewritten)

Written 2026-12-15, before any `init --solve` or `solve`.

- Part 1 (the opinion's claims): the transcription is a chain with no counter-claims, so I expect one Extension in which c1, c3, c2a, c2b, c5 and c5limit all hold. I expect the doubtful evaluations (the attribution of leakage risk to the publishers, the step from "unopened" to "right and necessary resistance", and the extension to DRM removal) not to stop the derivation, because only a reject does.
- Part 2 (U.S. law): with no facts, nothing in Part 2 is derived. In the scenarios I expect: (a) fair use holds, no infringement, not unlawful; (b) under the strict reading of the amount factor, fair use fails, infringement holds, unlawful; (c) the circumvention prohibition holds whatever happens to fair use, and the Kindle terms are breached; (d) infringement by distribution holds and fair use fails.
- Part 3 (conditions): I expect ra, rb and rc to be derived (their weak points are doubtful evaluations, not rejects) and rd not to be derived (its R2 and R4 evaluations are rejects). I expect the sensitivity to show that every step rests on the R1 evaluation ("a substantial and clear injustice").

## 7. Syntax check and form check

`tools/matcha-check kindle.matcha`: 0 errors, 0 warnings. `mext lint kindle.check.mext`: 0 warnings, 9 notes (dead-end claims, claims in no Extension because Part 2 has no facts in the default case, norms-only requirements). The main conclusions (c1, c2a, c5, c5limit, ra, rb, rc, rd) appear in the Extension of the check run (rd appears, because the check run reviewed nothing yet). I found no gaps that I fixed to get conclusions.

Found while checking: `lint` counted c2b as a claim whose conclusion is used by c5 (fine). No transcription error.

## 8. Revision record

- v1 (check run): as first written.
- v2 (before the final check run): I added to R2 of step (c) the fact that petitioning in the triennial rulemaking is a lawful channel (17 U.S.C. 1201(a)(1)(C)-(D)), and a supplied-premise comment. Reason: fidelity and completeness of "no adequate less restrictive means"; I noticed that the lawful channel that exists for exactly this grievance had been left out. Not made for any conclusion. The check run (v1) showed rc derived; v2 does not change that, as the evaluation is still only doubtful. I did not take a snapshot of v1 (the change is one line and is recorded here).

## 9. Next step

mext analysis: reviews, `[ai]`, scenarios for Part 2, claimed Extension, alternatives (alt-rawls; alt-strict on R2 of step (c); alt-necessity and leak for the amount and market factors in the scenarios).
