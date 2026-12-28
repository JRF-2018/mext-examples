# Summary: onliberty.mext

(results for the theory under the scenario “seatbelt-modern”)

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 1 Extension(s) (1 preferred).
- Scope of verification: 15 evaluations (unreviewed 0, ok 6, doubtful 9, reject 0; doubtful and unreviewed evaluations do not stop inference). 10 facts in W (excluding the targets of claims; description 4, assumption 3, author-claim 2, unclassified 1; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). Of 16 final conclusions, 2 hold, the negations of 2 hold (the summary table shows the negated side as holding), and 2 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 47 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 9 places, flipping 2 changes a final conclusion or its dependencies (explicit 0, reading 2, unrecorded 0; records are AI judgments; see mext connectives).
- Scope of facts whose addition overturns a conclusion: 27 candidates (facts not stated so far and requirements with no means of proof, including adding their negations), up to 4 added at a time. Facts not written in the theory are not considered (see mext sensitivity --additions).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| ¬society may compel him for his own good〔the person〕 | holds (skeptically) | yes | p1 “this is the governing p…”, p42 “the person is an adult …”, p43 “the person does not wan…” | **adding facts not stated so far overturns it** (4 set(s); it relies on no contrary fact having been shown) |
| ¬society may compel him for the protection of others〔the person〕 | holds (skeptically) | yes | — | removing a set defeats it: {p14, p44}; {p41, p44}; {p44, p47}; 3 more sets (all with --full). **adding facts not stated so far overturns it** (4 set(s); it relies on no contrary fact having been shown) |
| others may avoid him and warn others against him〔the person〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| law and opinion enforce his engagement〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬law and opinion enforce his engagement〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| society may seize him and turn him back from the bridge〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬society may seize him and turn him back from the bridge〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| the seller may be required to label the drug〔the person〕 | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬the state may tax stimulants〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| the state may tax stimulants〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| ¬the state may limit the number of drinking houses〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |
| the state may limit the number of drinking houses〔the person〕 | does not hold | yes | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.; see “Tracing why conclusions do not hold” below) |

(4 more; see mext sensitivity for all)

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p41 “society's cost of treating him is only a construc…” [doubtful]: supports “¬society may compel him for the protection of others〔the person〕” as a member of a set (removing it alone leaves it). AI’s reason: modern supplement - a reader could count treatment costs as definite damage to …

## Tracing derivations

```
python3 -m mext explain onliberty.mext --scenario seatbelt-modern E1 "¬society may compel him for his own good〔the person〕"
python3 -m mext explain onliberty.mext --scenario seatbelt-modern E1 "¬society may compel him for the protection of others〔the person〕"
```

## Tracing why conclusions do not hold

(followed by default down to the reason: a missing requirement, defeat by an exception, an opposing claim, an [ai] reject, etc.)

```
python3 -m mext explain onliberty.mext --scenario seatbelt-modern E1 "others may avoid him and warn others against him〔the person〕"
python3 -m mext explain onliberty.mext --scenario seatbelt-modern E1 "law and opinion enforce his engagement〔the person〕"
python3 -m mext explain onliberty.mext --scenario seatbelt-modern E1 "¬law and opinion enforce his engagement〔the person〕"
python3 -m mext explain onliberty.mext --scenario seatbelt-modern E1 "society may seize him and turn him back from the bridge〔the person〕"
```
