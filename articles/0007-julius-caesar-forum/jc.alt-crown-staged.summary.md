# Summary: jc.alt-crown-staged.mext

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 2 Extension(s) (2 preferred).
- Scope of verification: 21 evaluations (unreviewed 0, ok 6, doubtful 13, reject 2; doubtful and unreviewed evaluations do not stop inference). 20 facts in W (excluding the targets of claims; description 19, assumption 1; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). 12 premises supplied by the transcriber ([ai] supplied; not in the source). Of 9 final conclusions, 6 hold, the negations of 2 hold, and 5 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 40 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 12 places, flipping 7 changes a final conclusion or its dependencies (explicit 0, reading 7, unrecorded 0; records are AI judgments; see mext connectives).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| Brutus has offended none of the citizens〔Brutus〕 | holds only in some Extensions | **none** | p1 “Antony's repeated honou…” [doubtful] [supplied], p2 “an honourable man's say…” [doubtful], p4 “Caesar's ambition would…” [doubtful] [supplied] and 1 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p1, p4. depends on doubtful evaluations. the preferred Extensions split (it holds in E1 but not in E2): no priority settles the conflicting claims. Check whether the source prefers one side (if so, write :: priority; if it leaves the question open, that is the state of its argument). The decisive column lists premises whose removal leaves no preferred Extension containing it (dependencies within that reading) |
| Caesar was a tyrant〔Caesar〕 | holds (skeptically) | **none** | p1 “Antony's repeated honou…” [doubtful] [supplied], p2 “an honourable man's say…” [doubtful], p8 “the ambition Brutus cha…” [doubtful] [supplied] and 2 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p1, p8, p38. depends on doubtful evaluations. no counter-argument in the theory |
| Caesar's death was the answer to a grievous fault〔Caesar〕 | holds (skeptically) | **none** | p1 “Antony's repeated honou…” [doubtful] [supplied], p2 “an honourable man's say…” [doubtful], p10 “a grievous fault is ans…” and 2 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p1, p38. depends on doubtful evaluations. no counter-argument in the theory |
| Antony's speech disputes the charge that Caesar was ambitious〔Antony's speech〕 | holds (skeptically) | yes | p19 “evidence that Caesar di…” [supplied] | **depends on premises not in the source (supplied by the transcriber)**: p19 |
| Antony's speech praises Caesar〔Antony's speech〕 | holds (skeptically) | yes | p22 “speaking of a man's mer…” |  |
| the citizens should avenge Caesar on his killers〔the citizens〕 | holds (skeptically) | **none** | p34 “a bequest to every citi…” [supplied] (still in some Extensions), p36 “Caesar's love for the c…” [doubtful] [supplied] (still in some Extensions) | **depends on premises not in the source (supplied by the transcriber)**: p34, p36. depends on doubtful evaluations. no counter-argument in the theory |
| the refusal of the crown does not show that Caesar was not ambitious〔Caesar〕 | holds (skeptically) | **none** | p38 “Caesar's three refusals…” [doubtful] [supplied], p40 “a man who wants a crown…” | **depends on premises not in the source (supplied by the transcriber)**: p38. depends on doubtful evaluations. no counter-argument in the theory |

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p1 “Antony's repeated honourable concedes Brutus's ho…” [doubtful] [supplied]: removing it alone defeats “Brutus has offended none of the citizens〔Brutus〕” and 2 more. AI’s reason: Reading of the text: the same phrase is a concession at L91 and is set against … (L9 / Source: L15-17 "believe me for mine honour, and have respect to mine honour, that you may believe"; L28-29 "as he was ambitious, I slew him"; Antony L91, L96, L103, L108 "Brutus is an honourable man". Brutus gives no instance of Caesar's ambition. The charge rests on his word.)
- p2 “an honourable man's saying that Caesar was ambiti…” [doubtful]: removing it alone defeats “Brutus has offended none of the citizens〔Brutus〕” and 2 more. AI’s reason: Norm leap: Brutus asks for this step himself (L15-17), so it is his, not the tr… (L10)
- p38 “Caesar's three refusals fit a man who wanted the …” [doubtful] [supplied]: removing it alone defeats “Caesar was a tyrant〔Caesar〕” and 2 more. AI’s reason: Trial premise (Empirical inference about motive): this is the question the tria… (L132)
- p4 “Caesar's ambition would have made the Romans slav…” [doubtful] [supplied]: removing it alone defeats “Brutus has offended none of the citizens〔Brutus〕”. AI’s reason: Empirical forecast: the question presupposes that Caesar's living meant slavery… (L19)
- p6 “Brutus offends only one who would be a bondman, w…” [doubtful]: removing it alone defeats “Brutus has offended none of the citizens〔Brutus〕”. AI’s reason: Definition of a term: "offended" is defined by Brutus himself (L31-36) as being… (L25)
- p8 “the ambition Brutus charges is tyranny” [doubtful] [supplied]: removing it alone defeats “Caesar was a tyrant〔Caesar〕”. AI’s reason: Definition of a term: Brutus said "ambitious" (L28); "tyrant" (L76) is the citi… (L31 / Source: L76-78 First Citizen "This Caesar was a tyrant." Third Citizen "Nay, that's certain: we are blest that Rome is rid of him." Brutus said ambitious, not tyrant.)
- p36 “Caesar's love for the citizens calls for avenging…” [doubtful] [supplied]: removing it alone defeats “the citizens should avenge Caesar on his killers〔the citizens〕” (still in some Extensions). AI’s reason: Norm leap (the weakest step in the scene): the premises are the citizens' grati… (L125)

## Tracing derivations

```
python3 -m mext explain jc.alt-crown-staged.mext E1 "Brutus has offended none of the citizens〔Brutus〕"
python3 -m mext explain jc.alt-crown-staged.mext E1 "Caesar was a tyrant〔Caesar〕"
python3 -m mext explain jc.alt-crown-staged.mext E1 "Caesar's death was the answer to a grievous fault〔Caesar〕"
python3 -m mext explain jc.alt-crown-staged.mext E1 "Antony's speech disputes the charge that Caesar was ambitious〔Antony's speech〕"
python3 -m mext explain jc.alt-crown-staged.mext E1 "Antony's speech praises Caesar〔Antony's speech〕"
python3 -m mext explain jc.alt-crown-staged.mext E1 "the citizens should avenge Caesar on his killers〔the citizens〕"
```

## Shared points of contention ([ai] concern)

- “treason” (p28, p30): defeating them all leaves every final conclusion standing
- “vengeance” (p32, p36): defeating them all defeats the final conclusion “the citizens should avenge Caesar on his killers〔the citizens〕”
