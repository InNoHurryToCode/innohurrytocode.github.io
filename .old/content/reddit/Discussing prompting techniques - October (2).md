# Discussing prompting techniques - October (2)

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 136 upvotes · **Date:** October 20, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/

---

Hey everyone,

After running into issues with my Voyage v5.1 preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x5h8xt/universal_preset_voyage_v51/)), I decided to try a whole bunch of things inside the online jacobian lens viewer ( [https://www.neuronpedia.org/gemma-3-12b/jlens](https://www.neuronpedia.org/gemma-3-12b/jlens) ). These are quick notes I wrote down, hopefully they are of use to you as well.

First post from october is [here](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/).

# What is a J-Lens?

The thinking block you see is only a small part of how a model thinks; the internal workspace (J-Space, arxiv [link](https://arxiv.org/abs/2607.15495)) is where the actual magic happens. But this is not something you can see normally; you need a tool for that.

A J-Lens is such a tool. It shows what it was thinking internally inside it's internal workspace as it processed the prompt.

https://preview.redd.it/d1orume1zlwh1.png?width=1323&format=png&auto=webp&s=7fc35f63fcfdd9c573cc9b66e146c8e6465c9860

In the picture you can see the concepts triggered, how often, and in which layers (what stage of reasoning).

This is really beneficial, and down below I hope to show why. These findings I could not make without the tool.

# Debug with Gemma 3 12B

To me this was the most insightful AI model to use of the available ones. Due to Gemma 3's lack of intelligence but very deep knowledge (for it's time), you get to deal with the raw internal workspace over post-trained reasoning optimized for puzzle solving.

It's also remarkably easy to work with: `_crappy` means you did something wrong, `_checkboxes` means it will treat it as something to tick off without reasoning over, `_etc` means the model stops paying attention, and `kwargs` if it considers to function call.

My findings with Gemma 3 did generalize across other models.

# Grammar

It matters so much that it isn't even funny;

    markdown list:
    * this
    * is
    * a
    * list
    
    markdown list:
    * this.
    * is.
    * a.
    * list.
    
    markdown list:
    - this
    - is
    - a
    - list

These three lists are intepreted completely different, surfacing different topics from each other.

    Entries:
    * this
    * is
    * a
    * list
    * of
    * multiple
    * items
    
    Entries: this, is, a, list, of, multiple, items 

Those two also are interpreted completely differently.

Or another one:

    This is a sentence.
    this is a sentence.
    this is a sentence
    This, is a sentence.
    this, is a sentence.
    this, is a sentence

Are all also interpreted differently.

I'll go into detail a bit below.

# Goal first, method second

Consistently I was getting better results inside the J-lens and with writing my preset when I gave the goal first, and then the method of reaching it. With that I mean I get more tokens with higher hitrate of topics and corrolations I want, rather than using it's internal workspace being confused and trying to figure it out.

This seems to coincide with how they are trained: given a goal, and then left to discover how to achieve said goal.

It's so simple in hindsight, yet I didn't think of this.

# Almost always write lowercase

Interesting enough, fully lowercase sentences gave better results than using uppercase at the start of the sentence.

>so this. sentence.

...Is better than...

>This sentence. Weird, no?

In most tokenizers, the lowercase word uses less tokens and also has a lot more associations and corrolations, simply because the lowercase term is written far more often. For an explanation why, see my preset tutorial's advanced section ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner_series_creating_your_own_preset/)).

The exception seems to be when writing markdown headers, these are pretty much always uppercase in training data and in general use. Another exception is specialized terms, such as "A-Life".

# Prefer lists over concatenation

Whenever I use the longer sentence version (comma separated and co):

    Entries: this, is, a, list, of, multiple, items 

...the model consistently produces `_etc` and checks out.

When using the 9 items and turning it into a markdown list:

    Entries:
    * this
    * is
    * a
    * list
    * of
    * multiple
    * items

...it stays focussed.

While I haven't extensively tested yet, I do believe there is a limit to how many bullet list points the model can handle. Try to keep it to up to 10 entries per list.

# Prefer commas to separate condition from function

The difference between this:

>when an NPC moves or speaks they are taking an **action** to get what they **want**.

...and this...

>when an NPC moves or speaks, they are taking an **action** to get what they **want**.

...is that the second sentence has stricter adherence (notice the comma). And by that extend:

>NPC are taking an **action** to get what they **want** by moving or speaking

Has worse adherence than the second sentence.

The reason why is that the model only has to parse the first part of the sentence, in order to understand if it applies to what it's doing. This results in freeing up the internal workspace for other tasks you want it to do.

So write your condition first, then what it will do, and separate it with a comma.

# Prefer to emphasise with bold

As example:

    1. when an NPC moves or speaks they are taking an action to get what they want.
    2. when an NPC moves or speaks they are taking an `action` to get what they `want`.
    3. when an NPC moves or speaks they are taking an **action** to get what they **want**.

It seems that:

* plaintext causes the model to only parse the general topic (`conversation`, `npc`, `backstory`)
* `backticks` triggers `regex`, `kwargs` and other programming related concepts
* **bold** causes the model to actually think of what I wanted (`storytelling`, `reputation`, `backstory`)

This is quite consistent across different prompts.

# Prefer asterisk lists

Between these two:

    markdown list:
    * this
    * is
    * a
    * list
    
    markdown list:
    - this
    - is
    - a
    - list

The asterisk variant was the most often accepted (Gemma, DeepSeek), but it is model dependent (Qwen prefers stripes). The stripes variant Gemma found `crappy` and triggered `checklist` consistently.

Your safest bet is to use asterisk for lists.

# List: terminate sentence?

When writing a list like this:

    * This is a long item on a list with multiple words
    * Here is another long item on the list that is also using multiple words

It is best to terminate each sentence, like so:

    * This is a long item on a list with multiple words.
    * Here is another long item on the list that is also using multiple words.

The reason is that the model knows when to stop parsing the sentence.

When we have a list with shorter entries:

    * choco chip
    * biscuits
    * zaanse huisjes

It can be harmful to terminate, as it will internally mark it as `checklist`. That would be undesirable for banning names for example.

# XML or Markdown for rules?

I'm talking specifically about these structures:

    // XML
    <rule_npc_dialogue>
    content.
    </rule_npc_dialogue>
    
    // MARKDOWN
    ## Rule: NPC Dialogue
    content.

While XML tags will produce somewhat different rankings from markdown, it doesn't seem to harm the results noticably, even on Gemma 3 12B.

This seems to be more of a tradeoff between token count vs prompt adherance (for complex presets).

Rule of thumb: Use markdown in almost every scenario (less tokens, keeps it simple). If your preset gets sufficiently complicated (e.g. introducing an automated narration path picker), spending the extra tokens on XML tags can help maintain adherence.

# A practical example

In Voyage v5.1 I had the following rules:

    ## Rule: NPC Dialogue
    Each spoken line in a conversation is an action from an NPC trying to get what they want.
    What they want can be expressed as an `action` using a `method`:
    * `action`: harm, obtain, protect.
    * `method`: ego, information, interests, knowledge, material, relations, safety, standing, trust.
    Keep the action and method secret.
    
    ## Rule: NPC Body Language
    Each posture or expression change is an action from the NPC trying to signal intent.
    Each action of an NPC's body is an attempt from the NPC trying to get what they want.
    Keep the action and method secret.

It was working well for Gemma 4 31B IT QAT, but it was stressing the model too hard. My 5000+ chat would consistently cause the model to doomloop.

After puzzling for a while, I finally reduced the whole thing to:

    ## Rule: Social Intention
    when an NPC moves or speaks, they are taking an **action** to get what they **want**.
    
    **want**:
    * safety
    * relations
    * trust
    * attention
    * ego
    * status
    * information
    * knowledge
    * material
    
    **action**:
    * obtain
    * protect
    * harm

Not only is it much lighter on tokens (72 vs 131), it also surfaces the concepts I actually want and it's much clearer to adhere to.

# That's it for now!

There is still so much I would love to talk about here, but this will have to do. I got a preset to write!

---

## Comments (16 fetched)

---

**u/Correct-Resolution91** · 22 points · Oct 20, 2026

This is... super useful. Thank you very much for this, and I hope to see further insights into what, so far, has been largely a blackbox to me.

---

> **u/Kahvana** · 6 points

> You're welcome, It was fun to do the writeup.
> 
> In case you want to learn more, I've written a basic guide here:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner\_series\_creating\_your\_own\_preset/](https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner_series_creating_your_own_preset/)
> 
> It also contains many links to previous prompt discussion posts, my presets that (almost always) include findings, and generally contain comments from other preset makers as well.
> 
> Hopefully it'll motivate others at some point to learn and write posts like these too.
> 
> \[edit\] I’ve just finished writing more info on the inner workings!  
> [https://www.reddit.com/r/SillyTavernAI/comments/1xbfqpi/discussing\_prompting\_techniques\_october\_3/](https://www.reddit.com/r/SillyTavernAI/comments/1xbfqpi/discussing_prompting_techniques_october_3/)

**u/ILuveBaraTiddies** · 9 points · Oct 20, 2026

First off, thanks for making these threads. They’re super helpful, and reading them is always interesting. Ive been curious about J-Space stuff since you mentioned it in your last post, so this was a good read.

Voyage is a wonderful preset. Been using it since it was ‘Moonlight’. I use it with Gemma/finetunes and I’ve added a few pieces of it to my personal presets for Opus and Argon. The ‘separate User/Model from {{user}}/{{char}}’ framing & ‘Affirmations’ have been especially effective in my tests! The writing is less stiff and they’re less likely to give me plot armor. Also indirectly helped with secret management, strengthening my ‘no omniscience’ prompt. 

I write my own preset for every SOTA model I use (with a few core rules I use in all of them), and tweak a Gemma-specific one for every Gemma finetune I use. I usually do slow-burn, character/plot-heavy roleplays. 

That being said… I’ve been testing Argon and Opus 5.5 out after using GLM models for a year. Some findings:

**Argon:**
* I really love its writing style!
* It’s not as censored as people say as long as you don’t do NSFL (I do not) or trip the filter with keywords (see next point). Even then, it has no problem writing realistic injuries during combat scenes or generating NSFW.
* The filter is likely being triggered by specific keywords. For example, I had the word ‘erotic’ twice in one section during an NSFW test and that was making it go berserk and refuse even basic stuff, literally citing it in refusals. Check your prompt for explicit keywords and remove them for Argon. 
* Gemini follows prompts to the letter, sometimes too well. So a prompt like “don’t give me plot armor and enforce consequences” resulted in my chubby persona breaking a floorboard(???) and getting hurt in a post apocalyptic RP. Thanks, Gemini.
* That said, it’s very smart and very knowledgeable of world terms (it *is* a Google model). If you want it to do something, there’s probably an example it can use as framework (e.g. `Injuries should be narrated clearly, not euphemistic but also not gratuitous. References: *Re:Zero* (psychological), *Blood Meridian* (physical).` has been working for me, but needs far more testing before I’d suggest using it. This is just an example. Pull positive examples of what you WANT to see from media you like!
* Voyage v5.1 works great with it!

**Opus 5.5:**
* Very pleasing writing style. I hated Claude’s writing style in every model (besides 3.7) so much. This is the first I’ve liked since then.
* Prone to repetition on longer roleplays. Can be fixed with prompting and by editing bot replies. (And a post history reminder).
* Needs more steering for positivity bias, but it’s not as bad as GLM 5.X models. 
* Voyage v5.1 also works great with it!

Sorry for the wall of text lol. I hope some of this is helpful to anyone messing with either of these.

---

> **u/Kahvana** · 4 points

> Thank you very much for this! I, I sadly don't have the time to test each model, so that writeup actually helps me a great deal.
> 
> And please, keep the long reply style if you can. I enjoyed reading it and it's quite informative!
> 
> [edit] also thank you for using my work for so long! I really appriciate it!

**u/MrNohbdy** · 9 points · Oct 20, 2026

good observations overall

unorthodox though it is, I'm curious to see what you get when trying out **actual** bullet points (`•`) for a list:

    • just
    • like
    • this
because those are still associated with lists in old training data while not having the baggage of being what reasoning models typically use for their own reasoning blocks

---

> **u/Kahvana** · 7 points

> I'm getting lower quality results on Gemma 3 12B (`checkboxes` is showing higher, other desirable traits are lower), but it's suprisingly workable.
> 
> It seems to be: `*` \> `•` \> `-` in terms of ranking for that model.
> 
> For Gemma 4 however I'm not quite certain, I do know `*` will remain to be best for it as it heavily uses it inside it's own output.

> > **u/MrNohbdy** · 2 points

> > You said `_checkboxes` loosely corresponds to "not putting much reasoning effort into it"? That does match my experiences with bullets on Gemma 4, so probably the same there. That's actually what I usually want: loose guidelines, not a bunch of tokens spent reasoning itself in circles trying to adhere to every little thing. Relying on latents is usually superior for this sort of stuff IMO (note how people here complain that roleplay outputs often seem to contradict reasoning blocks).
> > 
> > Bulleted lists of guidelines have worked quite well for me on the main models I actually use, though they're bigger (MiniMax, Monstral, etc) and trained quite differently — and the latter doesn't even have reasoning training — so it's hard to say what's going on under the surface in those cases. But as long as this seems to align with my intuitions I guess I'll keep doing it lol; thanks for the test \^\_\^

> > > > **u/MrNohbdy** · 2 points

> > > > I also honestly just think latent reasoning is more effective than CoT reasoning for general prompt adherence in this domain. I've actually found that [filler](https://blog.redwoodresearch.org/p/recent-llms-can-use-filler-tokens) with reasoning disabled works about as well as active reasoning does for multiple models, in that regard. (Obviously I'm **just** talking about general prompt adherence; you can't beat explicit reasoning for non-parallelizable tasks, like drafting out an iterative sequence of NPC actions.) So as long as the model's paying attention to something, even as a mere 'checkbox to tick', I think it's having more impact than one might expect by just reading the CoT.

> > > > > **u/Kahvana** · 5 points

> > > > > Back in August u/lsennn had this suspicion (shared in the august prompt discussion post) and is now proven right, especially with the scene plan system from Deus Ex Machina.
> > > > > 
> > > > > Honestly it makes me rethink a few things, especially wondering how I'll solve NPC perspectives and personality. Voyage v5.1 has been relying too much on CoT prompts, need to think of a better way.
> > > > > 
> > > > > I'll be learning a lot from Deus Ex Machina, that's for sure!

> > > > > > **u/MrNohbdy** · 1 points

> > > > > > just so you know, lsennn is a lowercase L, not an uppercase I 🙃
> > > > > > 
> > > > > > But yeah, models are moving toward stronger latent reasoning capability, especially with changes like [Astra's architecture](https://www.lesswrong.com/posts/PLisnSFir8y5AHkmP/how-concerned-should-we-be-about-astra-s-recurrent). (alignment researchers are panicking because they've relied on the extremely dangerous CoT monitoring method until now despite all the obvious issues with that lol, so I'm very happy about this finally giving them a wakeup call as to how stupid that was)

> > > > > > > **u/Kahvana** · 3 points

> > > > > > > Thank you, I couldn't see the difference!

> > > **u/Kahvana** · 3 points

> > > >You said \[...\] ?
> > > 
> > > Aye! The problem with checkboxes isn't that it's not reasoning (because it will regardless of what we do), it's how it reasons. It treats it as "checkbox to tick" instead of actually following on the instruction as written. Or in other words, misalignment.
> > > 
> > > On the other end of the spectrum, it can also mean it'll double-check later if it complies (see Gemma 4 12B's paranoia of making mistakes). Again, also not desirable because it's worrying over it.
> > > 
> > > Glad the bullets have worked well for you! And thanks for the idea, I didn't think of it, was fun to try.

**u/toothpastespiders** · 7 points · Oct 21, 2026

Really interesting! One thing I always try to keep in mind is that LLMs aren't understanding language, they're extrapolating patterns. Which is functionally really close to it but not quite the same thing. Enough that quirks like this are inevitable barring severely uniform training data. There was a similar investigation recently on the stablediffusion sub that...I seem to have lost the link for. Ugh, thought I saved that or later reading.

---

> **u/Kahvana** · 3 points

> Oh nice! If you can find the link, I would love to give it a read.
> 
> And yes, your thinking is correct there!

**u/Erragon12** · 5 points · Oct 20, 2026

If i understood it right, then this makes most ways people write their cards bad...including me XD. About stressing the model, Voyage 5.1 tends to get (at least on 26B from my experience) lost at what was the last message with the long chats, so you're definitely up to something there. Great findings!.

---

> **u/Erragon12** · 13 points

> So...i decided to put your findings to the test, and modified one of my character cards, i made the whole text lower case (i think i saved a little tokens and made the model less confused), but more importantly i used asterisks instead of dashes and came up with a new template for my character cards:
> 
>     source: (whatever series this character comes from)
>     name:
>     nicknames:
>     age:
>     birthday:
>     affiliation: (if any)
>     
>     appearance:
>     (there you can describe what character looks like, what it wears etc.)
>     
>     **traits**:
>     *
>     *
>     *
>     
>     **likes**:
>     *
>     *
>     *
>     
>     **dislikes**:
>     *
>     *
>     *
>     
>     **quirks**:
>     *
>     *
>     *
>     
>     **goals**:
>     *
>     *
>     *
>     
>     **example dialogues**:
>     *
>     *
>     *
> 
> If it looks familiar, that's because at the beginning i just used the template provided by Sicarius for his Nemo models, it's great and i think with this new formatting the model follows it even better and takes less time in reasoning. Things like relationships or guidelines (if a card needs them) can be added freely too.

> > **u/Kahvana** · 3 points

> > That's great! Good work!

> > > **u/Erragon12** · 2 points

> > > Ayyy, thanks! i immidiately went to work on it after reading your post, and i have to say that this one character card started writing so much better (perhaps model finally started processing examples?) and overall it's not hanging on some card details anymore, the thinking block output is really neat. Which gives me high hopes for the next version of Voyage if you intend to use that formatting system!.

> > > > **u/Kahvana** · 4 points

> > > > I do! Currently I am trying to figure out the minimum I need to fix in behaviour.
> > > > 
> > > > Basically, my findings so far from using the J-lens:
> > > > 
> > > > * Formatting and wording is extremely important
> > > > * The shorter the prompt, the better
> > > > * Prompts must have a goal and show how to reach the goal (e.g. "Write directly. You do this by only stating what currently happens.")
> > > > * Emotional priming (the "The Unknown TTRPG" prompt) is VERY important early on
> > > > * Don't think of what you want, but how to get it.
> > > > * Eliminate examples unless there is no other way (e.g. slop names).
> > > > 
> > > > In Voyage 5.1 I leaned too heavily on exploring. I should make it obvious in ways the model can reason about it. Exploration should be done rarely, but is important regardless.

> **u/Kahvana** · 3 points

> Yes, you understood it correctly!

**u/BewilderedBrocket** · 3 points · Oct 23, 2026

thank you for this, and all your posts in this vein! it was super fun to read and i decided to overhaul my preset (it's only about 2k tokens so it was easy) in terms of formatting only and saw a noticeable improvement in adherence to rules. i also changed up a character card like another commenter and got improvements there. i use opus 5.5 so it definitely seems effective regardless of model (at least anecdotally)!

---

> **u/Kahvana** · 1 points

> Glad to hear it's working well for you!

**u/Loose-Pineapple-4337** · 3 points · Oct 20, 2026

Can I mix Markdown and XML in the Preset?

---

> **u/Kahvana** · 1 points

> Yes! That is no problem

**u/jawbreaker_000** · 2 points · Oct 21, 2026

Thank you, this is great. Some of these I already noticed by tweaking around but didn't really test it. Great work

---

> **u/Kahvana** · 1 points

> Thank you!

**u/ForsakenLemon2437** · 2 points · Oct 21, 2026

I read some of it, but I'm still confused, can I get the TLDR?

---

> **u/Kahvana** · 4 points

> What parts are you confused about? I don’t mind explaining it in a different way.
> 
> I guess the tl;dr is that normal English grammar rules can be inefficient, and that models perform better when writing in a style it prefers.

**u/ShunkBear** · 2 points · Nov 7, 2026

Do you think we can create a prompt to make an LLM write a good prompt? You will still need general knowledge about prompt engineering in head since you need to read it and analyse it, but maybe it could do better. Because, most of the time, they make terrible prompts... Also, if there is a general prompt, it opens making prompts in other language because a good prompt has do and don't and if it's in english, it's not really helpful. What do you think?

---

> **u/Kahvana** · 2 points

> I don't think we can right now, but never say never!
> 
> The problem is that they lack the complete picture. It's prone to making very specific rules, writing it in an unclear way, or using fake / made up terminology.
> 
> The most success I had was writing a preset with \~100 prompts in the prompt style I wanted, then feed it into DeepSeek and instruct it to use the same style. I did had to tweak rules and examples here and there though,
> 
> My Eval v1 is distilled from that experiment. It failed in the end, but I learned a ton from it.

**u/Bitter_Plum4** · 2 points · Oct 20, 2026

I'll come back to this later when I can sit down and actually read everything properly, but thank you so much, this is great and fascinating 🩷

---

> **u/Kahvana** · 1 points

> Would love yo hear your thought once you find the time, and you're welcome!

> **u/Kahvana** · 2 points

> Thank you for reading!

**u/DornKratz** · 2 points · Oct 20, 2026

Is that "Social Intention" rule good at curbing "hovering hand" posts? You know, where NPCs will almost touch a shoulder, or at most grab a sleeve?

---

> **u/Kahvana** · 2 points

> For Voyage v5.1 it was, yeah!

> > **u/DornKratz** · 2 points

> > Awesome. I still have to give it a good spin, may try this weekend. Thank you for your hard work!

**u/boydev** · 2 points · Oct 20, 2026

nice article

---

> **u/Kahvana** · 1 points

> Thank you very much

**u/ActiveAd9022** · 1 points · Oct 21, 2026

Say u/Kahvana, is it alright if I send you a preset I use for creative writing, not roleplay in here or by DM you to maybe check for what I could change or if it even works the way it is written? 

I've been trying for a few days now, and when it did improve far beyond what it was on the first day, it is still not that good (give an average response)

---

> **u/Kahvana** · 2 points

> I wish I had the time for it! Currently busy with my own preset and life. 
> 
> You can always send your preset in any of the prompt discussion posts or by making a new post, I'm sure others can also give you just as valuable advice.

**u/eternalityLP** · 0 points · Oct 20, 2026

>The reason why is that the model only has to parse the first part of the sentence, in order to understand if it applies to what it's doing. This results in freeing up the internal workspace for other tasks you want it to do.

Not how LLMs work. They don't have 'internal workspace'. The difference most likely comes from just the fact that bulk of the training material is going to be plaintext, so they're better at parsing commas than more exotic formatting.

---

> **u/Kahvana** · 5 points

> Your hypothesis on XML tags from last year under one of my previous posts has been proven wrong, and I think you are again with the Anthropic paper I linked.
> 
> I recommend you give it a read in full, particularly the gates section.

> > **u/eternalityLP** · -3 points

> > What anthropic paper linked where? I don't see any in this post?
> > Edit: Oh wait, are you the guy who thinks that because paper says same word you use, it automatically supports whatever nonsense you're saying?
> > 
> > Edit: the coward blocked me, but in general the fact that he recites papers he doesn't understand and cares more about 'winning' a conversation than truth tells you everything you need to know about how reliable any of his posts are.

> > > **u/Kahvana** · 5 points

> > > Between the words of professional scientists with reputable backing and their credits on the line, and a rando on the internet, I take theirs.
> > > 
> > > Thanks for letting me know you're not worth my time.

> > > **u/MrNohbdy** · 4 points

> > > [linked](https://arxiv.org/html/2607.15495v1) in the prior post, not this one
