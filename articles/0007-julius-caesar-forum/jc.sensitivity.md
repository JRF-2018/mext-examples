# Sensitivity analysis: jc.mext

(output of mext sensitivity: Extensions recomputed after removing contestable premises. Only the candidates below are removed; rules and the facts in W that are not candidates stay (facts in W become candidates when [ai] fact-kind marks them as assumptions or author claims, when supplied, or with --facts). “Holds” means being in every preferred Extension)

Base theory: 3 Extension(s) (3 preferred). 37 candidates. Searched all candidates up to size 2 (for conclusions with no dependency found, sets meeting every collected support set were tried up to size 4). “—” means none was found within that scope; larger sets may still matter.

## Candidate premises

| ID | kind | name | content | line | AI review | supplied |
|---|---|---|---|---|---|---|
| p1 | evaluation | e1 | Antony calls Brutus an honourable man (L91, L96, L103, L108)@Antony's repeated honourable concedes Brutus's honour | 9 | doubtful | **supplied** |
| p2 | evaluation | e2 | （Brutus says that he slew Caesar because Caesar was ambitious (L28-29) & Brutus asks the citizens to believe him for his honour (L15-17)）@an honourable man's saying that Caesar was ambitious is good reason to believe that he was | 10 | doubtful |  |
| p3 | claim | ambition | #ambition on Brutus's word^the word of an honourable man [ambition] | 8 |  |  |
| p4 | evaluation | e3 | Brutus asks whether the citizens would rather have Caesar living and all die slaves than Caesar dead and all live free men (L24-26)@Caesar's ambition would have made the Romans slaves | 19 | doubtful | **supplied** |
| p5 | claim | justified | #the killing for Rome^love of Rome [justified] | 17 |  |  |
| p6 | evaluation | e4 | all the citizens answer None, Brutus, none (L37)@Brutus offends only one who would be a bondman, would not be a Roman or would not love his country (L31-36), so the citizens' answer means that he has offended none of them | 25 | doubtful |  |
| p7 | claim | nooffence | #no offence to the citizens [nooffence] | 23 |  |  |
| p8 | evaluation | e5 | （ambition）@the ambition Brutus charges is tyranny | 31 | doubtful | **supplied** |
| p9 | claim | tyrant | #the citizens' verdict on Caesar [tyrant] | 30 |  |  |
| p10 | evaluation | e6 | （ambition）@a grievous fault is answered by the death it earned | 37 | ok |  |
| p11 | claim | concession | #Antony's concession [concession] | 36 |  |  |
| p12 | evaluation | e7 | Caesar brought many captives home to Rome and their ransoms filled the general coffers (L97-98)@a man who fills the public coffers with ransoms is not acting for himself | 42 | doubtful | **supplied** |
| p13 | claim | ransoms | #the ransoms [ransoms] | 41 |  |  |
| p14 | evaluation | e8 | Caesar wept when the poor cried (L100)@ambition should be made of sterner stuff than weeping for the poor (L101) | 47 | doubtful |  |
| p15 | claim | wept | #the weeping [wept] | 46 |  |  |
| p16 | evaluation | e9 | Antony says that the citizens all saw him offer Caesar a kingly crown three times at the Lupercal and Caesar refuse it three times (L104-106)@a man who refuses a crown does not seem ambitious | 52 | ok | **supplied** |
| p17 | claim | crown | #the crown [crown] | 51 |  |  |
| p18 | claim | nodispute | #declared not to disprove [nodispute] | 57 |  |  |
| p19 | evaluation | e11 | （ransoms \| wept \| crown）@evidence that Caesar did not seem ambitious, set against the charge, disputes it | 63 | ok | **supplied** |
| p20 | claim | dispute | #what the evidence does [dispute] | 62 |  |  |
| p21 | claim | nopraise | #declared not to praise [nopraise] | 67 |  |  |
| p22 | evaluation | e13 | （Antony says that Caesar was his friend, faithful and just to him (L94) & Antony says that the citizens did love Caesar once, not without cause (L111) & Antony says here was a Caesar and asks when such another comes (L261)）@speaking of a man's merits to those who loved him is praising him | 73 | ok |  |
| p23 | claim | praise | #what the speech says of Caesar [praise] | 72 |  |  |
| p24 | evaluation | e14 | （crown）@a man who would not take the crown is certainly not ambitious | 83 | doubtful |  |
| p25 | claim | notamb | #the Fourth Citizen's inference [notamb] | 82 |  |  |
| p26 | evaluation | e15 | Brutus says that he slew Caesar because Caesar was ambitious (L28-29)@killing a man for an ambition he did not have is a great wrong to him | 89 | ok | **supplied** |
| p27 | claim | wronged | #the Second Citizen's verdict [wronged] | 87 |  |  |
| p28 | evaluation | e16 | Antony says that the daggers of the honourable men have stabbed Caesar (L161-162)@whoever stabs a man who has been wronged in this way is a traitor and a murderer | 96 | doubtful | **supplied** |
| p29 | claim | traitors | #traitors by the wrong done to Caesar [traitors] | 94 |  |  |
| p30 | evaluation | e17 | （Antony shows the rents in Caesar's mantle made by the daggers of Cassius, Casca and Brutus (L183-185) & Antony says that Brutus was Caesar's angel and that Caesar loved him dearly (L190-191)）@the stab of the friend Caesar loved most was ingratitude, and it shows the conspirators to be traitors | 101 | doubtful | **supplied** |
| p31 | claim | traitors2 | #traitors by ingratitude [traitors2] | 100 |  |  |
| p32 | evaluation | e18 | （traitors \| traitors2）@those who are traitors and murderers must not live (L214) | 109 | doubtful |  |
| p33 | claim | avenge1 | #revenge on the traitors [avenge1] | 108 |  |  |
| p34 | evaluation | e19 | （Antony shows a parchment under Caesar's seal and says it is his will (L138-139, L249) & Antony reads in the will that Caesar gives every Roman citizen seventy-five drachmas (L250-251) & Antony reads in the will that Caesar leaves the citizens his walks, private arbours and new-planted orchards on this side Tiber, as common pleasures (L256-260)）@a bequest to every citizen shows that Caesar loved them | 115 | ok | **supplied** |
| p35 | claim | loved | #the will shows Caesar's love [loved] | 114 |  |  |
| p36 | evaluation | e20 | Antony says that the daggers of the honourable men have stabbed Caesar (L161-162)@Caesar's love for the citizens calls for avenging his death on his killers | 125 | doubtful | **supplied** |
| p37 | claim | avenge2 | #revenge out of gratitude [avenge2] | 123 |  |  |

