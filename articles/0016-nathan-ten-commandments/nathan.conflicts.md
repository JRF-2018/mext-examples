# Conflict search: nathan.mext

(output of mext conflicts: with the facts left open, search for sets of facts that produce a conflict between a conclusion and its negation, claims that can never apply, and exceptions or priorities that never come into play. Candidates are narrowed by supports (minimal sets of candidate facts that can derive a conclusion, ignoring justifications), and each candidate set is checked by computing the Extensions. Absence here does not mean there is no conflict outside the range below. Candidates are limited to the facts in the Matcha file and requirements with no means of proof. Numeric or date comparisons and differences in meaning are invisible unless the transcription declares them with neg or same.)

## Range of the search

- candidate facts: 27 (each may hold, be negated, or be left open)
- maximum size of a set of facts: 8 (auto: large enough for every minimal set deriving a conclusion and its negation, 4 to 12; change with --size)
- sets checked by computing Extensions: 5
- sets computed to find deciding candidates: 218
- literals whose supports (sets of facts that can derive them) were cut off by size or number: 3. Conflicts involving them may be missing, and (b) and (c) skip them

### Search per conclusion

For each conclusion whose negation can also be derived: the smallest consistent set of facts deriving both, and how many sets were checked (larger sets containing one with a conflict are skipped). “Not checked” means no Extension was computed for this conclusion (no claim that it has no conflict).

| conclusion | smallest set | sets checked | result |
|---|---|---|---|
| Stone has no reasoning apart from the Lemon test〔Stone v. Graham〕 | 3 | 1 | unresolved |
| Stone v. Graham remains binding on this court〔Stone v. Graham〕 | 7 | 2 | unresolved |
| S.B. 10 is problematically coercive〔S.B. 10〕 | 6 | 1 | unresolved |
| the lack of a founding-era tradition of classroom Ten Commandments displays counts against S.B. 10〔S.B. 10〕 | 2 | 1 | unresolved |

## (a) Unresolved conflicts

Sets of facts under which a conclusion and its negation fall into different preferred Extensions (no priority decides). Minimal sets only. Candidates not listed in the set are left open (neither holding nor negated). “Deciding candidates” are open candidates that resolve the conflict when fixed alone (+: the conclusion holds, ¬: its negation holds); the conflict arises while they are undecided.

Sort each finding against the source into one of three: a defect of the source (the norms do not resolve the conflict), a transcription error (a missing priority, same or neg), or something the source deliberately leaves open (the lack of resolution is the reading; common in literature and essays). Do not close the third kind by adding a priority just to remove the conflict. If you add a priority, record its grounds in the source in a // note on the :: priority line and in the memo. If the source does not say which side wins, do not add a priority.

