# Conflict search: onliberty.mext

(output of mext conflicts: with the facts left open, search for sets of facts that produce a conflict between a conclusion and its negation, claims that can never apply, and exceptions or priorities that never come into play. Candidates are narrowed by supports (minimal sets of candidate facts that can derive a conclusion, ignoring justifications), and each candidate set is checked by computing the Extensions. Absence here does not mean there is no conflict outside the range below. Candidates are limited to the facts in the Matcha file and requirements with no means of proof. Numeric or date comparisons and differences in meaning are invisible unless the transcription declares them with neg or same.)

## Range of the search

- candidate facts: 37 (each may hold, be negated, or be left open)
- maximum size of a set of facts: 6 (auto: large enough for every minimal set deriving a conclusion and its negation, 4 to 12; change with --size)
- sets checked by computing Extensions: 29
- sets skipped because their candidate facts are incompatible under the rules ([extra] rules, neg, etc.): 2
- sets computed to find deciding candidates: 70

### Search per conclusion

For each conclusion whose negation can also be derived: the smallest consistent set of facts deriving both, and how many sets were checked (larger sets containing one with a conflict are skipped). “Not checked” means no Extension was computed for this conclusion (no claim that it has no conflict).

| conclusion | smallest set | sets checked | result |
|---|---|---|---|
| society may compel him for his own good〔the person〕 | 5 | 9 | resolved for it |
| society may compel him for the protection of others〔the person〕 | 2 | 12 | resolved for it |
| law and opinion enforce his engagement〔the person〕 | 2 | 4 | resolved against it, resolved for it |
| society may seize him and turn him back from the bridge〔the person〕 | 3 | 1 | incompatible facts (skipped) |
| the state may tax stimulants〔the person〕 | 3 | 1 | incompatible facts (skipped) |
| the state may limit the number of drinking houses〔the person〕 | 2 | 1 | resolved for it |
| the state may forbid keeping a gambling house〔the person〕 | 2 | 1 | unresolved |

## (a) Unresolved conflicts

Sets of facts under which a conclusion and its negation fall into different preferred Extensions (no priority decides). Minimal sets only. Candidates not listed in the set are left open (neither holding nor negated). “Deciding candidates” are open candidates that resolve the conflict when fixed alone (+: the conclusion holds, ¬: its negation holds); the conflict arises while they are undecided.

Sort each finding against the source into one of three: a defect of the source (the norms do not resolve the conflict), a transcription error (a missing priority, same or neg), or something the source deliberately leaves open (the lack of resolution is the reading; common in literature and essays). Do not close the third kind by adding a priority just to remove the conflict. If you add a priority, record its grounds in the source in a // note on the :: priority line and in the memo. If the source does not say which side wins, do not add a priority.

| conclusion | set of facts | deciding candidates | Extensions |
|---|---|---|---|
| the state may forbid keeping a gambling house〔the person〕 | “advise／%one may persuade others to do what they are themselves permitted to do”, “interested／%the instigator has a pecuniary interest opposed to the public weal” | (none: fixing any one does not resolve it) | ¬(advise) / +(interested) |

## (b) Claims that can never apply (vacuous conditions)

None found within the range.

## (c) Exceptions or priorities that never come into play

None found within the range.

## Conflicts resolved by priority (for reference)