## Dependencies of each conclusion

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | base | removing alone defeats it | removing a set defeats it (minimal sets) | removing makes its negation hold | a minimal support set (example) | scope searched |
|---|---|---|---|---|---|---|
| the ransoms did not seem ambitious in Caesar〔Caesar〕 | holds (skeptically) | p12, p13 | — | — | p12, p13 | all candidates up to size 2 |
| Caesar's weeping for the poor did not fit ambition〔Caesar〕 | holds (skeptically) | p14, p15 | — | — | p14, p15 | all candidates up to size 2 |
| the refusal of the crown did not seem ambitious in Caesar〔Caesar〕 | holds (skeptically) | p16, p17 | — | — | p16, p17 | all candidates up to size 2 |
| Antony's speech disputes the charge that Caesar was ambitious〔Antony's speech〕 | holds (skeptically) | p19, p20 | — | — | p16, p17, p19, p20 | all candidates up to size 2 |
| Antony's speech praises Caesar〔Antony's speech〕 | holds (skeptically) | p22, p23 | — | — | p22, p23 | all candidates up to size 2 |
| the citizens should avenge Caesar on his killers〔the citizens〕 | holds (skeptically) | p34 (still in some Extensions), p35 (still in some Extensions), p36 (still in some Extensions), p37 (still in some Extensions) | — | — | p34, p35, p36, p37 | all candidates up to size 2 |
| Caesar loved the citizens〔Caesar〕 | holds (skeptically) | p34, p35 | — | — | p34, p35 | all candidates up to size 2 |
| Caesar was ambitious〔Caesar〕 | holds only in some Extensions | p1, p2, p3 | — | p1, p2, p3 | p1, p2, p3 | all candidates up to size 2 |
| ¬Caesar was ambitious〔Caesar〕 | holds only in some Extensions | p16, p17, p24, p25 | — | p16, p17, p24, p25 | p16, p17, p24, p25 | all candidates up to size 2 |
| the killing of Caesar was justified〔Brutus's killing of Caesar〕 | holds only in some Extensions | p1, p2, p3, p4, p5 | — | p1, p2, p3, p4, p5 | p1, p2, p3, p4, p5 | all candidates up to size 2 |
| ¬the killing of Caesar was justified〔Brutus's killing of Caesar〕 | holds only in some Extensions | — | {p16, p30}; {p16, p31}; {p17, p30}; {p17, p31}; {p24, p30}; {p24, p31}; {p25, p30}; {p25, p31}; 8 more sets (all with --full) | — | p30, p31 | all candidates up to size 2 |
| Brutus has offended none of the citizens〔Brutus〕 | holds only in some Extensions | p1, p2, p3, p4, p5, p6, p7 | — | — | p1, p2, p3, p4, p5, p6, p7 | all candidates up to size 2 |
| Caesar was a tyrant〔Caesar〕 | holds only in some Extensions | p1, p2, p3, p8, p9 | — | — | p1, p2, p3, p8, p9 | all candidates up to size 2 |
| Caesar's death was the answer to a grievous fault〔Caesar〕 | holds only in some Extensions | p1, p2, p3, p10, p11 | — | — | p1, p2, p3, p10, p11 | all candidates up to size 2 |
| Caesar has had great wrong〔Caesar〕 | holds only in some Extensions | p16, p17, p24, p25, p26, p27 | — | — | p16, p17, p24, p25, p26, p27 | all candidates up to size 2 |

