# Matcha analysis: jc (Julius Caesar, Act 3, Scene 2, The Forum)

Transcription: AI (Claude Sonnet 5.5). Source: `jc.md` (MIT Complete Works of Shakespeare, public domain; retrieved 2026-12-08). Line numbers (L...) in this memo are scene line numbers of that text; `jc.matcha` lines are written as "matcha L...".

**What the evaluations judge.** Everything is transcribed as argument inside the play, offered to the Roman citizens. Evaluations and the later review ask whether a step is persuasive as reasoning offered to those citizens. They do not state Shakespeare's view, and they do not say what the historical Caesar, Brutus or Antony did or were.

## 1. Summary of the argument

Two speeches, and what the citizens conclude from them.

1. Brutus (L13-49). Caesar was ambitious ("as he was ambitious, I slew him", L28-29). The killing was done for love of Rome (L23-26, L47-48). The citizens' answer "None, Brutus, none" (L37) shows that he has offended none of them. Brutus gives no instance of Caesar's ambition. He asks to be believed "for mine honour" (L15-17).
2. The citizens' first reaction (L76-78): "This Caesar was a tyrant", "that's certain".
3. Antony (L82-116). He grants that if Caesar was ambitious it was "a grievous fault" answered (L88-89). He repeats "Brutus says he was ambitious; and Brutus is an honourable man" (L95-96, L102-103, L107-108) and sets three things beside it, each as a question: the ransoms (L97-99), the weeping for the poor (L100-101), the thrice refused crown (L104-106). He says "I speak not to disprove what Brutus spoke" (L109) and "I come to bury Caesar, not to praise him" (L83).
4. The citizens (L117-127) draw the conclusion Antony does not state: "he would not take the crown; therefore 'tis certain he was not ambitious" (L122-123); "Caesar has had great wrong" (L119).
5. The will (announced L138-147, read L249-261): seventy-five drachmas to every citizen, and his walks and orchards. Antony says it shows "how Caesar loved you" (L151).
6. The crowd's verdicts: "traitors", "villains, murderers" (L163, L165, L210); "We will be revenged" (L212, L252). Antony adds the mantle (L178-206): Brutus, "Caesar's angel" (L190), struck "the most unkindest cut of all" (L192).

Transcribed: the claims above, with the stated reasons. Not transcribed: see §5.

## 2. Correspondence table

| Source | Matcha lines | Label | Notes |
|---|---|---|---|
| Brutus L15-17, L28-29; Antony's "honourable" L91, L96, L103, L108 | L8-14 | ambition | The only support for the charge is Brutus's word, backed by his honour. The honour premise is taken from Antony's repeated "honourable man" |
| Brutus L23-26, L47-48 | L17-20 | justified | The link ambition -> slavery is implied by the questions (L24-26, L31-36). It is not stated as a fact |
| Brutus L31-38 | L23-26 | nooffence | The reading "he offends only those who would be bondmen, no Romans, or without love of country" is Brutus's own (L31-36) |
| Citizens L76-78 | L30-32 | tyrant | Brutus said "ambitious", not "tyrant" |
| Antony L88-89 | L36-38 | concession | A conditional. The condition is `$ambition` |
| Antony L97-99 | L41-43 | ransoms | A question. Conclusion kept at the strength of the question ("did not seem ambitious") |
| Antony L100-101 | L46-48 | wept | Same |
| Antony L104-106 | L51-53 | crown | Same. "You all did see" (L104) |
| Antony L109-110 | L57-59 | nodispute | What Antony says he is doing |
| Antony L97-108 | L62-64 | dispute | What the evidence does when set against the charge. `nodispute` and `dispute` are the same proposition with `not` |
| Antony L83 | L67-69 | nopraise | What Antony says he is doing |
| Antony L94, L111, L261 | L72-78 | praise | What the speech does |
| Fourth Citizen L122-123 | L82-84 | notamb | Says "certain"; Antony only asked |
| Second Citizen L117-119 | L87-90 | wronged | |
| L161-165 | L94-97 | traitors | From `$wronged` and the stabbing |
| L183-210 | L100-105 | traitors2 | From the mantle and Brutus's ingratitude. Independent of the ambition dispute |
| L212-214 | L108-110 | avenge1 | |
| L138-139, L249-260 | L114-120 | loved | The will as a sign of Caesar's love |
| L252, L262-265 | L123-126 | avenge2 | Gratitude as a reason for revenge |