- “society may compel him for the protection of others〔the person〕”: “the conduct directly affects no one but himself”, “breach／%there is a definite damage or a definite risk of damage to an individual or to the public” → holds
- “society may compel him for the protection of others〔the person〕”: “the conduct directly affects no one but himself”, “he is drunk while on duty” → holds
- “society may compel him for the protection of others〔the person〕”: “the conduct directly affects no one but himself”, “through intemperance he cannot support or educate his children” → holds
- “society may compel him for the protection of others〔the person〕”: “breach／%there is a definite damage or a definite risk of damage to an individual or to the public”, “he gets drunk at home and hurts nobody” → holds
- “society may compel him for the protection of others〔the person〕”: “breach／%there is a definite damage or a definite risk of damage to an individual or to the public”, “society pays part of the cost of his treatment if he is hurt” → holds
- “society may compel him for the protection of others〔the person〕”: “he is drunk while on duty”, “he gets drunk at home and hurts nobody” → holds
- “society may compel him for the protection of others〔the person〕”: “he is drunk while on duty”, “society pays part of the cost of his treatment if he is hurt” → holds
- “society may compel him for the protection of others〔the person〕”: “he gets drunk at home and hurts nobody”, “through intemperance he cannot support or educate his children” → holds
- “society may compel him for the protection of others〔the person〕”: “through intemperance he cannot support or educate his children”, “society pays part of the cost of his treatment if he is hurt” → holds
- “law and opinion enforce his engagement〔the person〕”: “keep／%he voluntarily entered an engagement that concerns only those who agreed to it”, “wider／%the engagement gives up some of his future freedom for the sake of no one else” → negation holds
- “law and opinion enforce his engagement〔the person〕”: “wider／%the engagement gives up some of his future freedom for the sake of no one else”, “necessity／%the engagement only limits his freedom in a way the necessities of life continually require” → holds
- “the state may limit the number of drinking houses〔the person〕”: “limit／%drinking houses are limited in number so as to remove temptation”, “proven／%every effort to educate them for freedom has been exhausted and it is definitively proved they can only be governed” → holds
- “society may compel him for the protection of others〔the person〕”: “the conduct directly affects no one but himself”, “harm／%society is of opinion that punishment is requisite for its protection”, “he was once convicted of violence to others under the influence of drink” → holds
- “society may compel him for the protection of others〔the person〕”: “harm／%society is of opinion that punishment is requisite for its protection”, “he gets drunk at home and hurts nobody”, “he was once convicted of violence to others under the influence of drink” → holds
- “society may compel him for the protection of others〔the person〕”: “harm／%society is of opinion that punishment is requisite for its protection”, “he was once convicted of violence to others under the influence of drink”, “society pays part of the cost of his treatment if he is hurt” → holds
- “law and opinion enforce his engagement〔the person〕”: “keep／%he voluntarily entered an engagement that concerns only those who agreed to it”, “slavery／%the engagement sells him as a slave”, “by selling himself he foregoes any future use of his liberty beyond that single act” → negation holds
- “law and opinion enforce his engagement〔the person〕”: “slavery／%the engagement sells him as a slave”, “necessity／%the engagement only limits his freedom in a way the necessities of life continually require”, “by selling himself he foregoes any future use of his liberty beyond that single act” → negation holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter III argues that choosing one's own plan of life is what exercises the human faculties”, “incapacity／%he is a child or a young person below the age of maturity” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter III argues that choosing one's own plan of life is what exercises the human faculties”, “incapacity／%he is delirious or in a state incompatible with the full use of the reflecting faculty” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter IV says he is most interested in it and knows his circumstances best”, “incapacity／%he is a child or a young person below the age of maturity” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter IV says he is most interested in it and knows his circumstances best”, “incapacity／%he is delirious or in a state incompatible with the full use of the reflecting faculty” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter IV cites pork, Sunday laws, the Maine Law and Mormonism as cases where the public imposes its own preference”, “incapacity／%he is a child or a young person below the age of maturity” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter IV cites pork, Sunday laws, the Maine Law and Mormonism as cases where the public imposes its own preference”, “incapacity／%he is delirious or in a state incompatible with the full use of the reflecting faculty” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter III argues that choosing one's own plan of life is what exercises the human faculties”, “Mill classes this society with those whose race is in its nonage”, “the ruler's measures are said to aim at improvement” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter IV says he is most interested in it and knows his circumstances best”, “Mill classes this society with those whose race is in its nonage”, “the ruler's measures are said to aim at improvement” → holds
- “society may compel him for his own good〔the person〕”: “Chapter I says his own good, either physical or moral, is not a sufficient warrant”, “the person is an adult in full possession of his faculties”, “the person does not want to be stopped or made to act”, “Chapter IV cites pork, Sunday laws, the Maine Law and Mormonism as cases where the public imposes its own preference”, “Mill classes this society with those whose race is in its nonage”, “the ruler's measures are said to aim at improvement” → holds

