# When may you be compelled for your own good? Mill's *On Liberty* written out as rules and exceptions

**What this is.** An analysis of the *shape* of one book's argument: which statements support its answer, which passages can overturn it, and which answers rest on contestable judgments. It does not say Mill is right, and it does not offer a new reading in the history of philosophy. The passages on slavery, children and "backward states of society" have a long scholarly literature; **this article did not consult any secondary literature.** One AI (Claude Sonnet 5.6) made both the transcription and the reviews.

## 0. The gist, in plain words

**The question.** May society or the law compel a person solely for that person's own good?

**How much of the book was used.** The whole book (all five chapters and Mill's footnotes) was read. Chapter I's limits, Chapter IV and Chapter V were then written out in detail, argument by argument. Chapter III, and the parts of Chapters IV and V that support the principle, were written only as short supporting statements. Chapter II (freedom of thought and discussion) was read but not written, because it is about opinions, not about compelling someone for his own good. No chapter was left unread and no chapter was left marked "not yet expanded". Within Chapter V, some passages (free trade, education, marriage and family, government help) were not written; the [ledger](onliberty.outline.md) gives the reasons.

**The answer, in one sentence.** For an adult in full possession of his faculties whose conduct concerns only himself, Mill's answer is no, and writing out Chapters IV and V does not change that; what the detail changes is *who and what falls outside that case*.

**Where it stops holding, in the book's own words:**

- A child or young person, and someone "delirious, or in some state of excitement or absorption incompatible with the full use of the reflecting faculty". Here Mill allows compulsion for the person's own good.
- A people Mill calls a "backward" society. Mill writes that "Despotism is a legitimate mode of government in dealing with barbarians, provided the end be their improvement, and the means justified by actually effecting that end." This article reports that statement and does not endorse it.
- A person whose conduct breaks a definite duty or causes definite damage. Here he may be compelled, but **for the sake of others**, not for his own good.

**Two cases in Chapter V are not clearly inside or outside the rule.** A man about to cross a bridge known to be unsafe, with no time to warn him, may be seized; Mill says this is no real infringement of liberty, because "he does not desire to fall into the river". And a sale of oneself into slavery is void, for a reason Mill draws from liberty itself. Whether these are exceptions to the ban or cases the ban never covered is **a matter of reading**, and the two readings give different answers (Section 6).

Neither of those two results rests on solid ground in the review: the bridge stands on the judgment that seizing a man does not go against what he desires, and the slave sale on the judgment that giving up one's freedom is not itself an exercise of freedom. Both were marked doubtful.

### 0.1 Key points

1. **The reading of two cases decides them.** Read the unsafe bridge and the void slave contract as protecting a man from himself, and each becomes a case in which he *may* be compelled for his own good. Read them as Mill words them (no infringement; freedom cannot require a freedom not to be free), and neither does. **Where to attack:** the choice of definition of liberty in each.
2. **The answer for the ordinary adult depends on who he is.** The principle stands on Mill's statement of it together with the two conditions that the person is mature and that the compulsion is against his will. Add that he is a child, delirious, or (in Mill's scheme) a member of a "backward" people with a ruler who really improves them, and the answer flips. **Where to attack:** for the last of these, the classification of a people and the claim that the means achieve improvement; both are doubtful and the book offers no test.
3. **One case Mill leaves open shows up as open.** Whether keeping a gambling house (or being a procurer) may be forbidden, when gambling itself must be tolerated: the two arguments Mill sets against each other give opposite results, and the theory does not choose. Mill says, "I will not venture to decide".
4. **The central support for the ban is not the empirical one.** Mill argues from individuality, from a person's knowledge of himself, and from the public's tendency to interfere wrongly. If any one of these is enough, the two that are empirical generalisations (both marked doubtful) can be dropped without losing the result. If Mill needed all three together, the ban would hang on those two as well. The text does not say which he means.
5. **One step of the transcription had to be corrected on rereading.** Mill's "necessities of life" limit the *wider* use of the reason against alienating freedom, not the void slave sale. I had first written it as an exception to the latter; going back to the text showed this was wrong.