Paraphrases: the facts are written as what a speaker says or shows ("Antony says that ..."). Whether Caesar really did these things, or the will is genuine, is not judged; no citizen disputes any of it. L-numbers in facts point to the lines of the scene.

## 3. Transcription decisions

- **Brutus's charge is a testimony, Antony's evidence is deeds.** `ambition` (matcha L8) does not rest on any act of Caesar. It rests on two things: that Brutus says it, and that Brutus is honourable, so his saying is good reason to believe it. The bridge is the evaluation on L10 ("an honourable man's saying that Caesar was ambitious is good reason to believe that he was"). Brutus asks for exactly this at L15-17, so the bridge is not supplied by the transcriber. Antony's three claims do the opposite: each states a deed and a (suppressed) evaluation, and none states a verdict.
- **Antony's questions are kept as questions.** "Did this in Caesar seem ambitious?" (L99) and "was this ambition?" (L106) are written with conclusions of the same strength: "did not seem ambitious", "did not fit ambition". They do not say "Caesar was not ambitious". That conclusion is first drawn by the Fourth Citizen (L122-123, `notamb`, L82-84). So in this transcription Antony's own claims conflict with nothing, and the conflict with `ambition` enters only through the citizens' step. This is a reading of Antony's grammar (questions), not a statement of what he intends. The L109 disclaimer is written as a separate pair (see next point) so that the reading can be examined.
- **What is said vs. what is done.** Antony's declared purposes ("not to disprove", L109; "to bury Caesar, not to praise him", L83) are written as claims whose conclusion is a negation (`nodispute` L57, `nopraise` L67). What the speech does is written as claims with the positive conclusion (`dispute` L62, `praise` L72). They are the same proposition with `not`, so mext reads them as in conflict, with no priority between them (the scene gives none). The bridge in the declared-purpose claims is "Antony's declared purpose describes what the speech does", identical wording on both, so it is one judgement.
- **"Honourable" is a premise, not a verdict.** Antony never says that Brutus lied or that Brutus is not honourable (L109 "I speak not to disprove"). The honour premise (matcha L9) is therefore kept as holding in every reading. The evaluation on L9 ("Antony's repeated honourable concedes Brutus's honour") is the reading of the repetition (L91, L96, L103, L108) as concession. The play later turns the phrase sarcastic in the crowd's mouth (L163 "traitors: honourable men!"). A reader may hold that the repetition is irony from the start. No trial calculation is made for this; the sensitivity analysis shows what the evaluation carries (removing it alone lets "not ambitious" hold, with no conflict).
- **The ambition dispute, the personal route and the gift route.** Brutus gives four reasons (L26-31): tears for Caesar's love, joy for his fortune, honour for his valour, death for his ambition. He grants the first three. Antony's will (L249-260) and mantle (L178-206) address Caesar's love for the citizens and for Brutus, which Brutus did not contest. They are therefore written as separate routes (`traitors2` L100-105 and `loved`/`avenge2` L114-126), not as parts of the ambition dispute. The ambition route is `ransoms`/`wept`/`crown` -> `notamb` -> `wronged` -> `traitors` (L94-97) -> `avenge1`.
- **Traitors vs. justified.** `justified` (L17-20) and the crowd's `traitors` conclusion ("traitors and murderers") are not written as `not` of each other: the crowd's words do not say "unjustified". They are set against each other by a judgement in `[ai]` (`neg`), which is the transcriber's reading that the scene offers them as exclusive (Brutus's L47-48 vs L163, L165, L210).
- **Revenge has two conclusions with one text.** `avenge1` and `avenge2` have the same conclusion and different premises. `avenge2` is the only place where the will enters the argument.
- **"Tyrant".** `tyrant` (L30-32) is the citizens' step beyond Brutus (L76-78). It is written as one evaluation on `$ambition`.
- **Antony's concession** (L88-89) is written as a conditional claim on `$ambition` (L36-38). It is how the scene shows that Antony does not dispute the step from ambition to death.

