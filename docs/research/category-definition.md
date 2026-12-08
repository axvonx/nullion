# Defining a category formally: what the literature offers nullion

Research, 2026-12-07. Question (owner): most missed answers trace back to nullion having **no formal way to define a
category**. Each pipeline stage, a fresh model call, re-reads a prose scope and re-decides the edges. What would a
concrete, formal definition of "Name a X" look like? And what stage could check that the prompt, its player-facing
subtitle and that definition agree?

**How each claim is known.** **checked** = read this session in the repo or in the source's own abstract or page.
**checked (abstract)** = the paper's abstract or catalogue record, not its full text. **inferred** = my reasoning from
something checked; the basis is named. **guessed** = memory, unverified. Section 10 is nullion-specific and is almost
all inference.

Related, not repeated here: `docs/research/answer-games-and-aliases.md` §2a and §4 (how other games state scope,
quizbowl's accept / prompt-on / do-not-accept lines, and a first scope-block sketch) and `docs/research/pipeline-landscape.md`.

## Summary

1. **Genus + differentia is the standard form, and it already fits "Name a X".** "X is a Y that Z" is the form OBO
   Foundry recommends and Seppälä, Ruttenberg and Smith codify (§1). The prompt names the genus. What nullion lacks is
   a differentia written as separate clauses that can be tested, and a statement of which clauses are *necessary* and
   which are *sufficient* (OWL's distinction, §1). The DoS case was a sufficient condition ("OWASP lists it") overruled
   by a necessary one ("web-specific") because nothing said which wins.
2. **A definition alone will not stop disagreement.** Category boundaries are graded, both for people (McCloskey &
   Glucksberg, Hampton, §3) and for LLM judges, who disagree with themselves across identical calls (§7). Annotation
   practice treats disagreement as a *measurement of the guideline* (Krippendorff's α, CrowdTruth, MATTER, §4). Agreement
   between independent judges is the test that a definition is well specified. Criteria also drift as judges see
   outputs (Shankar et al., §7). So the definition must be revisable, and every revision has to stick: a rulings ledger.
3. **Examples carry more than prose.** Specification by Example (key and boundary examples), Winston's near-misses,
   test-driven ontology development and competency questions (§1, §8) all say the same thing: a definition is pinned down
   by labelled positives, negatives and near-misses that run as tests. Set-expansion research (§6) found that positive
   seeds alone cannot express what is *unwanted*. It adds negative seeds and an explicit class name to stop drift.
4. **Ambiguity is the normal case.** Over half of NQ-open's questions are ambiguous (AmbigQA, §5). The fix in that line
   of work is to **enumerate readings** and pair each with a disambiguated rewrite. For nullion, that rewrite is the
   subtitle.
5. **Level and metonymy confusion has names and tools** (§9, from the coordinator's data: 346 names the pipeline
   itself rated obvious were later rejected on scope). Wikidata's class-order work and OntoClean's type/role
   distinction name the *level* errors. Pustejovsky's qualia and Nunberg's predicate transfer explain *why* players say
   "PNG" for its compression or "Kali" for its tools. Markert & Nissim show such shifts fall into a few regular,
   annotatable patterns. Bulian et al.'s answer equivalence is asymmetric: more specific is fine, broader is not.
   Together they support a per-category **level policy**: for each neighbouring level, accept, alias, redirect or
   reject, with the subtitle obliged to say so whenever the answer is reject.

## 1. Ontology definitions

**Genus and differentia (Aristotelian definitions).**
- **OBO Foundry principle 6** (checked: [obofoundry.org fp-006](https://obofoundry.org/principles/fp-006-textual-definitions.html),
  via search snippet): textual definitions SHOULD follow the form "a B that Cs", where B is the parent class and C the
  differentia. Logical definitions, where present, "should agree with textual definitions and vice versa".
- **Seppälä, Ruttenberg & Smith 2017**, "Guidelines for writing definitions in ontologies", *Ciência da Informação*
  46(1) 73-88 (checked (abstract): [philarchive SEPGFW](https://philarchive.org/archive/SEPGFW); the full text returned
  403). Textual definitions let curators "use these terms in a consistent fashion across contexts". Their canonical form
  is "X is a Y that Zs". Earlier: Seppälä, Ruttenberg, Schreiber & Smith 2016, "Definitions in ontologies", *Cahiers de
  Lexicologie* 109.
- From my memory of the paper (guessed, not verified this session): it also asks for no circularity, one definition per
  term, positive definitions (say what it is, not what it isn't), and **substitutability** (the definition can replace
  the term in a sentence without changing its truth). Substitutability is a cheap test for nullion: read "Name a
  <differentia sentence>" aloud. Would a player still give the same answers?
- **Directly usable:** the prompt is the genus ("web attack"). The `> Accepts:` line is a differentia, but it mixes
  several clauses in one sentence, and nothing marks which clause is decisive.
- **Limit:** genus-differentia assumes a crisp class. Section 3 says natural categories aren't crisp at the edges.

**Necessary vs necessary-and-sufficient (OWL).**
- In OWL, `SubClassOf(X, C)` states C as a *necessary* condition of X. `EquivalentClasses(X, C)` states it as
  necessary and sufficient (a "defined" class). Other classes are "primitive": they have only necessary conditions.
  (Checked: a W3C OWL tutorial slide, [w3.org 0430-bp-owl](https://www.w3.org/2004/Talks/0430-bp-owl/OWL-html/text15.html),
  "equivalentClass == both". The OWL 2 Primer text itself was not opened.)
- **Directly usable:** label each clause N (must hold) or S (enough on its own). For web-attack:
  - N: targets a web application, a browser, or HTTP/TLS as the web uses it.
  - S: listed as an attack by OWASP or by CAPEC's web branch.
  - With these labels, "DoS: OWASP lists it, but it is generic" is no longer a judgement call. It is either a
    contradiction to resolve once (an N clause fails while an S clause holds) or a decided case.
  - (Inferred, from the DoS trail in issue #2's comment: the judge cited OWASP and rejected anyway.)
- **Limit:** a full OWL model of each category is far more machinery than it buys. Only the N/S labelling transfers.

**OntoClean** (Guarino & Welty, "Evaluating ontological decisions with OntoClean", *CACM* 45(2) 2002 61-65; overview
chapter in *Handbook on Ontologies* 2009). Checked (abstract and lecture slides):
[OntoClean overview PDF](https://www.loa.istc.cnr.it/wp-content/uploads/2020/03/OverviewOntoClean-compresso.pdf),
[Keet's lesson slides](https://people.cs.uct.ac.za/%7Emkeet/OEbook/Lesson3-OntoClean.pdf).
- Meta-properties on classes:
  - **rigidity**: an instance can't stop being one (Person is rigid; Student is anti-rigid, a *role*);
  - **identity**: what makes two instances the same;
  - **unity**: what makes one instance a whole.
- Constraints follow from these, e.g. an anti-rigid class (a role) cannot subsume a rigid one (a type).
- Its worked case on WordNet found top levels that mixed types and roles.
- **Directly usable:** two checks.
  - (a) Is the prompt's noun a *type* or a *role*? "Web attack", "penetration testing tool" and "monitoring system" read
    as roles: a thing is one by virtue of how it is used. Valgrind is a debugger in one use and a memory checker in
    another. Role categories have soft edges by nature, so their scope must say whether "can be used as" counts.
    (Inferred: applying the type/role distinction to nullion's rejection list.)
  - (b) **Identity**: what is the answer *referring to*? The Lee case is an identity failure. The string "Lee" was
    identified with the better-known referent, Lee's maze router, when another referent fit the category (issue #2's
    comment).
- **Limit:** OntoClean judges taxonomies, not single answers. It is a vocabulary for writing the scope, not a stage.

**Competency questions (CQs).**
- Grüninger & Fox 1995, "Methodology for the design and evaluation of ontologies", IJCAI-95 workshop (checked
  (abstract): [AIAI PDF](https://www.aiai.ed.ac.uk/publications/documents/1995/95-ont-ijcai95-ont-method.pdf)). The steps
  run from motivating scenarios, to informal CQs, to formal CQs. CQs define the ontology's scope, and the ontology is
  evaluated by whether it answers them.
- Keet & Ławrynowicz 2016, "Test-driven development of ontologies", ESWC, LNCS 9678 642-657 (checked (abstract):
  [arXiv 1512.06211](https://arxiv.org/abs/1512.06211)): 36 generic tests run before axioms are added, as a Protégé
  plugin. A later user study found TDD authoring faster ([arXiv 1812.06015](https://arxiv.org/abs/1812.06015)).
- **Directly usable:** a nullion CQ is a membership question with a fixed answer ("Is DoS a web attack? yes, owner
  2026-12-07"). That set is the boundary-example regression suite in §10. Writing the CQs first, before harvest, is TDD.
- **Limit:** the classic CQs are about what an ontology can *answer*, not which instances belong. The transfer is by
  analogy (inferred).

**LLM-generated definitions** (checked (search snippets), not read in full).
- Recent work reports that LLM-generated class definitions are the weakest ontology task. OntoURL 2025
  ([arXiv 2505.11031](https://arxiv.org/pdf/2505.11031)) attributes this to separating a class from its neighbours,
  e.g. its superclass.
- DRAGON-AI's generated OBO definitions were acceptable to experts but worse than human ones.
- An agentic quality-control workflow for "ontology-compatible definitions" adds rule checks after generation
  ([arXiv 2611.12095](https://arxiv.org/pdf/2611.12095)).
- **Directly usable:** nullion's scope specs are LLM drafts ("by: claude (draft: the owner may veto any line)"). The
  weak spot reported is the same as nullion's: separating a category from its neighbour (malware family vs type; bug vs
  web attack, issue #9).

## 2. Wikidata: class membership in practice

- **How it works** (checked):
  - Membership is `P31 instance of` some class, or some subclass of it via `P279*`. So an extension is a SPARQL query,
    an intensional definition evaluated over the data.
  - **Listeria** turns such a query into a Wikipedia list page, refreshed by bot about daily
    ([Template:Wikidata list](https://www.wikidata.org/wiki/Template:Wikidata_list)).
  - **EntitySchemas** (ShEx) state what a member's item *should look like*. Writing "an instance of C or any subclass
    of C" is awkward in ShEx: a 2018 thread reports a user unable to write the recursive check
    ([public-shex 2018-06](https://lists.w3.org/Archives/Public/public-shex/2018Jun/0004.html)).
  - A proposed property linking a class to its schema stalled on "is membership transitive?"
    ([property proposal](https://www.wikidata.org/wiki/Wikidata:Property_proposal/Shape_Expression_for_class)).
- **Known quality problems** (checked (abstracts)):
  - Class/instance confusion is pervasive. In one study, 444k of 935k P279 edges were later replaced by P31
    ([A Study of the Quality of Wikidata, arXiv 2107.00156](https://arxiv.org/pdf/2107.00156)).
  - Classes have no fixed **order**: human (Q5) was not a first-order class in June 2024, and one class was stated to be
    both second- and third-order. Wikidata has "no formal definition of instance of and subclass of"
    ([Class Order Disorder in Wikidata, arXiv 2411.15550](https://arxiv.org/html/2411.15550v1)).
  - Over-generalised subclass links and anti-patterns appear at scale
    ([arXiv 2511.04926](https://arxiv.org/html/2511.04926v2)).
- **Directly usable:**
  - (a) The *shape* of a definition: a membership query plus a schema for what a member looks like. Nullion's scope is
    prose, and its "query" is the LLM.
  - (b) The **order** concept: whether an answer is a first-order thing (DEFLATE, an algorithm) or a second-order one
    (a family of algorithms, a problem class, a format standard). Section 9 builds on it.
- **Limits:**
  - Wikidata's taxonomy is exactly what nullion can't trust for deep computing classes. `answer-games-and-aliases.md`
    §3.1 and krillion-internals' XArray and maple tree findings show its gaps.
  - Wikidata gives no help with *readings* of a prompt: it defines classes, not questions.

## 3. Graded and prototype membership

- **Rosch & Mervis 1975**, "Family resemblances", *Cognitive Psychology* 7 573-605 (checked (abstract):
  [PDF](https://courses.grainger.illinois.edu/cs440/fa2023/Quizzes/grad-readings/rosch-and-mervis.pdf)). Typicality
  follows family resemblance: how many attributes a member shares with other members, and how few with contrasting
  categories. Wittgenstein's family resemblance (*Philosophical Investigations*, 1953; guessed for the citation detail)
  is the philosophical ancestor.
- **Rosch et al. 1976**, "Basic objects in natural categories", *Cognitive Psychology* 8 382-439 (checked (abstract):
  [PDF](https://www.cns.nyu.edu/~msl/courses/2223/Readings/Rosch-CogPsych1976.pdf)). Taxonomies have one **basic level**
  where categories are most informative, and people name things at that level by preference. This bears on level
  confusion (§9): a player answering a "lower-level" prompt reaches for the level they think in.
- **McCloskey & Glucksberg 1978**, "Natural categories: well defined or fuzzy sets?", *Memory & Cognition* 6 462-472
  (checked (abstract): [paperity](https://paperity.org/p/17369499/natural-categories-well-defined-or-fuzzy-sets)). For
  borderline items, people disagreed with each other and were **inconsistent with themselves** from one session to
  the next.
- **Hampton 2007**, "Typicality, graded membership, and vagueness", *Cognitive Science* 31 (checked (abstract):
  [City Research Online 994](https://openaccess.city.ac.uk/id/eprint/994/)).
  - Typicality (how good an example) is separate from graded membership (is it in at all).
  - His threshold model: categorisation probability rises with similarity to the category concept.
  - Boundary positions are partly socially set through language use.
- **Directly usable for nullion** (inferred from the above):
  - (a) Each answer needs **two** numbers: tier, which is rarity and already exists, and *membership confidence*,
    which doesn't. Only clear members belong in an approved bank without an owner look. A borderline item (planted
    clique, DoS) is a ruling to make once, not a fresh judgement each run.
  - (b) An LLM stage re-deciding a borderline item from prose should be *expected* to flip between runs. That is what
    people do on borderline items (McCloskey & Glucksberg). The pipeline's "two stages disagree and the last wins" is
    this effect, not a bug in one prompt.
  - (c) A typical member listed in the definition anchors judges better than an abstract clause (the prototype view).
- **Limit:** this work is about everyday categories (fruit, furniture). Technical categories have authorities (OWASP,
  a textbook) that people defer to, so expert definitions can settle more cases than folk ones can (inferred). That
  is the case for "S: listed by <authority>" clauses.

## 4. Annotation guidelines and disagreement

- **CrowdTruth**: Aroyo & Welty 2015, "Truth is a lie: crowd truth and the seven myths of human annotation", *AI
  Magazine* 36(1) 15-24 (checked (abstract): [AAAI OJS](https://ojs.aaai.org/index.php/aimagazine/article/view/2564)).
  - Myths include "one truth" and "once done, forever valid".
  - Disagreement between annotators is a signal about the item, the annotator *or the task definition*. It isn't noise
    to vote away.
  - A 2014 talk reports that expert annotators agreed with each other only 30% of the time (checked (slide deck,
    secondary)).
- **Data perspectivism**: Basile, Cabitza, Campagner & Fell 2021, "Toward a perspectivist turn in ground truthing for
  predictive computing" (checked (abstract): [arXiv 2109.04270](https://arxiv.org/abs/2109.04270)). Keep disaggregated
  labels; don't assume the aggregated gold label is right.
- **Krippendorff's α** (checked: secondary summaries, e.g. [Wikipedia](https://en.wikipedia.com/wiki/Krippendorff%27s_alpha)).
  - The convention is to rely on α ≥ 0.800, draw tentative conclusions from 0.667 to 0.800, and discard below 0.667.
  - Several sources stress these are conventions, not derived thresholds.
  - It handles missing labels and any number of coders.
- **MATTER cycle**: Pustejovsky & Stubbs 2012, *Natural Language Annotation for Machine Learning*, O'Reilly (checked
  (TOC/preview): [O'Reilly](https://oreilly.com/library/view/natural-language-annotation/9781449332693/pr01.html)).
  - The cycle is Model, Annotate, Train, Test, Evaluate, Revise.
  - Its inner **MAMA** loop (Model-Annotate-Model-Annotate) revises the *specification* against pilot annotations
    before the full run.
  - Adjudication turns disagreements into the gold standard.
- **Directly usable** (inferred):
  - Treat each category's definition as an annotation guideline.
  - Measure it by having several independent judges label the same sample. If α is low, the guideline is
    underspecified: fix the clause behind the disagreement, then re-run (MAMA).
  - Today nullion runs a single judge per stage and takes the last verdict. It never measures agreement, so it can't
    tell a bad definition from a bad item.
  - The CrowdTruth lesson: an item judges split on is a *boundary case for the owner*, not something to settle by
    majority. "Once done, forever valid" fails in nullion too: rulings in GitHub issues don't reach the next stage.
- **Limit:** α needs enough items and judges to mean anything. On 20-item boundary sets the confidence interval will be
  wide, so use the bootstrapped lower bound, as one guide advises (checked, secondary:
  [Appen](https://www.appen.com/blog/krippendorffs-alpha)). LLM judges are also not independent the way people are:
  same-family models share blind spots (inferred).

## 5. Question ambiguity

- **AmbigQA**: Min, Michael, Hajishirzi & Zettlemoyer 2020, EMNLP, 5783-5797 (checked (abstract):
  [arXiv 2004.10645](https://arxiv.org/abs/2004.10645)). The task is to find every plausible answer, each paired with a
  **disambiguated rewrite** of the question. Over half of NQ-open's questions are ambiguous, in diverse ways.
- **ASQA**: Stelmakh, Luan, Dhingra & Chang 2022, EMNLP, 8273-8288 (checked (abstract):
  [arXiv 2204.06092](https://arxiv.org/abs/2204.06092)). Long answers that cover each reading of an ambiguous question.
- **CLAMBER**: Zhang et al. 2024, ACL (checked (abstract): [arXiv 2405.12063](https://arxiv.org/abs/2405.12063)). A
  taxonomy of ambiguity types. Current LLMs are poor at *noticing* ambiguity and asking good clarifying questions, even
  with chain-of-thought.
- **TREC QA list questions**: Voorhees, TREC 2004 overview (checked (abstract):
  [trec.nist.gov](https://trec.nist.gov/pubs/trec13/papers/QA.OVERVIEW.pdf)). A list question "asks for different
  instances of a particular kind of information", judged per instance against an assessor-built answer set. Guessed
  (from memory): QALD also has list-type questions over DBpedia/Wikidata with SPARQL gold queries.
- **Directly usable** (inferred):
  - The AmbigQA move fits nullion exactly. Enumerate the prompt's readings ("family" = named lineage | kind;
    "software metric" = SE-literature measure | repo popularity | runtime performance). Decide each: **in**, or
    **out**. Every out reading must be ruled out by the disambiguated rewrite the player sees, i.e. the subtitle.
  - CLAMBER's result warns that asking one model "is this ambiguous?" is weak. Instead, have *several* readers
    *produce* readings and answers, then compare what they produced. `scripts/bank/vet.py`'s four personas already do
    the producing half (`stage_read`).
- **Limit:** AmbigQA's readings come from evidence documents. Nullion's come from players' heads, so real misses
  (`design/misses/`) are the best evidence for readings (issue #6 already says so).

## 6. Set expansion and drift

- **SEAL**: Wang & Cohen 2007, "Language-independent set expansion of named entities using the web", ICDM 342-350
  (checked (record):
  [CMU thesis](https://www.lti.cs.cmu.edu/people/alumni/alumni-thesis/wang-richard-thesis.pdf)). Three seeds and the top
  100 web documents. Google Sets is the cited precursor (discontinued). Here the target set is defined by *seeds only*.
- **Semantic drift**: iterative expansion picks up ambiguous context patterns and slides into a neighbouring class.
  CGExpan (Zhang et al. 2020, ACL, [arXiv 2004.13897](https://arxiv.org/abs/2004.13897), checked (abstract)) counters it
  by having a language model generate the **class name** and scoring candidates against it, re-ranking the whole set
  each round.
- **Negative seeds**: UltraWiki 2024 ([arXiv 2403.04247](https://arxiv.org/html/2403.04247v3), checked (abstract)):
  "positive seeds alone cannot represent the 'unwanted' semantic". It adds negative seed entities.
- **Directly usable** (inferred):
  - The literature converged on **class name + positive seeds + negative seeds**, the same triple as genus + examples +
    near-misses (§8).
  - Nullion's bug category drifting into web-attack territory (issue #9: SQL injection, XSS under "type of bug") is
    semantic drift across sibling categories. The set-expansion fix is negative seeds drawn from the sibling.
- **Limit:** set expansion optimises a ranked list's precision. It says nothing about which reading of the class name
  is right.

## 7. LLM-as-judge

- **Shankar, Zamfirescu-Pereira, Hartmann, Parameswaran & Arawjo 2024**, "Who validates the validators?", UIST
  (checked (abstract): [arXiv 2404.12272](https://arxiv.org/abs/2404.12272)).
  - **Criteria drift**: people need criteria to grade outputs, but grading outputs changes the criteria. "It is
    impossible to completely determine evaluation criteria prior to human judging of LLM outputs".
  - Their EvalGen aligns LLM judges with a small set of human grades.
- **Self-inconsistency** (checked (abstracts)):
  - Judges give different verdicts on identical repeated calls ("Rating Roulette", Haldar & Hockenmaier 2025,
    [arXiv 2510.27106](https://arxiv.org/html/2510.27106)), and the papers that use judges rarely report it.
  - A judge can also be perfectly consistent and still wrong, so consistency is not validity (2026 papers in the same
    search, e.g. [arXiv 2609.13824](https://arxiv.org/pdf/2609.13824)).
  - Survey: [arXiv 2411.15594](https://arxiv.org/pdf/2411.15594).
- **Directly usable** (inferred):
  - (a) Owner rulings are the human grades EvalGen aligns to. Nullion collects them (issues, review sheets) but never
    feeds them back to the judges.
  - (b) Measure each judge against the boundary suite before trusting it on new items: agreement with rulings
    (validity), and agreement with itself across 3 calls (reliability). Report both.
  - (c) Criteria drift is normal. The definition *will* change after the owner sees rejections. The question is only
    whether changes propagate to every stage. Today they don't: a ruling in issue #6 isn't read by inbox-triage.
- **Repo evidence** (checked: `docs/answer-bank.md`, precision sweep note): "Haiku is inconsistent on borderline scope
  calls (markup-language's sample rejected XML data formats that the sweep and Sonnet both kept)". Issue #2 shows a
  small model turning "unsure" into "no".

## 8. Specification by example and near-misses

- **Adzic 2011**, *Specification by Example*, Manning (checked (summaries): [Manning](https://www.manning.com/books/specification-by-example),
  [InfoQ](https://www.infoq.com/articles/specification-by-example-book)).
  - Specify with **key examples**, including one per important boundary condition.
  - Examples expose inconsistencies and ambiguities.
  - The examples, automated, become "living documentation" that can't go stale.
- **Winston 1970**, *Learning Structural Descriptions from Examples*, MIT PhD thesis (checked (record):
  [MIT DSpace](https://dspace.mit.edu/handle/1721.1/13800)).
  - A **near-miss** is a negative example that differs from the concept in one or a few ways.
  - Each near-miss pins one necessary condition, so a few chosen positives and near-misses teach a concept efficiently.
- **Directly usable** (inferred):
  - Every N clause of a definition should have at least one near-miss that fails *only* that clause. Then the clause
    is tested, and a judge's error on it is visible. For web-attack: buffer overflow (fails "targets the web"),
    phishing (fails "attacks software, not people"), sqlmap (fails "is an attack, not a tool").
  - Every S clause should have a positive that passes *only* through that clause. For web-attack: DoS, passing via
    "OWASP lists it".
  - This is the minimal formalism worth having: clauses plus one example per clause, run as tests.

## 9. Level confusion and metonymy

The coordinator measured this in the repo on 2026-12-07 (cited as given, approximate regex classification). Of 14,228
inbox-triage rejections in `design/inbox-rejected/*.md`:
- 346 were names the pipeline itself had suggested at Off-by-one, Works on my machine or Null pointer exception, i.e.
  it rated them obvious answers;
- all 346 were then rejected with a scope-style reason;
- 323 of them are rejected in play today.

The reasons follow level-of-abstraction lines the prompt never states:

| Line drawn | Examples rejected (prompt: name) | Stated reason |
|---|---|---|
| problem vs algorithm | graph algorithm: Minimum spanning tree, TSP, graph coloring | "Problem, not a named algorithm" |
| format vs algorithm | lossless compression algorithm: PNG, ZIP | "Image file format, not an algorithm", "archive format, excluded by scope" |
| mechanism or platform vs protocol | consensus protocol: Proof of Work, Proof of Stake, Ethereum | "A mechanism, explicitly out of scope" |
| distribution or bundle vs tool | penetration testing tool: Kali Linux | "Linux distribution, excluded by scope" |
| product vs kind, by function | debugger: Valgrind, Eclipse, Xcode | "Memory checker" / "IDE as a whole" |
| brand vs codename | Intel microarchitecture: Atom, Itanium | "brand" |
| protocol vs product, connector | monitoring system: SNMP; computer port: Ethernet | "a protocol, not a connector" |
| kind vs named family | malware family: spyware, ransomware | category, not a family (issue #6) |

What each framework says about this:

- **Order and level (Wikidata class order, §2; multi-level modelling).** A problem (TSP), an algorithm family and an
  algorithm (Christofides) sit at different orders, and so do a format (PNG) and the algorithm it uses (DEFLATE). That
  Wikidata itself is full of order errors (checked, §2) suggests that even careful editors mix levels when nothing
  forces the distinction. *Gives:* a vocabulary to state the level the category wants ("answers are algorithms,
  first-order; problems and formats are one level away"). *Doesn't give:* any rule for whether a player's level-shifted
  answer should count.
- **OntoClean types vs roles (§1).** "Debugger", "monitoring system" and "penetration testing tool" are role-like:
  defined by use, anti-rigid. Valgrind's Memcheck is a debugging aid used as one. Eclipse *contains* a debugger. Kali
  *bundles* tools. Inferred: for role categories, the scope must say whether "has this role as its main purpose",
  "contains something with this role" or "can be used in this role" counts. These are three different extensions, and
  the stage that picks one silently is what players then meet. OntoClean's identity question also applies: does
  "Eclipse" in this answer *refer* to the IDE or to its debugger?
- **Pustejovsky's qualia and logical metonymy.** Pustejovsky 1991, "The generative lexicon", *Computational
  Linguistics* 17(4) (checked (abstract): [ACL J91-4003](https://preview.aclanthology.org/moar-dois/J91-4003.pdf)).
  - A noun's meaning carries four qualia roles: **formal** (what kind of thing), **constitutive** (what it is made of
    or contains), **telic** (its purpose) and **agentive** (how it came about).
  - A context that wants another type **coerces** the noun through one of these roles: "began the book" reads as
    reading or writing it.
  - Inferred mapping to the rejections:
    - "PNG" for a compression algorithm coerces through **constitutive** (PNG contains DEFLATE compression).
    - "Kali" for a pen-testing tool, through **constitutive** (it contains the tools).
    - "TSP" for a graph algorithm, through **telic** (the problem is what the algorithm is for).
    - "Ethereum" for a consensus protocol, through **constitutive** (the platform runs one).
    - "Atom" for a microarchitecture, through **formal**: the brand names a set of microarchitectures (Bonnell,
      Silvermont, …).
  - *Gives:* a closed list of the routes by which a player's answer is "about" the right thing at the wrong level.
    That list is what a policy can enumerate.
- **Nunberg's predicate transfer.** Nunberg 1995, "Transfers of meaning", *Journal of Semantics* 12(2) 109-132
  (checked (bibliographic and secondary): [Wikipedia: Predicate transfer](https://www.wikipedia.org/wiki/Predicate_transfer)).
  A transfer is licensed only by a *salient correspondence* between the two things. Inferred: this gives a usable test.
  The transfer is safe when the mapping from the guess to a member is **functional**, meaning one member in this
  category:
  - PNG has one compression algorithm, DEFLATE;
  - Ethereum's consensus today is proof of stake (guessed: since 2022);
  - TSP is solved by dozens of algorithms, Kali bundles hundreds of tools, and Atom spans several microarchitectures.
  So only PNG and Ethereum pass.
- **Markert & Nissim's metonymy resolution.** SemEval-2007 Task 8, [ACL S07-1007](https://aclanthology.org/S07-1007/);
  *Language Resources and Evaluation* 2009 (checked (abstract)). Metonymic readings of named entities (e.g. a company
  name used for its product, a country for its people) fall into a small set of **regular patterns** that annotators
  can label reliably. Literal, metonymic and mixed readings are distinguished. *Gives:* evidence that a per-category
  list of allowed and disallowed patterns is a feasible, reliable annotation scheme, not an endless case list.
- **Answer equivalence.** Bulian et al. 2022, "Tomayto, Tomahto. Beyond token-level answer equivalence for question
  answering evaluation", EMNLP 291-305 (checked (abstract): [arXiv 2202.07654](https://arxiv.org/abs/2202.07654)).
  - Equivalence is **asymmetric**: accept candidates "equivalent to or improve over the reference".
  - It is **question-dependent**.
  - Inferred mapping: a *more specific* answer than the category asks for (Reflected XSS for web attack) is fine, and
    nullion already accepts these as entries. A *broader* one (ransomware for a malware family) is quizbowl's "prompt
    on: too broad" case (`answer-games-and-aliases.md` §2a, checked there).
  - A *sideways* one (PNG for DEFLATE) is neither; it needs the functional test above.
- **Basic level (Rosch et al. 1976, §3).** People name at the most informative level they know. A systems player's
  basic level for "microprocessor" may be the ISA family (issue #6's PA-RISC and PDP-11 guesses). Level confusion is
  expected player behaviour, not carelessness (inferred).

**What none of them gives:** a rule for which policy is *fun*. Accepting metonymy makes the game more generous and
blurs tiers; rejecting it makes it stricter and fairer to people who read closely. That is a design choice for the
owner, not a research finding.

## 10. What this means for nullion (inference throughout, unless a line cites the repo)

### The diagnosis, refined
The owner's hypothesis, that there is no formal category definition, holds, with two refinements:

1. **A sharper definition alone will not stop disagreement.** Borderline items are unstable for people and models
   alike (§3, §7). What a formal definition adds is (a) a place where a borderline item, once decided, *stays decided*,
   and (b) a way to *measure* where it is underspecified.
2. **Several of the cases are not definition failures.** The definition and the *player-facing text* disagree:
   - The crypto scope line is fine. The owner kept the conjectures out (issue #6 comment), but the prompt doesn't say
     so.
   - Software-metric's "published definition in the SE literature" clause is invisible to players.
   - So the alignment check matters as much as the definition.

The repo already has most of the parts:
- scope specs with Sub-kinds / In / Out / Examples;
- `vet.py`'s four persona readers and judge;
- `REVIEW-subtitles.md`, which already matcher-checks each subtitle's phrases against the bank and found subtitle-bank
  contradictions;
- the misses logs.

What is missing is: one artefact every stage reads, clauses labelled N and S, examples tied to clauses, rulings
written back, level policy, and agreement measurement.

### Proposed definition format: the category card
Extend `scripts/bank/scopes/<id>.md` rather than add a new file, so there is one source. Today the bank file's `>`
line and the scope spec can contradict each other (proof-system, issue #6), so the bank's `>` line becomes derived
from the card or checked against it. Example, written for web-attack:

```md
# Scope: Name a web attack
prompt: Name a web attack
subtitle: An attack on websites, browsers or HTTP, by its expert name, not a tool or a single CVE
genus: attack technique                       # what the prompt noun is a kind of
level: a named class of attack (first-order kind); not a tool, a CVE, a payload, a defence

## Clauses
- N1 targets a web application, a browser, or HTTP/TLS as the web uses it
- N2 is a kind of attack, not one bug in one product
- S1 any attack that OWASP's Top 10 or Attacks pages, or CAPEC's web branch, list by name   # sufficient on its own

## Readings                                    # every reading of prompt+subtitle seen from players, vet or misses
- R1 attacks on web apps or HTTP: in
- R2 any attack on a web-facing service, incl. generic DoS and brute force: in via S1 where OWASP lists it, else out
- R3 attacks on LLM apps served over the web (prompt injection): owner ruling pending (issue #9)

## Level policy                                # one row per neighbouring level players name
| guess's level            | example          | policy   | subtitle covers it? |
| tool                     | sqlmap           | reject   | yes ("not a tool") |
| single CVE / named bug   | Heartbleed       | reject   | yes ("not a single CVE") |
| broader generic attack   | brute force      | reject unless S1 | no: needs a ruling |

## Boundary examples                           # each tests one clause; run as regression tests
- + SQL injection                  [N1 N2]   prototype
- + Denial of Service              [S1]      owner, 2026-12-07, issue #2 (the S1 positive)
- - buffer overflow                [N1]      near-miss: an attack, not on the web
- - sqlmap                         [N2/level] near-miss: a tool
- - phishing                       [N1]      near-miss: targets people

## Rulings                                     # the ledger: every owner decision, with source; stages may not contradict
- 2026-12-07 DoS in (S1 overrides N1's "web-specific"), issue #2
## Siblings
- bug (languages-tools/bug): injection classes live in web-attack; bug keeps defect kinds (issue #9, pending)
```

What each part is for:
- **Clauses labelled N and S** (OWL, §1): a judge reports which clause decided its verdict. That makes "cited OWASP
  and rejected anyway" a mechanical contradiction (S1 holds, so the answer is in, unless a ruling says otherwise).
- **Level line and level policy** (§9): addresses the 346. Each row is a Markert & Nissim-style pattern. Allowed
  policies:
  - **accept** (its own entry);
  - **alias of <member>**, only when the mapping is functional (one member: PNG → DEFLATE);
  - **redirect**: rejected with a message, quizbowl's prompt-on ("TSP is a problem; name an algorithm for it").
    Whether a redirect costs a guess is an owner call;
  - **reject**.
  - Invariant: a reject or redirect row must be covered by the subtitle, or carry a ruling saying why not.
- **Readings**: AmbigQA's enumeration (§5), drawn from vet personas, real misses and the sibling list.
- **Boundary examples**: Adzic and Winston (§8). Each N clause has a near-miss; each S clause has a positive that
  passes only through it. They are also the competency questions (§1).
- **Rulings**: the CrowdTruth and EvalGen lesson (§4, §7). An owner decision is data every stage reads, not a comment
  in an issue.

Not proposed: OWL, ShEx or any logic encoding. The cost outruns the benefit for ~220 categories whose judges are LLMs
reading text anyway (§1 limits).

### Proposed check stage: `align`, run before approval and after any card or subtitle change
1. **Readings from the text players see.** Readers given *only* prompt + subtitle: `vet.py`'s personas, plus one
   different model family, because same-family readers share blind spots. Each lists its reading and 8 answers.
   - A reading not in the card's Readings section fails the stage until the card records it as in or out.
   - Seeded with every rejected guess from `design/misses/` (issue #6's point that real misses beat simulated ones).
2. **Subtitle-only judge vs card judge** (the alignment test proper). Over the boundary examples, the readers'
   answers, and level-policy probes, compare two verdicts per item:
   - **J_text** sees prompt + subtitle;
   - **J_card** sees the full card.

   Every item where they differ is a place where the player cannot know the scope. It must be resolved by editing the
   subtitle, widening the card, or a ruling, and the stage reports these items. Level probes come from the qualia
   routes (§9): for each member, generate its container, its problem, its brand, its platform ("PNG", "TSP", "Atom",
   "Ethereum"), plus each sibling category's answers.
3. **Agreement as the definition's quality metric.** Three independent judges (mixed models) label the same set from
   the card. Report Krippendorff's α and each judge's self-agreement over two calls (§4, §7).
   - α below 0.667 means the card is underspecified. The items with split votes are listed with the clause each judge
     cited. They go to the owner as boundary questions, never to a majority vote.
   - This replaces "the last stage wins".
4. **Regression on the boundary examples, everywhere.** Every membership-judging stage (filter, escalate, triage,
   inbox-triage, precision, sweeps) is run first on the card's boundary examples. A stage that contradicts one of
   them fails loudly.
   - Mechanically, the bank must accept every + example and reject every − example through the game's matcher. That
     part is a plain test, like `obvious.test.ts`.
5. **Self-contradiction tripwires** (cheap, from the coordinator's data and issue #2). Each of these goes to an owner
   queue, never to a silent reject:
   - A name the pipeline's own recall rated obvious (Off-by-one, NPE) that a later stage rejects on scope.
   - A rejection whose reason cites a source that lists the item (the DoS pattern).
   - A rejection reason saying "unsure".
   - A name accepted in a sibling category that this one's scope plausibly covers (issue #9's proposed report).

### Mapped to the failure instances
| Failure | What catches it |
|---|---|
| DoS rejected for web attack though OWASP lists it | S1 clause + ruling; tripwire "reason cites a supporting source"; boundary + example blocks any stage that drops it |
| ETH / UGC / P≠NP for crypto hardness assumption | Readings step: "hardness assumption" generic reading surfaces from readers; owner ruled it out (issue #6), so the subtitle must say "used in cryptographic proofs; complexity conjectures don't count" (J_text vs J_card would flag the gap). Planted clique's inconsistency shows up as a split vote in step 3 |
| forks / stars for software metric | Three readings (SE measure, repo popularity, runtime perf); the "published definition" clause is invisible to J_text, so step 2 flags forks/stars until the subtitle states it or the card widens |
| spyware / ransomware for malware family | Level-policy row "broader kind → redirect: 'ransomware is a type of malware; name a family like WannaCry'"; sibling `malware-type` listed |
| "Lee" read as Lee's maze router | Identity (OntoClean): a boundary/judging rule that a name is checked for *every* referent within the genus before rejection; tripwire "unsure → owner"; the card's + example "D. T. Lee's algorithm (visibility graph)" once ruled |
| prompt injection: bug yes, web attack no (issue #9) | Siblings section + step 5's cross-category report |
| PNG, Kali, TSP, Ethereum, Atom (the 346) | Level policy rows, generated level probes in step 2, functional-mapping test for aliasing |

### Limits and risks of this proposal
- **More LLM calls.** Three judges plus two views is about 6 calls per item set (inferred). Running it on the boundary
  set and a sample, not the whole bank, keeps it bounded.
- **Bikeshed risk.** A card with eight sections across 220 categories is upkeep.
  - The lighter path: only N/S labels, boundary examples and rulings are mandatory.
  - Readings and level policy are filled only when step 1 or 2 finds a gap, which most categories may never hit.
- **Agreement isn't correctness.** Judges can agree and be wrong (§7). The owner's rulings stay the authority, and
  the memory note "owner is not ground truth" applies to rarity, not membership. Membership rulings are policy
  decisions, which that note allows.
