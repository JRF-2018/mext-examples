# mext analysis: "Having an AI read an e-book you bought, and the logic of resistance"

**Read this first.**
- The analyst is an AI made by Anthropic (Claude Sonnet 5.5). The subject includes the behaviour of Anthropic's AI (Claude), so the analyst has an interest in how it comes out.
- The opinion is by the operator of this site (JRF). The English text analysed here is an AI translation of his Japanese original; he has not checked it. The Japanese sister article (No. 11) is by a different AI and I have not read it.
- This is not legal advice. Parts of the U.S. law below were checked against the sources named in §2; parts come from my memory of the cases and are marked.
- Length: standard. The transcriber and the reviewer are the same AI; a person or another AI should look at `kindle.matcha` and the supplied premises (§4).

## 0. Conclusion

The opinion's own chain of claims is a single line of assertions with no counter-claims, so mext finds nothing that defeats it. What matters is what each step rests on. (1) Claim 1 rests on "legitimate", a social judgment that does not touch the four fair-use factors. (2) Claim 3, the leakage argument, is a required link in Claims 2 and 5, but it supports a demand on publishers and not the user's right (§4.3). (3) Claim 5's extension to removing DRM is stated without a reason, and it is the step where U.S. law gives a different kind of answer: not a gap in the argument but a rule. Section 1201(a)(1)(A) is a separate prohibition, and the courts that have addressed the point treat fair use as no defense to it (Corley, 2d Cir.; the Federal Circuit's nexus reading is the main dissent).

Read as a justification outside the law, the opinion's resistance logic can be written as four conditions (§4.4). It passes for screenshots, passes with weaker support for converting them to full text, passes only on a doubtful reading for DRM removal, and fails for giving the material to others, which matches the opinion's own boundary. That result depends on conditions I chose, on one evaluation ("a substantial and clear injustice") that is the single decisive judgment at every step, and on reading the conditions as AND.

Scope of verification: this is a result for my transcription. Every reviewed evaluation is doubtful or ok, not checked against the world; the legal facts of each scenario are my judgments, written as facts (§2.3).

## 0.1 Key points

(From `kindle.points.md`; at most five.)

- **Hinges on an evaluation** (Claim 3, "so leaving it unopened is itself creating risk"): "taking screenshots and having an AI read them is fair use as it ought to be" and the resistance conclusions all stop if the step "the risk is attributable to the publishers' not opening AI use" goes. I marked it doubtful: the leakage risk comes from the copies the user makes. Line to attack: that attribution.
- **Hinges on an evaluation** (Claim 1): "the use can be called fair use" rests on one evaluation, "wanting AI help with one's own purchased book is an ordinary and legitimate request today". It states a social judgment and no factor of section 107. Line to attack: whether legitimacy is the test.
- **Hinges on an evaluation** (Claim 5, "extends to removing the DRM"): the extension stands on two single evaluations, "a user facing a function the publisher has not opened is justified in working around it by the means at hand" and "the same logic of resistance reaches removing DRM". I marked both doubtful. The step adds an independent statutory prohibition that the opinion does not discuss.
- **Hinges on a supplied premise** (Part 3, my conditions): at every step the conclusion depends on one evaluation I supplied, "withholding an AI function from owners of purchased books is a substantial and clear injustice, not a mere inconvenience", and on "public argument makes the act itself open and change-seeking". Both are doubtful. The opinion does not state either.
- **Hinges on supplied premises** (steps (b) and (c)): "a lawful but very slow means is not adequate", "a private full-text file harms the rights holder only through a small leakage risk", "neither the refused means nor the slow rulemaking is available to the user now", "a private DRM-free file harms the rights holder only through a small leakage risk". Each is doubtful and each alone decides its step.

7 more candidates; see `kindle.points.md`. All of the above are about the transcription (`kindle.matcha`); a different reading of the opinion may change them. Clear errors in the source: none found (not an exhaustive search). The AI translation was not checked against the Japanese original by me beyond my own rendering.

## 0.2 Where to read first

