# matcha analysis: onliberty (working memo)

## 1. Summary of the argument, and what was transcribed

Mill states one principle: compulsion over a member of a civilised community against his will is warranted only to prevent harm to others; his own good is not a sufficient warrant. He argues for it from individuality (III) and from the person's knowledge of his own good and the public's tendency to interfere wrongly (IV), limits it (I), separates self-regarding conduct from conduct that concerns others (IV), and tries the two maxims on cases (V). The ledger onliberty.outline.md says which parts are expanded.

Files: onliberty.core.matcha, onliberty.ch1.matcha, onliberty.ch4.matcha, onliberty.ch5.matcha; onliberty.placeholders.matcha (the three "not expanded" claims used only by the skeleton); onliberty.alt-owngood.matcha (alternative reading).

## 2. Correspondence (source to file)

Every claim carries a `// Source:` comment with a quotation and chapter. Main points:

| source | claim (label) |
|---|---|
| I "His own good, either physical or moral, is not a sufficient warrant." | principle |
| III choosing one's plan of life | individual |
| IV "He is the person most interested in his own well-being" | judge |
| IV the odds that public interference is wrong | odds |
| V first and second maxims | self, harm |
| I and V children, delirium, backward states | incapacity, backward |
| IV duty broken, definite damage; constructive injury; natural consequences; two objections | breach, constructive, natural, example, unfit |
| V engagements, slavery, wider application, necessities | keep, slavery, wider, necessity |
| V bridge, mere danger, poisons, drink taxes, drinking houses, gambling houses | bridge, warnonly, label, taxhinder, taxrevenue, limit, proven, advise, interested |

## 3. Judgments made in transcription

- The principle is one claim with the conclusion "society may compel him for his own good" negated. Maturity of faculties and compulsion "against his will" are requirements of it (I). A separate conclusion, "society may compel him for the protection of others", carries the harm maxim, so that punishing a drunk policeman is not read as compulsion for his own good.
- The bridge is written as removing the principle (`!>`) without concluding either that compulsion for own good is allowed or forbidden, following Mill's "without any real infringement of his liberty". The other reading is in the alternative files.
- The reasons of III and IV are joined to the principle as "any one of these" (a reading).
- The two replies of IV to objections are written as rejected claims (`!#`), with the reply as the reason for rejection.

Connectives and kinds of facts are in the [ai] section of onliberty.mext, with a reason on each line.

### Specialization

| general norm | specialized to | not specialized |
|---|---|---|
| no compulsion for own good (I) | a person in the paradigm case, then by scenario to the child, the delirious, the backward people, the bridge walker, the slave seller, the drinker, the buyer of poison, the policeman, the parent | the persons who only advise or instigate (other than gambling houses); the Mormon community, the Sunday labourer |
| harm may be prevented (V) | breach of duty, definite damage, the previously violent drinker | competition, trade regulation |

## 4. Supplied premises

None written into the transcription. The [extra] section adds two rules that follow from Mill's wording (a certainty is not a mere danger; a tax laid for the sole purpose of hindrance is not laid for revenue). The scenario "seatbelt-modern" is a modern supplement and "wider-reason" is a hypothetical; both are marked in their descriptions.

## 5. Left out

See the ledger. Also: the arguments of II are not transcribed; the utilitarian footing ("utility in the largest sense") is not written as a basis.

## 6. Prior prediction (written before the first solve)

For the paradigm case (an adult whose conduct concerns only himself, who does not want to be stopped):

- "society may compel him for his own good" is denied (the principle holds) both in the skeleton and after expansion.
- "society may compel him for the protection of others" is denied (self-regarding sphere).

Chapters that might overturn the principle when expanded: Chapter I (children, delirium, "backward states of society"), Chapter IV (drunk on duty, duties to family), Chapter V (bridge, slavery, drink tax). I expect that the paradigm answer will not change, that the children and backward-society cases will become "may compel", that the Chapter IV cases will turn into compulsion for others' sake (not for own good), and that the slavery and bridge cases will depend on how one reads Mill.

Added after solving: the prediction held on all these points.

## 7. Syntax and lint

`matcha-check --shared-labels` reports no errors and no warnings. With `options: norms-only`, requirements that only scenarios supply are reported as information. Claims whose conclusions are used nowhere (natural consequences, the two rejected objections, the label) are final points of Mill's, not links in a chain.

## 8. Record of revisions (all by the transcriber)

1. Before expansion: skeleton with placeholders. Then Chapter I, IV, V files.
2. After the first solve of the whole theory, two case facts that sat in the Matcha file (the man at the bridge wants to cross; the slave sale forecloses liberty) were moved into scenarios, because they belong to cases and not to the general norm. (Snapshot *.v1.*.)
3. The conflict search showed "breach" and "constructive injury" conflicting on facts that Mill's own definition makes exclusive. Added `:: priority $breach > $constructive` and `$harm > $constructive`. (Compare v1 with the final: no skeptical consequence changes.)
4. On rereading Chapter V, "necessities of life" had been written as an exception to the slave sale. The text limits the *wider* application of the reasons, and says the necessities do not require resigning freedom. Added the claim "wider", moved the exception to it, and added `:: priority $slavery > $necessity`. (Snapshot *.v2.*.) This was an error of transcription, found by going back to the source and not by the tools.

## 9. Next steps

Another reader (human or a different AI) should check: the reading of the bridge and the slave contract, whether III and IV are really independent supports, and whether the two rejected objections are fairly stated.