These hold for the transcription (onliberty.core.matcha and the chapter files); a different reading of the source may change them. One clear error was noticed in the source file, in a sentence of Chapter II that nothing here depends on (see [errata](onliberty.errata.md)); this was not an exhaustive check.

### 0.2 Where to look first

- The bridge: `onliberty.ch5.matcha` ("The unsafe bridge"), the scenario `bridge-unsafe`, and the alternative files.
- The slave sale: `onliberty.ch5.matcha` ("Selling oneself as a slave" and "The wider application of the same reasons"), and the scenario `slave-sale`.
- What the expansion changed: [the comparison with the skeleton](onliberty.vs-skeleton.md).
- To run the cases yourself in the browser, use `python3 -m mext scenarios onliberty.mext`, which is quick. `summary` with `--scenario` works too, but can take a few minutes in the browser; its output for four of the cases is already among the files.

## 1. The book's argument, in outline

Mill announces one principle: "the sole end for which mankind are warranted, individually or collectively, in interfering with the liberty of action of any of their number, is self-protection." A man's "own good, either physical or moral, is not a sufficient warrant." Persuasion is allowed; compulsion is not. He sets limits at once: the doctrine "is meant to apply only to human beings in the maturity of their faculties", and he leaves aside "backward states of society".

Chapter II defends freedom of thought and discussion. Chapter III argues that the same reasons that free opinion also free action, "so long as it is at their own risk and peril", and that choosing one's own plan of life is what exercises the faculties. Chapter IV draws the line between conduct that concerns only the person and conduct that concerns others, and answers the objection that no conduct is purely self-regarding. Chapter V is a set of "specimens of application".

## 2. How it was written down

The argument was written as claims of the form "if these requirements are met, this conclusion follows", with exceptions that defeat a claim. A small logic program (mext) then computed what follows, exactly. That computation is only as good as the transcription.

**Two separate conclusions.** "Society may compel him for his own good" and "society may compel him to protect others". This matters for the drunk policeman: Mill says, "No person ought to be punished simply for being drunk; but a soldier or a policeman should be punished for being drunk on duty." In the transcription he is punished (for others), while the ban on compulsion for his own good still holds.

**The principle** is one claim that needs four things together: Mill's statement of it, a mature person, compulsion against his will, and at least one of the three arguments of Chapters III and IV. The second maxim of Chapter V (harm to others) is a separate claim, which defeats the protection given by self-regarding conduct.

**The cases are scenarios, not general facts.** The theory holds the general norms; each case (a child, the bridge, the slave sale, drink taxes and so on) is a named set of facts that can be run one at a time in the browser. There are 21 of them. One is a modern supplement not in the book (an adult refusing a seat belt, with the public paying part of the treatment) and one is a hypothetical (a self-limitation that no necessity of life requires); both are labelled in the files.

**Judgments that are mine.** Where Mill says "either ... or" (child or delirious; individual or public), the alternative is read as explicit. The other combinations, including the OR among Mill's three arguments, are my reading and are recorded as such. Two rules were added from Mill's wording (a certainty is not a mere danger; a tax laid only to hinder drinking is not laid for revenue). No other premises were supplied.

**Objections Mill rejects** (that bad example calls for compulsion, and that adults unfit to govern themselves need it) are written as rejected claims, with Mill's replies as the reasons. The second reply, that society has the whole of childhood to train its members, I marked as a leap, since Mill himself grants that its best efforts "are not always, in individual cases, its most successful ones".

**Method for a long book.** A skeleton was written first, with three claims marked "not expanded" for Chapter I's limits, Chapter IV's objections and Chapter V's applications. The tool listed all three as things that could overturn the answer, and they were then expanded one at a time.

## 3. Syntax check

The four main files pass the checker with no errors and no warnings, sharing their labels.

## 4. Judgments of the AI

Fifteen evaluations were reviewed: 6 ok, 9 doubtful, none rejected. The doubtful ones are:

| judgment | why doubtful |
|---|---|
| a person is a better judge of his own good than society | empirical guess about people in general |
| interference in personal conduct is likely to be wrong | empirical guess from a few bad cases |
| on balance a bad example warns more than it corrupts | empirical guess |
| education in childhood replaces compulsion of adults | a leap |
| alienating freedom is not itself an exercise of freedom | choice of definition |
| seizing the man does not go against what he desires | choice of definition |
| a society "counts as" backward | Mill's classification of peoples |
| the ruler's means actually effect improvement | uncertain fact, with no test offered |
| treatment costs are only a constructive injury (modern supplement) | a reader could count them as definite damage |

A doubtful mark does not stop an inference; it says where a disagreement would start.

## 5. What follows

The theory has one consistent set of conclusions (one preferred Extension) for the ordinary adult: **society may not compel him for his own good, and may not compel him for the protection of others either**, so long as his conduct concerns only himself. The prediction written down before solving said the same, and it holds.

**What the expansion changed.** For the ordinary adult, nothing. The skeleton had already said "no", because it took Mill's statement as given and marked the other chapters as unread business. The changes show in the cases: compared on the same 21 cases, six come out differently (the child, the delirious, the "backward" society, the unsafe bridge, the policeman and the parent who drinks away his family's support; see [the comparison](onliberty.vs-skeleton.md)). In each of the six the detail supplies something the placeholder did not: the two exceptions for incapacity and for a "backward" society, the bridge, and the claim that a definite duty can be broken. I did not make the skeleton coarser to get this effect; its statement of the principle is the book's own.

**The other cases.** A policeman drunk on duty and a parent who cannot support his children through drink: compulsion for others' sake is allowed. A man who is drunk at home and hurts nobody: no compulsion at all. A person once convicted of violence while drunk, found drunk again: allowed, for others. A foolish man who hurts only himself: others may avoid him and warn friends against him, but may not punish him for his own good. Mill's words are that such penalties are suffered "only in so far as they are the natural, and, as it were, the spontaneous consequences of the faults themselves".

**Taxes and licences.** A tax laid for the sole purpose of making drink hard to get is not permitted; a revenue tax that falls on stimulants is. Note that in the second case the state is allowed to choose articles whose excess use it "deems" injurious, so a view about the user's good enters the choice of what to tax, though not the decision to tax. Limiting the number of drinking houses to remove temptation is not permitted, unless it is "definitively proved that they can only be governed as children".

## 6. Where the answers depend on judgments

### The unsafe bridge

Mill writes that an officer or anyone else "might seize him and turn him back, without any real infringement of his liberty; for liberty consists in doing what one desires, and he does not desire to fall into the river." The case is narrow: the bridge must be "ascertained" to be unsafe and there must be no time to warn him. If there is "only a danger of mischief", he ought "to be only warned of the danger", unless he is a child, delirious, or unable to reflect.

In the main reading the seizure is allowed and is not classed as compulsion for his own good: the ban is set aside without its opposite being asserted. The result depends on one judgment, that seizing him does not go against what he desires. He does want to cross. The argument works only because "desire" here means what he wants *knowing the facts*. The text does not say this in so many words, and that is why the judgment is marked doubtful.

In the alternative reading, the seizure is compulsion for his own good, and therefore an exception to the ban. Run on the same cases, the two readings differ in three: the bridge, the slave sale, and the slave sale claimed to be a necessity ([comparison](onliberty.vs-owngood.md)). In the alternative file the three are marked as failed expectations; that is the point of the comparison, not a fault.

### The sale into slavery

Mill says such a contract "would be null and void; neither enforced by law nor by opinion." His ground: "The reason for not interfering, unless for the sake of others, with a person's voluntary acts, is consideration for his liberty." By selling himself "he abdicates his liberty", and so "defeats, in his own case, the very purpose which is the justification of allowing him to dispose of himself. ... The principle of freedom cannot require that he should be free not to be free."

So in Mill's own telling the refusal to enforce comes **out of the reason for the principle**, not from outside it. I wrote it that way: the slave sale defeats the general rule that engagements should be kept, on the ground that the liberty which was the reason for not interfering is gone. It is not written as compulsion for his own good. But the passage begins differently: releasing people from engagements is "sometimes considered a sufficient reason" because an engagement "is injurious to themselves", and the slave case is offered as the example. A reader could take that opening as an exception to the principle for the person's own good. The alternative file does.

