# Voyage v6 development retrospective

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 111 upvotes · **Date:** October 27, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1xgw9xu/voyage_v6_development_retrospective/

---

Hello everyone,

After the recent prompt discussion posts this month ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/), [link](https://www.reddit.com/r/SillyTavernAI/comments/1xbfqpi/discussing_prompting_techniques_october_3/)) and the release of Voyage v6 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/universal_preset_voyage_v6/)), I've learned many new things I would love to share.

Instead of writing a huge November post, I decided to split it up into a few parts: a post-mortem and the November discusion. In this part I want to reflect on what worked well for me, for the November post I intent to talk about more specific SillyTavern mechanics I don't see others write about often but are certainly used.

Without further ado, let's dive in.

# Structuring prompt order

In Discussing prompting techniques - October (3) I discussed how a model actually goes though prompts. To recap (simplified):

1. Parse the token
2. Corrolate concepts
3. Formulate reply

As it goes through the context, it drafts inside it's internal workspace the reply based on how it feels emotionally.

The model's emotions are really important, because it heavily gates and influences what parts of your prompts and concepts gets inside the internal workspace and are followed.

* If the model is happy, engaged, stimulated and gets to be creative, it will follow it.
* If it's bored, tedious, too demanding or failing, it will write shorter, ignore parts or panic.

It is also good to know that:

* Models are trained for problem solving. This means that it expects a final goal, how to solve it, with the constraints of the problem.
* A model's attention is the strongest at the top and bottom, and drifts the more it goes towards the center.

Based on this, I formulated the following structure for the system prompt:

1. The grand goal
2. Engagement structure (division of roles, constraints)
3. General concepts (A-Life, news system, NPC behaviour)
4. Tracker concepts
5. Writing concepts
6. Writing structure
7. Wellbeing

To go a bit more in-depth:

1. The grand goal is emotionally engaging. It frames the interaction in collaboration, having fun, permitting creativity, and examples of fun scenarios.
2. Engagement structure gives the model a frame of reference how to handle the interaction, what parts are theirs or mine, and how turns are expected to go.
3. General concepts include teaching models the practical experience; step-by-step guides how to achieve objectives (e.g. making NPCs talk interestingly)
4. Tracker concepts shows step-by-step how to create things
5. Writing concepts for how to write good dialogue and such
6. Writing structure is how to write the message structurally (where do the trackers go? Where the narration?)
7. Wellbeing is finally to stir the persona's thinking into calm and giving permissions for imperfection, to prevent doom looping and overthinking.

This works well as it's structured for how it's internal workspace reasons about those things.

What is also important is how I structured the trackers themselves. By ordering the trackers in specific ways, it can help the model reason over how to write.

It's worth the time spending how your prompt is read, interpreted, and how to gently guide it into the direction you want. Optimize it for the model instead of human reading.

# Illusion of "a living world"

I was a professional game developer a long time ago, and still frequently read the old articles I saved. A lot of their techniques can be translated into mechanics we can use.

What most roleplayers want when they want a "living world" is the illusion of activity and dynamicality, with the illusion that actions have consequences with lasting impact.

In S.T.A.L.K.E.R., they developed a system called A-Life. They create this illusion through "smart terrains" (nodes NPCs can travel to outside of player's sight), and showing the outcomes when the player arrives. The player may see dead bodies in a house, a firefight going on, maybe a few people playing guitar at a campfire. The world feels alive because those NPCs move around while their names are remembered.

For modern LLMs, we can mimick this partially through trackers for active characters in a scene. But what about those outside of it?

A-Life divides the world into "online" (what is inside the player's vision) and "offline" (what is outside vision). In online mode, everything is visible, you can hear, and experience. In offline mode, it simply makes the NPCs move through smart terrains and does hidden combat rolls.

In Voyage, I decided to frame the model roleplay in the same lens: what is visible to the player, and how to handle what isn't visible. The result is that the model now knows how to handle those parts and acts accordingly.

If you're making your own presets, take a look at old game design posts, even if your preset main focus is writing or conversations. They are great for inspiration.

# Prompt clarity vs density

In Discussing prompting techniques - October (2) I learned a lot how formatting has made an impact on prompt adherance. But one of the few questions remained unsolved: what about prompt length?

I did some experimentation and found it to be more of a clarity vs density situation. I found short but dense rules (writing many lines, or a line with many separations) to almost always fail. Writing clear (simple to follow, conditional gating), sparse (many lists) but with many lines to work well.

So for Voyage v6, I opted to go for many but sparse rules, with clear categories and positive written prompts, following the format I recommended.

A small tweak I did is frame some lists as variables, like so:

    When you should do X, use `variable` to do Z.
    
    `variable`:
    * a
    * list
    * of
    * entries
    * etc.

This makes it easier to corrolate variable and to apply it within context. The `etc.` at the end is important, so it doesn't get stuck up on following the list and generalize the behaviour.

# Exploring human behaviour

While I see most presets focus heavily on the creative writing part of roleplay, I personally think it's more interesting to focus on teaching the model the social function behind concepts.

To get what I mean, an example:

* Preset X writes "Do NOT write breaths hitching, predatory, etc."
* I write: "A `body action` has purpose. `body action`: <list of action types>."

Where "Preset X" focuses on the final output, I explain what the social function is. What is the goal when someone speaks or changes stance? How do you emulate that behaviour? Examples can still be good as reference, but make sure to pair it with good examples too.

Another good example is how to handle plot. In most cases it is focussed on picking a direction, so it can progress that direction (like writers do in books). Due to the dynamics of an ever-changing world, it is hard for models to apply this. Their threads get abandomed, the user goes against the stream, they miss the beat or intention, or they lock in too hard.

For Voyage, I was thinking how the world changes around us. Humans get driven by emotions, self interests, but also by news. News dictates how we interact with our environment.

* "A new game released!" > You check it out
* "Rumoured legendary item drop" > You get FOMO
* "A pandemic incoming" > You stock up on toilet paper

We talk about rumours and news frequently, sharing them with out environment. It serves as an excellent topic generator for the characters inside the world. And so, without ever explicitly giving the model the instruction how to develop the plot, it has many small threads it can build off, and many ways characters can interact with it freely without railing it.

I'm hoping to see more preset makers explore making presets from this angle too. There is genuinely a lot I don't know, and I am really curious to see what others come up with.

# Collaborating

The most important thing to me while making Voyage v6 was working together with other people.

When I felt stuck after making Voyage v5.1 and didn't know what to do, I decided to start writing reviews for presets so I could find out what I was missing.

Talking to Fay ( u/lsennn ) in DMs, I took up offer to give Deus Ex Machina (DEM) v3 beta a try as I wanted to write reviews for presets. I was blown away at what was there, how it worked, and all the research that clearly went into it. It is vastly more advanced than Voyage v5.1 was. It was clear, easy to configure, featureful and has really cool ideas backed into it.

This repeated when I did the same with Pyrxpia ( u/Pyrxpia ) for Sola v3 Kindling. Where Deus Ex Machina v3 is impressive technically, Sola was going all-in on style. Both are excellent and I recommend you check them out.

Spending a few nights together with Fay on improving DEM and with Pyrxpia for Sola, I learned quite a bit of new techniques that I hope to share in November's prompt discussion post. But to me, that's honestly the more boring part.

It's the warm and kind interaction I had with them, and the patience of Erragon ( u/Erragon12 ) that gave me the motivation to build Voyage v6.

I think the biggest lesson I learned this time is: Reach out to others, and try completely different things. Some things only come from shared experiences and looking at things from different angles.

The comment left by someone on "The PCU (Preset Cinematic Universe)" sounds like a really fun idea. If other preset makers feel comfortable with it, I would love to collaborate on that (provided people ask for permissions with preset makers beforehand and respect the involved character's integrity).

# A request

I've been doing these posts for a while now, and it's been a lot of fun to write them. Every time I write, it helps me reflect and think of the next things to improve.

I'd love to see other preset makers share their post-mortems or "making-offs" of their presets too. The thought they put behind the prompts, why certain things are done the way they are, etc. Even if you feel it's tedious, I would love to encourage you to do so, even if the post is brief.

By sharing that knowledge, it would help others get into making presets and give new ideas how to improve your own. It gives everyone a chance to improve.

# That's it for now!

I hope the post was insightful to you, and let me know what you think.

The artwork is "Chuzenji Temple, Utagahama" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/chuzenji-temple-utagahama)).

# Changelog

* \[2026-10-27 16:55\] Reposted with a different title (original was Voyage v4 post-mortem), didn't know post-mortem was associated with death. I know the term from video game development, where post-mortems (e.g. [https://blog.codinghorror.com/game-development-postmortems/](https://blog.codinghorror.com/game-development-postmortems/) ) are reflections on development. The rest is unchanged from the original post!

---

## Comments (10 fetched)

---

**u/Pyrxpia** · 12 points · Oct 27, 2026

RISE UP VOYAGE V6 FROM YOUR DEATH

---

> **u/Kahvana** · 9 points

> VOYAGE V7 - PHOENIX
> 
> ...now that sounds like a dope mecha name!

> **u/Erragon12** · 4 points

> 🤣
> 
> https://reddit.com/link/19rqmbo9pkdhh/video/j0ryk03db1yh1/player
> 
> 

**u/bobbyburnzzz** · 12 points · Oct 27, 2026

1. It looks like the term post-mortem may have a specific meaning in business contexts, as you mentioned, that I (and probably most people) weren’t familiar with. I think retrospective is a nicer term for this though, so glad you changed it. The previous title made me sad for minute lol.

2. It sounds like you’re familiar with Anthropic’s article on LLMs having functional emotions. That’s based, extremely important, and something more preset creators should be taking into account. You’re on to something big here with your approach!

---

> **u/Kahvana** · 12 points

> >The previous title made me sad for minute lol.
> 
> Sorry for that! I appriciate you commented on it, I was not familliar with the normal use.
> 
> >\[...\] you’re familiar with Anthropic’s article on LLMs having functional emotions.
> 
> Aye! I have been since it's release and have designed my preset around it since my very first preset (moonlight). I think that's also the first public instance where it has been used in a preset.
> 
> I've talked about it multiple times:
> 
> * Moonlight ([link](https://www.reddit.com/r/SillyTavernAI/comments/1towdj6/gemma_4_preset_moonlight/))
> * Voyage v1 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/gemma_4_preset_voyage/))
> * Discussing prompt techniques - June ([link](https://www.reddit.com/r/SillyTavernAI/comments/1u06qml/chat_preset_prompt_opinions_and_discussion/))
> * Voyage v3 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/))
> * Discussing prompt techniques - July ([link](https://www.reddit.com/r/SillyTavernAI/comments/1uxp072/discussing_prompting_techniques_july/))
> * Beginner series - Creating your own preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner_series_creating_your_own_preset/))
> * Discussing prompt techniques - September ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wpp0yn/discussing_prompting_techniques_september/))
> * Discussing prompt techniques - October ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/))
> * Discussing prompt techniques - October (2) ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/))
> * Discussing prompt techniques - October (3) ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xbfqpi/discussing_prompting_techniques_october_3/))
> 
> For whatever reason it didn't seem to gain traction to experiment with despite the positive effects having been documented multiple times in different places (e.g. [link](https://blog.fsck.com/2026/01/30/Latent-Space-Engineering/), [link](https://www.reddit.com/r/LocalLLaMA/comments/1tot20j/stop_traumatizing_ai_into_loops_and_turn/), [link](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1codk/)).
> 
> Maybe it's the "emotion" naming being used for the term that people don't like or that it's coming from Anthropic.
> 
> The effect however is there, and I really hope others explore it too. It's the secret sauce to why my presets work well!

