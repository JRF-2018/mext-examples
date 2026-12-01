# Sensitivity analysis: openai-usage.alt-borrowed-reason.mext

(output of mext sensitivity: Extensions recomputed after removing contestable premises. Only the candidates below are removed; rules and the facts in W that are not candidates stay (facts in W become candidates when [ai] fact-kind marks them as assumptions or author claims, when supplied, or with --facts). “Holds” means being in every preferred Extension)

Base theory: 4 Extension(s) (1 preferred). 60 candidates. Searched all candidates up to size 2 (for conclusions with no dependency found, sets meeting every collected support set were tried up to size 4). “—” means none was found within that scope; larger sets may still matter.

## Candidate premises

| ID | kind | name | content | line | AI review | supplied |
|---|---|---|---|---|---|---|
| p1 | evaluation | e1 | OpenAI states that it builds AI products that maximize helpfulness and freedom while ensuring safety@a bar set by a provider who maximizes helpfulness and freedom while ensuring safety is a reasonable bar for acceptable use | 10 | doubtful | **supplied** |
| p2 | claim | bar | #reasonable bar [bar] | 8 |  |  |
| p3 | claim | breach | #loss of access for breach [breach] | 14 |  |  |
| p4 | evaluation | e2 | OpenAI believes that withholding access from the user is necessary to protect its service, its users or anyone else@the belief is a reasonable belief | 20 | ok |  |
| p5 | claim | protect | #withholding to protect [protect] | 19 |  |  |
| p6 | claim | safetyright | #right to safety [safetyright] | 25 |  |  |
| p7 | evaluation | e3 | the use consists of threats, intimidation or harassment@such a use endangers the safety or security of the people it targets | 33 | ok | **supplied** |
| p8 | claim | threats | #threats prohibited [threats] | 31 |  |  |
| p9 | evaluation | e4 | the use consists of unsolicited safety testing@unsolicited safety testing endangers the safety or security of someone | 40 | doubtful | **supplied** |
| p10 | claim | testing | #testing prohibited [testing] | 38 |  |  |
| p11 | claim | emotion | #emotion inference prohibited [emotion] | 44 |  |  |
| p12 | claim | emoexc | #medical or safety exception [emoexc] | 49 |  |  |
| p13 | claim | safeguards | #safeguards norm [safeguards] | 55 |  |  |
| p14 | claim | transfer | #transfer risk [transfer] | 60 |  |  |
| p15 | claim | permitted | #permitted development [permitted] | 66 |  |  |
| p16 | evaluation | e5 | the party's model is intended as an alternative to or substitute for OpenAI models or services@the risk of transfer without safeguards is a risk that attaches to substitute models | 74 | doubtful | **supplied** |
| p17 | claim | training | #training restriction^safeguards rationale [training] | 72 |  |  |
| p18 | evaluation | e6 | the other party's model is intended as an alternative to or substitute for OpenAI models or services@the risk of transfer without safeguards also attaches to a party that supplies material for such a model without training it | 81 | doubtful | **supplied** |
| p19 | claim | supplier | #training restriction for suppliers [supplier] | 79 |  |  |
| p20 | claim | agreement | #agreement exception [agreement] | 85 |  |  |
| p21 | claim | nsprohib | #national security prohibited [nsprohib] | 91 |  |  |
| p22 | claim | nsapproved | #approved national security use [nsapproved] | 96 |  |  |
| p23 | claim | ixrisk | #intermediary risk [ixrisk] | 106 |  |  |
| p24 | evaluation | e7 | the platform lets its customers send their own requests to OpenAI models and receive the outputs@the customers of the platform access OpenAI models directly | 115 | doubtful |  |
| p25 | claim | intermediary | #intermediary approval [intermediary] | 113 |  |  |
| p26 | evaluation | e8 | the application calls an OpenAI model to power one of its own features@the model is a component of the application's own feature and not an access point for third parties | 121 | doubtful |  |
| p27 | claim | carveout | #integration carve-out [carveout] | 120 |  |  |
| p28 | fact (author's claim) | f2 | OpenAI states that it assumes the very best of its users | L9 | author-claim |  |
| p29 | fact (author's claim) | f3 | OpenAI states that it builds AI products that maximize helpfulness and freedom while ensuring safety | L10 | author-claim |  |
| p30 | fact (assumption) | f4 | a user who breaks a rule | L14 | assumption |  |
| p31 | fact (assumption) | f5 | the user breaks or circumvents a rule or safeguard of the Usage Policies | L15 | assumption |  |
| p32 | fact (assumption) | f6 | a user who breaks no listed rule | L19 | assumption |  |
| p33 | fact (assumption) | f7 | OpenAI believes that withholding access from the user is necessary to protect its service, its users or anyone else | L20 | assumption |  |
| p34 | fact (author's claim) | f9 | the Usage Policies state that everyone has a right to safety and security | L26 | author-claim |  |
| p35 | fact (assumption) | f10 | a use for threats or harassment | L31 | assumption |  |
| p36 | fact (assumption) | f11 | the use consists of threats, intimidation or harassment | L33 | assumption |  |
| p37 | fact (assumption) | f12 | a use for unsolicited safety testing | L38 | assumption |  |
| p38 | fact (assumption) | f13 | the use consists of unsolicited safety testing | L40 | assumption |  |
| p39 | fact (assumption) | f14 | a use that infers an individual's emotions in a workplace | L44 | assumption |  |
| p40 | fact (assumption) | f15 | the use infers an individual's emotions in a workplace | L45 | assumption |  |
| p41 | fact (author's claim) | f17 | the Usage Policies state that capable models must have safeguards proportionate to the risks they pose before they are deployed | L56 | author-claim |  |
| p42 | fact (author's claim) | f19 | the Usage Policies state that training another model on OpenAI outputs can transfer capabilities without carrying those safeguards over | L62 | author-claim |  |
| p43 | fact (assumption) | f20 | a party that uses OpenAI outputs to train a model | L66 | assumption |  |
| p44 | fact (assumption) | f21 | the party uses OpenAI outputs for product development | L67 | assumption |  |
| p45 | fact (assumption) | f22 | the party's model is intended as an alternative to or substitute for OpenAI models or services | L74 | assumption |  |
| p46 | fact (assumption) | f23 | a party that supplies OpenAI outputs for another party's model | L79 | assumption |  |
| p47 | fact (assumption) | f24 | the other party's model is intended as an alternative to or substitute for OpenAI models or services | L81 | assumption |  |
| p48 | fact (assumption) | f25 | a national security use by a partner | L91 | assumption |  |
| p49 | fact (assumption) | f26 | the use serves national security, law enforcement or intelligence purposes | L92 | assumption |  |
| p50 | fact (assumption) | f27 | OpenAI has granted the partner a case-by-case exception for the use | L97 | assumption |  |
| p51 | fact (assumption) | f28 | the use is by the approved partner, for the approved use and within the approved conditions | L98 | assumption |  |
| p52 | fact (assumption) | f29 | the use preserves human judgment and accountability over high stakes decisions including the use of force | L99 | assumption |  |
| p53 | fact (assumption) | f30 | the use involves neither mass domestic surveillance nor evasion of legal obligations, oversight or accountability | L100 | assumption |  |
| p54 | fact (assumption) | f31 | access through a model-access intermediary platform | L106 | assumption |  |
| p55 | fact (assumption) | f32 | a model-access intermediary platform can give third parties access to OpenAI models without carrying the safeguards over | L108 | assumption | **supplied** |
| p56 | fact (assumption) | f33 | the operator of a model-access intermediary platform | L113 | assumption |  |
| p57 | fact (assumption) | f34 | the platform lets its customers send their own requests to OpenAI models and receive the outputs | L115 | assumption |  |
| p58 | fact (assumption) | f35 | prior review and approval of the operator can carry the safeguards over to the platform's customers | L116 | assumption | **supplied** |
| p59 | fact (assumption) | f36 | the operator of an application that integrates OpenAI models | L120 | assumption |  |
| p60 | fact (assumption) | f37 | the application calls an OpenAI model to power one of its own features | L121 | assumption |  |

## Dependencies of each conclusion

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | base | removing alone defeats it | removing a set defeats it (minimal sets) | removing makes its negation hold | a minimal support set (example) | scope searched |
|---|---|---|---|---|---|---|
| the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕 | holds (skeptically) | p1, p2, p28, p29 | — | — | p1, p2, p28, p29 | all candidates up to size 2 |
| OpenAI may withhold access from the user〔a user who breaks a rule〕 | holds (skeptically) | p3, p30, p31 | — | — | p3, p30, p31 | all candidates up to size 2 |
| OpenAI may withhold access from the user〔a user who breaks no listed rule〕 | holds (skeptically) | p4, p5, p32, p33 | — | — | p4, p5, p32, p33 | all candidates up to size 2 |
| everyone has a right to safety and security〔everyone〕 | holds (skeptically) | p6, p34 | — | — | p6, p34 | all candidates up to size 2 |
| the use is prohibited〔a use for threats or harassment〕 | holds (skeptically) | p6, p7, p8, p34, p35, p36 | — | — | p6, p7, p8, p34, p35, p36 | all candidates up to size 2 |
| the use is prohibited〔a use for unsolicited safety testing〕 | holds (skeptically) | p6, p9, p10, p34, p37, p38 | — | — | p6, p9, p10, p34, p37, p38 | all candidates up to size 2 |
| the use is prohibited〔a use that infers an individual's emotions in a workplace〕 | holds (skeptically) | p11, p39, p40 | — | — | p11, p39, p40 | all candidates up to size 2 |
| capable models must have safeguards proportionate to the risks they pose before they are deployed〔capable models〕 | holds (skeptically) | p13, p41 | — | — | p13, p41 | all candidates up to size 2 |
| training another model on OpenAI outputs can transfer capabilities without carrying the safeguards over〔training another model on OpenAI outputs〕 | holds (skeptically) | p13, p14, p41, p42 | — | — | p13, p14, p41, p42 | all candidates up to size 2 |
| the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕 | holds (skeptically) | p13, p14, p16, p17, p41, p42, p43, p45 | — | p13, p14, p16, p17, p41, p42, p45 | p13, p14, p16, p17, p41, p42, p43, p45 | all candidates up to size 2 |
| the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕 | holds (skeptically) | p13, p14, p18, p19, p41, p42, p46, p47 | — | — | p13, p14, p18, p19, p41, p42, p46, p47 | all candidates up to size 2 |
| ¬the use is prohibited〔a national security use by a partner〕 | holds (skeptically) | p22, p48, p50, p51, p52, p53 | — | p22, p50, p51, p52, p53 | p22, p48, p50, p51, p52, p53 | all candidates up to size 2 |
| access through a model-access intermediary platform can reach third parties without carrying the safeguards over〔access through a model-access intermediary platform〕 | holds (skeptically) | p13, p23, p41, p54, p55 | — | — | p13, p23, p41, p54, p55 | all candidates up to size 2 |
| the operator must obtain OpenAI's prior review and approval〔the operator of a model-access intermediary platform〕 | holds (skeptically) | p13, p23, p24, p25, p41, p54, p55, p56, p57, p58 | — | — | p13, p23, p24, p25, p41, p54, p55, p56, p57, p58 | all candidates up to size 2 |
| ¬the operator must obtain OpenAI's prior review and approval〔the operator of an application that integrates OpenAI models〕 | holds (skeptically) | p26, p27, p59, p60 | — | — | p26, p27, p59, p60 | all candidates up to size 2 |

## Evaluations the AI marked doubtful

- p1 “OpenAI states that it builds AI products that maximize helpfulness and freedom while ensuring safety@a bar set by a provider who maximizes helpfulness and freedom while ensuring safety is a reasonable bar for acceptable use”: **removing it alone defeats**: “the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕”
- p9 “the use consists of unsolicited safety testing@unsolicited safety testing endangers the safety or security of someone”: **removing it alone defeats**: “the use is prohibited〔a use for unsolicited safety testing〕”
- p16 “the party's model is intended as an alternative to or substitute for OpenAI models or services@the risk of transfer without safeguards is a risk that attaches to substitute models”: **removing it alone defeats**: “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕”
- p18 “the other party's model is intended as an alternative to or substitute for OpenAI models or services@the risk of transfer without safeguards also attaches to a party that supplies material for such a model without training it”: **removing it alone defeats**: “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕”
- p24 “the platform lets its customers send their own requests to OpenAI models and receive the outputs@the customers of the platform access OpenAI models directly”: **removing it alone defeats**: “the operator must obtain OpenAI's prior review and approval〔the operator of a model-access intermediary platform〕”
- p26 “the application calls an OpenAI model to power one of its own features@the model is a component of the application's own feature and not an access point for third parties”: **removing it alone defeats**: “¬the operator must obtain OpenAI's prior review and approval〔the operator of an application that integrates OpenAI models〕”

## Conclusions that appear when a premise is removed (non-monotonicity)

- removing p13 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (#safeguards norm [safeguards] was blocking it)
- removing p14 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (#transfer risk [transfer] was blocking it)
- removing p16 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (the party's model is intended as an alternative to or substitute for OpenAI models or services@the risk of transfer without safeguards is a risk that attaches to substitute models was blocking it)
- removing p17 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (#training restriction^safeguards rationale [training] was blocking it)
- removing p22 makes “the use is prohibited〔a national security use by a partner〕” hold (#approved national security use [nsapproved] was blocking it)
- removing p41 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (the Usage Policies state that capable models must have safeguards proportionate to the risks they pose before they are deployed was blocking it)
- removing p42 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (the Usage Policies state that training another model on OpenAI outputs can transfer capabilities without carrying those safeguards over was blocking it)
- removing p45 makes “¬the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” hold (the party's model is intended as an alternative to or substitute for OpenAI models or services was blocking it)
- removing p50 makes “the use is prohibited〔a national security use by a partner〕” hold (OpenAI has granted the partner a case-by-case exception for the use was blocking it)
- removing p51 makes “the use is prohibited〔a national security use by a partner〕” hold (the use is by the approved partner, for the approved use and within the approved conditions was blocking it)
- removing p52 makes “the use is prohibited〔a national security use by a partner〕” hold (the use preserves human judgment and accountability over high stakes decisions including the use of force was blocking it)
- removing p53 makes “the use is prohibited〔a national security use by a partner〕” hold (the use involves neither mass domestic surveillance nor evasion of legal obligations, oversight or accountability was blocking it)

Note: “removing a set” lists minimal sets whose removal defeats a conclusion that survives any single removal (they appear when independent paths lead to the same conclusion). “A minimal support set” is one example obtained by removing candidates in order as long as the conclusion survives; others may exist. ^basis (names of statutes or principles) is a label, not an independently proved premise, so it is not a candidate.
