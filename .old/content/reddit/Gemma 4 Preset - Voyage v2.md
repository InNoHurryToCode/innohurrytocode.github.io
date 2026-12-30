# Gemma 4 Preset: Voyage v2

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 76 upvotes · **Date:** July 7, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1upgraz/gemma_4_preset_voyage_v2/

---

Hello everyone,

As always, not a native speaker. I appriciate your thoughs, ideas, and corrections!

After [gathering](https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/comment/os1qyt6) [feedback](https://www.reddit.com/r/SillyTavernAI/comments/1uic8va/comment/ouf6oqi) and [reading](https://www.reddit.com/r/SillyTavernAI/comments/1u06qml/chat_preset_prompt_opinions_and_discussion/) [new](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1codk) [ideas](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os2jmh7) and [techniques](https://likesumiink.substack.com/p/building-engines-and-making-hairballs) that others shared, I got inspiration to make a followup of [my Voyage preset](https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/gemma_4_preset_voyage/). While it's a clear improvement over v1, I see this v2 release more like an experimental checkpoint as I try out various things and see what sticks.

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

# What's changed

**Reworked User-Assistant dynamic**

Instead of telling the model ("You") it's the Game Master (GM), I tell the Assistant role that it's the GM. This helps prevent the model from controlling the Playable Character (PC) and from being affected during intense scenes.

The only time where it will control the PC a tiny bit is when it's narrating the outcome of a skill check, which I found acceptable coming from offline PbtA roleplaying perspective. If you don't want this, disable the PbtA Core prompt.

**Reworked creation pipeline**

The biggest new feature is that I reworked the three seperate creation pipeline into a single one and expanded it:

To create NPC / Location / Scenario:

    1. Generate four sets of tags
    2. Roll 1d4 to select random set of tags
    3. Generate cause-and-effect backstories from selected tags
    4. Add permanent irresolvable conflict + permanent passion
    5. Output to XML comment

The benefit of this pipeline is:

* It understands 1d4 is supposed to be truly random
* 4 sets of different tags means more variation
* Cause-and-effect means things happen with an actual reason now
* Permanent irresolvable conflict keeps NPCs interesting, permanent passion usually gives an interesting conflicting trait (e.g. a town gate guard that wants nothing more than to bake cakes off-duty).

I want to thank u/huge-centipide for writing [this](https://www.reddit.com/r/SillyTavernAI/comments/1u3c0l1/building_engines_and_making_hairballs_with) post, which made me implement the ideas of the post. Please let me know how I can improve my system prompts to better adhere to those principles!

Note that I failed to implement Causality Chains, the problem being that my preset wasn't well suited to generate additional new NPCs on-demand during NPC creation.

I am planning on iterating on this system in my next preset, by using double who/what/when/where/why (cause W5, effect W5) and looking into more robuust backstory creation.

**Tweaked PbtA Core**

Instead of only requiring skill check for challenges, I've laxed the rules around it so skill checks can occur in different scenarios. It is also better at telegraphing soft moves now. There is an experimental modifier to the role based on percieved competency, but I'm unsure if I want to keep it as I worry Gemma4 12B might not be consistent enough.

**New: Scenarios**

Instead of events, I define scenarios now. They have a backstory (a cause-and-effect), involved NPCs and locations. Because of that setup instead of a vague defined event, interactions in locations (entering a tavern) have become slightly more interesting.

**Reworked narration**

I tightened the rules a bit around how it writes. Still not happy with it, but quite a bit better. Gemma4 has a tendency to lapse back into stuccato whenever it gets the chance, which doesn't flow well. I hope I fixed it in this version. Earlier feedback about pre-emptive negation have been noted and hopefully fixed now. The same for the constant use of double adjectives ("desperate, needy sound").

# Recommendations

I test exclusively with Gemma4 31B IT QAT + MTP + mmproj at 32K BF16 context using llama.cpp. It's designed to have reasoning enabled and high. Messages take between 1500 - 3800 tokens output, most of it is reasoning.

The preset is made with the following models in mind:

* Gemma4 31B IT QAT: [https://huggingface.co/unsloth/gemma-4-31B-it-qat-GGUF](https://huggingface.co/unsloth/gemma-4-31B-it-qat-GGUF)
* Gemma4 26B-A4B IT QAT: [https://huggingface.co/unsloth/gemma-4-12B-it-qat-GGUF](https://huggingface.co/unsloth/gemma-4-12B-it-qat-GGUF)
* Gemma4 12B IT QAT: [https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF)

In case you're wondering:

* QAT models are basically as smart as Q8\_0 while having the footprint of Q4\_0, and handle KV cache quants (context compression) much better too.
* MTP for Gemma4 can give a nice performance boost, in my case 31B went from \~20 T/S to \~50 T/S output on llama.cpp with dual RTX 5060 Ti 16GB. If you don't already, give it a try.

If you want to run local:

* Use Koboldcpp with chat preset for running the model
* Use Gemma4 31B IT QAT with 32 GB VRAM
* Use Gemma4 26B-A4B IT QAT with 24B VRAM or 32 GB RAM (+ little / no VRAM)
* Use Gemma4 12B IT QAT with 16 GB VRAM

It will likely work with finetunes (meromero, Equinox, StyleTune, etc) and non-gemma4 models, but that's untested (feedback much appriciated!).

# Thank you!

Your feedback really helped me identify issues, work out the kinks and gives inspiration where to take the preset next. This version wouldn't have been here without you.

Please let me know what you think of it, and hope you enjoy!

The art in the picture is "Lake Near The Mountains" by Kawase Hasui, my favorite ukiyo-e artist.

---

## Comments (6 fetched)

---

**u/unkderuderuunti** · 3 points · Jul 7, 2026

Could you please tell me the actual startup command for koboldcpp?

---

> **u/Kahvana** · 1 points

> That question is quite vague, what do you mean?

**u/TM07P** · 5 points · Jul 7, 2026

Peak once more! Holy coincidence because I was just modifying a preset and using Voyage as a base lol

I'm just looking at the preset in passing, so I might have misunderstood but the "Roll a 1d4" seems to be purely determined by the model, right? I'm curious because most of the time people uses the macros for that (like {{roll:1d20}}) since it's somewhat "truly random"

Anyway, I will already be testing it right now! Thanks for the preset and the great work as always!

---

> **u/randominsamity** · 1 points

> Peak what?

> > **u/Kahvana** · 4 points

> > Mountain peak in the picture!

> > > **u/Neither-Farm-3515** · 1 points

> > > ur funny

> **u/Kahvana** · 1 points

> I'll be honest, I suck at macros so I try to avoid them! But you're likely right that it's a much better idea to write it that way.
> 
> Only problem is that it doesn't reroll when having to create two/three NPCs in the same response, right? Even so, thanks for calling it out!
> 
> I do wonder if the 1d4 idea does work with the dice extension made for sillytavern, as it has a tool that the llm can call.  
> [https://github.com/SillyTavern/Extension-Dice](https://github.com/SillyTavern/Extension-Dice)
> 
> \[edit\] Feeling honoured that it's called peak, thanks for the compliment! If you have any other feedback, please let me know!

> > **u/TM07P** · 2 points

> > Yeah, it doesn't reroll. Like what I can think of would be probably adding 3 roll macros, so the model would choose the first one if it's just one character and so on. Of course, maybe a single turn asks for >3, but it's more unlikely at least--maybe using the "Roll a 1d4" as a fallback when it's REALLY necessary. The bad thing is that it could confuse the model, especially the more weaker ones, so it's really something to test out

> > > **u/Kahvana** · 4 points

> > > Heyo! Gave your approach and others a go. Some findings:
> > > 
> > > * The original preset setup does simulate dice rolling properly in CoT.
> > > * The three role macros made it more confused than it helped. (wait, did I-, reusing results)
> > > * One roll macro made it use the same result everywhere.
> > > * Gemma4 refuses to tool call most of the time even when explicitly instructed to.
> > > 
> > > In the end, it seems that using no macro is the best option here.

> > > > **u/55798727** · 3 points

> > > > First of all, thank you for the excellent preset! 🥳
> > > > 
> > > > I was using the previous version as is it but with a single change that perhaps can illustrate what the others in the thread are saying. From:
> > > > 
> > > > >When {{user}} takes a risky or consequential action, tell User to roll two six-sided dice (2d6). Once User replied with the rolled value, narrate the outcome for {{user}}.  
> > > > \- \[10..12\]: Success, use "Yes, and…".  
> > > > \- \[6..9\]: Partial success, use "Yes, but…".  
> > > > \- \[2..5\]: Failure, use "No, but…"
> > > > 
> > > > To:
> > > > 
> > > > >When {{user}} takes a risky or consequential action, the outcome is a {{random::Success, use "Yes, and…"::Partial success, use "Yes, but…"::Failure, use "No, but…"}} and narrate the outcome for {{user}}.

> > > > **u/TM07P** · 2 points

> > > > Nice, nice! That makes sense considering how Gemma acts overall. I will be testing the preset some more, if I have some more feedback I will tell you, but the first impressions are pretty good already!

> > > > **u/DevGnoll** · 2 points

> > > > Instead of having a {{roll  then lookup combination you could use {{random:  <list of choices >  
> > > >  Every time that’s encountered it will pick one of the choices, even if it is hit multiple times due to lore book recursion.   
> > > > Have you thought about using lore book for moves?    The trigger-roll-effect from pbta seems like it would go nicely with the lore book setup, and  the differences in moves between the various pbta variants are what adds the character to each variant.
> > > > 

> > > > > **u/Kahvana** · 1 points

> > > > > I'm sorry, I have a hard time following it.
> > > > > 
> > > > > Regarding the lorebook setup: I explicitly try to keep it self-contained so it's easy to port over between characters and makes it plug and play.
> > > > > 
> > > > > I guess lorebooks will start to make sense when trying to implement actions like "Defy Danger" and the likes, though it's really hard to make the LLM use these moves accurately during my experimentation with applying them.

> > > > > > **u/DevGnoll** · 3 points

> > > > > > Here’s an example
> > > > > > {{random::fail::partial::partial::partial::success}} will be turned into:  partial 50% of the time, fail 25% of the time and success 25% of the time.   
> > > > > > 
> > > > > > If you can find a set of words to put in the trigger of a lore book entry so that the entry triggers when a Defy Danger move is needed,  then put 
> > > > > > Defy_Danger_<the random macro above> it will resolve to Defy_Danger_fail, Defy_Danger_partial or Defy_Danger_success.   
> > > > > > 
> > > > > > Then create entries trigger on each of those which contain what happens on Defy_Danger_fail for example. 
> > > > > > 
> > > > > > Lore books don’t have to be bound to a character or chat, but can be applied to all chats- which is the right place for game-system things.   
> > > > > > 

> > > > > > > **u/Kahvana** · 1 points

> > > > > > > That’s fair enough! I’ll look into it!
> > > > > > > 
> > > > > > > Personally I like to roll because I prefer rolling my physical dice, but I can absolutely look into setting up random for the PbtA Core prompt.
> > > > > > > 
> > > > > > > As for the lorebook, I will for system-specific moves. Reason why I want to keep it in the prompt is that PbtA Core seems like a very efficient way to explain to LLMs how to hande buildup and consequence without outright stating it.
> > > > > > > 
> > > > > > > …which brings me to other ideas!
> > > > > > > 
> > > > > > > Thanks for all the info! And the inspiration too, it helps!

**u/LittleLocoCoco** · 1 points · Jul 7, 2026

What sampler settings do you recommend for this?

---

> **u/Kahvana** · 2 points

> Temp: 1.0
> Top-K: 64
> Top-P: 0.95
> Min-P: 0.0
> 
> I think these are already included in the preset, not sure if they get exported though!

> > **u/LittleLocoCoco** · 2 points

> > I'm really liking it so far! It's interesting how little slop gets trough. Magic. 

> > > **u/Kahvana** · 1 points

> > > Thanks! Glad to hear you like it!
> > > 
> > > I it's mostly due to how it's structured: the more you force the LLM to go off the beaten path, the less slop it'll hit. Also really helps to be very specific about what you want in the least amount of words. I'm afraid it will get slop during NSFW though... I didn't tune the prompt for it.
> > > 
> > > That aside, what would you like to see improved for the next version? Would help me a ton to improve it!

**u/Warm-Put3482** · 1 points · Jul 8, 2026

dos Post-History Instructions  Is it necessary? Because it only produces around 30 words.

---

> **u/Kahvana** · 1 points

> Produce 30 words as in?
> 
> And yes, the Post-History instructions acts as an anti-slop filter.

> > **u/Warm-Put3482** · 1 points

> > So...as  you know...is very brief dialogue is produced in an environment full of people...is that how it works?

> > > **u/Kahvana** · 1 points

> > > No, I did not know. And depends on how you wrote your instruction I guess! I don't seem to have that issue you describe.

> > > > **u/Warm-Put3482** · 1 points

> > > > aooh wait?   Do you mean that I should use this promp as a foundation? And build on it

> > > > > **u/Kahvana** · 1 points

> > > > > ...okay, let me try again:
> > > > > 
> > > > > \- I cannot replicate the issue you have  
> > > > > \- The way you write your message to the LLM influences how it responds to you  
> > > > > \- When you're in a room full of people but only talk to one person there, it will focus on that one person.  
> > > > > \- When you're in a room full of people but don't interact yet, it will describe the room and then set up a hook for you to interact with  
> > > > > \- If you write one-sentence replies, only saying "I'm in a room full of people", it can do very little with it, and thus it will write less.  
> > > > > \- You can use my preset as an foundation, but you shouldn't need to modify it for a good result.
> > > > > 
> > > > > Does that explain it better?

**u/hotk9** · 1 points · Jul 7, 2026

As someone pretty new to all of this. Could you do a very simple how-to get this running? I know how to download the model and load it in kobolcpp (though I have no idea of the correct settings therein) but there are so many buttons and settings in sillytavern I have no idea how to work that. If I click on the Voyage 2 download link i just see a bunch of code, what do I do with that exactly? Thank you! I have a RTX5080 16gbVram which model should I use?

---

> **u/DevGnoll** · 2 points

> Download it, open silly tavern, click on the three parallel lines in the top bar,  look for the name of your current preset near a picture of a disk.    A control near there will let you open a preset, and bring up a file chooser.    Choose the file you downloaded and your set 

> > **u/hotk9** · 3 points

> > I did that but what about Advanced Formatting and such? Like if I scroll through the preset file i see things like:  
> >   
> > *"name": "Main Prompt",
> >             "system_prompt": true,
> >             "role": "system",
> >             "content": "This is a collaborative story writing session..*
> > 
> >   
> > and that stuff isnt updated or changed when I go to the Advanced Formatting page, so I assume there is a lot more i have to change right?

> **u/Kahvana** · 1 points

> Thanks for reaching out! Since I see the question pop up more often, I'll make a visual guide when I get back from work and have time.
> 
> For now:
> 
> 1. When you see "the bunch of code" from the link, there is a button on the left side called "raw". Click it.
> 2. Then, right-click on the page > "save as...." > and save the json file wherever.
> 3. In sillytavern itself, click the the "API connections" button (the plug icon) from the top bar,
> 4. Make sure the API is set to "Chat Completion" instead of "Text Completion". Also set source: openai-compatible, endpoint: [http://localhost:5001/v1](http://localhost:5001/v1) .
> 5. In sillytavern itself, click the "AI response configuration" button (most-left) from the top bar,
> 6. You'll see "Chat Completion Presets". Click the import button, and select the downloaded json file.

> > **u/hotk9** · 1 points

> > THANK YOU! That was clear and really helpful!

> > > **u/Kahvana** · 1 points

> > > Ik heb nu pas door dat je ook Nederlander bent! Hoi! 😃
> > > 
> > > Fijn dat het je hielp!  
> > > Graag hoor ik wat je van de preset vind, zodat ik het kan verbeteren.

> > > > **u/hotk9** · 1 points

> > > > Het is erg nieuw voor mij allemaal dus wat mij betreft werkt je preset prima! Ik probeer het een beetje naar mijn eigen smaak aan te passen en dat is een stuk makkelijker met zo'n uitgebreide basis die al zeer goed werkt. Ik vraag me nu bijvoorbeeld af, wat moet ik veranderen zodat de setting bv niet PbtA/fantasy is maar iets anders (gewoon modern day earth bijvoorbeeld).  
> > > > Ik kan de main prompt aanpassen en andere [voyage] prompts ook. Maar als ik bijvoorbeeld op "World Info (before)" klik dan staat er:  
> > > >   
> > > > The content of this prompt is pulled from elsewhere and cannot be edited here.
> > > > Source: World Info (Char)  
> > > >   
> > > > Zou je dit kunnen uitleggen? Wat het betekend en waar ik zoiets dan wél aanpas (of juist niet).
> > > > Bedankt voor je hulp!

**u/OrcBanana** · 0 points · Jul 8, 2026

Asking the model to roll is suspicious. Chances are it can't do that randomly. Look at this with Gemma4-Queen-31B, it's probably not too different with other gemmas.

https://imgur.com/a/1uOLvQQ

---

> **u/Kahvana** · 1 points

> It seemed to work just fine for stock Gemma, keep in mind I don't use finetunes. If you do not like it, you can disable it (PbtA Core).
