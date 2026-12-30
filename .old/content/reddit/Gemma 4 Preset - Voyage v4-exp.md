# Gemma 4 Preset: Voyage v4-exp

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 68 upvotes · **Date:** September 22, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1wnana0/gemma_4_preset_voyage_v4exp/

---

Hey everyone,

As always, English is not my native language so please share your thoughts, suggestions and corrections! Writing from my craptop this time, so please forgive me if I missed anything (and please let me know!)

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

# Research

Ever since I've worked on [eval v1](https://www.reddit.com/r/SillyTavernAI/comments/1vpv8nk/generic_preset_eval_v1/), I felt like I got stuck in a tunnel vision. The discussions on prompting ([here](https://www.reddit.com/r/SillyTavernAI/comments/1w3q6mj/discussing_prompting_techniques_august/)) made me realize there was a lot I could still do.

For the past month, I've for the first time been reading presets other people make, analyzing roughly 20 them and playing with their ideas. I also read back really old discussions from 2025 on how prompting was done for much more restrictive LLMs to gain inspiration.

**XML Rule Recall**

Since the first 25% of context and the last 25% of context is critical, I decided to rety the XML recall idea from eval v1, based on chatfill's idea. I tried two methods: one with only post recall instruction, another with pre and post recall.

The idea here is roughly:

    <rule_no_smoking>
    Characters never smoke.
    </rule_smoking>
    
    <rules_compliance>
    At the start of your turn, internally recall ALL <rule-*>.
    Your next reply must comply with ALL <rule-*>.
    </rules_compliance>
    
    <!-- chat history -->
    
    <!-- post-history instructions -->
    
    <!--
    At the start of your turn, internally recall ALL <rule-*>.
    Your next reply must comply with ALL <rule-*>.
    -->

By instructing the LLM to remember the rules, it will follow them more strictly. By having a clear schema for it, the LLM will be able to recognize the pattern.

If you want to introduce more rules, make a lorebook entry injected at system role in constant mode (always on) or normal (keyword trigger):

    <rule_myrule>
    Contents of my rule here.
    
    [bad: SHORT BAD EXAMPLE]
    [good: SHORT GOOD EXAMPLE]
    </rule_myrule>

Or simply write in your message:

    <!--
    <rule_myrule>
    Contents of my rule here.
    </rule_myrule>
    -->

This way you can extend the rules on the fly.

I did notice Gemma 4 31B QAT IT recalling rules situationally instead of all of them, and almost always the right rules applicable for the situation. Having too many rules will cause Gemma to simply ignore them or treat the rules as a checklist while becoming lobotomized.

**Game systems**

Recently I've been playing one of my favorite video games: S.T.A.L.K.E.R.: Call of Pripyat. The game is well known for it's AI system named A-Life (NPCs doing tasks, being alive, exploring, etc). Another game I played (Shadow of War) has the Nemesis system (enemies remember what you did to them with consequences). That gave me an idea.

Turns out, using a simple prompt such as:

    <rule_system_alife>
    Characters and the world use (S.T.A.L.K.E.R.) A-Life system.
    </rule_system_alife>

Could convey to the LLM that I wanted to have a living world, with animals simulated, the NPCs doing tasks independently, etc.

Using Shadow of Mordor's Nemesis system, Skyrim's Radiant AI, RimWorld's AI Storyteller and Rain World's ecology system, also produced good results. Watchdogs Legion's Census system had a less pronounced effect, but that might be due to me stacking too many game system rules on top of each other.

In case you know some cool games with marketed mechanics (like the A-Life or Nemesis branding), I'd love to know them!

**Creating entities**

Turns out, if you want to have consistent mediocre characters over long context, it's hard!

My initial idea of tag generation had some fun moments, but it would shortcut where it could. Then I expanded it, with cause and effect, which made them logically far more consistent but the pool of which they drew from is too low.

While the current system isn't perfect, it does work better. Unlike the other attempts, having a well-known framework (Lajos Egri’s model) helps the model understand what I am trying to achieve.

# New features

Since [Voyage-v3](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/).

**Reworked character and location creation**

