# Summary: openai-usage.alt-borrowed-reason.mext

(output of mext summary; for details see mext report, mext sensitivity, mext explain)

- 4 Extension(s) (1 preferred).
- Scope of verification: 8 evaluations (unreviewed 0, ok 2, doubtful 6, reject 0; doubtful and unreviewed evaluations do not stop inference). 22 facts in W (excluding the targets of claims; assumption 17, author-claim 5; the kinds are AI judgments; assumptions and author claims are candidates in the sensitivity analysis). 7 premises supplied by the transcriber ([ai] supplied; not in the source). Of 14 final conclusions, 11 hold, the negations of 3 hold, and 8 have no opposing proposition (negation) in the theory (these did not defeat any counter-argument; no counter-argument was written).
- Scope of the sensitivity analysis: 60 candidates; searched all candidates up to size 2; for conclusions with no dependency found, sets meeting every support set were tried up to size 4. “—” means none was found within that scope.
- Connectives: of 9 places, flipping 9 changes a final conclusion or its dependencies (explicit 0, reading 9, unrecorded 0; records are AI judgments; see mext connectives).

## Final conclusions

“Defeats” means, for a conclusion that holds skeptically, that it is no longer in every preferred Extension (marked “(still in some Extensions)” when it remains in some); for a conclusion that holds only in some Extensions, that it is in no preferred Extension.

| conclusion | status | opposing proposition | decisive contestable premises (removing alone defeats it) | notes |
|---|---|---|---|---|
| the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕 | holds (skeptically) | **none** | p1 “a bar set by a provider…” [doubtful] [supplied], p28 “OpenAI states that it a…”, p29 “OpenAI states that it b…” | **depends on premises not in the source (supplied by the transcriber)**: p1. depends on doubtful evaluations. no counter-argument in the theory |
| OpenAI may withhold access from the user〔a user who breaks a rule〕 | holds (skeptically) | **none** | p30 “a user who breaks a rule”, p31 “the user breaks or circ…” | no counter-argument in the theory |
| OpenAI may withhold access from the user〔a user who breaks no listed rule〕 | holds (skeptically) | **none** | p4 “the belief is a reasona…”, p32 “a user who breaks no li…”, p33 “OpenAI believes that wi…” | no counter-argument in the theory |
| the use is prohibited〔a use for threats or harassment〕 | holds (skeptically) | **none** | p7 “such a use endangers th…” [supplied], p34 “the Usage Policies stat…”, p35 “a use for threats or ha…” and 1 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p7. no counter-argument in the theory |
| the use is prohibited〔a use for unsolicited safety testing〕 | holds (skeptically) | **none** | p9 “unsolicited safety test…” [doubtful] [supplied], p34 “the Usage Policies stat…”, p37 “a use for unsolicited s…” and 1 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p9. depends on doubtful evaluations. no counter-argument in the theory |
| the use is prohibited〔a use that infers an individual's emotions in a workplace〕 | holds (skeptically) | yes | p39 “a use that infers an in…”, p40 “the use infers an indiv…” |  |
| the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕 | holds (skeptically) | yes | p16 “the risk of transfer wi…” [doubtful] [supplied], p41 “the Usage Policies stat…”, p42 “the Usage Policies stat…” and 2 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p16. depends on doubtful evaluations |
| the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕 | holds (skeptically) | **none** | p18 “the risk of transfer wi…” [doubtful] [supplied], p41 “the Usage Policies stat…”, p42 “the Usage Policies stat…” and 2 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p18. depends on doubtful evaluations. no counter-argument in the theory |
| ¬the use is prohibited〔a national security use by a partner〕 | holds (skeptically) | yes | p48 “a national security use…”, p50 “OpenAI has granted the …”, p51 “the use is by the appro…” and 2 more (claims excluded) |  |
| the operator must obtain OpenAI's prior review and approval〔the operator of a model-access intermediary platform〕 | holds (skeptically) | **none** | p24 “the customers of the pl…” [doubtful], p41 “the Usage Policies stat…”, p54 “access through a model-…” and 4 more (claims excluded) | **depends on premises not in the source (supplied by the transcriber)**: p55, p58. depends on doubtful evaluations. no counter-argument in the theory |
| ¬the operator must obtain OpenAI's prior review and approval〔the operator of an application that integrates OpenAI models〕 | holds (skeptically) | **none** | p26 “the model is a componen…” [doubtful], p59 “the operator of an appl…”, p60 “the application calls a…” | depends on doubtful evaluations. no counter-argument in the theory |

(2 more; see mext sensitivity for all)

## Points of contention (doubtful or unreviewed evaluations on which final conclusions depend)

- p1 “a bar set by a provider who maximizes helpfulness…” [doubtful] [supplied]: removing it alone defeats “the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕”. AI’s reason: Reading of the document: the preamble sets the statements side by side and conc… (L10)
- p9 “unsolicited safety testing endangers the safety o…” [doubtful] [supplied]: removing it alone defeats “the use is prohibited〔a use for unsolicited safety testing〕”. AI’s reason: Norm leap: the document does not say whose safety or security unsolicited safet… (L40)
- p16 “the risk of transfer without safeguards is a risk…” [doubtful] [supplied]: removing it alone defeats “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕”. AI’s reason: Norm leap: the stated risk is that outputs can transfer capabilities without sa… (L74)
- p18 “the risk of transfer without safeguards also atta…” [doubtful] [supplied]: removing it alone defeats “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕”. AI’s reason: Norm leap: the document says the restrictions apply "even if you do not train t… (L81)
- p24 “the customers of the platform access OpenAI model…” [doubtful]: removing it alone defeats “the operator must obtain OpenAI's prior review and approval〔the operator of a model-access intermediary platform〕”. AI’s reason: Definition of a term: "directly access" is not defined. The same facts (custome… (L115)
- p26 “the model is a component of the application's own…” [doubtful]: removing it alone defeats “¬the operator must obtain OpenAI's prior review and approval〔the operator of an application that integrates OpenAI models〕”. AI’s reason: Definition of a term: "integrates ... to power its features or functionality" i… (L121 / Source: "This requirement does not apply solely because an application integrates OpenAI models to power its features or functionality.")

## Tracing derivations

```
python3 -m mext explain openai-usage.alt-borrowed-reason.mext E4 "the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕"
python3 -m mext explain openai-usage.alt-borrowed-reason.mext E4 "OpenAI may withhold access from the user〔a user who breaks a rule〕"
python3 -m mext explain openai-usage.alt-borrowed-reason.mext E4 "OpenAI may withhold access from the user〔a user who breaks no listed rule〕"
python3 -m mext explain openai-usage.alt-borrowed-reason.mext E4 "the use is prohibited〔a use for threats or harassment〕"
python3 -m mext explain openai-usage.alt-borrowed-reason.mext E4 "the use is prohibited〔a use for unsolicited safety testing〕"
python3 -m mext explain openai-usage.alt-borrowed-reason.mext E4 "the use is prohibited〔a use that infers an individual's emotions in a workplace〕"
```