| conclusion | set of facts | deciding candidates | Extensions |
|---|---|---|---|
| the lack of a founding-era tradition of classroom Ten Commandments displays counts against S.B. 10〔S.B. 10〕 | “Marsh and Town of Greece rest on the First Congress's own practice of appointing chaplains”, “As Plaintiffs allege and the record evidence supports, there is no longstanding tradition of permanently displaying the Ten Commandments in public-school classrooms, and public education was virtually nonexistent at the founding” | (none: fixing any one does not resolve it) | ¬(m_notrad, e11, e20, e21) / +(d_trad, e11, e20, e21) |
| Stone has no reasoning apart from the Lemon test〔Stone v. Graham〕 | “Stone quotes the three-part Lemon test, says a statute that violates any of the three must be struck down, and ends by finding a violation of the first part of Lemon. It cites Schempp only for its purpose holding and Engel only for state action”, “Stone says that the posted Commandments, if they have any effect at all, will induce schoolchildren to read, meditate upon, perhaps to venerate and obey them, and that it is not significant that they are merely posted”, “Stone cites Schempp and Engel, decided before Lemon, and the dissent reads Schempp's secular-purpose requirement as binding apart from Lemon” | (none: fixing any one does not resolve it) | +(m_stonelemon, e1, e12, e13, e20) / ¬(d_stoneown, e1, e12, e13, e20) |
| S.B. 10 is problematically coercive〔S.B. 10〕 | “S.B. 10 requires only that the Commandments be displayed, and no student must recite them, pray, adopt a faith, or affirm them”, “Kennedy quotes Zorach and Lee for the coercion characteristic of establishments, forcing people to attend church or engage in a formal religious exercise”, “The majority finds no founding-era evidence equating the government's use of religious text, displays or symbols with an establishment, and says it would be a shock if the Clause were implicated merely by such use”, “Lee held that subtle and indirect pressure on school children can be as real as overt compulsion, and Kennedy described Lee as a case of problematic coercion”, “S.B. 10 puts the Commandments, which command, in every classroom, visible from anywhere in it, every day, to children who must attend school”, “Stone said it was not significant that the verses were merely posted rather than read aloud, and Schempp and Lee found violations although students could be absent or silent” | (none: fixing any one does not resolve it) | ¬(m_nocoerce, e5, e6, e7, e17, e18, e19, e20) / +(d_coerce, e5, e6, e7, e17, e18, e19, e20) |
| Stone v. Graham remains binding on this court〔Stone v. Graham〕 | “d_stonerule／"no decision of the Supreme Court has overruled Stone by name"”, “Stone quotes the three-part Lemon test, says a statute that violates any of the three must be struck down, and ends by finding a violation of the first part of Lemon. It cites Schempp only for its purpose holding and Engel only for state action”, “Kennedy says the Court long ago abandoned Lemon and its endorsement-test offshoot, and Groff calls Lemon abrogated”, “McCreary only rehearsed Stone's application of the purpose prong, the controlling opinion in Van Orden distinguished Stone because it involved a public school, and both cases predate Kennedy”, “Rodriguez de Quijas speaks of a decision that merely rests on reasons rejected in some other line of decisions, and the Court has called Lemon and its progeny abandoned”, “S.B. 10 and the Kentucky statute in Stone both require permanent displays of the Ten Commandments of at least sixteen by twenty inches in every public elementary and secondary classroom, financed by private donations, and neither requires them to be integrated into the curriculum”, “Rodriguez de Quijas and Mallory tell lower courts to follow a controlling precedent even if it is in tension with some other line of decisions, and not to treat the Supreme Court as having overruled it by implication” | (none: fixing any one does not resolve it) | ¬(m_stonelemon, m_stone, e1, e2, e3, e4, e14, e15, e20) / +(m_stonelemon, d_stonerule, d_final_stone, e1, e2, e3, e4, e14, e15, e20) |
| Stone v. Graham remains binding on this court〔Stone v. Graham〕 | “d_stoneown_binds／"Kennedy treated Santa Fe and Lee as cases of problematic coercion"”, “Stone quotes the three-part Lemon test, says a statute that violates any of the three must be struck down, and ends by finding a violation of the first part of Lemon. It cites Schempp only for its purpose holding and Engel only for state action”, “Kennedy says the Court long ago abandoned Lemon and its endorsement-test offshoot, and Groff calls Lemon abrogated”, “McCreary only rehearsed Stone's application of the purpose prong, the controlling opinion in Van Orden distinguished Stone because it involved a public school, and both cases predate Kennedy”, “Rodriguez de Quijas speaks of a decision that merely rests on reasons rejected in some other line of decisions, and the Court has called Lemon and its progeny abandoned”, “Stone says that the posted Commandments, if they have any effect at all, will induce schoolchildren to read, meditate upon, perhaps to venerate and obey them, and that it is not significant that they are merely posted”, “Stone cites Schempp and Engel, decided before Lemon, and the dissent reads Schempp's secular-purpose requirement as binding apart from Lemon”, “The Van Orden plurality called the monument a far more passive use of the text than in Stone and cited Stone as an example of the Court's vigilance in schools” | (none: fixing any one does not resolve it) | ¬(m_stonelemon, m_stone, e1, e2, e3, e4, e12, e13, e16, e20) / +(d_stoneown, d_stoneown_binds, d_final_stone, e1, e2, e3, e4, e12, e13, e16, e20) |

## (b) Claims that can never apply (vacuous conditions)

None found within the range.

## (c) Exceptions or priorities that never come into play

None found within the range.

