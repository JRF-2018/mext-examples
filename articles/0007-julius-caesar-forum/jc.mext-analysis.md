# mext analysis: Julius Caesar, Act 3, Scene 2 (Brutus's speech and Antony's funeral oration)

(Length: standard. The source is about 3,000 words with several conclusions. Following the procedure, "standard" was chosen without asking.)

Source: `jc.md` (*The Life and Death of Julius Caesar*, Act 3, Scene 2, from *The Complete Works of William Shakespeare*, MIT; public domain). Transcription, review and report: Claude Sonnet 5.5. mext 0.8.1.

**What is being judged.** This is a play. Everything below is argument inside the play, as offered to the Roman citizens in the Forum. An evaluation asks whether a step is persuasive as reasoning put to those citizens. It does not state Shakespeare's view of Caesar, Brutus or Antony, and it says nothing about the historical Caesar. Line numbers (L...) are the scene line numbers of the source text; `jc.matcha` lines are written "matcha L...".

## 0. Conclusion

- **(b) Substantively, the two speeches are built in opposite ways, and neither closes the question it is about.** Brutus gives no act of Caesar's that shows ambition. The charge rests on his word: "believe me for mine honour" (L15-17), "as he was ambitious, I slew him" (L28-29). In the transcription "Caesar was ambitious" depends singly on two evaluations, that Antony's repeated "honourable" concedes Brutus's honour (matcha L9) and that an honourable man's saying so is good reason to believe it (matcha L10). I reviewed both as doubtful: honour certifies that a man reports what he believes, not that "ambitious" is true. Antony gives deeds and no verdict: the ransoms (L97-98), the weeping (L100), the crown (L104-106), each as a question ("Did this in Caesar seem ambitious?"). **Antony does not defeat Brutus's honour; he defeats the ambition conclusion.** Brutus's honour holds in every Extension. In E3, where "not ambitious" holds, it holds with the honour intact: an honourable man who is mistaken. This matches what Antony says: "I speak not to disprove what Brutus spoke" (L109).
- **The step from Antony's deeds to "not ambitious" is not Antony's. It is the Fourth Citizen's** (L122-123: "He would not take the crown; therefore 'tis certain he was not ambitious"), and it uses only the crown. The ransoms and the weeping reach no conclusion except that Antony's speech "disputes the charge". The evaluation "a man who would not take the crown is certainly not ambitious" (matcha L83) is the single decisive premise of "not ambitious" and I reviewed it as doubtful: a refusal can be staged. A trial calculation (`jc.alt-crown-staged`) blocks that step. Then "Caesar was ambitious" holds in every Extension, "great wrong" and the first "traitors" route disappear, but **the justification of the killing is still not safe**: it is defeated in one Extension by a second route that does not mention ambition at all, the mantle and Brutus's ingratitude (L183-206).
- **The will does not bear on ambition, and the crowd's revenge does not depend on who wins the ambition dispute.** Brutus granted Caesar's love, fortune and valour and condemned only the ambition (L26-31). The will (L249-261) is evidence of love. "The citizens should avenge Caesar" holds in every Extension via the will, through one step I reviewed as the weakest in the scene: that Caesar's love for the citizens calls for avenging his death on his killers (matcha L125). The crowd's "traitors, villains, murderers" (L163, L165, L210) goes further than either speech establishes: its steps (a wrong done to Caesar, an ingratitude) are doubtful norm leaps, and Antony himself keeps calling the killers "honourable".
- **What Antony says he is doing and what the speech does come apart.** The two declared purposes, "not to disprove" (L109) and "not to praise" (L83), rest on one evaluation ("Antony's declared purpose describes what the speech does"). I rejected it: the speech calls Caesar "faithful and just" (L94), says the citizens loved him "not without cause" (L111), ends "Here was a Caesar!" (L261), and sets three deeds against the charge, each closed by "Yet Brutus says he was ambitious" (L102, L107).
- Scope of verification: 20 evaluations (ok 6, doubtful 12, reject 2), 19 facts in W (all description of what a speaker says or shows; none verified outside the scene, none disputed inside it), 11 premises supplied by the transcriber. Scene-internal only; Act 1, Scene 2 is not transcribed.

## 0.1 Where to start reading

