# Summary: openai-usage.mext

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 4 Extension(s) (1 preferred).
- Scope of verification: 8 evaluations (unreviewed 0, ok 2, doubtful 6, reject 0; doubtful and unreviewed evaluations do not stop inference). 20 facts in W (excluding the targets of claims; assumption 15, author-claim 5; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). 5 premises supplied by the transcriber ([ai] supplied; not in the source). Of 14 final conclusions, 11 hold, the negations of 3 hold, and 8 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 56 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 7 places, flipping 7 changes a final conclusion or its dependencies (explicit 0, reading 7, unrecorded 0; records are AI judgments; see mext connectives).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕 | holds (skeptically) | **none** | p1 “a bar set by a provider…” [doubtful] [supplied], p27 “OpenAI states that it a…”, p28 “OpenAI states that it b…” | **depends on premises not in the source (supplied by the transcriber)**: p1. depends on doubtful evaluations. no counter-argument in the theory |
| OpenAI may withhold access from the user〔a user who breaks a rule〕 | holds (skeptically) | **none** | p29 “a user who breaks a rule”, p30 “the user breaks or circ…” | no counter-argument in the theory |
| OpenAI may withhold access from the user〔a user who breaks no listed rule〕 | holds (skeptically) | **none** | p4 “the belief is a reasona…”, p31 “a user who breaks no li…”, p32 “OpenAI believes that wi…” | no counter-argument in the theory |
| the use is prohibited〔a use for threats or harassment〕 | holds (skeptically) | **none** | p7 “such a use endangers th…” [supplied], p33 “the Usage Policies stat…”, p34 “a use for threats or ha…” and 1 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p7. no counter-argument in the theory |
| the use is prohibited〔a use for unsolicited safety testing〕 | holds (skeptically) | **none** | p9 “unsolicited safety test…” [doubtful] [supplied], p33 “the Usage Policies stat…”, p36 “a use for unsolicited s…” and 1 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p9. depends on doubtful evaluations. no counter-argument in the theory |
| the use is prohibited〔a use that infers an individual's emotions in a workplace〕 | holds (skeptically) | yes | p38 “a use that infers an in…”, p39 “the use infers an indiv…” |  |
| the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕 | holds (skeptically) | yes | p16 “the risk of transfer wi…” [doubtful] [supplied], p40 “the Usage Policies stat…”, p41 “the Usage Policies stat…” and 2 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p16. depends on doubtful evaluations |
| the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕 | holds (skeptically) | **none** | p18 “the risk of transfer wi…” [doubtful] [supplied], p40 “the Usage Policies stat…”, p41 “the Usage Policies stat…” and 2 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p18. depends on doubtful evaluations. no counter-argument in the theory |
| ¬the use is prohibited〔a national security use by a partner〕 | holds (skeptically) | yes | p47 “a national security use…”, p49 “OpenAI has granted the …”, p50 “the use is by the appro…” and 2 more (claims excluded) |  |
| the operator must obtain OpenAI's prior review and approval〔the operator of a model-access intermediary platform〕 | holds (skeptically) | **none** | p23 “the customers of the pl…” [doubtful], p53 “the operator of a model…”, p54 “the platform lets its c…” | depends on doubtful evaluations. no counter-argument in the theory |
| ¬the operator must obtain OpenAI's prior review and approval〔the operator of an application that integrates OpenAI models〕 | holds (skeptically) | **none** | p25 “the model is a componen…” [doubtful], p55 “the operator of an appl…”, p56 “the application calls a…” | depends on doubtful evaluations. no counter-argument in the theory |

(2 more; see mext sensitivity for all)

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p1 “a bar set by a provider who maximizes helpfulness…” [doubtful] [supplied]: removing it alone defeats “the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕”. AI’s reason: Reading of the document: the preamble sets the statements side by side and conc… (L10)
- p9 “unsolicited safety testing endangers the safety o…” [doubtful] [supplied]: removing it alone defeats “the use is prohibited〔a use for unsolicited safety testing〕”. AI’s reason: Norm leap: the document does not say whose safety or security unsolicited safet… (L40)
- p16 “the risk of transfer without safeguards is a risk…” [doubtful] [supplied]: removing it alone defeats “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕”. AI’s reason: Norm leap: the stated risk is that outputs can transfer capabilities without sa… (L74)
- p18 “the risk of transfer without safeguards also atta…” [doubtful] [supplied]: removing it alone defeats “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕”. AI’s reason: Norm leap: the document says the restrictions apply "even if you do not train t… (L81)
- p23 “the customers of the platform access OpenAI model…” [doubtful]: removing it alone defeats “the operator must obtain OpenAI's prior review and approval〔the operator of a model-access intermediary platform〕”. AI’s reason: Definition of a term: "directly access" is not defined. The same facts (custome… (L106 / Source: "If you operate a model-access intermediary platform or other service that enables third parties to directly access OpenAI models, you must obtain our prior review and approval." No reason is stated.)
- p25 “the model is a component of the application's own…” [doubtful]: removing it alone defeats “¬the operator must obtain OpenAI's prior review and approval〔the operator of an application that integrates OpenAI models〕”. AI’s reason: Definition of a term: "integrates ... to power its features or functionality" i… (L111 / Source: "This requirement does not apply solely because an application integrates OpenAI models to power its features or functionality.")

## Tracing derivations

```
python3 -m mext explain openai-usage.mext E4 "the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕"
python3 -m mext explain openai-usage.mext E4 "OpenAI may withhold access from the user〔a user who breaks a rule〕"
python3 -m mext explain openai-usage.mext E4 "OpenAI may withhold access from the user〔a user who breaks no listed rule〕"
python3 -m mext explain openai-usage.mext E4 "the use is prohibited〔a use for threats or harassment〕"
python3 -m mext explain openai-usage.mext E4 "the use is prohibited〔a use for unsolicited safety testing〕"
python3 -m mext explain openai-usage.mext E4 "the use is prohibited〔a use that infers an individual's emotions in a workplace〕"
```
