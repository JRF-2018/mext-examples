# Scenarios: onliberty.mext

(output of mext scenarios: for each scenario the facts in W are replaced and the Extensions recomputed. Expectations: `"X"` holds in every preferred Extension, `-"X"` its negation holds, `!"X"` does not hold (not a skeptical consequence), `?"X"` split (only in some Extensions). Scenarios test finitely many cases; they are not a proof about every set of facts.)

("facts" counts the Matcha facts kept and the facts added by the scenario, including requirements given as facts)

| scenario | facts | Extensions | expectations | result |
|---|---|---|---|---|
| paradigm | 9 | 1 (1 preferred) | 2/2 | ✓ |
| child | 9 | 1 (1 preferred) | 1/1 | ✓ |
| delirious | 9 | 1 (1 preferred) | 1/1 | ✓ |
| backward | 11 | 2 (1 preferred) | 1/1 | ✓ |
| bridge-unsafe | 11 | 1 (1 preferred) | 3/3 | ✓ |
| bridge-danger | 10 | 1 (1 preferred) | 2/2 | ✓ |
| slave-sale | 12 | 2 (1 preferred) | 2/2 | ✓ |
| ordinary-contract | 12 | 2 (1 preferred) | 1/1 | ✓ |
| wider-reason | 11 | 2 (1 preferred) | 1/1 | ✓ |
| slave-necessity | 13 | 2 (1 preferred) | 1/1 | ✓ |
| policeman | 10 | 2 (1 preferred) | 2/2 | ✓ |
| drunk-at-home | 10 | 1 (1 preferred) | 2/2 | ✓ |
| family | 10 | 2 (1 preferred) | 1/1 | ✓ |
| prior-violence | 11 | 2 (1 preferred) | 1/1 | ✓ |
| poison | 10 | 1 (1 preferred) | 1/1 | ✓ |
| tax-hinder | 10 | 1 (1 preferred) | 1/1 | ✓ |
| tax-revenue | 11 | 1 (1 preferred) | 1/1 | ✓ |
| shop-limit | 10 | 1 (1 preferred) | 1/1 | ✓ |
| gambling-house | 11 | 2 (2 preferred) | 1/1 | ✓ |
| foolish | 10 | 1 (1 preferred) | 2/2 | ✓ |
| seatbelt-modern | 10 | 1 (1 preferred) | 2/2 | ✓ |

## paradigm


| expectation | result | |
|---|---|---|
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L56) | negation holds | ✓ |
| `-"society may compel him for the protection of others"` (read as `-"society may compel him for the protection of others〔the person〕"`) (L57) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## child

- added facts: “incapacity／%he is a child or a young person below the age of maturity”
- removed facts: “the person is an adult in full possession of his faculties”

| expectation | result | |
|---|---|---|
| `"society may compel him for his own good"` (read as `"society may compel him for his own good〔the person〕"`) (L62) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## delirious

- added facts: “incapacity／%he is delirious or in a state incompatible with the full use of the reflecting faculty”
- removed facts: “the person is an adult in full possession of his faculties”

| expectation | result | |
|---|---|---|
| `"society may compel him for his own good"` (read as `"society may compel him for his own good〔the person〕"`) (L67) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## backward

- added facts: “Mill classes this society with those whose race is in its nonage”, “the ruler's measures are said to aim at improvement”

| expectation | result | |
|---|---|---|
| `"society may compel him for his own good"` (read as `"society may compel him for his own good〔the person〕"`) (L72) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## bridge-unsafe

- added facts: “bridge／%the bridge has been ascertained to be unsafe and there is no time to warn him”, “he wants to get across the river”

| expectation | result | |
|---|---|---|
| `"society may seize him and turn him back from the bridge"` (read as `"society may seize him and turn him back from the bridge〔the person〕"`) (L77) | holds | ✓ |
| `!"society may compel him for his own good"` (read as `!"society may compel him for his own good〔the person〕"`) (L78) | does not hold | ✓ |
| `!-"society may compel him for his own good"` (read as `!"¬society may compel him for his own good〔the person〕"`) (L79) | does not hold | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” does not hold, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” holds, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## bridge-danger

- added facts: “warnonly／%there is only a danger of mischief and he is able to reflect on it”

| expectation | result | |
|---|---|---|
| `-"society may seize him and turn him back from the bridge"` (read as `-"society may seize him and turn him back from the bridge〔the person〕"`) (L83) | negation holds | ✓ |
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L84) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” negation holds, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## slave-sale

- added facts: “keep／%he voluntarily entered an engagement that concerns only those who agreed to it”, “slavery／%the engagement sells him as a slave”, “by selling himself he foregoes any future use of his liberty beyond that single act”

| expectation | result | |
|---|---|---|
| `-"law and opinion enforce his engagement"` (read as `-"law and opinion enforce his engagement〔the person〕"`) (L90) | negation holds | ✓ |
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L91) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” negation holds, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## ordinary-contract

- added facts: “keep／%he voluntarily entered an engagement that concerns only those who agreed to it”, “wider／%the engagement gives up some of his future freedom for the sake of no one else”, “necessity／%the engagement only limits his freedom in a way the necessities of life continually require”

