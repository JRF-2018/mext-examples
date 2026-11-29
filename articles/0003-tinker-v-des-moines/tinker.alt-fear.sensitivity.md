# Sensitivity analysis: tinker.alt-fear.mext

(output of mext sensitivity: Extensions recomputed after removing contestable premises. Only the candidates below are removed; rules and the facts in W that are not candidates stay (facts in W become candidates when [ai] fact-kind marks them as assumptions or author claims, when supplied, or with --facts). “Holds” means being in every preferred Extension)

Base theory: 1 Extension(s) (1 preferred). 20 candidates. Searched all candidates up to size 2 (for conclusions with no dependency found, sets meeting every collected support set were tried up to size 4). “—” means none was found within that scope; larger sets may still matter.

## Candidate premises

| ID | kind | name | content | line | AI review | supplied |
|---|---|---|---|---|---|---|
| p1 | evaluation | e1 | the petitioners wore black armbands to publicize their objections to the hostilities in Vietnam and their support for a truce@wearing an armband for the purpose of expressing certain views is the type of symbolic act that is within the Free Speech Clause | 10 | ok |  |
| p2 | evaluation | e2 | the petitioners' expression was silent and passive and unaccompanied by any disorder or disturbance on their part@a silent and passive expression divorced from disruptive conduct is closely akin to pure speech | 12 | ok |  |
| p3 | claim | protected | #protected expression^First Amendment [protected] | 8 |  |  |
| p4 | evaluation | e3 | this Court has held for almost 50 years in cases such as Meyer v. Nebraska and West Virginia State Board of Education v. Barnette that the Constitution protects students against school authorities@these precedents establish that students keep their freedom of expression in school | 18 | ok |  |
| p5 | claim | schoolrights | #rights at school^First Amendment [schoolrights] | 16 |  |  |
| p6 | claim | authority | #authority of school officials [authority] | 22 |  |  |
| p7 | evaluation | e4 | the school authorities' action was based upon their fear of a disturbance from the wearing of the armbands@a ban based on fear of a disturbance is reasonable in order to prevent disturbance of school discipline | 30 | doubtful |  |
| p8 | claim | fear | #the District Court's reasoning [fear] | 28 |  |  |
| p9 | evaluation | e5 | the school authorities' action was based upon their fear of a disturbance from the wearing of the armbands@undifferentiated fear or apprehension of disturbance is not enough to overcome the right to freedom of expression | 35 | doubtful |  |
| p10 | claim | fearrebut | #fear is not enough^First Amendment [fearrebut] | 34 |  |  |
| p11 | evaluation | e6 | （the District Court made no finding that wearing the armbands would materially and substantially interfere with appropriate discipline & the record fails to yield evidence that the school authorities had reason to anticipate that the armbands would substantially interfere with the work of the school or impinge upon the rights of other students & an official memorandum prepared after the suspension that listed the reasons for the ban made no reference to the anticipation of such disruption）@there was neither a finding nor evidence that the armbands would materially and substantially interfere with appropriate discipline | 40 | doubtful |  |
| p12 | claim | noshowing | #no showing of interference [noshowing] | 39 |  |  |
| p13 | evaluation | e7 | （the meeting at which the principals decided to issue the regulation was called in response to a student's statement that he wanted to write an article on Vietnam for the school paper & an official memorandum prepared after the suspension that listed the reasons for the ban made no reference to the anticipation of such disruption）@the action of the school authorities appears to have been based upon an urgent wish to avoid the controversy which might result from the expression | 52 | doubtful |  |
| p14 | claim | motive | #justification beyond avoiding an unpopular viewpoint [motive] | 51 |  |  |
| p15 | claim | notsustained | #the prohibition cannot be sustained^Burnside v. Byars [notsustained] | 60 |  |  |
| p16 | evaluation | e8 | （there is no indication that the work of the schools or any class was disrupted & outside the classrooms a few students made hostile remarks to the children wearing armbands but there were no threats or acts of violence on school premises）@hostile remarks without threats or violence do not amount to substantial disorder or invasion of the rights of others | 67 | ok |  |
| p17 | claim | disruption | #disruptive conduct [disruption] | 66 |  |  |
| p18 | evaluation | e9 | （the order did not extend to buttons relating to national political campaigns or to the Iron Cross that some students wore & black armbands worn to exhibit opposition to the Nation's involvement in Vietnam were singled out for prohibition）@the ban prohibited the expression of one particular opinion | 78 | ok |  |
| p19 | claim | viewpoint | #one particular opinion^First Amendment [viewpoint] | 77 |  |  |
| p20 | claim | final | #the Constitution does not permit the denial^First Amendment [final] | 89 |  |  |