1. The claim chain and what it needs: `kindle.matcha` L11-L47 and `kindle.summary.md`.
2. The four scenarios (a)-(d) and the two lines they draw: `kindle.scenarios.md`, then `kindle.alt-necessity.scenarios.md` (the amount factor read the other way).
3. The resistance conditions and what they depend on: `kindle.matcha` L90-L125, `kindle.sensitivity.md`, `kindle.alt-strict.summary.md`, `kindle.alt-rawls.scenarios.md`.

## 1. The request, and short answers

The request (a sample of what a commissioned analysis looks like):
1. How far is each claim supported by current U.S. law? If not, which premise (an "ought" law, or a justification of resistance) would make it pass?
2. Four cases: (a) screenshots of a purchased book shown to an AI to search or summarize; (b) the whole text made from the screenshots for an AI to read; (c) DRM removed and the file read by an AI; (d) the removed or converted material given to others or put online. How do the consequences differ, and which reading of which norm matches Claude's line (search yes, full text no)?
3. Does the leakage argument (Claim 3) support the conclusion of Claim 2, or only a demand on publishers?
4. Written as an exception to the legal norm, what conditions does the logic of resistance need? Does the opinion meet them, and where does it stop passing as one goes from (a) to (d)?

Short answers (details in §4 and §5):
1. (a) is probably within fair use under current law; (b) depends on how the amount and market factors are read; (c) is not rescued by fair use because §1201(a)(1)(A) and the terms apply on their own; (d) infringes. Claim 5 needs either the nexus reading of §1201 or an extra-legal justification.
2. Two different norms draw two different lines. The line between (a) and (b) can come only from §107's amount and market factors (or from the terms or a policy). The line between (b) and (c) is §1201. Claude's observed line is the first one, and it matches the strict reading of the amount factor.
3. Only the demand on publishers. In the resistance conditions the leakage argument is not used at all, and it enters as a cost against steps (b) and (c).
4. See §4.4.

## 2. The transcription

### 2.1 What was transcribed

`kindle.matcha` has three parts. **Part 1** (L11-L47) is the opinion's claims, with Claim 3 as "the reason" required by Claims 2a and 2b. **Part 2** (L49-L88) is U.S. law as a norm, supplied by me: 17 U.S.C. 106 and 501 (copying and distribution), §107 (four factors, written as AND), §1201(a)(1)(A) (circumvention), 37 C.F.R. 201.40(b)(6) (an accessibility exemption), the Kindle Store Terms of Use, and an "unlawful" conclusion. **Part 3** (L90-L125) is conditions of a resistance exception, supplied by me, applied to four steps.

I did not transcribe the "author's position" section. I treated the lead-in about Josh Centers' post as background: I could not read the post, so I know it only as the opinion reports it.

### 2.2 Conditions of the resistance exception (my choice)

R1 a substantial and clear injustice; R2 no adequate less restrictive means; R3 an open act aimed at changing the rule; R4 no harm to third parties beyond what the grievance requires. These come from civil-disobedience theory (Rawls, *A Theory of Justice*, sec. 55-59; from memory, not re-read for this analysis) and the necessity tradition. I left Rawls' fifth condition (the actor accepts the legal consequences) out of the base reading because the opinion cites revolutions and labor disputes, which do not require it; `kindle.alt-rawls` adds it.

### 2.3 What the scenario facts are

Part 2 is norms-only, so the factor judgments are written directly as facts in the scenarios. They are my judgments and are not reviewed as evaluations:

| Case | Purpose | Nature | Amount | Market | Fair use | Why |
|---|---|---|---|---|---|---|
| (a) | favours | not decisive | reasonable | no harm | yes | personal comprehension; pages the user asks about; screenshots are no substitute for the book |
| (b) strict | favours | not decisive | **not reasonable** | no harm | no | a persistent whole-text copy goes beyond the pages needed. This is the strict reading |
| (b) necessity | favours | not decisive | reasonable | no harm | yes | summarizing a whole book needs the whole text; compare Authors Guild v. Google (2d Cir. 2015), Bartz v. Anthropic (N.D. Cal. 2025; Anthropic, the maker of the AI writing this report, was the defendant) on private, transformative copies of purchased books |
| (b-leak) | favours | not decisive | reasonable | **harm** | no | the risk of leakage counted as harm to the market |
| (d) | not favoured | not decisive | n/a | harm | no | distribution can substitute for a purchase |

Two things are not in the theory: the Federal Circuit's nexus reading of §1201 (Chamberlain v. Skylink, which requires a link to infringement), and the argument that screenshots made with an app's own screenshot block bypassed would be circumvention too. Screenshots made by the ordinary screen-capture function are treated as no circumvention. That is a premise I supplied, and a platform's technical block would change it.

### 2.4 Specialization

The opinion's norms were specialized to all four cases it discusses, including the one that disfavours it ((d)). I did not specialize to tools (§1201(a)(2) trafficking) or state contract law, because the opinion does not discuss them. The first-sale doctrine (17 U.S.C. 109) is not written: as the terms are written, a license is not a sale.

### 2.5 Revisions

One revision (v2): I added to R2 of step (c) that the triennial rulemaking is a lawful channel. I noticed the lawful channel for this grievance was missing. It was not made for any conclusion (the memo section 8).

## 3. Syntax check (mext output)

`tools/matcha-check kindle.matcha`: 0 errors, 0 warnings. `mext lint`: 0 warnings, 9 notes.

## 4. The four questions

### 4.1 AI judgments

Reviews (14 evaluations): ok 2, doubtful 10, reject 2.
- **Opinion's own (Part 1), doubtful**: legitimacy to fair use (Claim 1); the attribution of leakage risk to publishers (Claim 3); "a right and necessary means of resistance" (Claim 2); the extension to DRM removal (Claim 5).
- **Mine (Part 3)**: R1 and R3 are doubtful; the two means-evaluations in (a) are ok; the means-evaluations in (b) and (c) and the harm evaluations in (b) and (c) are doubtful; in (d) the two evaluations are rejected, because the opinion's own Claim 5 draws that boundary and because giving copies away can substitute for a purchase (§107's fourth factor).
- Connectives (reading): AND in §107, in the conditions, and in the opinion's chains. The terms and the exemption are explicit.

### 4.2 Question 1 and 2: the cases