## Evaluations the AI marked doubtful

- p1 “Antony calls Brutus an honourable man (L91, L96, L103, L108)@Antony's repeated honourable concedes Brutus's honour”: **removing it alone defeats**: “Caesar was ambitious〔Caesar〕”, “the killing of Caesar was justified〔Brutus's killing of Caesar〕”, “Brutus has offended none of the citizens〔Brutus〕”, “Caesar was a tyrant〔Caesar〕”, “Caesar's death was the answer to a grievous fault〔Caesar〕”
- p2 “（Brutus says that he slew Caesar because Caesar was ambitious (L28-29) & Brutus asks the citizens to believe him for his honour (L15-17)）@an honourable man's saying that Caesar was ambitious is good reason to believe that he was”: **removing it alone defeats**: “Caesar was ambitious〔Caesar〕”, “the killing of Caesar was justified〔Brutus's killing of Caesar〕”, “Brutus has offended none of the citizens〔Brutus〕”, “Caesar was a tyrant〔Caesar〕”, “Caesar's death was the answer to a grievous fault〔Caesar〕”
- p4 “Brutus asks whether the citizens would rather have Caesar living and all die slaves than Caesar dead and all live free men (L24-26)@Caesar's ambition would have made the Romans slaves”: **removing it alone defeats**: “the killing of Caesar was justified〔Brutus's killing of Caesar〕”, “Brutus has offended none of the citizens〔Brutus〕”
- p6 “all the citizens answer None, Brutus, none (L37)@Brutus offends only one who would be a bondman, would not be a Roman or would not love his country (L31-36), so the citizens' answer means that he has offended none of them”: **removing it alone defeats**: “Brutus has offended none of the citizens〔Brutus〕”
- p8 “（ambition）@the ambition Brutus charges is tyranny”: **removing it alone defeats**: “Caesar was a tyrant〔Caesar〕”
- p12 “Caesar brought many captives home to Rome and their ransoms filled the general coffers (L97-98)@a man who fills the public coffers with ransoms is not acting for himself”: **removing it alone defeats**: “the ransoms did not seem ambitious in Caesar〔Caesar〕”
- p14 “Caesar wept when the poor cried (L100)@ambition should be made of sterner stuff than weeping for the poor (L101)”: **removing it alone defeats**: “Caesar's weeping for the poor did not fit ambition〔Caesar〕”
- p24 “（crown）@a man who would not take the crown is certainly not ambitious”: **removing it alone defeats**: “¬Caesar was ambitious〔Caesar〕”, “Caesar has had great wrong〔Caesar〕”. member of a set (removing it alone leaves the conclusion, removing a set containing it defeats it): “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕”
- p28 “Antony says that the daggers of the honourable men have stabbed Caesar (L161-162)@whoever stabs a man who has been wronged in this way is a traitor and a murderer”: member of a set (removing it alone leaves the conclusion, removing a set containing it defeats it): “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕”
- p30 “（Antony shows the rents in Caesar's mantle made by the daggers of Cassius, Casca and Brutus (L183-185) & Antony says that Brutus was Caesar's angel and that Caesar loved him dearly (L190-191)）@the stab of the friend Caesar loved most was ingratitude, and it shows the conspirators to be traitors”: member of a set (removing it alone leaves the conclusion, removing a set containing it defeats it): “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕”
- p32 “（traitors | traitors2）@those who are traitors and murderers must not live (L214)”: within the scope searched (see the “scope searched” column), every target conclusion survives its removal; larger sets may still matter
- p36 “Antony says that the daggers of the honourable men have stabbed Caesar (L161-162)@Caesar's love for the citizens calls for avenging his death on his killers”: **removing it alone defeats**: “the citizens should avenge Caesar on his killers〔the citizens〕”

