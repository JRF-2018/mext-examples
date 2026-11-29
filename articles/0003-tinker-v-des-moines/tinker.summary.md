# Summary: tinker.mext

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 1 Extension(s) (1 preferred).
- Scope of verification: 8 evaluations (unreviewed 0, ok 5, doubtful 3, reject 0; doubtful and unreviewed evaluations do not stop inference). 14 facts in W (excluding the targets of claims; description 14; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). Of 5 final conclusions, 3 hold and 5 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 18 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 8 places, flipping 6 changes a final conclusion or its dependencies (explicit 1, reading 5, unrecorded 0; records are AI judgments; see mext connectives).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| school officials have comprehensive authority, consistent with fundamental constitutional safeguards, to prescribe and control conduct in the schools〔school officials〕 | holds (skeptically) | **none** | — | no counter-argument in the theory |
| ab(notsustained) | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| ab(protected) | does not hold | **none** | — | mext explain shows why it does not hold (missing requirements, defeat by an exception, an opposing claim, etc.) |
| the prohibition of the expression of one particular opinion by the armband ban is not constitutionally permissible〔the armband ban〕 | holds (skeptically) | **none** | p9 “there was neither a fin…” [doubtful], p16 “the ban prohibited the …” | depends on doubtful evaluations. no counter-argument in the theory |
| the Constitution does not permit officials of the State to deny the petitioners' form of expression〔the petitioners' form of expression〕 | holds (skeptically) | **none** | p1 “wearing an armband for …”, p2 “a silent and passive ex…”, p4 “these precedents establ…” | no counter-argument in the theory |

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p9 “there was neither a finding nor evidence that the…” [doubtful]: removing it alone defeats “the prohibition of the expression of one particular opinion by the armband ban is not constitutionally permissible〔the armband ban〕”. AI’s reason: Reading of the record: the Court relies on its "independent examination of the … (L34 / Source: para. 16 "Certainly where there is no finding and no showing that engaging in the forbidden conduct would 'materially and substantially interfere with the requirements of appropriate discipline in the operation of the school,' the prohibition cannot be sustained.")

## Tracing derivations

```
python3 -m mext explain tinker.mext E1 "school officials have comprehensive authority, consistent with fundamental constitutional safeguards, to prescribe and control conduct in the schools〔school officials〕"
python3 -m mext explain tinker.mext E1 "the prohibition of the expression of one particular opinion by the armband ban is not constitutionally permissible〔the armband ban〕"
python3 -m mext explain tinker.mext E1 "the Constitution does not permit officials of the State to deny the petitioners' form of expression〔the petitioners' form of expression〕"
```