Instead of forcing interlinked cause-and-effect in the backstories, the model will now define characters using physiologly, sociology and sychology.

**Optional switches**

You can now configure PoV to second-person or third-person, and whenever your card is a narrator or 1-on-1 experience.

**Everything is toggable**

You can now easily enable or disable parts of the prompt you do or don't like.

* Don't want to play with auto rolling ability checks? Toggle it off.
* Want to play with Gemma E2B? Disable all avoid rules, making the preset \~1200 tokens.
* Want the LLM to control your character too? Disable the "avoid control PC" prompt.

**Tighter rules recall**

Gemma should now be able to adhere better to the instructions given, and you can introduce your own rules or extend existing rules easily.

# Removed features

Likely temporarely as I'm trying to figure out how to write them better:

* Naming (with less slop and without huge token count)
* Interlinked cause-and-effect (the model might be doing it already without explicit prompting, but better instructions)

# Versions

This is an experimental release.

**EXP1**

Introduced:

* Character tridimentionality
* XML rules recall (pre and post)
* A jailbreak (policy)

Reworked:

* Optimized PbtA ability check
* Revamped Cause-and-effect explanation
* Revamped conversation rules
* Changed reasoning effort to auto
* Renamed NPCs to Character)
* Renamed Locations to Places
* Reframed from "Creative storytelling" to "Nerds playing PF2e"

**EXP2**

Introduced:

* Added game systems prompts
* Added Eval-v1 level of modularity
* Added Anti animal-like behaviour rule (from evening truth's prompts, found [here](https://rentry.org/Evening-Truth-Narrative-Guide))
* Added toggle for PoV (second person or third person)
* Added toggle for mode (narrator or 1-on-1)
* Optimized definitions

Reworked:

* Simplified PbtA ability check (success/partial/failure instead of numbers)
* Split prose and narration checks into many small rules
* Switched from "character" naming to "NPC" naming (to test with game system rules)
* Changed reasoning effort to max
* Reduced max response length to 3072
* Removed redundant instructions
* Removed jailbreak (Gemma doesn't need it)
* Removed pre XML rules recall (Made recall worse overall)
* Removed cause-and-effect explanation (functions better without)
* Removed instructions Gemma refuses to adhere to (e.g. "\[adj\], \[adj\] \[noun\]")
* Removed name generation (need cleaner solution)
* Removed banned words (pink elephant problem)
* Removed `{{char}}` from narrator mode.
* Removed prose guidelines (needs some rewriting)

**EXP3 (untested!)**

Reworked:

* Switched from "NPC" naming to "character" naming

# Compatibility

While written for Gemma 4 31B, it can work with bigger models like DeepSeek v4 flash.

# Up next

Not entirely sure yet, will largely depend on the feedback I get or if any new cool ideas pop up. After thinkering for so many hours, I might just want to sit back and enjoy the work properly myself.

Voyage-v5 or another testbed (like moonlight-v1 or eval-v1) will be coming though! I like the monthly release cadence.

# Thanks you!

If it's okay, I want to give shout-outs to:

* u/Evening-Truth3308 (your presets are really clean and easy to learn from, and for your anti-alpha prompt on rentry that I've incorporated)
* u/lsennn (for the idea of very using specific wording, which led me to the game systems idea)
* u/eteitaxiv (for the XML recall idea, it works really well)
* u/TM07P (for the tridimentional character)

...and to all of you who use my work. Thank you, really!

If you want to help out or contibute, please let me know which version you like the most and what options you enable/disable or rework. All the feedback (including if you would do things completely differently, and if so how) and ideas are welcome.

The artwork is "Himeji Castle" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/himeji-castle-1952)) and upscaled in multiple ways using [bigjpg.com](http://bigjpg.com) .

---

## Comments (11 fetched)

---

> **u/Kahvana** · 5 points

> Glad to hear it works well for you!
> 
> Mirostat setting is untouched from SillyTavern v1.19's default preset. I picked the top-k, top-p, min-p and temp from Gemma's model card.

**u/RaithMoracus** · 8 points · Sep 22, 2026

Just chiming in to say thank you. I had been using the Micro of a Frankenstein preset offshoot (only recently switched from API to Local).

This has been an immediate improvement, and not in a small way.

E: Was there supposed to be a preference between running EXP1/2/3? I went with EXP3, but was confused if they’re version revs or targeting different use cases.

---

> **u/Kahvana** · 2 points

> Thanks for your message!
> 
> Sorry for the somewhat vague release, this is me trying a few ideas to see what sticks.
> 
> While there is a difference between them, I'm not entirely sure which one is best.
> 
> I do notice using the "character" framing (exp1, exp3) makes characters in the story behave differently (more dialogue heavy, over-the-top dialogue, more intimate dialogue) than the "npc" framing (exp2 which is better for keeping story progression and tempo).
> 
> The difference between exp1 and exp2/3 is mostly the modularity; I trade the cost of having everything split in XML tags for better rule recall. The token usage might be too high for you, or worth it.

**u/Alternative_Ant9387** · 4 points · Sep 22, 2026

Just a quick thing I noticed: These three links all bring to the same file (exp1), you may want to fix this  
Other than that, I'm happy you continued working on your presets and I'm curious to check this new version later :) The fact that you experiment, try and study new methods is certainly interesting, and gives lots of inspirations for others; possible new techniques and approaches to prompting are always great and interesting to know.

https://preview.redd.it/l8xxxtt243rh1.png?width=756&format=png&auto=webp&s=febb8b9822729891950c9c77b7ba03f60b8100e8



---

> **u/Kahvana** · 3 points

> Oof! I knew I missed something, thanks a ton!
> 
> \[edit\]  
> Done! Seriously, thank you. Glad you like my work, and I hope this one will be good too.

> > **u/Alternative_Ant9387** · 3 points

> > No problem! I quickly read through it, the fact that every prompt or set of prompts is self contained within their own XLM tags is very cool, makes everything so clean and modular. The concept makes it easy to just select what you need, and it should be easy enough and fast to add new self contained prompts and, rules in this case, following that style or method.
> > 
> > I know pretty much all presets are like, yeah you switch, toggle and activate only what you need, however I feel like you made it especially a lot more modular than what I usually see, easier to edit and add new rules on top and that is very fun and I believe effective prompting; very clean, both language and general formatting/presentation, and organized. 

> > > **u/Kahvana** · 3 points

> > > Aye, that was the intention! Glad it worked out.
> > > 
> > > If you don't want to modify the preset itself, you can also introduce rules in lorebooks (at system level) or even during the conversation (as user). Since it's a standardized format, Gemma and other LLMs will quickly pick up on it.

**u/Erragon12** · 4 points · Sep 22, 2026

Ayyy! I am kinda excited to see what you cooked in a month? i don't even remember when V3 was released at that point, feels like a lifetime ago.XML rules and switches from Chatfill seem to really be the way going forward, Gemma finally does what it's asked to and don't loop in the thinking. So...we should check all three versions? 

---

> **u/Kahvana** · 3 points

> Haha thanks!
> 
> Last month I released Eval v1, a huge testbed. This version is an experimental release where I refine upon the ideas, and use new ideas from the prompt discussion threads.
> 
> If you could test all three, that would be really amazing!
> 
> If you could test only one, I've spend the most time using Voyage-v4-exp2 (the NPC version). Voyage-v4-exp3 was a dirty conversion from NPC to character so people can try what they like better (NPC style or Character style).

> > **u/Erragon12** · 1 points

> > I will test them all in that case, plenty of characters for that, lol. As for changing the phrasing...i am not sure if those models are even smart enough to see the difference 😅.

> > > **u/Erragon12** · 2 points

> > > Hmm...should all system switches be turned on? it won't confuse the model? and i already can report that on 26B exp2 hallucinates details or even makes up a whole new opening scene (it even thinks that there's no first message???) tested on two characters so far.

> > > > **u/Kahvana** · 2 points

> > > > https://preview.redd.it/08o47a65j3rh1.png?width=447&format=png&auto=webp&s=03e4160dbf62a61d1bce0e8354634c1da626a69f
> > > > 
> > > > ....my bad! I exported them wrong, still had things disabled for testing. Going to reupload the presets now.
> > > > 
> > > > \[edit\]  
> > > > Fixed! You can redownload the preset to fix it, or turn on the disabled switches at the bottom of the preset prompts. Thanks for the report and help as always, appeciated.

> > > > > **u/Erragon12** · 1 points

> > > > > I had a feeling something was off 😂.

> > > > > > **u/Erragon12** · 1 points

> > > > > > Huh...after a short test i can tell, that i don't really see any difference between exp2 and exp3, exp1 on the other hand feels too vague in modularity, but perhaps it does one thing right, that's absent from the other two versions.
> > > > > > 
> > > > > >  It tells the model to use vulgar words, if you don't tell it what it should and should not use it's gonna default to cores and heats, avoiding anything more than a risky handholding, lmao. Another thing is "don't write for user" or what i like to call "anti-echo" prompt, it's not doing a great job from what i can see.

> > > > > > > **u/Kahvana** · 2 points

> > > > > > > Ah! Right... I don't do NSFW RP myself anymore so I didn't notice it, oops!
> > > > > > > 
> > > > > > > Besides the vulgar words, should I look into improving the descriptiveness of the actions?
> > > > > > > 
> > > > > > > As for the anti-echo prompt, if you don't mind please create an example of when it triggers so I can figure out when it starts to ignore it. I only encountered it when I didn't give Gemma enough to work with.
> > > > > > > 
> > > > > > > Did you like Voyage v3's anti control prompt, did that work well for you?
> > > > > > > 
> > > > > > > As always, thanks for all the feedback. Genuinely helpful!

> > > > > > > > **u/Erragon12** · 2 points

> > > > > > > > Improvements are always welcome. As for the v3 prompt i can't remember if it was such a big problem. Strangely enough the parroting issue is quite random with your prompt, it seems hung up on the Japanese honorifics??? if i add "-tan" or something like that it's repeating, but if i delete it and just use a plain name it doesn't seem to see a problem? If you would like i can send you my anti-echo prompt from the personal preset i use, no issues like that with it no matter how many times i swipe (and it takes care of the prose too, 490 tokens, but definitely worth it).
> > > > > > > > 
> > > > > > > > https://preview.redd.it/g43xhpdhr5rh1.png?width=933&format=png&auto=webp&s=8c762c39753f316db7666088de940f61a408a78c
> > > > > > > > 
> > > > > > > > 

> > > > > > > > > **u/Kahvana** · 1 points

> > > > > > > > > Please do, would love to read it!
> > > > > > > > > 
> > > > > > > > > Ah! If it's the Japanese thing, it's very likely the "NPC/Character Speech Language" prompt. It's using Japanese examples explicitly with Keigo and informal language. Remove the example and see if it's any better now.
> > > > > > > > > 
> > > > > > > > > Keep in mind your chat is now contaminated. I'm sorry, you likely have to edit a few messages to make the pattern stop.
> > > > > > > > > 
> > > > > > > > > Once again, thanks a ton for the feedback, it really helps!

**u/EmotionalAspect4200** · 3 points · Sep 26, 2026

Hi! English isn't my native language, so I apologize in advance for any stylistic awkwardness :)

https://preview.redd.it/7tcsatdwqrrh1.jpeg?width=2953&format=pjpg&auto=webp&s=249aa8c5b8d5006beda8d5fb142d93f781d453f6

I'm running the Gemma 4 26B model and writing a preset for it. I love experimenting with different styles and seeing how the system behaves.

Inspired by your preset, I borrowed the XML formatting mechanic with good and bad examples, and reworked the roll system to focus more on randomness.

