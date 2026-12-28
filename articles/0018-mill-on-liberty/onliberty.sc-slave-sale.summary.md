# Summary: onliberty.mext

(results for the theory under the scenario “slave-sale”)

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 2 Extension(s) (1 preferred).
- Scope of verification: 15 evaluations (unreviewed 0, ok 6, doubtful 9, reject 0; doubtful and unreviewed evaluations do not stop inference). 12 facts in W (excluding the targets of claims; description 4, assumption 3, author-claim 2, unclassified 3; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). Of 16 final conclusions, 3 hold, the negations of 3 hold (the summary table shows the negated side as holding), and 2 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 49 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 9 places, flipping 3 changes a final conclusion or its dependencies (explicit 0, reading 3, unrecorded 0; records are AI judgments; see mext connectives).
- Scope of facts whose addition overturns a conclusion: 25 candidates (facts not stated so far and requirements with no means of proof, including adding their negations), up to 4 added at a time. Facts not written in the theory are not considered (see mext sensitivity --additions).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| ¬society may compel him for his own good〔the person〕 | holds (skeptically) | yes | p1 “this is the governing p…”, p42 “the person is an adult …”, p43 “the person does not wan…” | **adding facts not stated so far overturns it** (4 set(s); it relies on no contrary fact having been shown) |
| ¬society may compel him for the protection of others〔the person〕 | holds (skeptically) | yes | p44 “the conduct directly af…” | **adding facts not stated so far overturns it** (4 set(s); it relies on no contrary fact having been shown) |
| others may avoid him and warn others against him〔the person〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬law and opinion enforce his engagement〔the person〕 | holds (skeptically) | yes | p36 “alienating freedom is n…” [doubtful], p48 “slavery／%the engagement…”, p49 “by selling himself he f…” | depends on doubtful evaluations |
| society may seize him and turn him back from the bridge〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬society may seize him and turn him back from the bridge〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| the seller may be required to label the drug〔the person〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬the state may tax stimulants〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| the state may tax stimulants〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬the state may limit the number of drinking houses〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| the state may limit the number of drinking houses〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬the state may forbid keeping a gambling house〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |

(4 more; see mext sensitivity for all)

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p36 “alienating freedom is not itself an exercise of f…” [doubtful]: removing it alone defeats “¬law and opinion enforce his engagement〔the person〕”. AI’s reason: choice of definition - whether free choice includes choosing to give up choice

## Tracing derivations

```
python3 -m mext explain onliberty.mext --scenario slave-sale E2 "¬society may compel him for his own good〔the person〕"
python3 -m mext explain onliberty.mext --scenario slave-sale E2 "¬society may compel him for the protection of others〔the person〕"
python3 -m mext explain onliberty.mext --scenario slave-sale E2 "¬law and opinion enforce his engagement〔the person〕"
```

## Tracing why conclusions do not hold

(followed by default down to the reason: a missing requirement, defeat by an exception, an opposing claim, an [ai] reject, etc.)

```
python3 -m mext explain onliberty.mext --scenario slave-sale E2 "others may avoid him and warn others against him〔the person〕"
python3 -m mext explain onliberty.mext --scenario slave-sale E2 "society may seize him and turn him back from the bridge〔the person〕"
python3 -m mext explain onliberty.mext --scenario slave-sale E2 "¬society may seize him and turn him back from the bridge〔the person〕"
```
