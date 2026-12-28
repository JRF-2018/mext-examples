# Sensitivity analysis: onliberty.mext

(output of mext sensitivity: Extensions recomputed after removing contestable premises. Only the candidates below are removed; rules and the facts in W that are not candidates stay (facts in W become candidates when [ai] fact-kind marks them as assumptions or author claims, when supplied, or with --facts). “Holds” means being in every preferred Extension)

Base theory: 1 Extension(s) (1 preferred). 46 candidates. Searched all candidates up to size 2 (for conclusions with no dependency found, sets meeting every collected support set were tried up to size 4). “—” means none was found within that scope; larger sets may still matter.

## Candidate premises

| ID | kind | name | content | line | AI review | supplied |
|---|---|---|---|---|---|---|
| p1 | evaluation | e1 | Chapter I says his own good, either physical or moral, is not a sufficient warrant@this is the governing principle of the book | 9 | ok |  |
| p2 | claim | principle | #Principle^Chapter_I [principle] | 8 |  |  |
| p3 | evaluation | e2 | Chapter III argues that choosing one's own plan of life is what exercises the human faculties@freedom in self-regarding matters is needed for individuality | 18 | ok |  |
| p4 | claim | individual | #Reason from individuality^Chapter_III [individual] | 17 |  |  |
| p5 | evaluation | e3 | Chapter IV says he is most interested in it and knows his circumstances best@he is a better judge of his own good than society | 24 | doubtful |  |
| p6 | claim | judge | #Reason from knowledge^Chapter_IV [judge] | 23 |  |  |
| p7 | evaluation | e4 | Chapter IV cites pork, Sunday laws, the Maine Law and Mormonism as cases where the public imposes its own preference@interference in personal conduct is likely to be wrong | 29 | doubtful |  |
| p8 | claim | odds | #Reason from error of the public^Chapter_IV [odds] | 28 |  |  |
| p9 | claim | self | #Self-regarding sphere^Chapter_V maxim 1 [self] | 33 |  |  |
| p10 | claim | harm | #Harm to others^Chapter_V maxim 2 [harm] | 38 |  |  |
| p11 | claim | incapacity | #Incapacity^Chapter_I and V [incapacity] | 7 |  |  |
| p12 | claim | backward | #Backward states^Chapter_I [backward] | 12 |  |  |
| p13 | claim | breach | #Definite duty or damage^Chapter_IV [breach] | 6 |  |  |
| p14 | claim | constructive | #Merely constructive injury^Chapter_IV [constructive] | 15 |  |  |
| p15 | claim | natural | #Natural consequences of disapproval^Chapter_IV [natural] | 21 |  |  |
| p16 | evaluation | e5 | his conduct shows its painful or degrading consequences along with the misconduct@on balance the example warns more than it corrupts | 27 | doubtful |  |
| p17 | claim | example | #The objection from bad example^Chapter_IV [example] | 26 |  |  |
| p18 | evaluation | e6 | society has had the whole period of childhood and nonage to educate them@education in childhood is an adequate substitute for compulsion of adults | 32 | doubtful |  |
| p19 | claim | unfit | #The objection from adults unfit to govern themselves^Chapter_IV [unfit] | 31 |  |  |
| p20 | claim | keep | #Keeping engagements^Chapter_V [keep] | 5 |  |  |
| p21 | claim | slavery | #Selling oneself as a slave^Chapter_V [slavery] | 12 |  |  |
| p22 | claim | wider | #The wider application of the same reasons^Chapter_V [wider] | 18 |  |  |
| p23 | claim | necessity | #Necessities of life^Chapter_V [necessity] | 24 |  |  |
| p24 | claim | bridge | #The unsafe bridge^Chapter_V [bridge] | 33 |  |  |
| p25 | claim | warnonly | #A mere danger^Chapter_V [warnonly] | 39 |  |  |
| p26 | claim | label | #Labelling poisons^Chapter_V [label] | 44 |  |  |
| p27 | claim | taxhinder | #Tax only to hinder drinking^Chapter_V [taxhinder] | 49 |  |  |
| p28 | claim | taxrevenue | #Tax for revenue^Chapter_V [taxrevenue] | 54 |  |  |
| p29 | claim | limit | #Limiting the number of drinking houses^Chapter_V [limit] | 60 |  |  |
| p30 | claim | proven | #Proven unfit for freedom^Chapter_V [proven] | 64 |  |  |
| p31 | claim | advise | #Freedom to advise^Chapter_V [advise] | 69 |  |  |
| p32 | claim | interested | #Excluding interested instigators^Chapter_V [interested] | 73 |  |  |
| p33 | evaluation | e7 | Mill classes this society with those whose race is in its nonage@it counts as a state in which the race is in its nonage |  | doubtful |  |
| p34 | evaluation | e8 | the ruler's measures are said to aim at improvement@the means actually effect the improvement |  | doubtful |  |
| p35 | evaluation | e9 | he wants to get across the river@seizing him does not go against what he desires |  | doubtful |  |
| p36 | evaluation | e10 | by selling himself he foregoes any future use of his liberty beyond that single act@alienating freedom is not itself an exercise of freedom |  | doubtful |  |
| p37 | evaluation | e11 | he is drunk while on duty@he breaks a definite duty to the public |  | ok |  |
| p38 | evaluation | e12 | he gets drunk at home and hurts nobody@no specific duty is broken and no assignable individual is hurt |  | ok |  |
| p39 | evaluation | e13 | through intemperance he cannot support or educate his children@he violates a distinct obligation to his family |  | ok |  |
| p40 | evaluation | e14 | he was once convicted of violence to others under the influence of drink@his drunkenness is a crime against others |  | ok |  |
| p41 | evaluation | e15 | society pays part of the cost of his treatment if he is hurt@society's cost of treating him is only a constructive injury |  | doubtful |  |
| p42 | fact (assumption) | f3 | the person is an adult in full possession of his faculties | onliberty.core:L10 | assumption |  |
| p43 | fact (assumption) | f4 | the person does not want to be stopped or made to act | onliberty.core:L11 | assumption |  |
| p44 | fact (assumption) | f8 | the conduct directly affects no one but himself | onliberty.core:L34 | assumption |  |
| p45 | fact (author's claim) | f9 | his conduct shows its painful or degrading consequences along with the misconduct | onliberty.ch4:L27 | author-claim |  |
| p46 | fact (author's claim) | f10 | society has had the whole period of childhood and nonage to educate them | onliberty.ch4:L32 | author-claim |  |

## Dependencies of each conclusion

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | base | removing alone defeats it | removing a set defeats it (minimal sets) | removing makes its negation hold | a minimal support set (example) | scope searched |
|---|---|---|---|---|---|---|
| ¬society may compel him for his own good〔the person〕 | holds (skeptically) | p1, p2, p42, p43 | — | — | p1, p2, p7, p8, p42, p43 | all candidates up to size 2 |
| individuality is served by leaving him free〔the person〕 | holds (skeptically) | p3, p4 | — | — | p3, p4 | all candidates up to size 2 |
| he is the fittest judge of his own good〔the person〕 | holds (skeptically) | p5, p6 | — | — | p5, p6 | all candidates up to size 2 |
| public interference in his own concerns is likely to be wrong〔the person〕 | holds (skeptically) | p7, p8 | — | — | p7, p8 | all candidates up to size 2 |
| ¬society may compel him for the protection of others〔the person〕 | holds (skeptically) | p9, p44 | — | — | p9, p44 | all candidates up to size 2 |
| the bad example gives society no ground to compel him〔the person〕 | holds (skeptically) | — | — | — | — | all candidates up to size 2 |
| the existence of imprudent adults gives society no ground to compel them〔the person〕 | holds (skeptically) | — | — | — | — | all candidates up to size 2 |

## Evaluations the AI marked doubtful

- p5 “Chapter IV says he is most interested in it and knows his circumstances best@he is a better judge of his own good than society”: **removing it alone defeats**: “he is the fittest judge of his own good〔the person〕”
- p7 “Chapter IV cites pork, Sunday laws, the Maine Law and Mormonism as cases where the public imposes its own preference@interference in personal conduct is likely to be wrong”: **removing it alone defeats**: “public interference in his own concerns is likely to be wrong〔the person〕”
- p16 “his conduct shows its painful or degrading consequences along with the misconduct@on balance the example warns more than it corrupts”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p18 “society has had the whole period of childhood and nonage to educate them@education in childhood is an adequate substitute for compulsion of adults”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p33 “Mill classes this society with those whose race is in its nonage@it counts as a state in which the race is in its nonage”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p34 “the ruler's measures are said to aim at improvement@the means actually effect the improvement”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p35 “he wants to get across the river@seizing him does not go against what he desires”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p36 “by selling himself he foregoes any future use of his liberty beyond that single act@alienating freedom is not itself an exercise of freedom”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p41 “society pays part of the cost of his treatment if he is hurt@society's cost of treating him is only a constructive injury”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter

## Conclusions that appear when a premise is removed (non-monotonicity)

(none)

(Scope: sets of the sizes stated under “Base theory” above, plus the sets tried for conclusions with no dependency found. Conclusions appearing only with larger sets are not listed)

Note: “removing a set” lists minimal sets whose removal defeats a conclusion that survives any single removal (they appear when independent paths lead to the same conclusion). “A minimal support set” is one example obtained by removing candidates in order as long as the conclusion survives; others may exist. ^basis (names of statutes or principles) is a label, not an independently proved premise, so it is not a candidate.

## Facts whose addition overturns a conclusion (--additions)

For each conclusion that now holds skeptically, facts not stated so far are added and the theory is solved again; the minimal sets that overturn it are listed. A conclusion with such sets relies on no contrary fact having been shown. **Candidates are limited to what is written**, so “—” means that none was found among the written candidates, not that the conclusion is certain.

Scope: 28 candidates (facts not stated so far and requirements with no means of proof, including adding their negations), up to 4 added at a time. 1 set(s) that make W inconsistent were excluded as impossible.

| ID | fact added | line |
|---|---|---|
| a1 | harm／%society is of opinion that punishment is requisite for its protection | onliberty.core:L40 |
| a2 | incapacity／%he is a child or a young person below the age of maturity | onliberty.ch1:L8 |
| a3 | incapacity／%he is delirious or in a state incompatible with the full use of the reflecting faculty | onliberty.ch1:L8 |
| a4 | breach／%there is a definite damage or a definite risk of damage to an individual or to the public | onliberty.ch4:L7 |
| a10 | bridge／%the bridge has been ascertained to be unsafe and there is no time to warn him | onliberty.ch5:L34 |
| a20 | Mill classes this society with those whose race is in its nonage |  |
| a21 | the ruler's measures are said to aim at improvement |  |
| a22 | he wants to get across the river |  |
| a24 | he is drunk while on duty |  |
| a26 | through intemperance he cannot support or educate his children |  |
| a27 | he was once convicted of violence to others under the influence of drink |  |

| conclusion | how it is overturned | minimal sets of added facts |
|---|---|---|
| ¬society may compel him for his own good〔the person〕 | turns into its negation | {a2}; {a3}; {a20, a21} |
| ¬society may compel him for his own good〔the person〕 | no longer holds | {a10, a22} |
| individuality is served by leaving him free〔the person〕 | — | — |
| he is the fittest judge of his own good〔the person〕 | — | — |
| public interference in his own concerns is likely to be wrong〔the person〕 | — | — |
| ¬society may compel him for the protection of others〔the person〕 | turns into its negation | {a4}; {a24}; {a26}; {a1, a27} |
| the bad example gives society no ground to compel him〔the person〕 | — | — |
| the existence of imprudent adults gives society no ground to compel them〔the person〕 | — | — |