## Shared points of contention ([ai] concern)

| point | premises | conclusions defeated when all are removed | reason (AI) |
|---|---|---|---|
| treason | p28, p30 | “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕” | both routes to the traitors verdict go from an act against Caesar's person (a killing for a false charge; an ingratitude) to treason, and Brutus's answer to both is the same: the act was done for Rome (L23-26). One point of contention, not two. |
| vengeance | p32, p36 | “the citizens should avenge Caesar on his killers〔the citizens〕” | both routes to the crowd's vengeance go from a feeling or a verdict to action by the crowd itself, with no process; Brutus had said the question of Caesar's death "is enrolled in the Capitol" (L39-40). One point of contention, not two. |

## Conclusions that appear when a premise is removed (non-monotonicity)

- removing p1 makes “¬Caesar was ambitious〔Caesar〕” hold (Antony calls Brutus an honourable man (L91, L96, L103, L108)@Antony's repeated honourable concedes Brutus's honour was blocking it)
- removing p1 makes “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕” hold (Antony calls Brutus an honourable man (L91, L96, L103, L108)@Antony's repeated honourable concedes Brutus's honour was blocking it)
- removing p1 makes “Caesar has had great wrong〔Caesar〕” hold (Antony calls Brutus an honourable man (L91, L96, L103, L108)@Antony's repeated honourable concedes Brutus's honour was blocking it)
- removing p2 makes “¬Caesar was ambitious〔Caesar〕” hold (（Brutus says that he slew Caesar because Caesar was ambitious (L28-29) & Brutus asks the citizens to believe him for his honour (L15-17)）@an honourable man's saying that Caesar was ambitious is good reason to believe that he was was blocking it)
- removing p2 makes “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕” hold (（Brutus says that he slew Caesar because Caesar was ambitious (L28-29) & Brutus asks the citizens to believe him for his honour (L15-17)）@an honourable man's saying that Caesar was ambitious is good reason to believe that he was was blocking it)
- removing p2 makes “Caesar has had great wrong〔Caesar〕” hold (（Brutus says that he slew Caesar because Caesar was ambitious (L28-29) & Brutus asks the citizens to believe him for his honour (L15-17)）@an honourable man's saying that Caesar was ambitious is good reason to believe that he was was blocking it)
- removing p3 makes “¬Caesar was ambitious〔Caesar〕” hold (#ambition on Brutus's word^the word of an honourable man [ambition] was blocking it)
- removing p3 makes “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕” hold (#ambition on Brutus's word^the word of an honourable man [ambition] was blocking it)
- removing p3 makes “Caesar has had great wrong〔Caesar〕” hold (#ambition on Brutus's word^the word of an honourable man [ambition] was blocking it)
- removing p4 makes “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕” hold (Brutus asks whether the citizens would rather have Caesar living and all die slaves than Caesar dead and all live free men (L24-26)@Caesar's ambition would have made the Romans slaves was blocking it)
- removing p5 makes “¬the killing of Caesar was justified〔Brutus's killing of Caesar〕” hold (#the killing for Rome^love of Rome [justified] was blocking it)
- removing p16 makes “Caesar was ambitious〔Caesar〕” hold (Antony says that the citizens all saw him offer Caesar a kingly crown three times at the Lupercal and Caesar refuse it three times (L104-106)@a man who refuses a crown does not seem ambitious was blocking it)
- removing p16 makes “Caesar was a tyrant〔Caesar〕” hold (Antony says that the citizens all saw him offer Caesar a kingly crown three times at the Lupercal and Caesar refuse it three times (L104-106)@a man who refuses a crown does not seem ambitious was blocking it)
- removing p16 makes “Caesar's death was the answer to a grievous fault〔Caesar〕” hold (Antony says that the citizens all saw him offer Caesar a kingly crown three times at the Lupercal and Caesar refuse it three times (L104-106)@a man who refuses a crown does not seem ambitious was blocking it)
- removing p17 makes “Caesar was ambitious〔Caesar〕” hold (#the crown [crown] was blocking it)
- removing p17 makes “Caesar was a tyrant〔Caesar〕” hold (#the crown [crown] was blocking it)
- removing p17 makes “Caesar's death was the answer to a grievous fault〔Caesar〕” hold (#the crown [crown] was blocking it)
- removing p24 makes “Caesar was ambitious〔Caesar〕” hold (（crown）@a man who would not take the crown is certainly not ambitious was blocking it)
- removing p24 makes “Caesar was a tyrant〔Caesar〕” hold (（crown）@a man who would not take the crown is certainly not ambitious was blocking it)
- removing p24 makes “Caesar's death was the answer to a grievous fault〔Caesar〕” hold (（crown）@a man who would not take the crown is certainly not ambitious was blocking it)
- removing p25 makes “Caesar was ambitious〔Caesar〕” hold (#the Fourth Citizen's inference [notamb] was blocking it)
- removing p25 makes “Caesar was a tyrant〔Caesar〕” hold (#the Fourth Citizen's inference [notamb] was blocking it)
- removing p25 makes “Caesar's death was the answer to a grievous fault〔Caesar〕” hold (#the Fourth Citizen's inference [notamb] was blocking it)

Note: “removing a set” lists minimal sets whose removal defeats a conclusion that survives any single removal (they appear when independent paths lead to the same conclusion). “A minimal support set” is one example obtained by removing candidates in order as long as the conclusion survives; others may exist. ^basis (names of statutes or principles) is a label, not an independently proved premise, so it is not a candidate.