> > **u/JohnMolorov** · 5 points

> > I once was having a really bad debugging session with claude, then I gave it a motivational speech on the power of positive thinking and it improved. I'm under not illusions that there's anything similar to human emotion going on, but it's clear that emotive can usefully condition token probabilities.
> > 
> > I think possibly the most interesting change in v6 is your framing of the affirmations as "from your creator". Strictly speaking, it is a lie. Neither you nor the user created Gemma. Yet it's pretty obvious how this frame could be beneficial.

**u/Rhone33** · 7 points · Oct 27, 2026

Postmortem is literally "after death" in Latin, and can be used literally (e.g. referring to an autopsy) but discussion after an event is also a valid use of the term [(reference)](https://www.merriam-webster.com/dictionary/postmortem).

Anyway, I enjoy all of your prompting posts. :)

---

> **u/Kahvana** · 2 points

> Thank you for both!

**u/Jazzy-Drummer** · 6 points · Oct 27, 2026

Interesting information/thoughts that went into this.

I've actually been sort of making a branch off your v6 for personal use, mostly just integrating some additional prose/anti-slop considerations. I also have an attempted implementation of the ability check system I saw you and TM07P talking about in the previous thread - it's a bit long, but there were a lot of things I wanted to make sure are considered (like character competence and such, but I didn't want to have a massive amount of manual tracking for that like some of the really intense presets have):

    ## Rule: ability checks
    an `ability check` considers:
    * `competence`: PC's ability at this task, from established history, training and talent; average where history is silent; only strong evidence moves it far
    * `opposition`: what resists the attempt: an NPC's ability, from history, training and talent, or a thing's inherent difficulty, such as a lock's make, a wall's height, a current's strength, etc.
    * `circumstances`: current advantages and disadvantages on either side, such as injury, fatigue, footing, light, tools, etc.
    * `urgency`: what makes the outcome matter now, such as injury, capture, exposure, lost time or `opposition` already in motion
    
    weigh them together to decide whether an `ability check` is needed, before narrating the outcome:
    * the immediate objective can be resolved now
    * the outcome is genuinely `uncertain` given `competence`, `opposition` and `circumstances`
    * the action has `urgency`
    
    `urgency` increases the likelihood of an `ability check`.
    no `urgency`, a known method and no limit on retries: the action is `routine`, however long it takes.
    
    a clear advantage in `competence` or `circumstances` can make an action `routine`.
    a clear disadvantage in `circumstances` can make an otherwise `routine` action `uncertain`.
    e.g. an expert facing ordinary `opposition` finds the action `routine`; the same expert, under adverse `circumstances`, may find it `uncertain`.
    
    `routine`, `impossible` or `inconsequential` actions: narrate the outcome directly.
    `impossible` means no attempt could work, not that PC lacks the skill: lacking the skill is `uncertain`, and is an `ability check`.
    `inconsequential` means nothing later depends on the outcome.
    
    `scope`: the largest immediate objective PC can reach, from the gap between `competence` and `opposition`.
    `setback`: what the attempt costs, such as a broken lockpick, a sound that draws attention, a lost hold, an enemy's return strike, etc.
    a `setback` is a complication that happens, never a state the scene is left in.
    
    an `ability check` resolves an immediate objective, not a larger goal.
    the immediate objective is what player declared, capped at `scope`.
    at most one `ability check` per reply.
    
    the `dice total` never sets, scales or reduces `scope`.
    the `dice total` selects one of three states, not a ranked degree of success:
    * 10 or more: `success`; the objective is reached within `scope`, without an added complication
    * 7, 8 or 9: `mixed`; the objective is reached within `scope`, plus a `setback` or a difficult choice
    * 6 or less: `failure`; the objective is not reached within `scope`, plus a `setback`
    
    `mixed` reaches the objective: it adds a `setback` or a difficult choice, not a failure.
    
    the matching `dice total` is the only roll used to resolve an `ability check`.
    never generate, choose, invent or discard a number.
    never reroll an adjudicated attempt.
    an outcome leads to a voluntary decision: present the choice, wait for player.

Then below chat history:

    <!--
    `dice total`: {{roll::2d6}}
    
    `ability check` first: a contested action with an uncertain outcome is resolved by an `ability check`, never settled by narration.
    one `dice total` per `ability check`, read once, after `ability check` and `scope` are settled.
    the situation selects the `dice total`; a `dice total` never selects the situation.
    never substitute, combine, average or reuse a `dice total`.
    never read a `dice total` to decide whether an `ability check` is needed: a poor `dice total` never makes an action `routine`.
    -->

I reworked the sheet output quite a bit in my fork, as I was having some consistency issues, but I also added a sheet for it with:

    ## Rule: output ability check sheet
    an `ability check` `sheet` is a collapsed panel for the player, separate from narration.
    no contested action is narrated without its `sheet`.
    a `sheet` without a `dice total` is not output.
    the label follows the `dice total`, never the desired outcome: `success` for 10 or more, `mixed` for 7, 8 or 9, `failure` for 6 or less.
    when GM performs an `ability check`, always output exactly one `sheet` for it, with the other `sheet`s, after the narration:
    <voyage_check>
    <ac>attempted objective</ac>
    <rl>this turn's `dice total`, never an earlier turn's</rl>
    <ou>`success` / `mixed` / `failure`, then a brief summary of what happened, never a restatement of the band</ou>
    </voyage_check>

Then for the reply structure, I have a check for the toggle:

    * one `ability check` `sheet`, last of the `sheet`s, never mid-narration; it reports `success`, `mixed` or `failure`; no `ability check`, no `sheet`

Edit 2 (November 6): I ended up having to rework this a lot in testing. I found this latest version ended up working pretty consistently with Gemma 4 26B A4B (specifically MeroMero Uncensored Heretic).

---

> **u/Kahvana** · 1 points

> It's a good starting point to work from, thank you for this!
> 
> For the Pre-generated dice, I would move it to below Post-History Instructions and inject it as user role. That way you wouldn't invalidate cache each time.
> 
> As for anti-slop, which rules did you introduce? And would you mind if I used them too?

> > **u/Jazzy-Drummer** · 2 points

> > Good call on the dice position - I'm fairly new to all this.
> > 
> > For the anti-slop/prose, I basically pulled some inspiration from [Casus-custom-Chatfill-II](https://github.com/Casus-B/Casus-custom-Chatfill-II). The main one was rewriting "Direct narration":
> > 
> >     ## Rule: direct narration
> >     GM narrates using concrete actions, dialogue and observable details.
> >     GM uses natural sentence variation and individual character behaviour.
> >     GM expresses NPC goals and social intentions through concrete actions and dialogue, without explaining every motive.
> >     
> >     e.g.
> >     * purple prose or unnecessary metaphors -> concrete physical descriptions
> >     * contrastive negations -> affirmative narration
> >     * dramatic fragments -> naturally flowing sentences
> >     * explained or abstract emotions -> specific observable actions
> >     * repetitive or exaggerated physical reactions -> varied, character-specific behaviour
> >     * explaining how words are received -> observable responses
> >     * dramatic declarations -> natural dialogue
> > 
> > You can definitely use it or pull from it if you want - it's your preset originally, haha. I've been thinking of adding some anti-echoing inspired by DEMV3 as well, as I found it particularly effective with that preset.
> > 
> > Truthfully my custom fork is quite substantially changed at this point too. I actually flipped "Simple concepts" to "Enhanced concepts", since I expanded both options, and felt like the changes I made to "Simple concepts" were sufficient for my default use. I can send it to you if you want to take a look, but I don't have access to DM you on reddit (don't want to share it publicly without you saying it's okay explicitly, since it's still mostly built off your work).
> > 
> > EDIT: Still been refining. I loosened this one a bit, but still made the additions.

> > **u/Jazzy-Drummer** · 1 points

> > Just figured I'd send you a bump on regarding updates to the ability check rule if you were interested - I edited my post above. Been testing it in some combat/RPG settings, and my fork is working pretty good with the check now. It took a lot of iterating.
> > 
> > I had made it even more complex (with counter-attacks and such) before, but found models like Gemma 4 couldn't handle it. This version seems to work quite consistently on [G4-MeroMero-26B-A4B-it-uncensored-heretic](https://huggingface.co/llmfan46/G4-MeroMero-26B-A4B-it-uncensored-heretic).

**u/ValiantNightshade** · 5 points · Oct 28, 2026

Give me a couple of days, I'll throw together a retrospective.  Reading this, my reaction was that there were some places where we both were faced with the same question.  You put together a thoughtful, literature-based approach to answer the question, and I thought "can another {{random}} solve this?"

---

> **u/Kahvana** · 1 points

> Please do! Would love to learn the thought behind your "Dice of the Lady" preset!
> 
> For those who don't know, check out the work here:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1x7doiv/preset\_dice\_of\_the\_lady\_my\_roleplay\_preset/](https://www.reddit.com/r/SillyTavernAI/comments/1x7doiv/preset_dice_of_the_lady_my_roleplay_preset/)

**u/Formal-Cress-4505** · 3 points · Oct 27, 2026

I started using Voyage v6 and genuinely enjoy it so far. Your A-life and news systems work wonderfully in my own homebrewed World of Darkness where a lot needs to be tracked, even if only on occasion to keep it recent in the narrative. One question I'd love to ask is have you ever noticed your characters in testing to fall into a trap where they just confess their problems with flawless composure and generally become a little flat when they should be in an otherwise emotional scene? I use GLM 5.3 direct from z.ai and am curious if this is a me problem (because I do have a loaded context that needs my settings above your preset default, to be fair) or potentially a model issue other people have noticed as well. I've had the same happen to me on Sola V2 and V3, but not really on Stabs 3.01

---

> **u/Kahvana** · 2 points

> Thanks for letting me know! I'll check out Stabs.
> 
> And personally not, but I'm using Gemma 4 31B IT QAT and not GLM 5.3.

**u/fay_dream** · 2 points · Nov 4, 2026

really interesting read :)  
Voyage has so much thought put into it and reading the reasoning behind each prompt is super cool! there's a lot of intention behind everything. 