1. **Brutus's single point of failure** (matcha L8-14; `jc.sensitivity.md`, row "Caesar was ambitious": p1, p2, p3). Trace: `python3 -m mext explain jc.mext E1 "Caesar was ambitious〔Caesar〕"`.
2. **The Fourth Citizen's step and the trial** (matcha L82-90; `jc.alt-crown-staged.summary.md`). Trace: `python3 -m mext explain jc.mext E3 "¬Caesar was ambitious〔Caesar〕"`.
3. **The crowd's two routes to "traitors" and the single route to revenge** (matcha L94-110, L114-126; "Shared points of contention" in `jc.sensitivity.md`). Trace: `python3 -m mext explain jc.mext E2 "the citizens should avenge Caesar on his killers〔the citizens〕"`.

## 1. The argument of the scene

Brutus (L13-49) tells the citizens that Caesar was ambitious, that he killed him for the good of Rome ("not that I loved Caesar less, but that I loved Rome more", L23-24), and that, since no one answers "I would be a bondman" (L31-37), he has offended none of them. The citizens are persuaded (L50-55) and some go further than Brutus ("This Caesar was a tyrant", L76). Antony (L82-116) concedes that if Caesar was ambitious "it was a grievous fault" answered (L88-89), repeats that Brutus is honourable, and sets three deeds beside the charge, each time ending "Yet Brutus says he was ambitious". The citizens draw the verdict he does not state ("not ambitious", L122-123; "Caesar has had great wrong", L119). Antony then produces the will (read at L249-261: seventy-five drachmas to every citizen and his walks and orchards) and the mantle (L178-206: Brutus's stab as "the most unkindest cut of all"). The crowd cries "traitors, villains, murderers" and "revenge" and leaves to burn the conspirators' houses (L262-268).

Scope: the whole scene as argument. The plot, the stage directions, Antony's closing soliloquy (L269-281) and other scenes are not transcribed (see §2).

## 2. Transcription

- 19 claims (`jc.matcha.md` §2), no exception (`!>`) or priority. Everything is written as one of three things: a speaker's reason with an evaluation, a citizen's inference from it, or a counter-claim that negates a conclusion. Brutus's speech is 3 claims (`ambition`, `justified`, `nooffence`); the citizens' first reaction 1 (`tyrant`); Antony's evidence 3 (`ransoms`, `wept`, `crown`) plus the concession (`concession`) and 2 pairs of what he says he does and what the speech does; the citizens' inference 2 (`notamb`, `wronged`); the verdicts 3 (`traitors`, `traitors2`, `avenge1`); the will 2 (`loved`, `avenge2`).
- **Brutus's charge is a testimony; Antony's evidence is deeds.** `ambition` (L8) has no deed of Caesar's among its facts. This is the first thing the transcription shows: nothing can be put in the fact position, and the whole weight sits on the evaluation about honour (L10). Brutus asks for that step himself (L15-17), so it is his, not the transcriber's.
- **Antony's questions are kept as questions.** The three conclusions are "did not seem ambitious" (L99, L106) and "did not fit ambition" (L101), not "Caesar was not ambitious". Antony's claims therefore conflict with nothing. The conflict is created by the Fourth Citizen's inference (L122-123). This is a reading of the grammar of Antony's speech, not of his intent (see `jc.matcha.md` §3).
- **Said and done.** The declared purposes (`nodispute`, `nopraise`) are written as claims with negated conclusions, and the performed purposes (`dispute`, `praise`) as the same propositions without `not`. Before review, mext treated them as conflicting, and the Extensions split in three independent ways (8 Extensions, `jc.check.mext`). After review (reject, §4) the declared claims are out and the split disappears.
- **Traitors and justified.** `justified` and the crowd's verdict "the conspirators are traitors and murderers" are made to exclude each other by an `[ai] neg`. The crowd's lines do not say "unjustified"; this is my reading that the scene sets them against each other (Brutus's L47-48 against L163, L165, L210).
- **Routes.** The ambition route (`crown` -> `notamb` -> `wronged` -> `traitors` -> `avenge1`), the mantle route (`traitors2` -> `avenge1`) and the will route (`loved` -> `avenge2`) are written as separate claims with the same conclusion where they meet.
- **Supplied premises**: the bridging steps the speakers leave implicit (matcha L9, L19, L31, L42, L52, L63, L73, L89, L96, L102, L118, L125; `jc.matcha.md` §4). L10, L25, L37, L47, L83, L109 are the speakers' own steps, not supplied.
- **Omitted**: the crowd's acclamations of Brutus (L50-57), Brutus's pledge of the dagger (L47-49) and Antony's "plain blunt man" (L224-238), the paralipsis about mutiny (L131-137), the prediction "a worse come in his place" (L121), and the ending (L269-281). They are material for a reader; none is used as a premise by a conclusion that the text states (`jc.matcha.md` §5).
- **Lint** (`jc.mext`): 0 warnings. Notes: three dead-end claims (`nooffence`, `tyrant`, `concession`: the scene does not use them again); the two declared-purpose claims are in no Extension (rejected); 17 "quotations not found" (the source breaks speeches into numbered lines, so quotations that cross a line break do not match as strings; checked by hand).
- **Revision**: none of the theory. A syntax fix before the first solve (`$label@evaluation` is not allowed; written `($label)@evaluation`).
- **Connectives** (`jc.connectives.md`): all twelve are "reading". Flipping L23 (AND to OR) would make "Brutus has offended none of the citizens" hold in every Extension by dropping the dependence on `justified`; that is not what Brutus says (L31-36 depend on the premise that the killing served Rome). Flipping L87 would make "Caesar has had great wrong" hold in every Extension without the Fourth Citizen's inference, which is not what the Second Citizen's "if thou consider rightly" (L118) says. Flipping L63 (OR to AND) raises the decisive premises of "Antony's speech disputes the charge" from 2 to 8; OR is the faithful reading because each item ends with its own refrain (L102, L107). Flipping L123 (AND to OR) reduces the decisive premises of the revenge conclusion from 4 to 1; it is AND by reading and deserves a check against L252, which gives only an exclamation.
- **Fact kinds**: all 19 facts are description of what the scene says or shows.
- **Instantiation (特殊化)**: the norms in the scene ("ambition should be made of sterner stuff", L101; "offended" as defined at L31-36; "honourable men", L92) are written for Caesar, the citizens and Brutus. Not instantiated: Cassius and the other conspirators as bearers of "honourable" (L92; no claim in the scene rests on their word) and anyone other than Caesar as a "tyrant". The absence of Cassius's speech (L2-6, L10-11) means the scene cannot test Brutus's "I rose" (L22) against a second account.

## 3. Syntax check

(Output of `matcha_check`, `jc.matcha`.)

```
== jc.matcha: 0 errors, 0 warnings
```

## 4. AI judgments

| Judgment | Target (matcha line) | Reason (summary) |
|---|---|---|
| neg | `justified` / "traitors and murderers" | The scene offers them as exclusive (L47-48 against L163, L165, L210). The crowd does not say "unjustified"; this is my reading |
| review **doubtful** | Antony's repeated "honourable" concedes Brutus's honour (L9) | Reading of the text: a concession at L91, set against deeds at L96, L103, L108, and a sneer at L163. I took the concession reading because Antony never says Brutus lied (L109) |
| review **doubtful** | an honourable man's saying "ambitious" is good reason to believe it (L10) | Norm leap. Brutus asks for it (L15-17). Honour certifies sincerity, not truth; no act of Caesar's is cited |
| review **doubtful** | Caesar's ambition would have made the Romans slaves (L19) | Empirical forecast presupposed by the question (L24-26); no act or plan cited |
| review **doubtful** | the citizens' answer means no one is offended (L25) | Definition of a term: "offended" is defined by Brutus as being offended only by the base (L31-36); the answer is guaranteed by the framing |
| review **doubtful** | the ambition Brutus charges is tyranny (L31) | Brutus said "ambitious", the citizens "tyrant" (L76); no act of tyranny is cited |
| review ok | a grievous fault is answered by the death it earned (L37) | Antony's own words (L88-89) |
| review **doubtful** | ransoms in the public coffers show he did not act for himself (L42) | Empirical inference about motive; consistent with ambition. Antony asks, does not assert |
| review **doubtful** | "ambition should be made of sterner stuff" than weeping (L47) | Norm leap: Antony's general claim about character, unsupported |
| review ok | a man who refuses a crown does not seem ambitious (L52) | At face value, as the citizens saw it ("You all did see", L104); "seem" is all it claims |
| review **reject** | Antony's declared purpose describes what the speech does (L58, L68) | One judgement for both declared purposes. Contradicted by the speech: L94, L111, L261; L102, L107. The literal point survives: Antony never asserts "not ambitious" |
| review ok | evidence set against the charge disputes it (L63) | The charge is repeated after each item |
| review ok | speaking of a man's merits is praising him (L73) | Ordinary use of the word |
| review **doubtful** | a man who would not take the crown is certainly not ambitious (L83) | Empirical inference about motive; "certainly" is the citizen's word (L123), Antony only asked (L106) |
| review ok | killing a man for an ambition he did not have is a great wrong (L89) | Brutus's own ground (L28-31); follows Antony's conditional (L88-89) |
| review **doubtful** | whoever stabs a man so wronged is a traitor and a murderer (L96) | Norm leap: an honourable man's mistake (by Antony's own words) is not treason; intent and whom the treason was against are not addressed |
| review **doubtful** | the mantle and Brutus's ingratitude show the conspirators to be traitors (L102) | Norm leap and scope: the ingratitude is Brutus's alone (L190-195); Brutus granted Caesar's love (L26) |
| review **doubtful** | traitors and murderers must not live (L109) | Norm leap: a verdict to execution by the crowd, with no process (cf. L39-40) |
| review ok | a bequest to every citizen shows that Caesar loved them (L118) | Posthumous, so little room for display; evidence of goodwill, not about ambition |
| review **doubtful** | Caesar's love calls for avenging his death on his killers (L125) | The weakest step: gratitude and the fact of killing; nothing connects them to the killing's being wrongful (L252 gives only an exclamation) |
| concern | treason (L96, L102) | Both routes go from an act against Caesar's person to treason; Brutus's answer to both is that the act was for Rome |
| concern | vengeance (L109, L125) | Both go from a feeling or verdict to action by the crowd, without process |
| connective | 12 places | all "reading" |
| fact-kind | 19 facts | all description |
| supplied | 11 evaluations | the bridging steps listed in `jc.matcha.md` §4 |

Held back: I did not decide whether the "honourable men" repetition is irony from the start. A trial that treats it as irony (the honour evaluation rejected) is the content of the sensitivity row "removing p1" in `jc.sensitivity.md`: "not ambitious" then holds in every reading, with no conflict.

## 5. Extensions

There are 3 Extensions, all preferred. No priority is written anywhere: the scene gives none.

- **E1** (ambition holds, Brutus's justification holds): `ambition`, `justified`, `nooffence`, `tyrant`, `concession`; the three deeds; `dispute`, `praise`; `loved`, `avenge2`.
- **E2** (ambition holds, but the justification is defeated): the same as E1 without `justified` and `nooffence`; `traitors2` holds, so does `avenge1`.
- **E3** (the Fourth Citizen's inference holds): "not ambitious", `wronged`, `traitors` and `traitors2`, `avenge1`, `avenge2`; no `ambition`, `justified`, `tyrant`, `concession`.

Honour (the evaluation at matcha L9) holds in all three: Antony never attacks it. The Lean check (`jc.lean`, `mext lean --import-spec MextExamples.MextSpec`) was checked with Lean 4.34.1 and passed. This confirms that the listed sets are Reiter extensions and that the preferred ones are preferred (via MextSpec). It does not show that the Extensions were enumerated completely, nor that the transcription and review are sound.

## 6. Fit of the evaluations, and sensitivity

See §4 for the review table and `jc.sensitivity.md` for the full dependency table. The main rows (outputs of `mext sensitivity`, put in my words):

| conclusion | status | decisive (removing alone defeats) |
|---|---|---|
| Caesar was ambitious | some Extensions | p1 (honour conceded), p2 (honourable word), p3 (the claim) |
| not ambitious | some Extensions | p16 (crown ok), p17 (crown claim), p24 (Fourth Citizen's "certainly"), p25 (the claim) |
| the killing was justified | some Extensions | p1-p5 (honour, word, slavery, the claim) |
| not justified | some Extensions | none alone. Two routes: {p16/p17/p24/p25} (ambition route) and {p30, p31} (mantle). Removing one from each defeats it |
| Brutus has offended none | some Extensions | p1-p7 (all of the above plus the citizens' answer L25) |
| Antony's speech disputes the charge | all (skeptically) | p19 (supplied) |
| the citizens should avenge Caesar | all (skeptically) | p34, p36 (will; love -> revenge) each "still in some Extensions" |

- **Antony's three deeds do not have the same weight.** Only `crown` reaches "not ambitious" (through L123). If the Fourth Citizen's evaluation is removed, "not ambitious" falls even though the ransoms and weeping stay.
- **Brutus has one route, and it is one evaluation about honour.** In the main calculation, "justified" depends on p1-p5; "no one is offended" on p1-p7. Removing the honour step does not make Brutus lose a rebuttal: it makes "not ambitious" hold without conflict (non-monotonicity table in `jc.sensitivity.md`).
- **The will route is independent of the ambition dispute.** The revenge conclusion holds in every Extension, and it holds via `avenge2` even in E1 where Brutus's justification stands. The model has no contradiction between "justified" and "avenge"; I did not write one, because the scene does not say a justified killing may not be avenged. A reader who thinks it may not should see this as the place where the crowd's reasoning leaves Brutus's ground untouched.
- **Trial: the crown refusal read as consistent with ambition** (`jc.alt-crown-staged.mext`, `.matcha`, `.summary.md`, `.sensitivity.md`). Added: a claim `staged`, "a man who wants a crown may refuse it in order to seem unambitious", written as an exception to the Fourth Citizen's inference (`!> $notamb`). The premise is not in the scene (Casca's report in Act 1, Scene 2 that Caesar was loath to refuse the crown is the reason one would hold it; it is not transcribed here). Result (from `mext diff`): 2 Extensions instead of 3; "Caesar was ambitious", `tyrant` and `concession` now hold in every Extension; "not ambitious", `wronged` and `traitors` are in no Extension; but "not justified" is still in one Extension via the mantle route, so the justification is still not safe; the three deeds, `dispute`, `praise`, `loved` and the revenge conclusion are unchanged. The result says that the crowd's verdict does not need the crown, because the mantle route is independent of it.

## 7. Skeptical and credulous consequences

- Skeptical (in every Extension): the three deeds (their conclusions are not opposed by anything); `dispute` and `praise` (they opposed the rejected declared purposes); `loved`; the revenge conclusion.
- Credulous only: "Caesar was ambitious", its negation, "justified", "not justified", `nooffence`, `tyrant`, `concession`, `notamb`, `wronged`, `traitors`.
- The skeptical conclusions with no opposing proposition (the deeds, `loved`, revenge) did not defeat any counter-argument. No counter-argument was written for them. The revenge conclusion "holds in every Extension" only because nothing opposes it; I did not write a conflict with "justified" (see §6).

## 8. Candidates for rebuttal (burden of proof)

- Against Brutus: show an act of Caesar's that shows ambition (the facts position of `ambition` is empty), or show that an honourable man's word cannot settle a question of intent (matcha L10). Removing either lets "not ambitious" hold.
- Against Antony's rebuttal: show that the crown refusal was staged (matcha L83). The trial shows what falls. The ransoms and the weeping would have to be argued separately: filling the coffers and weeping are consistent with ambition (matcha L42, L47).
- Against the crowd: the step from "wronged" or "ingratitude" to "traitor and murderer" (matcha L96, L102), and from gratitude to vengeance (matcha L125). All three are doubtful norm leaps: Brutus's answer, that the act was done for Rome, is not addressed by either speech.
- Against both: the conditional that Antony concedes (L88-89) is not contested by either side, so the whole scene is about the fact of ambition and not about whether ambition, if true, would justify the killing. Neither speech argues that point.

## 9. Check of the predictions

The predictions are in `jc.matcha.md` §6 (before the first solve) and `[claimed]` of `jc.mext`.

- **Held**: the deeds, the will and the revenge conclusion are in every Extension; "not ambitious" depends singly on matcha L83 and on the crown; the revenge conclusion depends singly on matcha L125 and not on the ambition dispute; L19, L83 and L125 are doubtful.
- **Missed (1)**: I predicted that the mantle route (`traitors2`) would be *blocked* in the branch where ambition holds, by the `neg` with `justified`. mext shows the two are mutually exclusive and gives two Extensions (E1 and E2): the ingratitude route can win over the justification even with ambition standing. `verify` (credulous) passed because the branch exists, but the prediction text was too strong.
- **Missed (2)**: I expected the declared purposes to split the Extensions (8 in the form `jc.check.mext`); I had not thought of rejecting them. After the review (reject), they are out, and 3 Extensions remain.
- **Skeptical `verify`**: 1 of 3 (E1 held; E2 and E3 are branches, not common ground; this is the expected form).
- **Trial** (`jc.alt-crown-staged.mext`): E1 to E3 held. E4 failed (NG): I wrote `-"Caesar was ambitious"` to mean "no Extension contains `not ambitious`", which in this notation says the opposite. The prediction is kept as written.

## 10. Overall

- **Strong**: the scene is cleanly separable into Brutus's argument (testimony and an ambition-to-slavery step), Antony's evidence (deeds, with the step to a verdict left to the audience) and the crowd's inferences, and mext can show which of these carries a conclusion. The contrast between Brutus's single honour premise and Antony's three deeds (of which one reaches the verdict) is visible only because the transcription forced each step to be written as a fact, an evaluation or a claim.
- **Weak**: the evaluations that carry the most are all reviews of how people read motive. "Honourable man's word", "refusal of a crown", "gratitude calls for revenge" are all doubtful, and none can be settled by the scene's text. This is not a weakness of the speeches only: a performance can make Antony's "honourable" sound sincere or mocking, and the transcription cannot hear that.
- **What formalization showed**: (i) Antony's own claims never contradict Brutus's; the contradiction comes from the citizens; (ii) the crowd's verdict has a route (the mantle) that does not need the ambition dispute; (iii) the will route does not touch Brutus's ground; (iv) the stated purposes of Antony's speech fail the review.
- **Limit**: the transcription and the review were done by the same AI. The readings I am least sure of (the weak reading of Antony's questions; "honourable" as concession; "justified" against "traitors" as exclusive; the question whether a justified killing can be avenged) should be checked by a human reader or by another AI against the text. `mext compare` against an independent transcription would be the natural next step.
- **About the tool**: an `[ai] neg` written with short texts ("the killing of Caesar was justified" and "the conspirators are traitors and murderers") silently rewrote the second conclusion as "justified〔the conspirators〕", a different atom from "justified〔Brutus's killing of Caesar〕", so the two no longer conflicted. Writing the full atoms with their targets fixed it. A warning when a `neg` changes a conclusion's target would help.

## Appendix: files and audit

| File | Content |
|---|---|
| `jc.md` | Source text (public domain) |
| `jc.matcha`, `jc.matcha.md` | Transcription and memo |
| `jc.mext` | The calculation, with the AI judgments |
| `jc.summary.md`, `jc.sensitivity.md`, `jc.connectives.md` | mext outputs |
| `jc.alt-crown-staged.*` | Trial: the crown refusal read as consistent with ambition |
| `jc.lean` | Lean check (imports MextSpec) |
| `jc.check.mext` | The shape check before the first solve (8 Extensions) |

(Output of `mext audit jc.mext`.)

```
| result | item | detail |
|---|---|---|
| ✓ | changes after transcription | none |
| ✓ | transcription memo | jc.matcha.md |
| ✓ | syntax and lint warnings | none |
| ✓ | ineffective [ai] judgments | none |
| ✓ | reviews of evaluations | unreviewed 0 of 20 |
| ✓ | kinds of facts (fact-kind) | unclassified 0 of 19 |
| ✓ | records of decisive connectives (connective) | 0 of 5 decisive places unrecorded |
| ✓ | records of supplied premises (supplied) | 11 (unresolved 0) |
| ✓ | verification of the prediction ([claimed]) | credulous 3/3, skeptical 1/3 (keep failed predictions; explain them in the report) |
| ✓ | output: summary | jc.summary.md |
| ✓ | output: sensitivity | jc.sensitivity.md |
| ✓ | output: connectives | jc.connectives.md |
```

A ✓ shows only that a step was recorded. It does not guarantee that the transcription or the reviews are sound.
