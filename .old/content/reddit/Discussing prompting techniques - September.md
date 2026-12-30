# Discussing prompting techniques - September

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 85 upvotes · **Date:** September 25, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1wpp0yn/discussing_prompting_techniques_september/

---

Hey everyone!

After the prompt discussion from August ([here](https://www.reddit.com/r/SillyTavernAI/comments/1w3q6mj/discussing_prompting_techniques_august/)), I had enough inspiration to work on and release experimental versions of Voyage v4 ([here](https://www.reddit.com/r/SillyTavernAI/comments/1wnana0/gemma_4_preset_voyage_v4exp/)). The whole chibi debacle (see [this](https://www.reddit.com/r/SillyTavernAI/comments/1wj16g8/its_not_just_greg_a_plea_from_a_rabbit/), [this](https://www.reddit.com/r/SillyTavernAI/comments/1wknqg4/well_this_is_fucked_up/) and [this](https://www.reddit.com/r/SillyTavernAI/comments/1wkty52/about_the_chibi_situation_reposted_due_to_request/) for context) finally gave me the motivation to sit down and write a beginner guide to making presets (found [here](https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner_series_creating_your_own_preset/)).

There has also been a steady increase of prompts and techniques being shared in comment sections this path month, I hope that continues! Knowledge is to be shared after all.

To complement the beginner preset guide, in this post I want to focus on more beginner-oriented topics that couldn't make the cut into the guide.

Alright, let's get started!

# Using XML comments

Back in early 2025 I discovered this in a post from 2024, and I've been using it ever since (Moonlight and Voyage use it extensively). I haven't seen other preset makers do this, so I thought it would be neat to highlight!

You can use XML comments in ST to hide the output for the user. This is particularely useful for generating characters when using narrator cards, or simple tracking:

    GM TURN:
    
    <!--
    * Name: Anya
    * Body: ...
    * Voice: ...
    * Backstory: ...
    -->
    
    When you walk through the door, a girl greets you. "Hello stranger, I am Anya. It is my pleasure to meet you."
    
    <!--
    GM: Front "Project SolarWind" started.
    -->

The only part the user sees is the narration.

It also helps inprove long-term coherency, as the NPC or events are injected directly into context.

If you on long term want to store it inside a lorebook, simply edit the assistant message and move the XML comment into a lorebook.

# Should we use Chain of Thought (CoT) prompts?

One of my favorite posts this month one has been about testing CoT instructions against procedual instructions (found [here](https://www.reddit.com/r/SillyTavernAI/comments/1weljxs/do_cot_prompts_help_a_scuffed_test_effortpost/)). It's worth a read if you haven't already.

For context, CoT prompts refers to prompts being written as question or checks:

    1. Draft your reply.
    2. After drafting, review the draft:
      * Did I use contrastive negation?
      * Did I not stick to the formatting specified?
    3. If one of those questions is yes, fix the draft.
    4. Output the reply

Notice the "Did I...?" question here. It can also be written as:

    When replying, make sure:
    
    * That plot has progressed
    * To comply to the formatting
    * That the characters are represented faithfully

Here it's written as a check ("make sure").

This differs from procedual instructions:

    The session follows a turn-based order:
    
    1. PC sends actions/reactions/dialogue
    2. GM advances advances the plot:
      - Show the consequences of PC actions
      - Create new NPCs, places or events
      - Progress the ongoing event

The conclusion of the post is that CoT prompts are redundant.

After testing it out and experimenting with it on my end using Gemma 4 31B, I share the findings (at least for that model). In most instances it just increased token count without improvement in output quality.

# Specific wording

It really cannot be stressed enough how important this is.

In the beginning I used to write instructions like:

    Don't use "It's not X, it's Y"

The problem here is monkey paw:

* If you use small or older models, it (sometimes) ignores the "Don't" bit and you get the pink elephant problem.
* If you use a sufficently modern LLM, can interpret it as "Only THAT SPECIFIC phrase is no-go", meaning it will now switch to "It didn't do X. Instead, it did Y".

Rule of thumb is that the LLM will ALWAYS take the path of least resistance, unless the behaviour is too deep ingrained.

A solution is to use specific phrasing, and tell the LLM what to do instead:

    Use only the positive statement over contrastive negation.

Here we specifiy what to do instead of the other statement.

If you do this instead:

    Don't use contrastive negation, instead use the positive statement only.

You run into a different problem. Suddenly your character will write:

    She didn't just sit. Instead, she stood and grabbed a cookie.

The reason is that whenever you do something you forbid it to, it can be interpreted as clearance to do it implicitly. The way you write your system prompt also reinforces how the LLM writes. Keep that in mind!

# Debugging prompts

During my experimentation with eval-v1 and voyage-v4-exp, I frequently ran into issues: Unexpected behaviour, prose quality suddenly degrading or instructions not being followed.

**Don't know the construction?**

Usually when something pops up of which I don't know the professional term, I head to <insert your LLM of choice> and ask:

    Me: Hey! I see "It's not cookies, but a feast" in a piece of text. What are the professional writing terms for this?
    
    LLM: Epanorthosis, contrastive negation, auxesis, contrastive emphasis

Great! Now I got very specific words to describe the concept.

**Looping and not adhering**

Usually when I get those issues, it's me giving them instructions that are:

* Too ambigious
* Conflicting with other instructions
* Causing the model stress (see functional emotions section of the presets beginner guide)
* Trying to remove too deeply ingrained behaviour (e.g. Gemma 4's `[adj], [adj] [noun]`)

Inspecting the reasoning model's thinking block (if exposed like with Gemma 4 or DeepSeek) helps figuring out what went wrong.

# Context attention

It's well known by now that LLM attention is the strongest at the beginning and the end of it's attention, meaning whatever is at the beginning of the conversation (your system prompt) and at the end of the conversation (your latest message) is the most strongly focussed on. The further it is from there points, the weaker the attention is on those things.

This is why the system prompt and post-history instruction fields are so powerful, but also that how you stack your prompts in ST's Chat Completion Prompt Manager matters significantly.

When stacking, make sure to put the most important instructions at either the top or bottom of the stack, and let less important prompts get closer to the middle (just before where lorebooks live).

# Preset size

As more and more presets have come out, it has becomes clear that system prompt size matters less for modern cloud LLMs, but more that prompts don't conflict with each other and that you don't overwhelm it with too many different concepts at once

For \~30B LLMs, their internal workspace simply doesn't permit that luxury for either case.

Personally I still subscribe to the old school of thought: the more tokens I spend on writing rules, the less tokens I spend on the actual story itself, and the more restrictive (less creative or surprising) the LLM becomes.

Sometimes whenever I get too tempted to increase the preset size above 3K or want to stack 100+ rules, I have to remember that LLMs aren't game engines (even if I wish they were!)

# That's it for now!

Sorry if this post feels less focussed than the others, I've suffering from cholinergic urticaria (heat hives) the past days, so I've been writing it bit by bit on my netbook whenever I wasn't in pain.

I would love to hear your thoughts, ideas, findings and opinions from editing and creating prompts and presets, or on this post.

The artwork is "Fukuroda Waterfall, Ibaraki" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/fukuroda-waterfall-ibaraki/)).

---

## Comments (11 fetched)

---

**u/CalmAnal** · 22 points · Sep 25, 2026

Offmetagamer from AIDungeon has a doc that contains like all literary constructs. Select those you don't want to see and block them with a instruction.

https://docs.google.com/document/d/1na9MeTcx0QY6MkZdQSkFQFL91sT8BSiJ_6gxrC5sNEU/edit?tab=t.l6swn0f9b9q4#heading=h.oxjitib4yayv

---

> **u/Ok_Strategy_2420** · 9 points

> u/leovarian u/dptgreg

> > **u/leovarian** · 8 points

> > thanks , damn fine read 

> **u/Ok_Strategy_2420** · 8 points

> Holy shit thank you so much

> **u/Inprobamur** · 2 points

> That's a lot of greek.

> > **u/roselan** · 3 points

> > That's a paradiastole.

> > **u/CalmAnal** · 3 points

> > > Select those you don't want to see and block them with a instruction.
> > 
> > That's what I said. :D

**u/Casus_B** · 5 points · Sep 25, 2026

This is a good thread.  With respect to your **"Debugging Prompts"** section, I would caution that LLMs have a tendency to hallucinate terms.  

Actually I ran a few experiments on this specific use case awhile back: I'd ask several different models the same question, requesting advice with prompting strategies, i.e. 'I've noticed X behavior in your prose; how would you go about prompting it out?'

I found that each model answered the question differently, which is no surprise, but the point is that each one might use (or make up) terminology that the other models don't recognize.  So the way I resolve the issue is then to search for human-written references to the term in question.  

For example, a few weeks ago I was trying to prompt against the gratuitously breathless pacing that many new models exhibit, you know, where every paragraph is followed by a dramatic single line.  u/DirectionBusiness483 described the phenomenon admirably in a [recent post](https://www.reddit.com/r/SillyTavernAI/comments/1wogwea/whats_that_one_ai_slop_wordbehaviour_that_irks/pbn0nnn/).

Anyway, one of the more promising AI answers on that subject referred to 'staccato paragraphs.'  I liked this term.  It certainly makes intuitive sense to me, but no other model recognized it, and a google search yielded zero human discussion of the term.  Instead, people referred to 'staccato sentences,' which is another slop-ism that I abhor, but not exactly what I was interested in at the moment.

Long story short, I ditched the idea of finding a term for the phenomenon, and simply opted to describe it in my [prompt](https://github.com/Casus-B/Casus-custom-Chatfill-II) instead:

> - Structure paragraphs around complete narrative units. Avoid staccato pacing via line breaks.

This seems to work pretty well.

By the same token, if you look up "epanorthosis," you'll find that the term [doesn't really fit](https://en.wikipedia.org/wiki/Epanorthosis) what we usually mean when we complain about "not X but Y" slop.  It's close, but not exactly what we're looking for.  I've also seen presets use the term "[litotes](https://en.wikipedia.org/wiki/Litotes)" to describe the slop in question, but litotes aren't quite the same thing, either.

"[Contrastive negation](https://gc.ai/blog/ai-writing-pattern-to-know-contrastive-negation)" is the best term for the slop we're after, though it isn't a term in wide circulation.  LLMs seem to understand it quite well, in any case.  To be safe, I ban all three: epanorthosis, litotes, and contrastive negation.  I also tell the model to prefer positive constructions and to avoid negation in narration, more generally.

Had a similar episode with "speech tags," which a fair few presets try to ban or minimize.  Well, "speech tags" is a fine term if you're talking to a human being, who can intuit what you mean, but I couldn't find any human writer using the term.  But a LOT of human writers have discussed the term "dialogue tags."  Changing your prompt to refer to the latter should produce a noticeable result.  All of this rambling is simply to say that precision matters when you're instructing a clanker.

-------

With respect to your **Chain of Thought** section, I agree.  Actually of late my preference is to dial UP reasoning effort, and then run NON-reasoning models.  My prompt's gentle [post-history nudge](https://github.com/Casus-B/Casus-custom-Chatfill-II#what-makes-chatfill-ii-special) becomes something of a defacto COT, but with less rigidity.  

This seems to give me a happy medium between the creativity of non-reasoning models and the rule following of reasoning models.

Only problem, in Sillytavern, is that the [reasoning effort](https://docs.sillytavern.app/usage/prompts/reasoning/#reasoning-effort) you set in ST isn't necessarily the reasoning-effort setting received by the provider.  This can lead to errors, for example, if you use 'high' reasoning in ST, NanoGPT will interpret that as "medium," and some models don't allow medium reasoning (e.g. Mimo 2.5 Pro).  Oddly enough I haven't seen reasoning effort issue in Lumiverse.

---

> **u/Kahvana** · 5 points

> Thank you for sharing all your insights, it's genuinely helpful and really well written.
> 
> In regards to reasoning, it sounds somewhat akin to what u/Isennn is doing in Deus Ex Machina V2/2.5 as explained in the August prompt discussions ([here](https://www.reddit.com/r/SillyTavernAI/comments/1w3q6mj/comment/p72p546)). The more I read it, the more I believe you both might have a really good point.
> 
> >Chatfill II's emotional economy switch addresses what is probably my biggest pet peeve about AI roleplay or collaborative fiction: the tendency of AI to ruminate endlessly on a given emotional beat.
> 
> I saw this on the github page, which reminded me I probably need to make another thread soon on this. In Voyage v4 EXP 2, I fixed the issue in a different way.
> 
> What is in real life the goal for talking? To get something we want. This can be friendship, understanding, ego, exchanging information, whatever. To an LLM this is not clear, it only sees how dialogue is performed in stories but not the social function of it.
> 
> So in Voyage v4 EXP 2, I tell the LLM the social function: that dialogue are actions in order for the character to get something they want. To \[obtain/harm/protect/exchange/show/etc\] \[knowledge/information/ego/friends/rivals/emotion/items/etc\].
> 
> This results in a lot less dialogue because each line is now written with a clear purpose.
> 
> You can see how I did it here:  
> [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v4-exp2.json#L290](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v4-exp2.json#L290)

> > **u/Casus_B** · 4 points

> > Thanks, I'll definitely look over your preset.  I know I've looked over past versions of it, and I was impressed.  The notion of framing all dialogue in terms of motivation interests me a great deal.
> > 
> > And yeah, absolutely, u/Isennn and I are fully aligned, based on that post.  I endorse everything Isennn said in it.  Actually reading over Isennn's post reminds me of one thing I should have mentioned above: I don't think local Gemma 4 really works for the non-reasoning-model-pseudo-COT approach.  Or at least I've never gotten it to work.  
> > 
> > It does work with larger cloud models, or indeed with Gemma 4 served via the cloud.  The 26b in fact overthinks with my prompt, unless I disable the antislop toggle.  The 31b model thinks a long time but ends up outputting absolutely beautiful answers.  Seriously, I'm impressed with Gemma 4 anew almost every day.  It isn't as smart as the bigger cloud models, but it follows instructions better than most models do, almost to a fault, and it writes beautifully.
> > 
> > EDIT: Also I want to thank you for calling my attention that [Anthropic J-Space paper](https://arxiv.org/abs/2607.15495) in a previous post of yours.  Extremely interesting, and a further motivation to keep presets slender.

> > > **u/Kahvana** · 2 points

> > > Thank you very much! For my presets (Especially Voyage v4 EXP 2), what did you like in particular and what would you improve or change?
> > > 
> > > I got to say that I really like reading your README. If it's not too much to ask, could you write a post on how you write prompts and your thoughts and findings on them? I think there is a lot I and others could learn from it.
> > > 
> > > Since we're on the topic, another thing:
> > > 
> > > >Some people swear that LLMs write better in the 'writer' role. Some even insist that if you have the word 'roleplay' anywhere in your prompt, the prose will degrade. I can't say I've ever noticed either phenomenon.
> > > 
> > > This mostly comes from the Mistral Nemo and Mistral Small 3.2 models era; there it did improve prose. I hear more people saying these days that for cloud models it doesn't matter. For Gemma 4 31B specifically it does seem to matter for me, in a different way:
> > > 
> > > * Including roleplay causes various forms of slop to be used (much like using vulgar language for smut)
> > > * Including writing causes Gemma to write grandiose and caricaturistic
> > > * Using TTRPG names like "Powered by the Apocalypse" (PbtA) seems to work best
> > > 
> > > It also matters how you frame your prompt; if you use many game terms or TTRPG mechanics, NPC seems to works better and leads to less confusion. If you use writing terms exclusively (e.g. "write narrative arcs"), character works better.
> > > 
> > > Overall, it seems to be quite model dependent on how these tokens affect the quality of roleplay, and if it is noticable when a model has a sufficiently large backbone (e.g. 600B) to (not) make those corrolations.
> > > 
> > > >J-space paper
> > > 
> > > No problem! It's really an interesting read. I can very much also recommend you check out their functional emotions paper, which has been far more influential for me, and explains a lot why certain phrasing triggers certain reactions or doomloops.
> > > 
> > > The tl;dr of it is: when using positive prompts over negative, the model becomes "happy, creative" over "afraid" (to break rules). When giving it permissions to fail, it becomes "calm". The combination of low arousal and high happiness leads to more creativity from the model.

> **u/DirectionBusiness483** · 2 points

> Glad I can finally be recognized for what I'm best at.
> 
> Bitching and whining about things.

**u/DornKratz** · 5 points · Sep 25, 2026

> Don't use "It's not X, it's Y" 

Another thing I've noticed is that the LLM is much more likely to get into rewriting loops with instructions like these. A metaphor I like using is that positive statements are like pulling the LLM in the direction you want, while negative statements are like pushing it away from what you don't want. The latter is more likely to make it veer off course and spin in circles.

---

**u/pornjesus** · 3 points · Sep 25, 2026

I just wanted to say, I now look forward to this series more than new preset drops, new weekly model megathreads etc. Thank you for doing this each month.

---

> **u/Kahvana** · 3 points

> Thank you, really!
> 
> Is there any topic, idea or problem you would like to see discussed next time? What did you like from these posts, and what could be improved?
> 
> Helps me with how I can improve the series!

> > **u/pornjesus** · 2 points

> > Nothing with regards to prompting, you're really insightful no matter what you're focusing on each month, man.
> > 
> > But there's hardly any discussion on this subreddit (or anywhere) on something that is at the heart of this entire LLM writing ecosystem: randomness.
> > 
> > We don't, at any point of time as end users, know which parts of the prompt the LLM is focusing on (even the reasoning block is just an abstraction of what the thinking process is like), how it's deviating its responses with each new swipe even if it is focusing on the exact same part of the prompt, which of the ten "this is very important" things it is actually considering to be important, how the sampling parameters actually translate internally, and if using API based models, then what quant we're actually getting at any given point of time.
> > 
> >   
> > We're essentially gambling, and poor responses and good responses from the AI are both a part of the reinforcement of spinning the wheel again and seeing what happens. The backend work: changing the prompt, changing responses, etc etc, are a part of the optimization framework of what is essentially a spin the wheel exercise.

> > > **u/Kahvana** · 2 points

> > > >Nothing with regards to prompting, you're really insightful no matter what you're focusing on each month, man.
> > > 
> > > Thank you!
> > > 
> > > >How samplers affect models
> > > 
> > > Old post, but still relevant today:  
> > > [https://www.reddit.com/r/SillyTavernAI/comments/1bxo0t0/this\_site\_will\_let\_you\_see\_how\_each\_sampler/](https://www.reddit.com/r/SillyTavernAI/comments/1bxo0t0/this_site_will_let_you_see_how_each_sampler/)  
> > > [https://artefact2.github.io/llm-sampling/index.xhtml](https://artefact2.github.io/llm-sampling/index.xhtml)
> > > 
> > > >We're essentially gambling
> > > 
> > > Cloud users, yeah. Locally there are many tools you get to use for introspection, and you get the original thinking block so you know what's up.
> > > 
> > > I do feel bad for cloud users though. Even more so for the average joe who has no idea what 2x or 5x context actually is, or that they even get what they pay for:  
> > > [https://www.engadget.com/2253767/anthropic-users-are-taking-the-company-to-court-over-max-subscription-terms/](https://www.engadget.com/2253767/anthropic-users-are-taking-the-company-to-court-over-max-subscription-terms/)

**u/meatycowboy** · 3 points · Sep 25, 2026

Here are some of my tips for modern ST prompt engineering:

* **Prompt post-processing should ONLY be set to Strict or Semi-Strict.** Roles do in fact matter immensely in Instruct models.
* Use Markdown for system prompts if you're using a big model. That's the standard nowadays.
* HTML/XML-like tags or JSON are good for things that are particularly long and would benefit the model from an explicit "end" tag, like World Info entries or character sheets.
* When you want the LLM to do something or not do something, providing both good examples and bad examples of the behavior is especially effective. Telling a model simply "don't use not x but y" is likely to get ignored. Provide examples of bad prose that use what annoys you, and what the correct prose should be.
* Frame the RP/RPG as a "simulation" in your prompts, rather than a "roleplay," "game," or "interactive novel." Roleplay and RPG framing adds significant bias towards cliché, slop and trope-filled output. "Simulation" avoids those things a bit.
* Make sure your instructions are unambiguous. If your instructions can be interpreted in multiple ways, either adjust the wording, or provide examples/counterexamples.
* **Do not put system instructions after an assistant or user role message**. The system role prompt/message can ONLY be at the very top of the total prompt in Chat Completions models. Contemporary LLMs are designed to prevent user messages from overriding the system prompt. Put your jailbreak in the system role at the beginning of the total prompt, not in a user or assistant message. The model will flag it as a bypass or prompt injection attempt.
* Avoid using Post-History Instructions for core rules or jailbreaks, as Sillytavern in Strict or Semi-Strict mode demotes them into untrusted user-role turns that models treat as prompt injection. Reserve post-history depth injection strictly for author's notes and reminders.
* Exercise extreme caution if you mess with assistant messages, as it can and will significantly affect LLM output in future turns.

---

> **u/nuclearbananana** · 2 points

> > Exercise extreme caution if you mess with assistant messages, as it can and will significantly affect LLM output in future turns.
> 
> 
> Haha, I edit almost every single assistant message to cut slop, correct facts etc. LLms are a bit better at understanding their own writing, but unless you have preserved reasoning enabled it's not much of a difference.
> 
> If you have preserved reasoning enabled then yes it will get very confused 

> **u/Kahvana** · 1 points

> Good tips all around, thanks for sharing!
> 
> [edit]  
> On framing, I think name-dropping TTRPG systems specifically (PbtA, D&D5e) works better than using the simulation framing.
> 
> Simulation in itself is colder and more robotic (on Gemma 4), whereas mentioning PbtA directly helps both understand the turn order better (player does an action, gm responds) and still has the fictional roleplay framing without explicitly naming it.

**u/majesticjg** · 3 points · Sep 28, 2026

Solid post.

In my experience, having a Scene State/Scene Ledger/Internal States block at the end of the generation really helps cohesion, particularly if you're running some older models. As a test, I've been running my preset against GLM 5.3, 5.3 Flash and GLM 4.7 to see the differences. Yes, 5.3 is better, but not be nearly as much as you would expect considering the difference in the heft of the model.

Another thing I've found for immersion with modern stories: Give your story a date and location, even if it's "Modern Day, Fulton County, GA" or "Cornwall, England, 1067 AD." Not only will the model pull real geography (sometimes very accurate for modern settings) but it gives it a stronger foundation for NPCs that it might have to invent. Claude Opus is the best at this, but even the lower-tier models do a lot better with this information. 

As everyone knows, modern models can run million-token contexts, but I clamp mine at 200k. With a half-decent summarizer and an injected Scene State, cohesion is frankly excellent and character fidelity is, too. 

Finally, for people that complain about censorship: GLM 4.7 seems to do whatever you want, it's just up to you to prompt around its idiosyncrasies. Also, Nano-GPT has an uncensored version of GLM 5.3 that appears to be legit. 

---

**u/-Ancient-Access-** · 3 points · Sep 30, 2026

Awesome post, thanks. 

---

> **u/Kahvana** · 3 points

> Glad you like it!

**u/Ok_Strategy_2420** · 2 points · Sep 25, 2026

> Sometimes whenever get too tempted to increase the preset size above 3K or want to stack 100+ rules, I have to remember that LLMS aren't game engines (even if I wish they were!)

Hehehehehe FrankenSIM 4.0 coming soon (yes this is fully being tested with very positive results on glm)

https://github.com/Ryah/ST-Freaky-D20-Preset/blob/main/AetherKit-SDK.md

---

**u/lsennn** · 2 points · Sep 26, 2026

Great post as always!  
  
As a tip if you want to use cloud models: Kimi K2.6 is a model I use almost exclusively to debug my prompts. It overanalyzes EVERY single line of your instructions over and over again. Reading its reasoning gives great insight into how LLMs are actually processing the prompts. If it ever writes something like "wait, but the user" you know there is a contradictory instruction.   
  
For the next version of my preset, I'm experimenting with telegraphic instructions, basically writing like a "caveman." It helps save tokens, but it could degrade instruction comprehension (or not). Current top models all use this style in their reasoning (GPT, Claude, GLM, DeepSeek, etc). 

There's also the difference between token count and density. Are high-density, highly-specific instructions better (the method I use for DEM) when it comes to instruction-following or should you over-explain everything to the model step by step? I'm honestly not sure! The latter method uses way more tokens, but what if the trade off is worth it?  


---

**u/Low_Insurance_5043** · 2 points · Sep 26, 2026

Great post and appreciate your efforts for taking time to research prompts and sharing it.I have added all your prompts to my preset and it has definitely improved the prose.Btw can you tell me the working<rule\_system , asking since i found out it didnt make much difference to the prose even when i didnt use them.

---

> **u/Kahvana** · 2 points

> Glad it works well for you!
> 
> The working rule system… do you mean what I used for Voyage v4 EXP or something else?

> > **u/Low_Insurance_5043** · 1 points

> > yes the below prompts used in voyage v4 EXP,   
> > \[Voyage\] System: A-Life
> > 
> > \[Voyage\] System: Nemesis
> > 
> > \[Voyage\] System: Census
> > 
> > \[Voyage\] System: Storytellers
> > 
> > \[Voyage\] System: Ecosystem
> > 
> > 

> > > **u/Kahvana** · 1 points

> > > Ahhh I see! Those are not for prose. 
> > > 
> > > It's to explain to Gemma how I want the characters, world and events to behave. If you look at the thinking block, you can see Gemma 4 recalling what they do when it's needed (e.g. "Namesis: Alignment might change between characters").
> > > 
> > > I could explain the same thing with may words, but this was far more direct.

> > > > **u/Low_Insurance_5043** · 0 points

> > > > so are they useless for gemini 3.8 flash or is there any different prompt since i didnot notice any difference in prose quality with or without them

> **u/normalperson426** · 2 points

> actually i might try something like this