## Dependencies of each conclusion

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | base | removing alone defeats it | removing a set defeats it (minimal sets) | removing makes its negation hold | a minimal support set (example) | scope searched |
|---|---|---|---|---|---|---|
| the petitioners' wearing of armbands is entitled to comprehensive protection under the First Amendment〔the petitioners' wearing of black armbands〕 | holds (skeptically) | p1, p2, p3 | — | — | p1, p2, p3 | all candidates up to size 2 |
| First Amendment rights, applied in light of the special characteristics of the school environment, are available to students〔students in public schools〕 | holds (skeptically) | p4, p5 | — | — | p4, p5 | all candidates up to size 2 |
| school officials have comprehensive authority, consistent with fundamental constitutional safeguards, to prescribe and control conduct in the schools〔school officials〕 | holds (skeptically) | p6 | — | — | p6 | all candidates up to size 2 |
| the prohibition of the armbands cannot be sustained〔the armband ban〕 | holds (skeptically) | p9 (still in some Extensions), p10 (still in some Extensions), p15 | — | — | p15 | all candidates up to size 2 |
| the fear of a disturbance does not justify the armband ban〔the armband ban〕 | holds (skeptically) | p9, p10 | — | — | p9, p10 | all candidates up to size 2 |
| there was no finding and no showing that wearing the armbands would materially and substantially interfere with appropriate discipline in the operation of the school〔the armband ban〕 | holds (skeptically) | p11, p12 | — | — | p11, p12 | all candidates up to size 2 |
| the school officials have not shown that the ban was caused by more than a desire to avoid the discomfort of an unpopular viewpoint〔the armband ban〕 | holds (skeptically) | — | — | — | — | all candidates up to size 2 |
| the petitioners' conduct does not fall outside the protection of the First Amendment〔the petitioners' wearing of black armbands〕 | holds (skeptically) | — | — | — | — | all candidates up to size 2 |
| the prohibition of the expression of one particular opinion by the armband ban is not constitutionally permissible〔the armband ban〕 | holds (skeptically) | p11, p12, p18, p19 | — | — | p11, p12, p18, p19 | all candidates up to size 2 |
| the Constitution does not permit officials of the State to deny the petitioners' form of expression〔the petitioners' form of expression〕 | holds (skeptically) | p1, p2, p3, p4, p5, p9 (still in some Extensions), p10 (still in some Extensions), p15, p20 | — | — | p1, p2, p3, p4, p5, p15, p20 | all candidates up to size 2 |

## Evaluations the AI marked doubtful

- p7 “the school authorities' action was based upon their fear of a disturbance from the wearing of the armbands@a ban based on fear of a disturbance is reasonable in order to prevent disturbance of school discipline”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p9 “the school authorities' action was based upon their fear of a disturbance from the wearing of the armbands@undifferentiated fear or apprehension of disturbance is not enough to overcome the right to freedom of expression”: **removing it alone defeats**: “the prohibition of the armbands cannot be sustained〔the armband ban〕”, “the fear of a disturbance does not justify the armband ban〔the armband ban〕”, “the Constitution does not permit officials of the State to deny the petitioners' form of expression〔the petitioners' form of expression〕”
- p11 “（the District Court made no finding that wearing the armbands would materially and substantially interfere with appropriate discipline & the record fails to yield evidence that the school authorities had reason to anticipate that the armbands would substantially interfere with the work of the school or impinge upon the rights of other students & an official memorandum prepared after the suspension that listed the reasons for the ban made no reference to the anticipation of such disruption）@there was neither a finding nor evidence that the armbands would materially and substantially interfere with appropriate discipline”: **removing it alone defeats**: “there was no finding and no showing that wearing the armbands would materially and substantially interfere with appropriate discipline in the operation of the school〔the armband ban〕”, “the prohibition of the expression of one particular opinion by the armband ban is not constitutionally permissible〔the armband ban〕”
- p13 “（the meeting at which the principals decided to issue the regulation was called in response to a student's statement that he wanted to write an article on Vietnam for the school paper & an official memorandum prepared after the suspension that listed the reasons for the ban made no reference to the anticipation of such disruption）@the action of the school authorities appears to have been based upon an urgent wish to avoid the controversy which might result from the expression”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter

## Conclusions that appear when a premise is removed (non-monotonicity)

(none)

Note: “removing a set” lists minimal sets whose removal defeats a conclusion that survives any single removal (they appear when independent paths lead to the same conclusion). “A minimal support set” is one example obtained by removing candidates in order as long as the conclusion survives; others may exist. ^basis (names of statutes or principles) is a label, not an independently proved premise, so it is not a candidate.