Then Mill adds that these reasons "are evidently of far wider application", and limits them: "yet a limit is everywhere set to them by the necessities of life, which continually require, not indeed that we should resign our freedom, but that we should consent to this and the other limitation of it." In the transcription this becomes a second claim: a lesser engagement that gives up future freedom for nobody else's sake is not enforced, unless the necessities of life require it. Mill gives no example of such a lesser engagement, so the case that tests it is a hypothetical. On its own the claim would sweep very widely (any contract binds future choice); the necessities exception is what holds it back, and the text does not say how much it holds back.

Two places are not written. Mill says those bound in engagements concerning no one else should be able to release each other, and questions whether any contracts except money ones should be beyond retraction. These would matter for a question about contracts, not for this one.

### The central support

Mill's three supporting arguments are joined here as "any one of them". Flipping this to "all of them" keeps the same answer but makes it depend on many more premises, including the two empirical generalisations marked doubtful. The central answer is therefore sturdier if Mill's arguments are independent, and the text does not say whether they are. Rejecting Mill's statement of the principle removes the answer at once, which is no surprise: the transcription takes that statement as the governing premise.

## 7. Skeptical and credulous conclusions

In the ordinary case there is a single preferred set, so the two coincide. Split results appear only in one case: the gambling house, where one argument (whatever one may do, one must be permitted to advise) and another (the state may exclude solicitations that are not disinterested) lead to opposite answers. Mill says there are "arguments on both sides".

## 8. How one might argue against these results

| to overturn | show or contest |
|---|---|
| "No compulsion for own good" for a given person | that he is not in the maturity of his faculties, or is delirious or unable to reflect |
| the bridge result | that "liberty" means doing what one now wants, not what one would want knowing the facts |
| the void slave sale | that choosing to give up choice is itself an exercise of freedom |
| "no compulsion for others" for a given act | a definite duty broken or a definite damage or risk, to an individual or the public |
| the "backward society" result | that no people can be classed that way, or that despotism does not effect improvement. Mill offers no test for either |
| the ban itself | Mill's own statement of it |

## 9. The prediction, written before solving

The memo predicted that the ordinary case would stay "no"; that children and the "backward" case would turn into "may"; that Chapter IV's cases would turn into compulsion for others' sake; and that slavery and the bridge would depend on reading. All four came true. That is a weak test, since the same AI made the prediction and the transcription.

## 10. Overall

**Strong points.** The principle is stated plainly, its limits are stated next to it, and Chapter IV's answer to the objection from interconnection is crisp: it is the breach of a definite duty, not the vice that led to it, that brings a person within reach. The book is unusually explicit about where it will not decide.

**Weak points.** The two cases that look most like compulsion for a person's own good are handled by redefinition (liberty as doing what one desires; freedom not to include a freedom to give up freedom). The "necessities of life" limit is very open. The classification of peoples carries a great deal of weight in Chapter I with no test attached.

**What writing it out showed.** The difference between "compulsion for your own good" and "compulsion for others' sake" does almost all the work in the cases Mill discusses. It also showed that the transcription itself can be wrong: the first version of the necessities passage made an exception where Mill had set a limit, and only rereading caught it.

**Limits.** The same AI wrote and reviewed. The book's long scholarly literature was not consulted. The division of the argument into claims is one of several possible. A second reader, human or AI, should look at the bridge, the slave sale, and whether Mill's three arguments are independent.

## Appendix: files and audit

The main files are onliberty.mext with onliberty.core.matcha, onliberty.ch1.matcha, onliberty.ch4.matcha and onliberty.ch5.matcha; the [ledger](onliberty.outline.md), the [summary](onliberty.summary.md), the [sensitivity report](onliberty.sensitivity.md), the [scenarios](onliberty.scenarios.md), the [differences by stage](onliberty.diff.md), and the memo. The procedure audit shows no failures; it lists no transcription memo, because it looks for one named after each .matcha file, while this memo is named onliberty.matcha.md. An audit pass shows only that the steps were recorded, not that the transcription or the reviews are right. A Lean check of the listed set (onliberty.lean) passes; it confirms that the listed set is an Extension of the written theory, and nothing about whether the transcription is faithful.
