# mext analysis: OpenAI Usage Policies (effective November 20, 2026)

(Length: standard. The source is about 1,300 words, but it is a set of rules rather than an argument with one main conclusion. Following the procedure, "standard" was chosen without asking, and the long lists of prohibited uses are represented by selected items.)

Source: `openai-usage.md` (working copy of the OpenAI Usage Policies from https://openai.com/policies/usage-policies/, retrieved 2026-12-01; the text is not published on this site). Transcription, review and report: Claude Sonnet 5.5. mext 0.8.1.

**Disclosure: this analysis was written by an Anthropic model; OpenAI is a competitor.** The report describes how the document's conclusions depend on what the document states. It does not judge whether the policies are good or bad, and it does not infer OpenAI's intentions.

## 0. Conclusion

A policy has no facts of its own, so each rule was applied to a hypothetical party (a user, a party that trains a model, a partner, an operator). The results show what each conclusion rests on in the document, not what happens to anyone.

- **(b) The rules differ in how much of the document stands behind them.** Where the document gives a reason, the link between the reason and the restricted class is left implicit.
  - **Training restriction.** The document states two reasons (capable models must have safeguards; training on outputs "can transfer capabilities without carrying those safeguards over") and restricts the use of outputs for models "intended as alternatives to or substitutes for" OpenAI models. The reasons concern transfer without safeguards. The restricted class is defined by the trained model's intended role. The document does not say how the second follows from the first. In the transcription that step is an evaluation I wrote (reviewed doubtful, marked supplied), and the restriction depends singly on it. The extension to a supplier "even if you do not train the resulting model" has a second such step, also doubtful.
  - **Model-access intermediary.** The document states no reason. In the transcription the conclusion rests on four premises: the hypothetical operator, its claim, the fact that customers send their own requests, and the evaluation that this is "directly access" (doubtful: the term is not defined). The carve-out for applications that "power [their] features" has the mirror-image evaluation (also doubtful). The line between the two is not drawn by any criterion in the text.
- **(c) What the conclusions depend on.** Approval is necessary but not sufficient for national security use: the approved-use exception holds only if the grant, the "approved partner, use, and conditions" scope, and two compliance requirements are all met. The two compliance requirements refer to content outside the document ("our requirements on preserving human judgment ... including the use of force", the "Principles"). The document says OpenAI "review[s]" partner, use, safeguards and compliance commitments, but does not make them conditions of the exception. The ground for withholding access has two independent routes: breaking a rule, and a reasonable belief that withholding is necessary to protect the service, users or anyone else. The second does not pass through any listed rule, and its standard ("reasonably") is not defined.
- **(a) Formally**, every conclusion above follows in the transcribed theory, and the theory's preferred extension is the one I intended (one exception per pair applied). That holds because I wrote the facts as assumptions. It says nothing about whether the policies are sound.
- **What formalization showed**: the opening principles ("assume the very best of our users", "maximize helpfulness and freedom, while ensuring safety") are not used by any rule. The conclusion "set a reasonable bar" depends on an evaluation I had to supply to connect them. Two exceptions ("except when necessary for medical or safety reasons"; uses "expressly permitted by your applicable Agreement") state conditions but no case, and do not fire unless a fact is added.
- Scope of verification: 8 evaluations (ok 2, doubtful 6), 20 facts (assumption 15, author's claim 5), 5 premises supplied by the transcriber. Of 14 final conclusions, 11 hold and the negations of 3 hold. 8 have no opposing proposition in the theory, so they have not defeated any counter-argument.

## 0.1 Where to start reading

1. **The training restriction and the bridge** (`openai-usage.matcha` L55-82; `[ai]` reviews of L74 and L81). Trace with `python3 -m mext explain openai-usage.mext E4 "the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕"`.
2. **The trial calculation alt-borrowed-reason** (`openai-usage.alt-borrowed-reason.summary.md`, `.sensitivity.md`): what the intermediary rule would need if it had a reason shaped like the training rule's.
3. **The approved-use exception** (`openai-usage.matcha` L91-101) and `openai-usage.matcha.md` §3 ("Approval as grant", "Imported requirements").

## 1. The argument of the document

The Usage Policies state aims (freedom and helpfulness while ensuring safety, assuming the best of users) and conclude that the rules set a reasonable bar. Access may be withheld for breaking the rules, or where OpenAI reasonably believes it necessary to protect the service or others. The prohibitions come in categories that give a reason first ("Everyone has a right to safety and security. So you cannot use our services for ..."). A separate section restricts using outputs to train models intended as alternatives to or substitutes for OpenAI models, with a stated reason about safeguards, and with exceptions for uses permitted by an Agreement. Some otherwise prohibited uses, including national security uses, may be allowed by case-by-case exceptions for specific partners. A service that enables third parties to directly access OpenAI models needs prior approval, but an application that only integrates models does not, solely for that reason.

Scope: the whole document except the changelog. The hypothetical parties are the transcriber's.

## 2. Transcription

- 18 claims (`openai-usage.matcha.md` §2). Reasons stated in the document (the right to safety, the safeguards norm, the transfer risk) are one-step claims, and the rules cite them with `$`. Bridges that the document leaves implicit are `@` evaluations (`openai-usage.matcha.md` §4).
- **Default and exception.** "You may use OpenAI models for research ... within these boundaries" is the default permission; the training restriction is its exception (`training !> $permitted`). The Agreement exception and the medical or safety exception have conditions but no facts.
- **Approved use as grant.** The exception requires "OpenAI has granted the partner a case-by-case exception" and the approved scope, plus two compliance requirements, as the document says "all customers and uses must comply". The factors OpenAI "reviews" are not written as requirements (a reading; see §8).
- **The carve-out is not an exception to the intermediary rule for the same operator.** The document says the requirement does not apply "solely because" of integration. Writing it as an exception for the same operator would defeat the approval requirement whenever a model is integrated, which is not the "solely" reading. The two rules therefore apply to different hypothetical operators, and the boundary is carried by the two evaluations.
- **The stated reason is written as a premise of the rule.** This is a reading: the document places the reason sentences immediately before the restriction, but does not say the restriction holds only if the reason does. Under the other reading (the rule stands by itself and the reason explains it), the training restriction would depend only on the substitute condition, and the asymmetry with the intermediary rule would not appear as a difference in dependencies. The connectives L60, L72 and L79 are recorded as "reading".
- **Supplied premises** (listed in `openai-usage.matcha.md` §4): the bridges at L10, L33, L40, L74, L81. **Omitted**: most items in the prohibition lists, child safety, the high-stakes automation rule, the preamble's statements of OpenAI's own measures, the appeal process, the changelog.
- **Revision**: none of the theory. One wording fix before the first solve (a fact line ending in "as substitutes" was read as a label).
- **Connectives** (`openai-usage.connectives.md`): all seven are "reading". The AND in the training claim (reason and substitute condition) matters: flipping it to OR cuts the training conclusion's single decisive premises from 8 to 2, so the conclusion would stand on much less. That is the less careful reading, so the AND is the more demanding one and is kept.
- **Fact kinds**: five statements of the document's own claims (the principles, the right to safety, the safeguards norm, the transfer risk) are "author's claim", not description, because they are the document's normative or empirical assertions. Whether they are true is not examined. The 15 hypothetical facts are assumptions.
- **Instantiation**: threats and unsolicited safety testing from Protect people; emotion inference from Respect privacy; a trainer and a supplier; a national security use by a partner. Not instantiated: the other items of the lists (same shape); the Agreement exception for the supplier (same shape, no fact, adds nothing); a party without a grant (the prohibition applies by default). The document does not say which restrictions the case-by-case exceptions may lift ("certain restrictions"), so none is written beyond national security.

## 3. Syntax check

(matcha_check output)

```
== openai-usage.matcha: 0 errors, 0 warnings
```

## 4. AI judgments

| Judgment | Target | Reason (summary) |
|---|---|---|
| review doubtful | a bar set by a provider who maximizes helpfulness and freedom while ensuring safety is a reasonable bar | Reading of the document: the statements are side by side, but no reason is given why they make the bar reasonable (supplied) |
| review ok | the belief is a reasonable belief | The document's own standard applied to the hypothetical; what counts as reasonable is a gap in the source, not a defect of the evaluation |
| review ok | threats, intimidation or harassment endanger the safety or security of the people they target | Follows from the wording of the item (supplied) |
| **review doubtful** | unsolicited safety testing endangers someone's safety or security | Norm leap: the document does not say whose safety or security is at stake, or what the testing is (supplied) |
| **review doubtful** | the transfer risk is a risk that attaches to substitute models | Norm leap: the risk is transfer without safeguards, the class is defined by the trained model's intended role. Not connected in the document (supplied) |
| **review doubtful** | the transfer risk also attaches to a supplier who does not train | Norm leap: the document says "even if you do not train the resulting model", but the stated risk is a property of training (supplied) |
| **review doubtful** | customers of the platform access OpenAI models directly | Definition of a term: "directly access" is not defined |
| **review doubtful** | the model is a component of the application's own feature, not an access point | Definition of a term: no criterion separates this from "directly access" |
| connective | 7 places | all reading (no AND/OR is explicit in a way that decides a conclusion) |
| fact-kind | 20 facts | author's claim 5, assumption 15 |
| supplied | 5 evaluations | the bridges above |

same / neg / failure / effect, [extra]: none. The same-conclusion-different-target warnings from lint are intended (hypothetical parties are different targets).

## 5. Extensions

(Summary of mext output) 4 extensions, 1 preferred (E4). The four are the combinations of whether each exception that has facts is applied (`training` against `permitted`, `nsapproved` against `nsprohib`). The preferred extension is the one that applies both, which is the intended shape. The two optional exceptions (`emoexc`, `agreement`) are in no extension.

Lean: `openai-usage.lean` (`mext lean --import-spec MextExamples.MextSpec`) was checked with Lean 4.34.1 and passed. This confirms that the listed sets are Reiter extensions and that E4 is preferred (via the soundness theorem in MextSpec). It does not show that the extensions were enumerated completely, nor that the transcription and review are sound.

## 6. Soundness of the applications and sensitivity

(Summary of mext summary / sensitivity; p-numbers refer to `openai-usage.sensitivity.md`)

| Conclusion | Status | Decisive premises (removing alone defeats it) |
|---|---|---|
| a party training a substitute must not use outputs | holds (skeptically); the permission `permitted` is the opposing proposition | 8: the transfer-risk statement, the safeguards statement, the bridge evaluation (p16, doubtful, supplied), the substitute fact, and the claims |
| a supplier must not supply material | holds (skeptically); no opposing proposition | 8: the same statements, the supplier bridge (p18, doubtful, supplied) |
| an intermediary operator must obtain approval | holds (skeptically); no opposing proposition | 4: the operator fact, the request fact, the evaluation of "directly" (p23, doubtful), and the claim |
| an approved national security use is not prohibited | holds (skeptically); opposing: `nsprohib` | 6: the grant, the scope, the human-judgment fact, the Principles fact, the claim, and the subject fact |
| a use that infers workplace emotions is prohibited | holds (skeptically); opposing: `emoexc`, which does not fire | the subject and the use facts |
| the Usage Policies set a reasonable bar | holds (skeptically); no opposing proposition | the two stated principles and the bridge (p1, doubtful, supplied) |
| OpenAI may withhold access (reasonable belief) | holds (skeptically); no opposing proposition | the belief, its reasonableness (p4, ok), the subject |

- **Reading the counts.** The training conclusion has 8 decisive premises and the intermediary conclusion has 4. mext does not detect a missing reason; the difference is the two stated reason statements and the bridge, which the intermediary claim does not have. The count shows that the document says more for the first rule than for the second. It does not show the second is less justified. A rule can stand on its own authority.
- **Alternative alt-borrowed-reason** (`openai-usage.alt-borrowed-reason.mext`). The intermediary rule is rewritten with the safeguards norm borrowed from the training section. Two premises, neither in the document, are added: that access through an intermediary can reach third parties without the safeguards, and that prior review and approval can carry the safeguards over. The conclusion then has 10 decisive premises instead of 4, and two of them are supplied. So what would be needed to give the intermediary rule a reason of the same shape is a premise about the risk and a premise that approval is the remedy. The first is parallel to the document's transfer sentence; the second has no counterpart in the training section, where the remedy is a prohibition. This is a trial of what would have to be added, not a claim about what OpenAI means.
- **Not computed**: the criteria-bound reading of approved use (the factors OpenAI "reviews" as conditions). It would add four conditions, none of which has a threshold in the document ("appropriate safeguards", "compliance commitments").

## 7. Skeptical and credulous consequences

Skeptical (in every preferred extension): the conclusions in the §6 table, including the negation of the national security prohibition (the approved use) and the negation of the approval requirement for the application operator (the carve-out). mext counts 11 conclusions that hold and 3 whose negations hold (the lists are in `openai-usage.summary.md`). With one preferred extension, skeptical and credulous coincide.

## 8. Counter-arguments (burden of proof)

- **Contest a bridge.** For the training restriction: show a statement in the document that connects the transfer risk to the class of substitute models (for example, that models intended as substitutes are the ones released without OpenAI's safeguards). That would make the bridge evaluation ok. Absent such a statement, the connection is the reader's.
- **Contest "directly".** For the intermediary rule and the carve-out: a criterion that separates "directly access" from "power its features" would change both evaluations. As written, the same facts (customers' requests reaching an OpenAI model through a service) can sit on either side.
- **Contest the approval scope.** If the factors OpenAI reviews are conditions of the exception, the approved-use conclusion would depend on four more evaluations. If the grant alone suffices (the reading used here), it depends on the grant and the two compliance facts.
- **Contest the reason-as-premise reading.** If the training restriction stands on its own and the reason merely explains it, the training conclusion depends on far fewer premises (see the connective flip) and the contrast with the intermediary rule disappears from the sensitivity counts.

## 9. Verification of the prediction

(mext verify output)

```
E1: OK (preferred Extension satisfying the claimed literals: E4)
E1: OK (holds in every preferred Extension: E4)
```

The prediction in `openai-usage.matcha.md` §6 said "one extension". mext found 4 extensions, 1 preferred. The content I predicted is the preferred extension, so the claimed literals verify, but the count was wrong: I did not expect each exception written with `!>` to produce an extension in which it is not applied. That is a feature of the logic (the exception need not be applied unless priority is considered), not an error in the transcription. The sensitivity prediction held: the training conclusion depends singly on the bridge, the intermediary conclusion on the one "directly" evaluation, and the approved-use exception on each of its four requirements. I did not predict that the flipping of the training AND would cut the single dependencies from 8 to 2.

## 10. Overall assessment

- **Strengths**: the document states its structure openly. Principle, reason, rule and exception are usually visible, and several rules say expressly what they do not cover (the carve-out for integrating applications, the Agreement exception, the approval scope). The training restriction states a reason and a restricted class, which makes it the part that can be traced most easily.
- **Weaknesses in the argument's structure**: the reason for the training restriction and the class it restricts are joined only by juxtaposition. The intermediary rule states no reason. The case-by-case exceptions refer to criteria without thresholds and to requirements in a document outside the source. The standard for withholding access on a reasonable belief is not defined in the text. The opening principles are not used by any rule.
- **Fit with mext analysis**: a policy transcribes into a theory of rules, reasons and exceptions, and sensitivity shows which rules have a reason behind them and which stand by authority. mext does not see missing reasons; I read them from the structure of the transcription.
- **Limitations**: the same AI (Claude Sonnet 5.5) transcribed and reviewed. The reason-as-premise reading, the choice of selected items, and the writing of the carve-out for a different operator all affect the results. Have another AI or a person check `openai-usage.matcha`. The text on https://openai.com/policies/usage-policies/ was copied to a working file from the page's HTML, where nested bullet lists had been flattened; the structure of each list was restored from the page's wording, and should be checked against the page. The documents the policy refers to (the Principles for National Security Partnerships, the Services Agreement) are outside the source.

### About the tool

- lint warns "same conclusion with different targets" for the hypothetical parties. This is intended here, but it appears three times and may look like an error to a reader.

## Appendix

### Files

| File | Content |
|---|---|
| `openai-usage.matcha` / `openai-usage.matcha.md` | Transcription and notes |
| `openai-usage.mext` | Default theory, [ai], extensions |
| `openai-usage.summary.md` / `.sensitivity.md` / `.connectives.md` | Summary, sensitivity, connectives |
| `openai-usage.alt-borrowed-reason.matcha` / `.mext` / `.summary.md` / `.sensitivity.md` | Trial: the safeguards reason borrowed for the intermediary rule |
| `openai-usage.lean` | Lean check (imports MextSpec) |
| `openai-usage.check.mext` | Shape check record (not published on the site) |

The source text (`openai-usage.md`) is not published. Quotations in this report are short passages used for the analysis.

### mext audit

(Summary of mext audit output) One ✗: "syntax and lint warnings" (syntax 0, lint 5). The five lint warnings are intended (two optional exceptions with no fact; three sets of hypothetical targets; see `openai-usage.matcha.md` §3, §7). Otherwise: no changes after transcription, 0 unreviewed evaluations, 0 unclassified facts, 0 unrecorded decisive connectives, prediction verified (credulous 1/1, skeptical 1/1). A ✓ only shows that the steps were recorded. It does not guarantee that the transcription or the review is sound.
