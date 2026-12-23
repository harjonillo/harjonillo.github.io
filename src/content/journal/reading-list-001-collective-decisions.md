---
title: How are collective decisions made?
date: 2026-12-23 10:00
summary: A working reading list/curriculum across physics/social sciences/cognitive science
thread: reading-list
entry: 1
---

## Context

The paper ["Speed-quality trade-offs shape the structure of decision-making collectives"](https://royalsocietypublishing.org/rsos/article/13/11/252103/484302/Speed-quality-trade-offs-shape-the-structure-of) 
motivated me to explore what are all the factors involved in a collective decision, such as voting for a national candidate
(which is [something I'm doing for my PhD](https://github.com/harjonillo/voting-unmixing-ph), but more on the observable and less on the mechanism)
or deciding what gets built next (still in the early stages, but I'm [experimenting how LLM agents share island resources](https://harjonillo.github.io/multiagent-island/)).

My gateway into sociophysics is the [Ising model](https://en.wikipedia.org/wiki/Ising_model),
along with a variation more rooted in social mechanisms called the [Sznajd model](https://en.wikipedia.org/wiki/Sznajd_model). 
Later on for my MS I learned more about the [Axelrod model](https://www.jasss.org/12/1/6/appendixB/Axelrod1997.html) that I 
thought was a lot more compatible with real-world information like the [World Values Survey](https://www.worldvaluessurvey.org).
For SPAR, I was also part of a [project working on an ABM](https://sparai.org/projects/f26/reck9hzkSGAMop7vj/) modeling [Gradual Disempowerment](https://arxiv.org/abs/2501.16946). 
All that to illustrate where I'm coming from, but now I am more concerned about
1. Where do insights from these models actually end up in the real world, in terms of a collective decision? (i.e. how can any of these be of use to improve the government in my country??)
2. How do environments and constraints contribute to each kind of structure/model? and
3. How does technology like social media and AI now affect all of these?

I had a ton of questions branching out from these, mostly thrown at Claude to find the relevant resources to answer my questions, and I guess it 
got out of hand... resulting in this reading list. Everything still is chosen for me to understand what are the factors 
behind collective decisions or actions, regardless if the group of interest is a group of humans, a multi-agent AI system,
or some mix of both. Because I am also interested in how theory turns into practice, I had Claude (*italicized*) tag each reference by type:
- **Theory**: *specific models or arguments without empirical data behind it (formal models, simulations, proofs, philosophical analyses*)
- **Empirical**: *experiments, observational data, or models tested against data, including those run on LLM agents*
- **Applied**: *tools, deployed systems, and reporting on real-world use*
- **Map**: *reviews, agendas, taxonomies, and books that pretty much define that field*

Each module is defined by my own questions and my own "seed" readings that are likely from physics/complex systems circles, 
but because Claude came up with a lot of these readings, I will continue updating this list as I read. I'd also like to 
try my best to expand my horizons from the physics regime into other fields like the social & cognitive sciences and maybe 
evolutionary biology with research relevant to this topic, but I assume there'd be some unavoidable bias in my final 
selection. 

So this is a working document of a bunch of questions, a bunch of readings, and no 
clear, direct answers, but I'm hoping this will help me inch towards those answers
(and serve as a convenient pool for journal club sessions too). I should probably write 
about some of these the way I would present them in a journal club; if I do so I will
also update this document with links to those.

<br>

## Working reading list
 
### 1. Collective decision-making
 
> What are the factors?
>
> How does structure (like plurality voting vs majority voting) influence the outcome, ceteris paribus?
>
> What causes one structure to arise more than another (authoritarianism vs democracy)?
 
**Reading**
 
- [ ] Aswamenakul, Marghetis and Smaldino (2026), ["Speed-quality trade-offs shape the structure of decision-making collectives"](https://royalsocietypublishing.org/rsos/article/13/11/252103/484302/Speed-quality-trade-offs-shape-the-structure-of), Royal Society Open Science
 
  *Theory. Why hierarchy or a flat structure arises.*
 
  Notes:
- [ ] List and Goodin (2001), ["Epistemic democracy: generalizing the Condorcet jury theorem"](https://doi.org/10.1111/1467-9760.00128), Journal of Political Philosophy
 
  *Theory. Plurality versus majority rule when there are more than two options.*
 
  Notes:
- [ ] Becker, Brackbill and Centola (2017), ["Network dynamics of social influence in the wisdom of crowds"](https://doi.org/10.1073/pnas.1615978114), PNAS
 
  *Empirical. Structure with everything else held equal: same kind of task, different network, different group accuracy.*
 
  Notes:
- [ ] Couzin et al. (2011), ["Uninformed individuals promote democratic consensus in animal groups"](https://doi.org/10.1126/science.1210280), Science
 
  *Empirical. Which members end up controlling a group's choice.*
 
  Notes:
- [ ] Powers and Lehmann (2014), ["An evolutionary model explaining the Neolithic transition from egalitarianism to leadership and despotism"](https://doi.org/10.1098/rspb.2014.1349), Proceedings of the Royal Society B
 
  *Theory. When voluntary leadership evolves and when it turns into despotism. A second model to set beside Aswamenakul et al.*
 
  Notes:
 
### 2. Aggregation rules and procedures
 
> Assuming the same opinions/decisions, how does interaction structure/network modify the final outcome? For example, majority voting vs plurality voting vs unanimous voting. Or like how it is with sports, teams getting matched up 1v1 with winners making it up until the finals, which I think also has variations.
 
**Reading**
 
- [ ] Plott and Levine (1978), ["A model of agenda influence on committee decisions"](https://authors.library.caltech.edu/43100), American Economic Review
 
  *Empirical. The foundational demonstration that the order of votes can decide the result, from a real committee and lab experiments.*
 
  Notes:
- [ ] Vassilevska Williams (2016), "Knockout Tournaments", chapter 19 of the [*Handbook of Computational Social Choice*](https://cgi.cse.unsw.edu.au/~haziz/comsoc.pdf)
 
  *Map. The sports example: brackets and sequential votes as one object, and when the seeding decides the winner.*
 
  Notes:
- [ ] Galam (2008), ["Sociophysics: a review of Galam models"](https://arxiv.org/abs/0803.1800), International Journal of Modern Physics C
 
  *Theory. Voting in layers: local majorities stacked into a hierarchy, in statistical physics terms.*
 
  Notes:
- [ ] Golub and Jackson (2010), ["Naïve learning in social networks and the wisdom of crowds"](https://doi.org/10.2139/ssrn.994312), American Economic Journal: Microeconomics
 
  *Theory. The network version: the same starting opinions reach a different consensus on a different network.*
 
  Notes:
- [ ] Kaesberg et al. (2025), ["Voting or consensus? Decision-making in multi-agent debate"](https://doi.org/10.18653/v1/2025.findings-acl.606), Findings of ACL
 
  *Empirical. The same question run on LLM agents, with seven decision protocols changed one at a time.*
 
  Notes:
- [ ] List, ["Social Choice Theory"](https://plato.stanford.edu/entries/social-choice/), Stanford Encyclopedia of Philosophy, revised 2022
 
  *Map. Sections 2.2, 2.3 and 3.3.4 cover May's theorem on majority rule, the jury theorem and plurality rule.*
 
  Notes:
 
### 3. Opinion dynamics models
 
> I’m interested in the theoretical physics/computational soc sci/cognitive models like Ising, Sznajd, and Axelrod models but I know just those 3 and want to see what else exists.
>
> What are the strengths and weaknesses of each one when it comes to structure, interaction mechanisms, and compatibility with real-world information? For example, I think the Axelrod model fits very well with survey-based data.
 
**Reading**
 
- [ ] Castellano, Fortunato and Loreto (2009), [“Statistical physics of social dynamics”](https://doi.org/10.1103/RevModPhys.81.591), Reviews of Modern Physics
 
  *Map. The physics catalogue of opinion, cultural and language dynamics models.*
 
  Notes:
- [ ] Galesic et al. (2021), [“Integrating social and cognitive aspects of belief dynamics: towards a unifying framework”](https://doi.org/10.1098/rsif.2020.0857), Journal of the Royal Society Interface
 
  *Map. Model families compared in one statistical physics framework, and fitted to survey panels.*
 
  Notes:
- [ ] Fernández-Gracia et al. (2014), [“Is the voter model a model for voters?”](https://doi.org/10.1103/PhysRevLett.112.158701), Physical Review Letters
 
  *Empirical. A noisy voter model with commuting data, set against county vote shares in US presidential elections.*
 
  Notes:
- [ ] Valori et al. (2011), [“Reconciling long-term cultural diversity and short-term collective social behavior”](https://arxiv.org/abs/1104.0186)
 
  *Empirical. The Axelrod model started from real survey respondents instead of random ones.*
 
  Notes:
 
### 4. Culture, belief and persuasion
 
> How does culture influence choices, core ideas held as truth vs others, and contribute to persuasion?
>
> How is this different between humans, human-AI, and multiagent AI systems?
>
> How does human culture now change with AI and affect everything?
 
**Reading**
 
- [ ] Muthukrishna and Henrich (2016), ["Innovation in the collective brain"](https://doi.org/10.1098/rstb.2015.0192), Philosophical Transactions B
 
  *Theory. How culture shapes what individuals know and choose. A paper-length stand-in for Henrich's book.*
 
  Notes:
- [ ] Mercier (2020), *Not Born Yesterday*
 
  *Map. Persuasion, and which claims people accept as true.*
 
  Notes:
- [ ] Acerbi and Stubbersfield (2023), ["Large language models show human-like content biases in transmission chain experiments"](https://doi.org/10.1073/pnas.2313790120), PNAS
 
  *Empirical. The human versus LLM comparison.*
 
  Notes:
- [ ] Ashery, Aiello and Baronchelli (2025), ["Emergent social conventions and collective bias in LLM populations"](https://pmc.ncbi.nlm.nih.gov/articles/PMC12077490/), Science Advances
 
  *Empirical. Culture in multi-agent AI systems.*
 
  Notes:
- [ ] Hackenburg et al. (2025), ["The levers of political persuasion with conversational AI"](https://arxiv.org/abs/2507.13919), Science
 
  *Empirical. Persuasion in human-AI settings.*
 
  Notes:
- [ ] Brinkmann et al. (2023), ["Machine culture"](https://pure.mpg.de/pubman/item/item_3560186_7/component/file_3590030/316%20Brinkmann_Machine_2023_PP_final_ES.pdf), Nature Human Behaviour
 
  *Map. How human culture changes with AI.*
 
  Notes:
 
* [ ] Memo: Smith, Guo and colleagues (November 2026), ["Inter-Agent Influence: Can AI Agents Persuade, Deceive, and Coerce Each Other?"](https://www.cooperativeai.com/post/inter-agent-influence-can-ai-agents-persuade-deceive-and-coerce-each-other), Cooperative AI Foundation blog. About 5 minutes
 
  *Applied. A summary of their NeurIPS 2026 paper: six agent models against three overseer models, over 52,000 transcripts. Persuasion between AI agents.*
 
  Notes:
 
Gap: nothing on this list yet addresses why some beliefs are held as core truths. Search terms to try: sacred values, identity-protective cognition, cultural attraction.
 
### 5. Attribution, accountability and credit
 
> In any group, how can we keep those making the “wrong choice” (or any choice that keeps a group at a disadvantage) accountable? Similarly, how can we give credit? Especially in collective settings with multiple steps involved in arriving at a decision. In any society that has some sort of reward model, be it academia or public service or industry, this is important in making sure people get the credit (or punishment) they deserve.
>
> What does this mean when AI is involved, which is trained on humanity's work thus far, with some data acquired illegally?
 
**Reading**
 
- [ ] Thompson (1980), ["Moral responsibility of public officials: the problem of many hands"](https://doi.org/10.2307/1954312), American Political Science Review
 
  *Theory. Accountability when many people contribute to one outcome.*
 
  Notes:
- [ ] Chockler and Halpern (2004), ["Responsibility and blame: a structural-model approach"](https://doi.org/10.1613/jair.1391), Journal of Artificial Intelligence Research
 
  *Theory. Degrees of responsibility instead of all or nothing.*
 
  Notes:
- [ ] Triantafyllou, Singla and Radanovic (2022), ["Actual causality and responsibility attribution in decentralized partially observable Markov decision processes"](https://arxiv.org/abs/2204.00302)
 
  *Theory. Decisions reached through multiple steps by multiple agents.*
 
  Notes:
- [ ] Zhang et al. (2025), ["Which agent causes task failures and when?"](https://arxiv.org/abs/2505.00212), ICML
 
  *Empirical. Accountability when the group is made of AI agents.*
 
  Notes:
- [ ] Shen and Barabási (2014), ["Collective credit allocation in science"](https://doi.org/10.1073/pnas.1401992111), PNAS
 
  *Empirical. Credit: an algorithm that estimates each coauthor's perceived contribution to a paper.*
 
  Notes:
- [ ] Ghorbani and Zou (2019), ["Data Shapley: equitable valuation of data for machine learning"](https://doi.org/10.48550/arxiv.1904.02868), ICML
 
  *Theory. Credit when AI is involved: scoring how much each training data point contributes to a model.*
 
  Notes:
 
* [ ] Memo: Anderson (August 2026), ["Lessons from Recent Multi-Agent Safety Incidents"](https://www.cooperativeai.com/post/lessons-from-multi-agent-safety-incidents), Cooperative AI Foundation blog. About 15 minutes
 
  *Applied. Reviews three real incidents and draws four lessons about failures that appear only at group level. It does not offer a way to trace responsibility across agents, which is the gap this section is about.*
 
  Notes:
 
Gap: the legal status of training data is being settled in court cases and reporting, not in papers, and nothing on this list covers it.
 
### 6. Plurality
 
> Mostly I’m just curious about this, as a structure. Basically what is this, what does it claim to solve, and where is it working now?
>
> All I know about it is citizens getting shit done without the government, and Taiwan.
 
**Reading**
 
- [ ] Memo: Buterin (August 2024), ["Plurality philosophy in an incredibly oversized nutshell"](https://vitalik.eth.limo/general/2024/08/21/plurality.html). Long, over 7,000 words
 
  *Map. All three questions: a definition, the problems it targets, the tools (Polis, Community Notes, quadratic funding), real uses, and open problems. A better first read than the book.*
 
  Notes:
 
* [ ] Weyl, Tang and collaborators (2024), *Plurality*, opening chapters
 
  *Map. What it is and what it claims, in its proponents' words.*
 
  Notes:
* [ ] Small, Bjorkegren, Erkkilä, Shaw and Megill (2021), ["Polis: scaling deliberation by mapping high dimensional opinion spaces"](https://doi.org/10.6035/recerca.5516), Recerca
 
  *Applied. How its main tool works.*
 
  Notes:
* [ ] Aspinwall (2023), ["Taiwan Tried to Digitize Democracy. It Was a Huge Flop"](https://ca.news.yahoo.com/taiwan-tried-digitize-democracy-huge-084810185.html), The Daily Beast, with the reply ["Was vTaiwan such a big flop, after all?"](https://thelivinglib.org/?p=57365)
 
  *Applied. Where it is working now, starting with Taiwan.*
 
  Notes:
* [ ] Computational Democracy Project, [Polis case studies](https://compdemocracy.org/Case-studies)
 
  *Applied. Where it is working now, including a Philippine case.*
 
  Notes:
 
### 7. AI and democracy, AI and authoritarianism
 
> Related to my questions in the first section, but focusing on AI x democracy vs AI x authoritarianism.
 
**Reading**
 
- [ ] Tessler et al. (2024), ["AI can help humans find common ground in democratic deliberation"](https://deepmind.google/research/publications/65220/), Science
 
  *Empirical. AI as a mediator inside a democratic process.*
 
  Notes:
- [ ] Tessler et al. (2026), ["Can AI mediation improve democratic deliberation?"](https://arxiv.org/abs/2601.05904)
 
  *Map. The limits of AI mediation, by the same authors.*
 
  Notes:
- [ ] Farrell and Shalizi (2026), ["AI as Social Technology"](https://knightcolumbia.org/content/ai-as-social-technology), Knight First Amendment Institute
 
  *Map. AI as a structure for organizing people, compared with markets, bureaucracy and democracy.*
 
  Notes:
- [ ] Beraja, Kao, Yang and Yuchtman (2023), ["AI-tocracy"](https://doi.org/10.1093/qje/qjad012), Quarterly Journal of Economics
 
  *Empirical. AI and authoritarianism: local unrest in China led to more government purchases of facial-recognition AI, which then reduced later unrest.*
 
  Notes:
- [ ] Sania, Ziosi and Barez (2026), ["From democracies to autocracies: how AI systems enable authoritarianism by design"](https://doi.org/10.48550/arxiv.2606.17286)
 
  *Preprint. Only the title and authors have been checked.*
 
  Notes:
 
* [ ] Memo: Cooperative AI Foundation and Existential Hope (August 2026), ["'Supercooperation: The Future of AI for Democracy' workshop takeaways"](https://www.cooperativeai.com/post/supercooperation-the-future-of-ai-for-democracy-workshop-takeaways). About 5 minutes
 
  *Map. A recap of a July 2026 workshop of about fifty researchers and practitioners. Where AI helps democratic processes, with a reported consensus that most current tools would fail under real political pressure.*
 
  Notes:
* [ ] Report: Davidson, Finnveden and Hadshar (April 2025), ["AI-Enabled Coups: How a Small Group Could Use AI to Seize Power"](https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power), Forethought. Long, with a summary section
 
  *Theory. Scenario analysis with no data. AI and authoritarianism: how AI could let a small group take and keep power, and what would prevent it.*
 
  Notes:
 
### 8. Environments
 
> How do various environments, real-life and digital, drive people towards certain behaviors and decisions? This applies to both humans and agents.
>
> For humans, an example would be how the evolutionary development of sugar and fat rewards in humans have led to our survival past the hunter gatherer stages but in modern environments lead to poor health outcomes.
>
> For agents, the analogous thing could be whether RLHF/RL(AI)HF in training/test environments lead to unexpected behaviors in real deployed environments.
>
> Then the feedback loops between human-AI-environment.
 
**Reading: humans**
 
- [ ] Li, van Vugt and Colarelli (2018), ["The evolutionary mismatch hypothesis: implications for psychological science"](https://doi.org/10.1177/0963721417731378), Current Directions in Psychological Science
 
  *Map. The general statement of the sugar and fat example.*
 
  Notes:
- [ ] Brady, Jackson, Lindström and Crockett (2023), ["Algorithm-mediated social learning in online social networks"](https://doi.org/10.1016/j.tics.2023.06.008), Trends in Cognitive Sciences
 
  *Map. Digital environments: the same mismatch argument applied to engagement algorithms and social learning.*
 
  Notes:
- [ ] Guess et al. (2023), ["How do social media feed algorithms affect attitudes and behavior in an election campaign?"](https://doi.org/10.1126/science.abp9364), Science
 
  *Empirical. How much a design change really moves people: behavior and exposure shifted, attitudes did not.*
 
  Notes:
 
**Reading: agents**
 
- [ ] Hubinger et al. (2019), ["Risks from learned optimization in advanced machine learning systems"](https://doi.org/10.48550/arxiv.1906.01820)
 
  *Theory. Section 1.1 makes the evolution analogy: evolution selected for genetic fitness and produced humans who pursue proxies like food and mating instead. It is about proxies diverging from the selecting objective, and does not use a sugar or changed-environment example.*
 
  Notes:
- [ ] Memo: Anthropic (November 2025), ["From shortcuts to sabotage: natural emergent misalignment from reward hacking"](https://www.anthropic.com/research/emergent-misalignment-reward-hacking), with the paper by MacDiarmid et al. at [arXiv:2511.18397](https://arxiv.org/abs/2511.18397)
 
  *Empirical. The training-versus-deployment question: cheating learned in real training environments generalized, and chat-style safety training did not fix agentic behavior.*
 
  Notes:
 
**Reading: feedback loops**
 
- [ ] Pedreschi et al. (2024), ["Human-AI coevolution"](https://doi.org/10.1016/j.artint.2024.104244), Artificial Intelligence
 
  *Map. The feedback loop as a subject of its own.*
 
  Notes:
- [ ] Glickman and Sharot (2025), ["How human-AI feedback loops alter human perceptual, emotional and social judgements"](https://doi.org/10.1038/s41562-024-02077-2), Nature Human Behaviour
 
  *Empirical. What the loop does to people's judgment.*
 
  Notes: