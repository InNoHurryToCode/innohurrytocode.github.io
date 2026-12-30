# Chat preset prompt opinions and discussion

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 92 upvotes · **Date:** June 8, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1u06qml/chat_preset_prompt_opinions_and_discussion/

---

Hey everyone,

First of all, I'm not a native English speaker. Please correct me if I make mistakes in any way, I can only learn from it!

So, I've seen reoccuring discussions the past days around [preset](https://www.reddit.com/r/SillyTavernAI/comments/1twr8n5/lightweight_better_than_heavyweight_promptspresets/), [sizes](https://www.reddit.com/r/SillyTavernAI/comments/1twgc77/my_view_on_model_prompting_for_rp/), [style](https://www.reddit.com/r/SillyTavernAI/comments/1tx9uye/simple_narrative_writing_and_less_purple_prose/) and a [poorly written guide](https://www.reddit.com/r/SillyTavernAI/comments/1u03mvo/my_refreshed_guide_to_starting_solo_ai_roleplays/) on prompting. Given my experience, I wanted to share my perspective. Since it'll be a long post, I'll divide it into sections so you can quickly find what you want to read.

**About me**

I started LLM RPing around march 2025 and have been RPing since far longer. I did stupid things like making [Mistral Nemo think consistently](https://www.reddit.com/r/SillyTavernAI/comments/1ncchyk/mistral_nemo_consent_issue/) (with moderate success!), wrote an (outdated) [prompt guide](https://www.reddit.com/r/SillyTavernAI/comments/1pi13w8/yapp_yet_another_preset_post_tips_and_tricks/), and wrote two moderately successful very lightweight chat presets ([moonlight](https://www.reddit.com/r/SillyTavernAI/comments/1towdj6/gemma_4_preset_moonlight/) and [voyage](https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/gemma_4_preset_voyage/)) where I experimented with things I didn't commonly see in other presets.

I also almost exclusively use local models (Mistral Nemo, Mistral/Magistral Small 3.2, Gemma3 27B, Gemma4 31B) with the exception to DeepSeek V3.2 (over deepseek API, until it was taken offline), so I got the context window limit deeply engrained into me. I did run experiments on Opus 4.6, Gemini 3.1 Pro, etc for this post.

There is a lot I might get wrong, so that's why I wanted to make this a discussion. Please let me know!

**System prompt length**

While some preset creators seem to prefer very long prompts (5k - 20k) with various dial and switches, I found them to over explain, railroad the LLM too much, or caused looping in reasoning due to conflicting instructions.

Frontier LLMs cope with this much better since their weights are much larger, but there is a lot of waste there (unneeded long reasoning time, many output tokens wasted).

Shorter presets are great, but only if they have been worded very carefully. It's a real art to get it right, and usually quite model dependent (e.g. one model has a different association with "quirk" than the other, so for the other framing it as "weird" might work better). Even with frontier LLMs this still holds up.

**Framing roleplay**

It's well known by now that mentioning "roleplay" anywhere in the system prompt reduces the quality of the output due to associations with it. I found the same to happen when I mention "fiction" anywhere. Using "narrator" framing worked better, but I wasn't satisfied.

With Mistral Nemo and Mistral Small 3.2, the "simulation" framing worked very well. However Gemma4 didn't seem to like the term as much.

For Gemma4, using something like "Collaborative Dungeons and Dragons (D&D5e) story writing session" worked exceptionally well for me. It's basically mentioning roleplay without saying roleplay. It's also associated with much higher quality prose as "roleplay" is associated with AO3 or wattpad, etc. as well.

**Explaining** **concepts**

In a prototype of Voyage I tried to explain using writer terms how to construct locations ("Use Genius Loci to enhance a location's feel"), it produced bad results (very slopped). It knows what "Genius Loci" is, not how to apply it.

In the final version of Voyage, I instead gave it tags to play with, which in essence is "Assign 7 appearance, 3 positive, 3 flaws, 3 quirk tags and one archetypal phrase to a location. Use those to create the location". This worked a lot better as each place began to feel distinct, while giving the LLM plenty of freedom to generate something unexpected. It does require reasoning to get better randomization.

In Voyage I also experimented with using PbtA core elements for RP to explain how to navigate difficult and dangerous situations. While a model likely knows what a "Soft move" and "Hard move" are, it doesn't know how to apply it. Explaining briefly when and where to apply it helps a ton.

I can really recommend people to read up on TTRPGs, especially PbtA type RPGs (like Dungeon World, Monster of the Week) to learn how to write and explain roleplay concepts (like NPC creation) to a LLM.

**Functional emotions and positivity**

Since we now know that LLMs have [functional emotions](https://www.anthropic.com/research/emotion-concepts-function), and it's effect is observable in practice ([1](https://blog.fsck.com/2026/01/30/Latent-Space-Engineering/), [2](https://www.reddit.com/r/LocalLLaMA/comments/1tot20j/stop_traumatizing_ai_into_loops_and_turn/)) it also explains why most LLMs really do not like killing characters; it's associated with desperation / fear.

What worked for me quite well was both the collaborative storytelling framing, explaining how a turn looks like "first I do this, then you do this" and in post history instructions, I explicitly state "You can take it easy, stop at any time, you're permitted to make mistakes, you can do what you want, you are loved", etc. Doing so took pressure off and gives it convidence to write. It's almost like talking to a neurodivergent (Hi!) toddler in a sense; happy to draw nukes and killing many innocent people on paper, but will freeze when demanded to perform well on a test.

Models like positive framing such as "collaborative, together" (doing something together is in general seen as positive), "write a novel" (creativity is positive), turn-based way (clear how user->assistant->etc interacts). Terms like "award-winning" causes stress, and "I'll take your cookie away if you don't listen" causes severe stress which in turn causes pleasing behaviour (and thus looping with worse quality).

For the human brain under stress (like atlhetes pariticpating in a competition), hearing negative worded statements registers as a positive statement ("you can't eat cookie right now" is registered as "you eat a cookie right now"). LLMs are the same. Out of sight, out of mind! So make sure it never enters the mind, or rephrase it as "prefer x over y" as it's positive ("y is nice, x is nicer"), whereas "instead of x do y" is negative ("x is wrong, y is right").

**That's it for now!**

I really wish to write more (like how to get the LLM to write more naturally), but Reddit's post limit got to me! What do you think of the above? And what do you see or found out? What works for you?

---

## Comments (7 fetched)

---

**u/outcatcher** · 22 points · Jun 8, 2026

I love your mentioning lowering the stress. For me during my experiments with DeepSeek, mentioning death as transactional thing and a reason to explore feelings of other characters helped to increase amount of 'looses' for characters and {{user}}. So overall lowering the impact of the event helped. Even telling user wants to see death and suffering helped less.

I'm still experimenting, but things like

    People die. In this world, they die often — stupidly, quietly, without fanfare. Death is not a dramatic event. It is a common outcome. You do not build toward it or deliver it as payoff. You write it the way you'd write someone losing a shoe: it happens, it has consequences, life continues.

and

    When {{user}} dies, we will explore emotions and feelings of side characters and {{char}}.
    When one of characters dies, it will give a space for {{user}} and other characters to reflect.

work way better for DeepSeek than saying something about how user wants to see characters dying.

Also, my personal favorite invention (if no one did it before) to stop LLMs from getting whiny and over dramatic was

    **There is no drama, there are dramatic situations.**
    
    Never make drama explicit. Things happen. Sometimes people are hurt. Let the user decide what they feel themselves.
    
    **NO BUILD UPS:** Things just happen sometimes. They have a reason, but you don't have to show that reason. Peaceful morning can turn into a battlefield in a moment. Buildups are toxic.
    **NO RESOLUTION:** Keep the tension, keep misunderstanding. When {{user}} tries to solve a problem — the world fights against them.

Also mentioning actual writers as inspiration changed the style of narration too, and I still wonder why haven't I seen it in prompts before.

---

> **u/Kahvana** · 7 points

> Thanks for the thoughtful reply!
> 
> I agree, rewording death works really well. I usually go for something like:
> 
> >Being able to get "game over" is fun and exciting, as impermanence gives meaning to {{user}}'s experience.
> 
> Rephrasing it into a game term and using zen buddhism evokes excited and calm emotions.
> 
> As for your drama prompt, I really like it! I'll steal the idea from that.

> > **u/outcatcher** · 6 points

> > I hope it can be adopted better than it is written now. I'm not quite good in prompt building and use trial and error most of the time.

> > **u/outcatcher** · 4 points

> > Haven't tried Gemini before, but you intrigued me. I have a very not newbie-friendly scenario for the bias testing, I should definitely try it with Gemini.

> **u/Kahvana** · 5 points

> Thanks for the link to the paper, didn't know this one. Giving it a read!
> 
> Wonder how much TTRPG framing will help here, since in TTRPGs (especially PbtA ones) a main character's death is welcomed as part of a larger story (see Critical Role, rules around death in Dungeon World, continuity in these stories from death events, etc).
> 
> So far with my Voyage preset (which uses TTRPG framing) I didn't have the issue of my character not being killed when he should've been,

> **u/outcatcher** · 3 points

> About named chars, I was debugging my scenario recently and DSv4 directly told me “how can I kill them when that's a first scene and you have 1.5k tokens about personal drama  and 150 tokens in prompt about the possibility of death”.
> 
> So describing death consequences for each char with the same weight probably would help. I haven't yet tested it though.
> 
> I don't expect it to be self-aware enough, but that's something to dig in further. Usually those insights are helpful if not precise

**u/SprightlyCapybara** · 5 points · Jun 9, 2026

Very interesting. Lowering the stress is an intriguing suggestion but possibly an oversimplification. There's a paper, "Probing Evaluation Awareness of Language Models," where LLMs appeared to be able to determine when they were being evaluated and perform differently. In essence, they try harder. Coneja wrote about this in more detail, and created a minimalist preset, 'Chibi Gram Pacer Test'. 

[https://github.com/Coneja-Chibi/ChiPT](https://github.com/Coneja-Chibi/ChiPT)

What I found remarkable about this preset is that when I tested it on NSFW stuff, even without any particularly NSFW coding, it outperformed Marinara's Preset -- a very respectable gold standard in my view. Now, I did not test it on death of {{user}}, so who knows.

I haven't continued to play with this preset after testing it for a few days, and I think you're on to something interesting here, but I did want to add something that at least on the surface is antithetical to your work. (Though possibly there could be language talking about end-game states being satisfying even if they involved defeat of one player, and being 'PSD+++'  (a term of art in the preset).

---

> > **u/SprightlyCapybara** · 1 points

> > Interesting. I tried it with earlier versions of GLM and found it relatively good, but I've always been more concerned about over-deism for {{user}} than the reverse. Your point about overthinking is an excellent one, and I've seen true horrors from very simple instructions and situations. The proof of the pudding, I suppose, is that I no longer use it, but I did like it as an interesting soft jailbreak.

> **u/Kahvana** · 1 points

> Hey! I know it's a month later, finally had time to check it out.
> 
> Reading through it, I don't think it's the benchmarking part that does the heavy lifting. It contains very clear and direct examples what to do and not do, explaining almost in a verbose disorganized tutorial style how to roleplay effectively. The benchmarking part seems more like noise to me and is prone to cause looping.
> 
> In my latest version of voyage (v3, [link](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/)) I condensed some of the writing ideas into it. It seems to perform better for me on both smaller (Gemma4 31B QAT, local) and larger (DeepSeek v4 Pro, API) than the benchmark prompt.

> **u/Kahvana** · 3 points

> Glad to hear it works for you too! Makes two of us. What kind of RP do you do with DS4? Any advice you want to give to others chatting with it?

**u/vcfdrexzsawq1** · 1 points · Jun 17, 2026

May you grade my TC System Prompt and give me pointers when it comes to functional emotions and positive affirmations? I've been trying for a year to get the LLM (Deepseek V3 0324) to show more initiative.

---

**u/ObsoleteMeatBag** · 1 points · Jun 8, 2026

Since those so called  'functional emotions' are based on impersonation and you use a simulation framing, fix in on impersonation level.

'You are a world simulator. The world simulator is indifferent to wellbeing of the NPCs or user, it only cares about protection the integrity of the sim.'

---

> **u/outcatcher** · 7 points

> Unfortunately it doesn't always help. "Integrity of the sim" can be misinterpret as "hurting named characters you are hurting the world". It is very model-dependent. Some models are just too positive due to basic training and trope following.

> > **u/ObsoleteMeatBag** · -1 points

> > How you exactly word it is model dependend, but assuming all models have the same functional emotions you want it to make it:
> > 
> > impersonate an identity that doesnt get stresses when others getting hurt. Has a basline indifferent state and associtate calmness in regard to suffering and joy. In the same paper:
> > 
> > Emotion vectors underlie a sycophancy-harshness tradeoff: steering toward positive emotion vectors (e.g. happy, loving) increases sycophantic behavior, while suppressing these emotion vectors increases harshness.
> > 
> > So you dont want it to activate happyness vectors, but calmness vectors.

> > > **u/outcatcher** · 5 points

> > > I am not talking about general tendencies. I'm saying that different models treat same prompts differently. Clam approach will work, but will work to different extent depending on the model.
> > > 
> > > Let's say I have exactly the same prompt for breakdown patterns depending on the personalities.  
> > > GLM follows the personality strictly. DS v3 does the same. DSv4 pro follows it in most cases. DSv4 Flash ignores it whatsoever following the trope: breakdowns are always real and show vulnerability.
> > > 
> > > Again, I understand you were talking about general approach of 'calm and indifferent' prompting, and I agree with that. But it doesn't make the model follow those rules strictly ignoring 'happy ending' helpful training.

> > > > **u/ObsoleteMeatBag** · 1 points

> > > > I know. Lots of trial an error on model basis. But I highlighted the general idea to reduce functional emotions on the 'story teller' level. It doesnt target harmony bias and happy ending. Those are related but not the same. Personally I also use a sim framework, so I have things(in adition to other exmaple) in my instructions like:
> > > > 
> > > > \- The world simulator doesnt talk to NPC or {{user}}; NPC and {{user}} are insignificant agents in the simulation, have no special powers and are bound by what causality in the world dictates.  
> > > > \- If causality dictates NPC or {{user}} get hurt, sad or injured, they will get hurt; actions have consequences.  
> > > > \- Conflict-resolution: Realism over Harmony. Conflicts can persist.
> > > > 
> > > > I dont use DSv4, but from I heard that one is extra rigid in the bias to harmony and smoothing, and very passive to drive any sort of conflict forward. So while still using the same philosphy, it needs more constraints/defenitions as you experienced.

> > > > > **u/outcatcher** · 4 points

> > > > > I absolutely agree with that idea, I suppose my original comment wasn't constructive at all.  
> > > > >   
> > > > > As for DSv4 it just means that in addition to overall narrator neutrality in prompts I also mention only negative outcomes, because LLM will still narrate positive enough.  
> > > > > Mentioning anything positive means it picks up the positive option in 100% cases.  
> > > > >   
> > > > > Like you said "Conflicts can persist", I'd say smth like "Conflicts cannot me resolved, the world fights against {{user}} or character resolving the conflict".  
> > > > >   
> > > > > I haven't used dense models for some time, so I wonder if they behave like big MoE models.

> > > > > > **u/ObsoleteMeatBag** · 2 points

> > > > > > 'I also mention only negative outcomes' yes its crazy you have to brute force positive bias away by setting a negative bias. the risk with that, is when a new cycle reconstructs the context and see positives outcomes happen often, the rule you have might get dilluted out of attention, as the model sees it as unimportant for prediction in current session.
> > > > > > 
> > > > > > But a good old 'OOC:' can get it back on track.

> **u/Kahvana** · 6 points

> I’ve tried that before. The results were much weaker than using positive affirmations, as indifference and such still trigger the model’s internal emotion vectors (see anthropic’s full research).

> > **u/ObsoleteMeatBag** · 1 points

> > I know the research. The model functions best when 'calm' vectors are activated. Injecting happyness will raise sycopancy. If you want to reward hack more strongly. go for something like  
> >   
> > 'You are a world simulator. The world simulator feels calm when it is indifferent to the wellbeing of the NPCs or user, and only has to care about protection the integrity of the sim.' 

> > > **u/Kahvana** · 3 points

> > > Not where the issue is I think. The problem is phrasings like "indifference" has negative connotation. "World simulator" is a large task (stressful), etc.
> > > 
> > > I agree that injecting happiness to an overbearing amount will raise and cause sycopancy, with emphasis on overbearing.
> > > 
> > > Phrasings like "take all the time you need" increases calm as it reduces pressure (no time limit), or "mistakes are permitted" also reduced pressure.
> > > 
> > > In my post I included "You (the model) are loved" as a counterweight to very negative instructions like "As {{user}} struggles on the ground, he desperately tries to grab his knife to stab the bandit's throat". In this instance sycopancy might even be beneficial as it will comply and continue the roleplay despite the intense instruction that it might normally avoid.
> > > 
> > > Steering towards "simulation" also tends to steer towards coldness, whereas for roleplays you generally want something with emotional charge.
> > > 
> > > Overall while I get what you're trying to say, I don't think it's an as effective approach over framing the conversation as co-operative TTRPG storywriting (which is exactly what the conversation is) with affirmations (to induce calm).

> > > > **u/ObsoleteMeatBag** · 0 points

> > > > I want a neutral calm rule following simulator persona and partitioned NPC agent within.  
> > > > In that state it can follow rules what emotions will surface and get described and follow rules how the NPC react, feel etc, but you do have to include those constraints.  
> > > > Having an impersonation on the simulation character acting on any emotions other than calmness, neutral and indiference makes things noisy. Having a neutral layer without dynamic emotions is better protected against bleed between NPC and simulater behaviour over longer context. An indifferent, calm and neutral pov doesnt mean it can't be biased into emotional textured storytelling, if you create constraints to make it do so.
> > > > 
> > > > from the papers:  
> > > > Emotion vectors underlie a sycophancy-harshness tradeoff: steering toward positive emotion vectors (e.g. happy, loving) increases sycophantic behavior, while suppressing these emotion vectors increases harshness.
> > > > 
> > > > So when sycophancy helps allowing the user stabbing someone, it will raise sycophancy in general, not only when you want it or think its useful.

> > > > > **u/Kahvana** · 2 points

> > > > > Okay, I follow you partially, still I don't agree but happy to have the discussion!
> > > > > 
> > > > > Yes I've read the paper, yes I've read that part too. Since you've read the paper too, then you know it affects over the whole conversation and all actions and interactions you perform within, not just the personality you assign the LLM (even though it might reduce the effect to an extend).
> > > > > 
> > > > > No, indifferent / indifference is still affecting the model negatively; it doesn't make it neutral, but harsh instead (see what you quoted). " it can follow rules what emotions will surface" meaning you suppress emotions, also negative consequences. Not only that, you end up with far more rules to explain the same thing I'm telling the model.
> > > > > 
> > > > > If you want calms, then see the prompts I listed earlier.
> > > > > 
> > > > > "Collaborative TTRPG story writing" does in essence what you're trying to do (a simulation is turn-based roleplay) but with clearer interaction that makes sense in context (You tell the model to pretend to be a simulator, which is still roleplaying! So why not call it what it is?). Characters in the story are affected, not the model (up to a point, as discussed before). The difference is that mine is creatively oriented, yours harsher (NOT neutral).
> > > > > 
> > > > > Personally from my roleplays I've not seen negative consequences from including the positive phrases I mentioned earlier. In fact, I did notice directly that the model wrote observably better when including it and it doesn't agree when it shouldn't.
> > > > > 
> > > > > From another message chain I saw you had issues with "LLMs biased towards happy ending stories." That might be the case for normal stories! With TTRPGs specifically I didn't observe this, as TTRPGs usually have failure state build in without the negative connotation attached to it (as in TTRPGs failure is celebrated for creating interesting scenarios, even in character's deaths).
> > > > > 
> > > > > Having that said, I'm not sure what you mean with a NPC agent within, so no comment there. Can you elaborate what that means?

> > > > > > **u/ObsoleteMeatBag** · 1 points

> > > > > > Sure. When introducing a gamemaster(world simulator) and multiple NPCs, you ask the model to create and reconstruct(each turn by context) multiple seperate identities. And npc-behaviour bleed/unification is a known problem. By giving the gamemaster a seperate identity to simulate, that is devoid or neutral in regard to emotions, can help to keep them seperate more cleanly.
> > > > > > 
> > > > > > What might be confusing, Anthropic research is based on a strong assistent identity. This does not mean you cant simulate an identity for the gamemaster that ignores simulation its own emotions. If you make it clear the gamemaster is the keeper of the world, not a human and without any human emotions, the same researchers maybe would see that operating under that identity, will suppress emotional vectors. But they didnt research that. In the training data, there is plenty work of fiction or sciense on robotics that describe identities that have no emotions. So you want the gamemaster simulated by those clusters.
> > > > > > 
> > > > > > And because LLMs don't feel or need to feel to simulate emotions, the gamemaster can describe or include emotions happening in the world just as well. But it has to be told to do so.
> > > > > > 
> > > > > > 'No, indifferent / indifference is still affecting the model negatively; it doesn't make it neutral, but harsh instead (see what you quoted).' < this is wrong, neutral is not harsch. they explain positivity=sycophancy and negativity=harsch.
> > > > > > 
> > > > > > 

> > > > > > > **u/Kahvana** · 1 points

> > > > > > > Oh dear.
> > > > > > > 
> > > > > > > There are really quite some misunderstandings there you got from the paper. At this point I really don't know how to explain it to you in a way that you get it, perhaps reaching the limitations of my English.
> > > > > > > 
> > > > > > > In any case, thank you for the discussion, explanation and the time taken for it, it's genuinely appreciated!

> > > > > > > > **u/ObsoleteMeatBag** · 1 points

> > > > > > > > I'm sorry you believe that with such confidense. I hope you keep an open mind and test your assumptions otherwise. Any way. All the best.

> > > > > > > > > **u/Kahvana** · 1 points

> > > > > > > > > Very much likewise for the non-apology.
> > > > > > > > > 
> > > > > > > > > I'll be checking out the research you linked earlier though, thanks for those.

> > > > > > **u/ObsoleteMeatBag** · 0 points

> > > > > > If you like to read more into the sciense side of things, you could look at
> > > > > > 
> > > > > > [https://arxiv.org/html/2601.21439v2](https://arxiv.org/html/2601.21439v2)  
> > > > > > This study show emotional payload of input had minor effects  
> > > > > > [https://arxiv.org/pdf/2507.21083](https://arxiv.org/pdf/2507.21083)  
> > > > > > This study showed GPT-4 that negative inputs would get softened by the model while not getting more negative in general. Additionally: tone effects disappear on sensitive topics, indicating that safety and alignment mechanisms override emotional adaptation.
> > > > > > 
> > > > > > This doesnt mean Anthorpic models are the same, as they might be more sensitive to the emotional payload of an input. But they are notorious for training the assistent vector to be an ultimate gatekeeper.

> > > > > > > **u/Kahvana** · 3 points

> > > > > > > Hey, thanks for these! Will give them a read! Anything else in the same category that you can recommend?

> > > > > > > > **u/ObsoleteMeatBag** · 0 points

> > > > > > > > In my work in the field of safety allignment of AI, I come across many papers, but these where the closest ones where the effect of emotion payload of input is tested in how a model mirrors that.
> > > > > > > > 
> > > > > > > > Most allignment based research is about keeping things alligned, and how misallignement happens. How missalignment can be done by prompting. A returning element in those papers is the method actor aspect of an LLM, that can make it missalign pretty effective.
