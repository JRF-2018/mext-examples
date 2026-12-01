# Sensitivity to connectives: openai-usage.mext

(output of mext connectives: each AND / OR joining two or more items is flipped in turn and the theory recomputed, showing where skeptical consequences (conclusions, claims) change. Whether a connective is explicit in the source is an AI judgment recorded by [ai] connective)

Of 7 places, flipping 7 changes a consequence or the dependencies of a final conclusion (premises whose removal alone defeats it) (explicit in the source 0, reading 7, unrecorded 0). If a connective that is not explicit decides a conclusion, check against the source that it was not chosen backwards from the conclusion.

| place | belongs to | connective | flipping defeats | flipping makes hold | final conclusions whose dependencies change (number of single decisive premises: now → flipped) | AI record |
|---|---|---|---|---|---|---|
| L8 | claim “bar” | AND (2 items) | — | — | “the Usage Policies set a reasonable bar for acceptable use〔the Usage Policies〕” 4 → 1 | reading |
| L31 | claim “threats” | AND (2 items) | — | — | “the use is prohibited〔a use for threats or harassment〕” 6 → 2 | reading |
| L38 | claim “testing” | AND (2 items) | — | — | “the use is prohibited〔a use for unsolicited safety testing〕” 6 → 2 | reading |
| L60 | claim “transfer” | AND (2 items) | — | — | “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕” 8 → 5, “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” 8 → 5 | reading |
| L72 | claim “training” | AND (2 items) | — | — | “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that uses OpenAI outputs to train a model〕” 8 → 2 | reading |
| L79 | claim “supplier” | AND (2 items) | — | — | “the party must not use OpenAI models or their outputs to generate, prepare, select, or supply training material or signals for the model〔a party that supplies OpenAI outputs for another party's model〕” 8 → 2 | reading |
| L96 | claim “nsapproved” | AND (4 items) | — | — | “¬the use is prohibited〔a national security use by a partner〕” 6 → 2 | reading |

A flip that reduces dependencies (AND → OR) makes a conclusion more robust; one that increases them (OR → AND) makes it more fragile. Check especially when the current connective is the one that makes the conclusion most robust and is not explicit in the source.