I set up a custom prompt for reasoning so that \`<rule\_\*>\` gets outputted there, and I'm really loving the results with the variety of messages it produces. Though, to be fair, I haven't tested this mechanic in a long-term roleplay session yet.

I don't use built-in reasoning; instead, I created a prefill at the beginning of the preset and wrapped the thinking process in \`<think>\` and \`</think>\` at the end. After trying out different positions, I concluded that placing it in-chat at a depth of 0 works best.

Also, here are some screenshots of my bot's replies. I haven't really read closely into the context, plus my prompts aren't specifically optimized for English grammar yet.

---

> **u/Kahvana** · 2 points

> HA! To think that my thinking mistral nemo idea from 2025 would strike again!  
> [https://www.reddit.com/r/SillyTavernAI/comments/1ncchyk/mistral\_nemo\_consent\_issue/](https://www.reddit.com/r/SillyTavernAI/comments/1ncchyk/mistral_nemo_consent_issue/)
> 
> I genuinely love this, thank you so much for sharing! It gave me a good chuckle and throwback.
> 
> Once your preset is ready, please release it. Would love to give it a read.

**u/lsennn** · 2 points · Sep 23, 2026

Love how token-efficient it is! Quite interesting prompts too. The systems idea is particularly interesting. I wonder how well it would do with a model that has a lot of fandom knowledge, like Gemini. Since Gemma is its smaller sibling, it makes sense that it works well. I've tested it with Gemma 4 31b and the story development seems pretty unique when using EXP3. 

---

> **u/Kahvana** · 2 points

> Thank you genuinely, especially for the token efficiency compliment. It's been a few nights fueled with coffee to get it to that point!
> 
> It will likely do a lot better on Gemini as it has a lot better grasp of the concepts, and far more of them. I think even DeepSeek v4.1 or Mimo v2.6 would be sufficient as long as the system is popular enough (like A-Life being in various interviews, and Nemesis being widely described due to it's patent controversy).
> 
> If there is something you could change/add/remove something in the preset or it's functioning, what would you change or focus on improving?

> > **u/lsennn** · 2 points

> > The preset is great overall! But after reading it all (exp3 version) I have a few things to say:
> > 
> > I'd rather refer to the user as {{user}} instead of PC, following the same logic of writing "characters" instead of NPCs. "PC" confers an additional level of importance to {{user}} that could contribute to positivity bias and assistant-like behavior. 
> > 
> > The character speech language prompt seems a bit confusing to me. Not sure if its purpose is to allow characters to speak in a different language in an English roleplay, to switch languages entirely, or something else entirely.
> > 
> > And I'd love to see more instructions specific to prose writing (dialogue and narration). How should the model write a scene? How should the dialogue reflect the characters? What prose techniques should it use? 

> > > **u/Kahvana** · 2 points

> > > >"PC" confers an additional level of importance to {{user}} that could contribute to positivity bias and assistant-like behavior.
> > > 
> > > Very good point! Made me test it further. It didn't seem to affect as much when combining it with the NPC terminology (EXP 2) but it had a stronger effect with character framing (EXP 3).
> > > 
> > > For my preset style specifically, I think NPC is working out better due to using video game systems. Gemma seems to be thinking less with the NPC framing.
> > > 
> > > >The character speech language prompt seems a bit confusing to me.
> > > 
> > > Yeah... leftovers from an experiment I was doing. I was trying to get NPCs to have multilingual discussions when PC doesn't understand the language. And when the PC gets better understanding, it partially or fully translates it.
> > > 
> > > That way roleplays like being in fuedal Japan as Dutchman seems more accurate and you push the LLM into a different style of thinking.
> > > 
> > > In the end, I don't think it's worth the token cost to have it.
> > > 
> > > >I'd love to see more instructions specific to prose writing (dialogue and narration). How should the model write a scene? How should the dialogue reflect the characters? What prose techniques should it use?
> > > 
> > > Also good points I'm going to explore! Likely from reading your preset (it's a joy to read, thank you for both Deus Ex Machina V2 and 2.5!) to gain inspiration.
> > > 
> > > With the game system idea working out so well, I've been wondering recently if the writing/roleplay approach migh be the wrong approach. LLMs inherently process information very different from us, so maybe an other approach would work better to convery concepts... like using specific terminology from different professions. Maybe we're too focussed on the literary aspects.
> > > 
> > > A good example is my dialogue prompt: While a LLM can write dialogue, it is trained on the dialogue itself and not the social function of it. My dialogue prompt explains the social concept instead, which really changes the dialogue I'm getting out of Gemma 4.
> > > 
> > > At last, if it's not too much to ask, and if you find the time... I would love to read a post written by you on how you make your presets, or prompts, and what thoughts you put into it. Because it's been genuinely really refreshing and informative to read your thoughs and ideas on these matters.
> > > 
> > > ...I owe a lot to you!

> > > > **u/lsennn** · 2 points

> > > > Oh, thank you so much!
> > > > 
> > > > I think there's an interesting discussion to be had about writing-focused presets vs world-simulation or gamification ones. Focusing on the social aspect of it makes sense to me. It seems like a smart approach to introduce a unique kind of dialogue that couldn't be achieved by just "write like x author" or "write like x, y."   
> > > >   
> > > > But I also think that storytelling prompts can be really powerful, because if you think about it, these models, especially the big ones, were trained on basically all of the literary corpus available on the internet, which is a staggering amount of books. When it comes to written fiction (which is our hobby), they all default to books and not games, simulations or TTRPGs, since the digital written material based on those framings is very limited in comparison. That's why I chose the story/narrative path.   
> > > >   
> > > > LLMs have an absurd potential for storytelling. You just have to prompt them correctly. I personally prefer to write rules that allow for certain behavior to happen over others, rather than prompting against every possible "slop" combination. I try to strike it down at its root. And it has been working for me.
> > > > 
> > > > And as for writing a post about how I write my presets... well, I was thinking about it, haha. Not necessarily about Deus Ex Machina only, but about the various prompt techniques and philosophies different preset makers use, and the pros and cons of each. I was also thinking about writing a guide on regexes and the macro engine. I think this sub really needs more informative posts!
> > > > 
> > > > 
> > > > 
> > > > 

> > > > > **u/Kahvana** · 2 points

> > > > > >When it comes to written fiction (which is our hobby), they all default to books and not \[..\]
> > > > > 
> > > > > That makes sense. I'd argue is not defaulting to, because "Write fiction" or "Write a story" is a specific instruction, just like "Play TTRPG" or "Simulate world" or "Play game".
> > > > > 
> > > > > >since the digital written material based on those framings is very limited in comparison.
> > > > > 
> > > > > That is true! It also works to it's advantage in the case of TTRPG's specifically for what I'm trying to accomplish, I think the content trained on is highter quality on average, whereas fiction writing is far more diverse.
> > > > > 
> > > > > A benefit the video game angle has is it's more efficient in describing dynamic environments (as in, how characters and locations interact with each other, and independent driven actions from the main character).
> > > > > 
> > > > > I think all domains bring something worthwhile to the table. Even so, I very much look forward to your solutions on the story/narrative path!
> > > > > 
> > > > > For me so far the exception has been film making terminology, I never managed to get good results out of it.
> > > > > 
> > > > > >I personally prefer to write rules that allow for certain behavior to happen over others, rather than prompting against every possible "slop" combination.
> > > > > 
> > > > > Made me pause for a sec, I should do the same.
> > > > > 
> > > > > >\[...\] but about the various prompt techniques and philosophies different preset makers use, and the pros and cons of each.
> > > > > 
> > > > > Please do! I've tried reviewing 20 or so, but I feel like I'm too limited in my knowledge to make proper comparisons... as I specialize in local LLMs only, whereas most presets are cloud LLM focussed.
> > > > > 
> > > > > >I was also thinking about writing a guide on regexes and the macro engine.
> > > > > 
> > > > > That would be great too, we're really lacking on guides for this!
> > > > > 
> > > > > >I think this sub really needs more informative posts!
> > > > > 
> > > > > 100%! The past three months or so I've been trying to carry it, could use some help! Hopefully more preset makers will join in too.

**u/Evening-Truth3308** · 2 points · Sep 23, 2026

oooh that looks nice! 

Thank you for crediting me, sweetheart. 😘

---

> **u/Kahvana** · 2 points

> No problem, thank you for your guides!

**u/HungryAd7742** · 2 points · Sep 24, 2026

I'm testing in Marinara Engine. Using Gemma 4 31b from NanoGPTm

Shall I use with Reasoning (Thinking) turned ON or OFF?

---

> **u/Kahvana** · 1 points

> English?

> > **u/HungryAd7742** · 1 points

> > Oh, sorry, my mistake.

> > > **u/Kahvana** · 1 points

> > > No worries, happens!
> > > 
> > > Reasoning ON.
> > > 
> > > Would love to hear what you think of the preset, and thanks for trying it out!

**u/Erragon12** · 2 points · Sep 28, 2026

Off topic, but i may have found something interesting regarding 26B MoE and it's overthinking problem by pure chance 😅. I changed the number of MoE experts from -1 to 16 and noticed that the thinking process is kinda more concise now? it's not doing the "wait, one more thing, one last check" or doing it waaaaaay less at least from my experience.

https://preview.redd.it/pr1mmq7evash1.png?width=586&format=png&auto=webp&s=684b37068b77f4efbde7a472342632a4a5559a7e



---

**u/SilencedLover** · 1 points · Oct 6, 2026

Can I please talk about this u/kahvana

---

> **u/Kahvana** · 9 points

> Certainly! I run local only, Gemma 4 31B QAT IT is the best model I can run for my hardware.

> > > **u/Kahvana** · 9 points

> > > Because I don't want to use cloud models, simple as.

> > > > > **u/Kahvana** · 15 points

> > > > > Ha! No.
> > > > > 
> > > > > Local LLMs have:
> > > > > 
> > > > > * No monthly subscription or PAYG to worry about
> > > > > * No random price hikes
> > > > > * No renting capacity
> > > > > * No sunsetting of your favorite models
> > > > > * No random degrading (in quality or context capacity)
> > > > > * No prime-time usage degrading
> > > > > * That I know what model and quant I'm actually using over what's claimed,
> > > > > * That I can thinker with the model setup (learning lots of the behind-the-scene)
> > > > > * Complete privacy (nothing leaves my home network)
> > > > > * That I don't use a datacenter
> > > > > * That it works when my internet goes offline
> > > > > * The ability to run community finetunes easily
> > > > > 
> > > > > I don't care if cloud LLMs have superior reasoning or much better prose. Gemma 4's prose and narration is close to DeepSeek v3.2, which is good enough for me.
> > > > > 
> > > > > If I don't own it locally, can't use it when the network is down or don't control it, I'm not interested.

> > > > > > **u/Then_University7676** · 2 points

> > > > > > Hi, i was also using G4 31B it QaT by Unsloth. Great model truly. Now i am using G4 31B Styletune and its so less slopy and funnier.
> > > > > > 
> > > > > > But its not a QaT, so i am using imatrix Q5 by mradermacher which is similar quality, just bigger. Try it ;)
> > > > > > 
> > > > > > [https://huggingface.co/mradermacher/Gemma-4-31B-StyleTune-i1-GGUF](https://huggingface.co/mradermacher/Gemma-4-31B-StyleTune-i1-GGUF)
> > > > > > 
> > > > > > BTW i was using EveningTruth preset until now and your v4 is truly impresive.

> > > > > > > **u/Kahvana** · 2 points

> > > > > > > Thank you very much!
> > > > > > > 
> > > > > > > Secretly I’ve been hoarding a few finetunes, waiting for Gemma 5 to drop. If it’s bad, at least I got those fresh finetunes to try!
> > > > > > > 
> > > > > > > Jokes aside, downloading as we speak. Heard many good things about styletune specifically.
> > > > > > > 
> > > > > > > As for v4-exp, which version did you try? What do you like, what would you improve or like to see in the future?

> > > > > > > > **u/Then_University7676** · 4 points

> > > > > > > > Yeah, even Mradermacher calls it great.
> > > > > > > > 
> > > > > > > > exp2 and for now i just tested some scenarios i use to play. What i like most is less explaining and drama moments. I am using marinaraEngine with agents, so anti-slop and prose is already boosted by those. But those were most visible improve.
> > > > > > > > 
> > > > > > > > My char cards already use "narrator" mode instead of "you are char" so i tried to remove my own line from a card and changed to your preset. It felt pretty similar to my line+EveningTruth.
> > > > > > > > 
> > > > > > > > [https://botbooru.com/character/75297](https://botbooru.com/character/75297)