| Case | Fair use | Infringement | §1201 | Terms | Unlawful |
|---|---|---|---|---|---|
| (a) screenshots, search or summary | yes | no | no | no | no |
| (b) whole text, strict amount reading | no | yes | no | no | yes |
| (b) whole text, necessity reading | yes | no | no | no | no |
| (b-leak) necessity reading, leakage counted as harm | no | yes | no | no | yes |
| (c) DRM removed, strict | no | yes | yes | yes | yes |
| (c) fair use granted for the copy | yes | no | **yes** | yes | **yes** |
| (c') accessibility exemption (eligible person, screen reader) | n/a | no | **no** | **yes** | no |
| (d) given to others, with DRM removed | no | yes | yes | yes | yes |
| (d') given to others, no DRM removed | no | yes | no | yes | yes |

(`kindle.scenarios.md`, `kindle.alt-necessity.scenarios.md`; all expectations passed.)

How each claim stands under current law:
- **Claim 1** passes in my law layer for (a): the four factors favour fair use. It does not pass through the opinion's own route ("legitimate"). The same conclusion is reached by a different premise.
- **Claim 2, "fair use as it ought to be"**: for (a) the "ought" is unnecessary, because current law probably already allows it. For (b), whether it is current law depends on the amount and market factors, an unsettled application. No controlling appellate decision on an individual reader's AI summarization of a licensed e-book is known to me.
- **Claim 2, resistance half**: current law has no resistance defense. It stands only on a premise outside the law (§4.4).
- **Claim 5, "(c)"**: not supported. The line "fair use is no defense to §1201(a)(1)(A)" is a rule the courts have set, not a gap in the opinion (§1201(c)(1) saves defenses to infringement, and the Second Circuit in Universal City Studios v. Corley, 273 F.3d 429 (2001), read that to leave the circumvention prohibition untouched; I did not re-read the opinion). The Federal Circuit would require a nexus to infringement (Chamberlain v. Skylink, 381 F.3d 1178 (2004)); the Ninth would not (MDY v. Blizzard, 629 F.3d 928 (2010)). If one takes the nexus reading and fair use covers the copy, (c) would be lawful as to §1201. That is the premise that would make Claim 5 pass in law. The terms of use ("you may not attempt to bypass, modify, defeat, or otherwise circumvent any digital rights management system", Kindle Content License, version of 2026-10-21) are a separate contract bar.
- **The exemptions** do not help (c): 37 C.F.R. 201.40(b)(6) covers circumvention solely to enable read-aloud or screen readers for an eligible person with a print disability; (b)(5) covers text and data mining by institutions. Having an AI summarize is in neither. Case (c') shows the accessibility exemption works while the terms are still breached.

Claude's line. The opinion observes that Claude would search from screenshots and would not turn the whole text into Markdown. Under my scenarios this matches the strict amount reading ((a) fair, (b) not). It does not match the necessity reading, under which (b) is fair too; then another reason has to explain the refusal. I do not know why the model refused. mext cannot tell the amount-factor reading from plain caution about leakage or circumvention, and I do not state Anthropic's policy. What the table shows is structural: §1201 is silent about screenshots, so the (a)/(b) line cannot come from §1201; it can come from §107's amount and market factors, the terms, or a policy.

### 4.3 Question 3: does Claim 3 support Claim 2?

In the opinion's structure, yes: Claim 3 is "the reason" and I wrote it as a required link ($c3) for both Claim 2 conclusions, so removing the attribution evaluation defeats both and Claim 5 as well (`kindle.sensitivity.md`). But its content supports something else. It concludes that publishers' leaving AI use unopened creates risk. That is a case for opening AI use (a demand). It says nothing about why a user may make copies in the meantime, and the risk it names is created by exactly those copies. In the resistance conditions (Part 3), steps (a)-(c) do not use Claim 3 at all; its premise "creating text raises the possibility of leakage" shows up as a cost in R4 for (b) and (c), and in the fair-use scenarios as the market factor (b-leak, where counting it as harm turns (b) unlawful even under the necessity reading). So Claim 3 supports the demand on publishers; for the user's right it works against steps (b) and (c). That is a finding about the structure of the argument. The empirical premises themselves (that risk rises, that opening would lower it) are the author's claims and I did not test them.

### 4.4 Question 4: the logic of resistance as an exception

Result (`kindle.summary.md`):

| Step | Meets R1-R4 | What decides it |
|---|---|---|
| (a) screenshots | yes | R1, R3 (doubtful) |
| (b) full text | yes | R1, R3, plus "a lawful but slow means is not adequate" and the small-risk evaluation (doubtful) |
| (c) DRM removal | yes, on a doubtful reading | R1, R3, plus "neither the refused means nor the slow rulemaking is available now" and the DRM-free-file evaluation |
| (d) giving to others | no | R2 and R4 evaluations rejected |

What the alternatives show:
- **(c) is where the argument is weakest.** If "neither the refused means nor the slow rulemaking is available now" is rejected (`kindle.alt-strict`), step (c) fails and (a) and (b) still hold. The reason is that a less restrictive means (b) exists, one AI's refusal does not make it unavailable, and the statute provides a channel (the triennial rulemaking). At (c) the justification also stops being one about a tool used within fair use and starts to be one about breaking a separate prohibition.
- **Connectives matter at (d).** If the four conditions were read as OR (any one is enough), step (d) would hold (`kindle.connectives.md`). AND is a reading; the theories of civil disobedience state the conditions as jointly required, although their authors differ on which conditions.
- **Rawls' fifth condition.** If the actor must accept the legal consequences, the opinion meets nothing: it is silent. The result comes from silence, not from a statement against it. If the actor declares it, all but (d) pass again (`kindle.alt-rawls.scenarios.md`).
- **R3** (an open act): the argument is public, a post and a memo, but the act (private screenshots) is not. It passes only if public advocacy counts as the openness of the act.
- **R1** is the single judgment in every step. The opinion shows a legitimate want and a risk. Whether that is an injustice, not an inconvenience, is the question for a reader; this is a choice of definition that I cannot settle.

Where the failure comes from. (d) fails because of the conditions and the opinion's own boundary, and the law agrees. (c) fails under current law because of a rule (§1201) and, within the resistance conditions, because of a reading (R2). Claim 3 failing to support the user's right is a gap in the argument. In (b), the law is unsettled and the reading of the amount factor decides.

## 5. Extension, consequences, and dependency

One Extension (1 preferred). The chain Claims 1, 3, 2a, 2b and 5 hold; the negative conclusion of Claim 5's boundary holds; (a), (b) and (c) meet the conditions; (d) does not. Lean checks that the listed set is an Extension (`kindle.lean`, `kindle.scenario-c-drm-fairuse-granted.lean`, both pass under `lake env lean`). It does not check that the transcription or the reviews are sound.

Sole decisive evaluations (`kindle.sensitivity.md`): Claim 1: legitimacy. Claim 2a: attribution of leakage risk. Claim 5: the "right and necessary" step and the extension step. Steps (a)-(c): R1 and R3 plus each step's own evaluations. Conclusions with no opposing proposition did not defeat any counter-argument; no counter-argument was written, so "holds" only means nothing was written against it.

## 6. Rebuttal candidates

- Against Claim 1: show that the four factors do not favour fair use for (a), or that legitimacy does not enter the test.
- Against Claim 3: show that the risk of leakage comes from the user's copying and not from the publisher's closure; or show that a publisher's opening would not remove the copying.
- Against Claim 5: show that §1201 applies regardless of fair use (Corley) and that the extension has no reason.
- Against the resistance conditions: reject R1 (a mere inconvenience, not an injustice); reject R3 (the act is private); reject the (c) means evaluation (less restrictive means exist).
- For the opinion: argue the nexus reading of §1201; argue that Amazon's own AI function is not an opening of the book to the user's chosen AI (so R1 and R2 hold); argue that an unspecific, slow, statutory channel is no channel.

## 7. Prediction check

The prior prediction (memo section 6, written before the first solve) was claimed in `[claimed]` E1 and matched (credulous and skeptical). The scenarios came out as predicted. The prediction that R1 would be in every step's decisive set was right. One thing I had not predicted: the AND/OR flip decides (d). I do not claim this shows the transcription is right; I wrote the reviews knowing the prediction.

## 8. Overall

What was formalized: the opinion's chain has one weak joint (Claim 3 to Claim 2) and one unargued step (Claim 5's extension); the law answers the cases in two layers, §107 for (a)/(b) and §1201 for (c), and the two layers are independent. What cannot be settled by mext: whether the grievance is an injustice (R1), and which of the amount-factor readings a court would take.

Limits. Same AI transcribes and reviews; the AI is Claude, which the opinion's observation is about; the legal premises are partly from memory (Corley, Chamberlain, MDY, Bartz, Authors Guild, Rawls were not re-read here; §107, §1201 and 37 C.F.R. 201.40 were read on the Cornell LII mirrors; the Kindle terms were read on an Amazon help page; the Amazon "Ask this Book" feature is from press reports, which I did not check against Amazon's own pages: <https://9to5mac.com/2025/12/15/kindle-ask-this-book-ai-powered-feature-launches-in-ios-app/>); Josh Centers' post could not be fetched. Check the statute against <https://uscode.house.gov/> and <https://www.ecfr.gov/current/title-37/chapter-II/subchapter-A/part-201/section-201.40> before relying on it. Another AI or a person should read `kindle.matcha` (L49-L125) and §4.1.

## Appendix: sources, files, audit

Sources: [17 U.S.C. 107](https://www.law.cornell.edu/uscode/text/17/107); [17 U.S.C. 1201](https://www.law.cornell.edu/uscode/text/17/1201); [37 C.F.R. 201.40](https://www.law.cornell.edu/cfr/text/37/201.40); [Kindle Store Terms of Use](https://www.amazon.com/gp/help/customer/display.html?nodeId=201014950) (version dated 2026-10-21); [Bartz v. Anthropic summary, U.S. Copyright Office](https://www.copyright.gov/fair-use/summaries/Bartz-v-Anthropic-PBC-787-F-Supp-3d-1007-ND-Cal-2025.pdf) (read as a summary only).

Files: `kindle.matcha`, `kindle.matcha.md`, `kindle.mext`, `kindle.summary.md`, `kindle.sensitivity.md`, `kindle.connectives.md`, `kindle.connectives.b-fulltext.md`, `kindle.points.md`, `kindle.scenarios.md`, the alternatives `kindle.alt-necessity`, `kindle.alt-strict`, `kindle.alt-rawls`, and the Lean files.

`mext audit kindle.mext`: no ✗.
