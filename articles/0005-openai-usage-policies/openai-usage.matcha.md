# Matcha analysis: openai-usage (OpenAI Usage Policies, effective November 20, 2026)

Transcription: AI (Claude Sonnet 5.5). Source: `openai-usage.md` (working copy of https://openai.com/policies/usage-policies/, retrieved 2026-12-01; the changelog is not transcribed).

## 1. Summary of the argument

The document is a set of norms, not an essay, so its "argument" is the shape of its rules: which conclusions (what is prohibited, what needs approval, when access may be withheld) rest on stated reasons, on stated conditions only, or on nothing more than the rule itself.

1. Preamble: OpenAI states principles (freedom and helpfulness while ensuring safety, assuming the best of users) and concludes that the policies "set a reasonable bar". Access may be withheld on two separate grounds: breaking the rules, and a reasonable belief that withholding is necessary to protect the service, users or anyone else.
2. Categories ("Protect people", "Respect privacy", ...) state a reason ("Everyone has a right to safety and security") and then say "So you cannot use our services for" a list. Within the list there are exceptions ("except when necessary for medical or safety reasons").
3. Training: capable models must have safeguards; training on OpenAI outputs can transfer capabilities without them; therefore outputs may not be used to train models intended as alternatives or substitutes. The restriction reaches suppliers who do not train the model. Uses permitted by the Agreement are excepted. Research and product development are permitted "within these boundaries".
4. National security and law enforcement use is prohibited without review and approval. OpenAI may grant case-by-case exceptions, apply only to the approved partner, use and conditions. For national security the approved use must still comply with human-judgment requirements and with prohibitions in a separate document (the Principles).
5. A model-access intermediary needs prior approval. The requirement does not apply solely because an application integrates OpenAI models. No reason is stated.

## 2. Correspondence table

| Source | openai-usage.matcha | Label | Notes |
|---|---|---|---|
| Preamble ("assume the very best", "reasonable bar", "freedom ... safety") | L8-11 | bar | Reasons stated as juxtaposed sentences. The evaluation is the transcriber's reading of how they support "reasonable bar" |
| Preamble ("breaking or circumventing our rules") | L14-16 | breach | |
| Preamble ("We reserve all rights to withhold access ...") | L19-21 | protect | Not tied to any listed rule |
| Protect people ("Everyone has a right to safety and security. So ...") | L25-27 | safetyright | The category reason |
| Protect people, item 1 (threats ...) | L31-34 | threats | Specialization (§3) |
| Protect people, item "unsolicited safety testing" | L38-41 | testing | Specialization (§3) |
| Respect privacy, emotion inference | L44-46, L49-51 | emotion, emoexc | Exception condition has no fact |
| Training, first two sentences | L55-57, L60-63 | safeguards, transfer | Stated reasons |
| Training, "You may use ... within these boundaries" | L66-68 | permitted | Default permission; the restriction is its exception |
| Training, "You must not use ... substitutes" | L72-75 | training | `!> $permitted` |
| Training, "whether you perform the work yourself, for another party, ..." | L79-82 | supplier | Specialization |
| Training, "These restrictions do not prohibit ... Agreement" | L85-87 | agreement | Exception condition has no fact |
| Protect people, item "national security, law enforcement, or intelligence purposes without our review and approval" | L91-93 | nsprohib | The "without approval" part is written as the exception |
| OpenAI-approved use, national security example | L96-101 | nsapproved | `!> $nsprohib` |
| Providing access to our models, first sentence | L105-107 | intermediary | |
| Providing access to our models, second sentence | L110-112 | carveout | Different subject from `intermediary` |

Paraphrases: the facts for hypothetical parties are the transcriber's, written from the document's conditions (for example, "the party's model is intended as an alternative to or substitute for OpenAI models or services" is the document's own wording). "OpenAI states that ..." facts describe the document.

## 3. Transcription decisions

- **Hypothetical parties.** A policy has no facts of its own. Each rule is applied to one hypothetical party or use (a user, a party training a model, a partner, an operator), and the facts that trigger the rule are assumptions. The result shows the conditions on which a conclusion rests, not what happens to anyone.
- **Reasons as claims.** The document's own reasons ("Everyone has a right to safety and security", "Capable models must have safeguards ...", "training ... can transfer capabilities ...") are written as one-step claims, and the rules that follow use them through `$safetyright`, `$transfer`. The transcriber does not decide whether they are true.
- **Bridges are evaluations.** In `threats`, `testing`, `training` and `supplier` the document gives a reason and a class of restricted uses but does not say why the class falls under the reason. That step is written as an `@` evaluation (for `training`: "the risk of transfer without safeguards is a risk of models intended as substitutes"). It is the transcriber's wording of a step the document leaves implicit; it is not in the source (§4).
- **Default and exception.** "You may use OpenAI models for research ... within these boundaries" is written as a permission (`permitted`) and the restriction as its exception (`training !> $permitted`), because the document says the permission holds "within these boundaries".
- **Optional exceptions without facts.** The exceptions "except when necessary for medical or safety reasons" and "uses expressly permitted by your applicable Agreement" are written with their conditions but with no supporting fact, because the document gives no case. They therefore do not fire. A theory that adds the fact is a trial calculation (`[extra]`).
- **"Without our review and approval".** In the Protect people list the approval clause is inside the prohibition. It is written as an exception (`nsapproved !> $nsprohib`), which has the same effect: the prohibition applies unless approval is granted.
- **Approval as grant.** `nsapproved` requires that "OpenAI has granted the partner a case-by-case exception", and that the use stays within the approved partner, use and conditions. The factors the document says OpenAI reviews (partner, proposed use, safeguards, compliance commitments) are not written as requirements: the text says OpenAI "review[s]" them, not that the exception holds only if they are satisfied. This is a reading (see the Prior prediction).
- **Imported requirements.** `nsapproved` requires compliance with "our requirements on preserving human judgment and accountability over high stakes decisions, including the use of force" and with "other prohibitions in our Principles on ... mass domestic surveillance and evasion of legal obligations". The Principles are not in the source. The facts for these requirements are therefore assumptions about content the document does not state. The "automation of high-stakes actions ... without human review" rule in Empower people is a different rule and is not linked to `nsapproved`.
- **Intermediary and carve-out.** `integration carve-out` is a statement about an application operator, not an exception to `intermediary` for the same operator. The document says the requirement "does not apply solely because" of integration. Writing the carve-out as an exception to the same operator would make it defeat the approval requirement whenever the application integrates a model, which is not the "solely" reading. The line between "directly access" and "power its features" is carried by the two evaluations, which are the only places where the document's terms meet the facts.
- **Enforcement not linked to the rules.** `breach` takes "breaking ... our rules" as a fact. It is not connected to the prohibition claims, because the document does not say which rule a given breach is.

### Connectives

| Line | Place | AND/OR | Explicit or reading |
|---|---|---|---|
| L8 | bar (two statements) | AND | reading |
| L31 | threats ($safetyright and the item) | AND | reading |
| L38 | testing ($safetyright and the item) | AND | reading |
| L60 | transfer ($safeguards and the statement) | AND | reading ("those safeguards" refers back, but joining is not stated) |
| L72 | training ($transfer and the substitute condition) | AND | reading |
| L79 | supplier ($transfer and the substitute condition) | AND | reading |
| L96 | nsapproved (four requirements) | AND | explicit ("all customers and uses must comply", "apply only to the approved partner, use, and conditions") for the last three; the grant is a reading |

### Fact kinds

- Facts of the form "OpenAI states that ..." and "the Usage Policies state that ..." are **description** (of the document).
- The facts about hypothetical parties and uses (the user breaks a rule, the party's model is intended as a substitute, the platform lets customers send their own requests, ...) are **assumptions**.

### Instantiation

| Norm (source) | Instantiated for | Not instantiated, and why |
|---|---|---|
| "So you cannot use our services for" (Protect people) | threats; unsolicited safety testing | The other eleven items. Writing each adds the same shape; the two chosen show the clearest and the least explained connection to the stated reason |
| Respect privacy list | emotion inference | The other items. Only this one has an explicit exception |
| Training restriction | a party that trains; a supplier that does not train | An agent acting "on your behalf" (same shape as the party); outputs "later used or supplied" from product use (not stated as to whose responsibility) |
| Agreement exception | the trainer | The supplier (same shape, no fact, adds nothing to the computation) |
| Case-by-case exceptions "to certain restrictions" | national security use by a partner | The document does not list the restrictions that can be excepted. Whether the training restriction can be (it has its own Agreement exception) is not stated, so no claim is written |
| Approved exception "apply only to the approved partner" | a partner (as requirement 2 of `nsapproved`) | A party without a grant: not written (the prohibition applies by default) |

## 4. Supplied premises

The bridging evaluations are evaluations, not supplied premises in the strict sense (they are on the line where the document leaves the step implicit), but they are the transcriber's wording and are listed here for the reviewer:

- `bar` L10: "a bar set by a provider who maximizes helpfulness and freedom while ensuring safety is a reasonable bar for acceptable use".
- `threats` L33, `testing` L40: that the listed use endangers someone's safety or security.
- `training` L74, `supplier` L81: that the transfer risk is a risk of substitute models, or of supplying material for them.
- `protect` L20: "the belief is a reasonable belief" (the document says "reasonably believe").
- `intermediary` L106, `carveout` L111: where "directly access" and "power its features" begin and end.

## 5. Omitted

- The changelog.
- Most items of the prohibited-use lists (Protect people, Respect privacy, Keep young people safe, Empower people), including child safety and the high-stakes automation rule. They are many parallel rules; the selected items show the pattern.
- The statements of measures in the preamble ("We monitor and enforce policies ...", "We publish what our systems can and can't do", the appeal process, the update commitment). They are descriptions of OpenAI's conduct, not conditions on any rule. The appeal sentence ("we will work to make things right") states a remedy with no condition.
- "You must not attempt to extract protected reasoning ..." and the sentence that the training restrictions apply "when outputs from product use or evaluation are later used or supplied for those training purposes". They extend the training restriction to further parties; the supplier claim shows the pattern.
- The example sentence in OpenAI-approved use is represented only for national security; the "Principles for National Security Partnerships" are not in the source.

## 6. Prior prediction

(Written before the first solve. Not to be changed.)

- One extension. The optional exceptions (`emoexc`, `agreement`) have no fact and do not fire. `permitted` is blocked by `training`; `nsprohib` is blocked by `nsapproved`.
- In E1: the conclusions of bar, breach, protect, safetyright, threats, testing, emotion, safeguards, transfer, training, supplier, nsapproved, intermediary, carveout. Not in E1: "permitted", "agreement", "emoexc"; the negation of "the use is prohibited" holds for the national security use, and "the use is prohibited" does not.
- Sensitivity: `training` depends singly on the bridging evaluation (L74) and on the fact that the Usage Policies state the transfer risk. `intermediary` depends singly on its one evaluation (L106): there is no reason premise, so nothing else could be removed. `nsapproved` depends singly on each of its four requirements. `bar` depends on its evaluation (L10).
- Lint: one-step claims (the reasons), claims whose conclusions no other claim uses (most of them), and "no way to establish" for the two optional exceptions.
- Reasons: the training restriction has more premises (two stated reasons and one bridge) than the intermediary requirement (none). mext will not report this as a defect; it appears only as the number of decisive premises.

## 7. Syntax check and shape check

- `matcha_check`: first version 0 errors, 1 warning (a fact line ended with "as substitutes", read as a label). Rephrased to "a risk that attaches to substitute models". After that: 0 errors, 0 warnings.
- `mext init --solve` and `mext lint` (`openai-usage.check.mext`): 4 Extensions, 1 preferred. The prediction in §6 said one Extension. The four are the combinations of whether each exception (`training` against `permitted`, `nsapproved` against `nsprohib`) is applied; the preferred Extension is the one in which both exceptions are applied, which is the shape I intended. The §6 prediction about the content of E1 corresponds to the preferred Extension, not to a unique Extension.
  - lint warnings: the two optional exceptions have no means of proof (intended, §3); "same conclusion with different targets" for the hypothetical subjects (intended: the subjects are different cases, and the carve-out is deliberately not written as an exception to `intermediary`, §3). Note: a source comment quoted "without approval", which is not in the source; changed to a paraphrase.
- Holes found in the source's argument (not corrected): the reason for the model-access intermediary approval requirement is not stated; the link between the stated transfer risk and the class of substitute models is not stated; the restrictions that approved-use exceptions may lift are described only as "certain restrictions".

## 8. Revision record

- Only the wording fix in §7 (before the first solve). No revision of the theory.

## 9. Next step

- Move to `[ai]`: connectives (§3 table), fact kinds (§3), supplied premises (§4).
- Evaluations to examine: the bridges (L10, L33, L40, L74, L81), the "reasonable belief" (L20), and the two boundary evaluations (L106, L111).
- Trial calculation: borrow the safeguards reason for the intermediary rule, to see what would have to be added.
