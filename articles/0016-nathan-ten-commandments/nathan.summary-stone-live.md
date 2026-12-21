# Summary: nathan.mext

(results for the theory under the scenario “stone-live”)

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 1 Extension(s) (1 preferred).
- Scope of verification: 27 evaluations (unreviewed 0, ok 11, doubtful 16, reject 0; doubtful and unreviewed evaluations do not stop inference). Of these, 6 evaluate answers to issues (they do not affect conclusions). 19 facts in W (excluding the targets of claims; description 19; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). Of 2 final conclusions, 1 hold, the negations of 1 hold (the summary table shows the negated side as holding), and 0 have no opposing proposition (negation) in the theory.
- Scope of the sensitivity analysis: 61 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 13 places, flipping 3 changes a final conclusion or its dependencies (explicit 0, reading 3, unrecorded 0; records are AI judgments; see mext connectives).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| S.B. 10 violates the Establishment Clause〔S.B. 10〕 | holds (skeptically) | yes | — | removing a set defeats it: {p2, p35}; {p2, p36}; {p2, p44}; 60 more sets (all with --full) |

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p33 “Stone rested on a concern about coercion of schoo…” [doubtful]: supports “S.B. 10 violates the Establishment Clause〔S.B. 10〕” as a member of a set (removing it alone leaves it). AI’s reason: D1 (d): reading of a precedent: the quoted sentence is in Stone, but Stone's co… ([ai] line 65)
- p34 “Stone relied on pre-Lemon cases for grounds of it…” [doubtful]: supports “S.B. 10 violates the Establishment Clause〔S.B. 10〕” as a member of a set (removing it alone leaves it). AI’s reason: D2 (d): reading of a precedent: the citations exist, but the majority says Ston… ([ai] line 66)
- p36 “that rule applies although Kennedy abandoned the …” [doubtful]: supports “S.B. 10 violates the Establishment Clause〔S.B. 10〕” as a member of a set (removing it alone leaves it). AI’s reason: D4 (d): definition of a rule: the majority states the same principle as one it … ([ai] line 68)
- p37 “Van Orden shows the Court treats Stone as viable …” [doubtful]: supports “S.B. 10 violates the Establishment Clause〔S.B. 10〕” as a member of a set (removing it alone leaves it). AI’s reason: D5 (d): reading of a precedent: the plurality and the controlling opinion disti… ([ai] line 69)

## Answers to issues (do the reason, norm and application answer the question? This does not affect conclusions)

- “m_stone／? Does a Supreme Court decision keep binding lower courts after the Supreme Court has abandoned the test it applied?” 〔ok〕 no @ (automatic): the issue itself does not hold. Not written: application (:). AI’s reason: the majority answers the question it asks directly, by placing Stone inside the abandoned family; whether Stone is inside is the evaluation reviewed above (L27)
- “d_stonerule／? May a court of appeals treat a Supreme Court decision as overruled when the Supreme Court has not overruled it?” 〔ok〕 no @ (automatic): the issue itself holds. Not written: application (:). AI’s reason: the dissent answers the question it asks directly, with the Supreme Court's own statements of the rule; whether the rule covers Stone is the evaluation reviewed above (L34)
- “m_nocoerce／? What kind of coercion does the Establishment Clause forbid after Kennedy?” 〔ok〕 no @ (automatic): the issue itself holds. Not written: application (:). AI’s reason: the majority answers by quoting Kennedy; the answer is on point, and whether it is complete is the evaluation reviewed above (L68)
- “d_coerce／? What kind of coercion does the Establishment Clause forbid in public schools?” 〔ok〕 no @ (automatic): the issue itself does not hold. Not written: application (:). AI’s reason: the dissent answers by quoting Lee and Kennedy on schools; on point, and whether it extends to a silent display is the evaluation reviewed above (L75)
- “m_notrad／? Does the lack of a founding-era tradition of a practice make a law unconstitutional?” 〔ok〕 no @ (automatic): the issue itself holds. Not written: application (:). AI’s reason: the majority answers by reading the legislative prayer cases; on point, and the reading is the evaluation reviewed above (L84)
- “d_trad／? Does the lack of a founding-era tradition of a practice count against it?” 〔ok〕 no @ (automatic): the issue itself holds. Not written: application (:). AI’s reason: the dissent answers in a footnote by quoting Galloway; on point though brief, and the reading is the evaluation reviewed above (L89)
(review with review "? issue" ok|doubtful|reject. reject and doubtful mean the answer is insufficient or doubtful; they do not change the issue or conclusions using it. To contest the substance, review the @evaluations of facts inside the issue)

## Tracing derivations

```
python3 -m mext explain nathan.mext --scenario stone-live E1 "S.B. 10 violates the Establishment Clause〔S.B. 10〕"
```