### Connectives

| Line | Place | AND/OR | Explicit or reading |
|---|---|---|---|
| L8 | ambition (honour, saying) | AND | reading (Brutus asks to be believed for his honour, L15-17, but does not say both are needed) |
| L10 | the two facts under "Brutus says that Caesar was ambitious" | AND | reading |
| L17 | justified ($ambition and the slavery link) | AND | reading |
| L23 | nooffence ($justified and the citizens' answer) | AND | reading |
| L63 | the three deeds in `dispute` | OR | reading (each question ends alone: "Yet Brutus says he was ambitious", L102, L107) |
| L73 | the three facts under "speaks of Caesar's merits" | AND | reading |
| L87 | wronged ($notamb and the killing) | AND | reading |
| L94 | traitors ($wronged and the stabbing) | AND | reading |
| L101 | the two facts of traitors2 | AND | reading |
| L109 | $traitors / $traitors2 under avenge1 | OR | reading (the crowd cries traitors twice, L163-165 and L210) |
| L115 | the three facts under the bequest | AND | reading |
| L123 | avenge2 ($loved and the killing) | AND | reading |

### Fact kinds

All facts are of the form "Antony says (shows, reads) that ..." or "Brutus says that ...", or a deed stated by the speaker ("Caesar wept when the poor cried", L100). They are **description** of what the scene says. None is verified outside the scene, and none is disputed inside it.

### Instantiation (特殊化)

| Norm (source) | Instantiated for | Not instantiated, and why |
|---|---|---|
| "I speak not to disprove what Brutus spoke" (L109) | Antony's speech | No general norm. Only the one speech |
| "Ambition should be made of sterner stuff" (L101) | Caesar | A general norm. Written only for Caesar (the only person it is applied to) |
| "We are blest that Rome is rid of him" / tyranny (L77-78) | Caesar | No other person is called a tyrant |
| Brutus's "I offend only those who ..." (L31-36) | the citizens | Cassius's group (L2-6, L10-11) is not in the scene after L11 |
| Antony's "honourable men" | Brutus (L91, L96, L103, L108) | Cassius and the rest ("So are they all", L92) are in the same phrase. They are not instantiated: no claim in the scene is made on their word |

## 4. Supplied premises

The bridging evaluations are written by the transcriber for steps the speakers leave implicit. They are the places a reader should look first:

- L19: "Caesar's ambition would have made the Romans slaves". Brutus's questions presuppose it (L24-26); he does not say it.
- L25: the reading of "offended" as applied only to bondmen, non-Romans and those without love of country. This is Brutus's own wording at L31-36.
- L31: "the ambition Brutus charges is tyranny". Brutus said "ambitious" (L28), the citizens said "tyrant" (L76).
- L37 is not supplied: "a grievous fault is answered by the death it earned" restates Antony's own words "grievously hath Caesar answer'd it" (L89). L10, L25, L47 and L83 are also the speakers' own steps (L15-17, L31-36, L101, L122-123). They are listed in the table below only where they are the transcriber's.
- L42, L47, L52: the three suppressed premises of Antony's questions: ransoms into the public coffers are not self-interest; weeping is not made of "sterner stuff"; a refused crown does not seem ambitious. Antony states only the first half of each pair. The second halves are what makes the facts bear on ambition.
- L63: that evidence set against the charge "disputes" it.
- L83: "a man who would not take the crown is certainly not ambitious". It is the Fourth Citizen's step, and the word "certainly" is his (L123 "'tis certain"). Antony only asked "was this ambition?".
- L89: "killing a man for an ambition he did not have is a great wrong to him". Second Citizen L119 does not state a premise.
- L96, L102: "wrongly killed" or "ingratitude" makes the conspirators traitors and murderers (L163, L165, L210).
- L118: that a bequest to every citizen shows love (Antony says so at L151).
- L125: "Caesar's love for the citizens calls for avenging his death on his killers" (L252 gives only the exclamation).

## 5. Omitted

- The plot and the stage directions. Most of L1-L12, L50-L75 (the crowd's acclamations of Brutus: "Let him be Caesar", L53, are not transcribed; they are material for a reader).
- Brutus's pledge "I have the same dagger for myself" (L47-49), and his offer to Antony of "a place in the commonwealth" (L43-46). They support Brutus's honour (a premise already taken from Antony's own words) and his disinterest.
- Antony's claim to be "a plain blunt man" (L224-238) and "I tell you that which you yourselves do know" (L232). It is a credibility claim, on a par with Brutus's "believe me for mine honour", but it is not used as a premise for any conclusion.
- Antony's paralipsis on mutiny (L131-137, L218-219: "I will not do them wrong") against what he says he could do (L234-238). It is a candidate for a second "said vs. done" pair; only the praise and dispute pairs are written.
- "I fear there will a worse come in his place" (L121): a prediction with no stated reason.
- The ending (L269-281): Antony's soliloquy ("Now let it work. Mischief, thou art afoot") and Octavius's arrival. Act 1, Scene 2 (the Lupercal: Casca's account of the crown) is outside the scene and is not transcribed.

## 6. Prior prediction

(Written before the first solve. Not to be changed.)

- The ambition dispute (`ambition` vs `notamb`) and the two said/done pairs (`nodispute`/`dispute`, `nopraise`/`praise`) will each split the Extensions, because there is no priority anywhere. With the `neg` between `justified` and `traitors`, I expect something like 8 to 16 Extensions, all preferred.
- In every Extension: `ransoms`, `wept`, `crown` (the three deeds conflict with nothing), `loved`, and `avenge2` (the will route does not touch the ambition dispute and has no conflicting claim).
- In some Extensions only: `ambition`, `justified`, `nooffence`, `tyrant`, `concession` (all downstream of `ambition`); `notamb`, `wronged`, `traitors` (the other branch); `traitors2` and `avenge1` in the branch where ambition holds as well as where it does not, unless the `neg` against `justified` blocks `traitors2` (it should: they are mutually exclusive).
- Sensitivity: `ambition` will depend singly on the evaluation at L10 (an honourable man's word) and on the honour premise at L9. `notamb` will depend singly on L83. `traitors` via the ambition route will depend on that same L83. `avenge2` will depend singly on the evaluation at L125 (gratitude -> revenge) and not at all on the ambition dispute.
- Review: I expect L19 (slavery) and L125 (gratitude as a reason for revenge) to be doubtful; L83 ("certainly not ambitious") doubtful.
- Lint: many one-step claims (all the claims have one or two requirements). A "same conclusion with different targets" for `avenge1`/`avenge2`: not applicable (same target).

## 7. Syntax check and shape check

- `matcha_check`: first version 6 errors: `$label@evaluation` is not allowed (L31, L37, L83). Rewritten as `($label)@evaluation`. After that: 0 errors, 0 warnings.
- `mext init --solve` and `mext lint` (`jc.check.mext`): 8 Extensions, all preferred. The prediction in §6 said 8 to 16. The eight are the combinations of three independent splits: `ambition` against `notamb` (the Fourth Citizen's inference) and the two said/done pairs (`nodispute` against `dispute`, `nopraise` against `praise`). There is no priority anywhere. With no `neg` yet, `justified` and the crowd's traitors verdict do not conflict, so both appear in the same Extension; the `[ai]` `neg` (§3) is added in the real `.mext`.
- lint: no warning. Notes: `nooffence`, `tyrant` and `concession` are dead ends (intended: they are Brutus's closing step, the crowd's step beyond Brutus, and Antony's concession, none of which the scene uses further); 17 quotations in source notes "not found" (the source file breaks the speeches into numbered lines, so the quotations that run across a line break are not found as strings; checked by hand against the text).
- Holes found in the source's argument (not corrected): Brutus gives no instance of Caesar's ambition (matcha L8-14 rests on his word). Antony states no verdict of his own; the verdict is first drawn by the Fourth Citizen (L122-123). Nothing in the scene says why the will (a sign of love) bears on the killing's justification (matcha L114-126).

## 8. Revision record

- Only the syntax fix in §7 (before the first solve).

## 9. Next step

- Move to `[ai]`: connectives (§3 table), fact kinds (§3), supplied premises (§4), the `neg` between `justified` and `traitors`.