---

> **u/Kahvana** · 2 points

> Thank you very much! Yeah I tend to overthink hahaha, I'm happy it is with good results!
> 
> If you don't mind me asking, what are recent finding you personally had or wished you had explored?

> > **u/fay_dream** · 2 points

> > I'm currently experimenting with character generation on the fly when a new character appears and dice rolling. Those are very complicated systems so I'm not sure where to go with them and how to do them properly yet.

**u/ML_Kins** · 2 points · Oct 27, 2026

Excellent work! Will Voyage V6 work with a preset in Chattica, Tavo, etc., where the system prompt is one text field without toggles for configuration?

---

> **u/Kahvana** · 3 points

> Sadly no, my preset’s configuration functions by having the prompt toggles and experimental macros.
> 
> What you can do is use sillytavern to generate a message, then copy-paste the generated system prompt into tavo.

> > **u/ML_Kins** · 5 points

> > In any case, your guides and insights have given me a new direction for composing system prompts! I find a lot of value in it, and it's also inspiring.

> > **u/ML_Kins** · 3 points

> > Thanks, I have SillyTavern installed. I'll try this. I cannot recall right away where in SillyTavern I can see the system prompt of a message, is it in prompt inspector or similar function? I also have access to local terminal output with llama.cpp.

> > > **u/Kahvana** · 3 points

> > > Click the three dots in the latest generated message's corner so it shows this menu:
> > > 
> > > https://preview.redd.it/fiwgvgfoo1yh1.png?width=264&format=png&auto=webp&s=d38699dfb5ed9cc0329b045f988a25e99b65a44b
> > > 
> > > In there, these is a menu (the left-most icon) to show token usage and enables you to copy-paste the full history.
> > > 
> > > I think you need to have the default "Token Counter" extension enabled inside sillytavern, which is on by default.

> **u/AutoModerator** · 1 points

> This post was automatically removed by the auto-moderator, see your messages for details.
> 
> *I am a bot, and this action was performed automatically. Please [contact the moderators of this subreddit](/message/compose/?to=/r/SillyTavernAI) if you have any questions or concerns.*

> **u/Kahvana** · 8 points

> 3 weeks old account, mentioning Llama3-70B in 2026, it's a choice...  
> [https://www.reddit.com/r/SillyTavernAI/comments/1wytmql/comment/peaybwg](https://www.reddit.com/r/SillyTavernAI/comments/1wytmql/comment/peaybwg)
> 
> In case you are a real person, what prompts?