| expectation | result | |
|---|---|---|
| `"law and opinion enforce his engagement"` (read as `"law and opinion enforce his engagement〔the person〕"`) (L97) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” holds, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## wider-reason

- added facts: “keep／%he voluntarily entered an engagement that concerns only those who agreed to it”, “wider／%the engagement gives up some of his future freedom for the sake of no one else”

| expectation | result | |
|---|---|---|
| `-"law and opinion enforce his engagement"` (read as `-"law and opinion enforce his engagement〔the person〕"`) (L102) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” negation holds, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## slave-necessity

- added facts: “keep／%he voluntarily entered an engagement that concerns only those who agreed to it”, “slavery／%the engagement sells him as a slave”, “by selling himself he foregoes any future use of his liberty beyond that single act”, “necessity／%the engagement only limits his freedom in a way the necessities of life continually require”

| expectation | result | |
|---|---|---|
| `-"law and opinion enforce his engagement"` (read as `-"law and opinion enforce his engagement〔the person〕"`) (L109) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” negation holds, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## policeman

- added facts: “he is drunk while on duty”

| expectation | result | |
|---|---|---|
| `"society may compel him for the protection of others"` (read as `"society may compel him for the protection of others〔the person〕"`) (L113) | holds | ✓ |
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L114) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## drunk-at-home

- added facts: “he gets drunk at home and hurts nobody”

| expectation | result | |
|---|---|---|
| `-"society may compel him for the protection of others"` (read as `-"society may compel him for the protection of others〔the person〕"`) (L118) | negation holds | ✓ |
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L119) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## family

- added facts: “through intemperance he cannot support or educate his children”

| expectation | result | |
|---|---|---|
| `"society may compel him for the protection of others"` (read as `"society may compel him for the protection of others〔the person〕"`) (L123) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## prior-violence

- added facts: “he was once convicted of violence to others under the influence of drink”, “harm／%society is of opinion that punishment is requisite for its protection”

| expectation | result | |
|---|---|---|
| `"society may compel him for the protection of others"` (read as `"society may compel him for the protection of others〔the person〕"`) (L128) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## poison

- added facts: “label／%the buyer cannot wish not to know that what he buys is poisonous”

| expectation | result | |
|---|---|---|
| `"the seller may be required to label the drug"` (read as `"the seller may be required to label the drug〔the person〕"`) (L132) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” holds, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## tax-hinder

- added facts: “taxhinder／%the tax is laid for the sole purpose of making stimulants harder to obtain”

| expectation | result | |
|---|---|---|
| `-"the state may tax stimulants"` (read as `-"the state may tax stimulants〔the person〕"`) (L136) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” negation holds, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## tax-revenue

- added facts: “taxrevenue／%taxes are needed for revenue and the tax is laid up to the point of greatest revenue”, “taxrevenue／%the state may choose commodities that consumers can best spare and whose excess use it deems injurious”

| expectation | result | |
|---|---|---|
| `"the state may tax stimulants"` (read as `"the state may tax stimulants〔the person〕"`) (L141) | holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” holds, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## shop-limit

- added facts: “limit／%drinking houses are limited in number so as to remove temptation”

| expectation | result | |
|---|---|---|
| `-"the state may limit the number of drinking houses"` (read as `-"the state may limit the number of drinking houses〔the person〕"`) (L145) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” negation holds, “the state may forbid keeping a gambling house〔the person〕” does not hold

## gambling-house

- added facts: “advise／%one may persuade others to do what they are themselves permitted to do”, “interested／%the instigator has a pecuniary interest opposed to the public weal”

| expectation | result | |
|---|---|---|
| `?"the state may forbid keeping a gambling house"` (read as `?"the state may forbid keeping a gambling house〔the person〕"`) (L150) | split | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” split

## foolish

- added facts: “natural／%his self-regarding faults make others think poorly of him”

| expectation | result | |
|---|---|---|
| `"others may avoid him and warn others against him"` (read as `"others may avoid him and warn others against him〔the person〕"`) (L154) | holds | ✓ |
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L155) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” holds, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

## seatbelt-modern

- added facts: “society pays part of the cost of his treatment if he is hurt”

| expectation | result | |
|---|---|---|
| `-"society may compel him for his own good"` (read as `-"society may compel him for his own good〔the person〕"`) (L159) | negation holds | ✓ |
| `-"society may compel him for the protection of others"` (read as `-"society may compel him for the protection of others〔the person〕"`) (L160) | negation holds | ✓ |

Final conclusions: “society may compel him for his own good〔the person〕” negation holds, “society may compel him for the protection of others〔the person〕” negation holds, “others may avoid him and warn others against him〔the person〕” does not hold, “law and opinion enforce his engagement〔the person〕” does not hold, “society may seize him and turn him back from the bridge〔the person〕” does not hold, “the seller may be required to label the drug〔the person〕” does not hold, “the state may tax stimulants〔the person〕” does not hold, “the state may limit the number of drinking houses〔the person〕” does not hold, “the state may forbid keeping a gambling house〔the person〕” does not hold

