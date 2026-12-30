# Universal Preset - Voyage v5.1

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 105 upvotes · **Date:** October 14, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1x5h8xt/universal_preset_voyage_v51/

---

Hey everyone,

As always, English isn't my native language. Any correction is welcome!

I found myself editing way too much again, so I decided to make a release now before I'll start rewriting the preset by accident.

The feedback from Voyage v5 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/universal_preset_voyage_v5/), [link](https://huggingface.co/nohurry/sillytavern/discussions/2)), the october prompt discussion thread ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/)) and the recent discussions around natural conversations made me realize there was room for immediate improvement.

And so, three days later, here we are!

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

# What is Voyage?

To sum it up:

* Simple
* Easily customizable/extendable
* Sane defaults
* Light token usage
* High cache efficiency
* Great for both cloud and especially local

Voyage internally frames the interaction to the LLM (AI / model) as a TTRPG handbook:

* It frames it as a turn-based game played with each other in separated roles
* Explaining how to do it (e.g. *how* NPCs should convene properly, and what is the purpose?)
* Giving the model permission for creativity and failing

What it gives is a way of storytelling the LLM understands, can engage with, and can frame creativity in without restricting it.

The preset works really well for slice of life, action and adventure/exploration stories. Both for narrator-style and one-on-one.

# Size? Switches?

Size is barely 1800 tokens in it's minimal configuration.

Switches are documented in the Voyage v5 post ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/universal_preset_voyage_v5/)).

# What changed?

>**Gemini 4 Argon compatible**

A quick test of \~100 messages. It works really well! If you want to have a high-end experience, please use it! If you want to use flex, look at [this](https://www.reddit.com/r/SillyTavernAI/comments/1x518ul/comment/pgis7j0/) comment by u/Status-Mixture-3252 from the Gemini 4 Argon release post.

Is Gemini 4 Argon too expensive? Gemini 3.8 Flash is also a great option.

For local, Gemma 4 31B IT QAT (from unsloth's quants) remains the best fit.

>**Chain of Thought from NPC perspective**

I've come to realize how powerful the keyword `explore` is for almost all models, especially tied to a constraint (`explore one up to three <thing>`). The way I had set it up before gave real improvements, but still needed some work. As u/Targren pointed out, the model would plan from the User perspective, which is far from ideal.

Doing some research, the ancient access preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wto7u3/preset_update_ancient_access_v223_creativity/)) from [u/-Ancient-Access-](https://www.reddit.com/user/-Ancient-Access-/) shows how powerful it is to let the model reason from the NPC/Character perspective.

In this new version, I've done exactly that; instead of planning out the scene, I let the model decide where to take the scene by looking at the NPC perspectives and goals, then act upon that.

Hopefully this also fixes u/multikertwigo's complaint of NPCs sounding too close to each other too for Gemma 4. It's a tough problem to crack, I'm not sure if I got it figured out yet.

>**Improved user agency**

Another bug (also reported by u/Targren) was the specific wording I used that caused the model to claim User agency. In this version I've tightened the guardrails for that. Thanks for your reports, Targren!

>**Looping fixes**

I've fixed a whole host of grammar mistakes (dyslexia, its hard sometimes!), tightened up the wording, phrased things more gently (from "bad" to "avoid" for example sections) and removed as many conflicts as I could.

I would still recommend you turn off reasoning for Gemma 4 12B or 26B-A4B if you experience frequent looping. It's really hard to fix.

>**Improved PbtA rolling**

As u/dragonfly427 noted, it would roll too frequently. I've tweaked the default behaviour to be stricter when the roll should be made.

>**Removed redundant prompts**

Turns out more models than I anticipated know of A-Life and Nemesis, and what it entails. The knowledge prompts have been removed.

# Another mascot?

Introducing... Coco! A red plushie that used to be from the "Daatje" line of plushies, produced by DA ("Drogisten Associatie", a Dutch drugstore chain), also my oldest plushie. The picture reminds me of the time my younger brother and I used to play with those plushies in the garden and go on adventures. Fitting for the Voyage theme.

Also, yes, Beegu's umbrella has become a boat in this version!

# Thank you!

All the feedback has been genuinely helpful, and it's been a lot of fun to work on this! If you have any questions, suggestions, ideas or feedback regarding the preset, I would love to hear it.

---

## Comments (12 fetched)

---

**u/LeRobber** · 11 points · Oct 14, 2026

I love the art. 



---

> **u/Kahvana** · 3 points

> Thank you very much!

**u/Kahvana** · 11 points · Oct 14, 2026

https://preview.redd.it/ld30tkq2ffvh1.png?width=1344&format=png&auto=webp&s=293202512f52a5a4e5a36c3056c7d750ccf6046b

Just noticed I forgot to include this in the main post! Here is the character reference sheet of Coco, created from my physical Coco plushie.

The original plushie doesn't have the vertical seam over the face or back of the head, but I just had severe skill issue in removing it. (Very new to ComfyUI!)

---

**u/AchronalStep** · 3 points · Oct 24, 2026

Every release since eval has been peak. My only complaint, and this is a problem I have with a lot of presets, is that NPCs feel like they have different rules for interacting with each other than the player. Ex. When the player lies, NPCs do a good job thinking it through. When an NPC lies, no matter how ridiculous, other NPCs often accept it as fact without any kind of consideration or doubt or confrontation. So basically, NPCs don't bicker and fight amongst themselves as much as I feel like they should. I've been experimenting adding rules to the NPC Chain-of-Thought but I'm still testing.

---

**u/Erragon12** · 3 points · Oct 14, 2026

And here i was thinking yesterday to write about the problem with Gemma writing my dialogues for me sometimes, gonna have to check it out. Also the previous version was kinda suffering from the "not x, but an y" and rule of three 😅.

---

> **u/Kahvana** · 4 points

> >rule of three
> 
> If you mean "\[adj\], \[adj\] \[noun\]" then I have to disappoint, I can't fix that. When I tried, Gemma 4 12B and 26B-A4B will legit doomloop 100% of the time. It's too deepfried into Gemma 4's brain. You're better off running the styletune finetune of 31b/26b-a4b/12b.
> 
> >"not x, but an y"
> 
> Same issue here. Also really hard to patch out without dedicating 500+ tokens to it because its deepfried in Gemma's brain. It's not worth it for me. In the previous thread I did share how to do it if you *really* wanted to ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/comment/pf511p7/))! But again, running styletune would be a much quicker fix.
> 
> >problem with Gemma writing my dialogues for me sometimes
> 
> Should be fully fixed now in this version! The problem was how I made Gemma reason about the scene, oops! It now reasons from the NPC perspectives and goals instead of GM scene continuity.

> > **u/Erragon12** · 3 points

> > The thing with running finetunes is...i would be sacrificing QAT, and that's not really worth it in my opinion. I can't run Q4 K\_M of non-QAT quants because of my limited ram at the moment, i would simply have to go down with the context size. If it's really not something that we can fix without making the preset bigger, then i will just have to deal with it aomehow myself. 
> > 
> > I still find it impressive, how you and now apparently Pyrxpia with that new light Sola preset managed to tame Gemma so well, we really came a long way since the release. I hope Gemma 5 will come sooner than later, tho 😂 i am kinda starting to see the writing patterns.

> > > **u/Kahvana** · 1 points

> > > >I can't run Q4 K\_M of non-QAT quants
> > > 
> > > Would Q4\_K\_S fit? That quant is still of acceptable quality. IQ4\_XS is a bit finnicky but can work depending on the imatrix used, the one from bartowski works well. What is the context size you use currently?
> > > 
> > > > If it's really not something that we can fix without making the preset bigge
> > > 
> > > Hmmm... thinking of it, you can try a regex. Some patterns are quite well defined like "He/She/It/They doesn't/don't \[...\]. Instead, He/She/It/They do...".
> > > 
> > > Another thing would be much more expensive to do, but possible: loop back the original response into a Gemma 4 agent (you can use E2B for this on CPU) and have it remove the slop before sending it to sillytavern. There might be an extension for it, unsure.
> > > 
> > > >light Sola preset managed to tame Gemma so well
> > > 
> > > Awesome! In what ways does it tame Gemma well?
> > > 
> > > > I hope Gemma 5 will come sooner than later
> > > 
> > > Makes two of us, but it's likely going to be somewhere around march/april again if Gemma 3/4 release dates are an indicator. I rather have them cook than to get something half-baked!
> > > 
> > > >i am kinda starting to see the writing patterns.
> > > 
> > > The older I got, the more I realized there is only one way to deal with it.
> > > 
> > > # E M B R A C E _ T H E _ S L O P
> > > 
> > > Resistance is futile! Surrender your prompts! 🤣

> > > > **u/Erragon12** · 1 points

> > > > I am using 24k context length, i don't think my 16gb of ram will be able to accomodate 32k, lol. q4 k\_s could work, yeah...i also downloaded Boulesis finetune in iq4\_xs, it works alright too. Interesting approaches, i might have to look into them or i will just embrace it, as much as it hurts me to do 😂. I agree 100% with the cooking part, as long as we will get it in 2027 i will be contented. Oh...and while we are at it, i wanted to ask...how do you approach RPG cards and what should i turn on or off in Voyage to make a good setup for that? i am thinking about trying it lately, i am kinda burning out on the classic one on one character cards and being at the center of attention in the stories.

> > > > > **u/Kahvana** · 1 points

> > > > > >how do you approach RPG cards and what should i turn on or off in Voyage to make a good setup for that?
> > > > > 
> > > > > My character cards are usually barebones. Generally just a handful of tags, like so:
> > > > > 
> > > > > https://preview.redd.it/fcexbrxtlfvh1.png?width=301&format=png&auto=webp&s=ee9494891a571cced55cf9ee7c4bffd30346d792
> > > > > 
> > > > > ...and literally nothing else. Not even lorebooks.
> > > > > 
> > > > > The reasons for it:
> > > > > 
> > > > > * Voyage presets acts like a narrator out-of-the-box, so no need to write that into the card
> > > > > * The less information you give the model, the more creative the model can be and the less it will latch on to things
> > > > > * More usable context!
> > > > > 
> > > > > The formatting I use here is specifically to match Voyage v5's markdown formatting. For Voyage v4-exp and older I would wrap it inside an XML block instead.
> > > > > 
> > > > > The only moment I start using lorebooks is when I need to move the character/location sheets Voyage generated into them for persistency.
> > > > > 
> > > > > If I did want to build my own world before I play (e.g, make my own isekai world), I would make a barebones lorebook. Keep location names, very brief descriptions and how they connect to each other. Same for characters. Voyage will flesh them out for you! (see the hidden character/location sheets)
> > > > > 
> > > > > Having roleplayed with 8K context in the past really makes you appreciate being concise!

> > > > > > **u/Erragon12** · 1 points

> > > > > > That's way more simple than i thought, i wonder how well it works for less known series xD are you letting Voyage write for your character since it's an RPG or maintain the standard "user agency" from normal RPs and write your own dialogues and actions?. Sorry for the bother 😅.

> > > > > > > **u/Kahvana** · 1 points

> > > > > > > >Sorry for the bother 😅.
> > > > > > > 
> > > > > > > You're not bothering at all! In fact, I've really enjoyed our conversations ever since you commented on voyage v3. So please don't hesitate if you have any other questions!
> > > > > > > 
> > > > > > > >i wonder how well it works for less known series
> > > > > > > 
> > > > > > > Depends on the model and how old the series is I guess, I feel like there is a recency bias of 2014-2020. Things from that range work usually quite decent.
> > > > > > > 
> > > > > > > >User agency or no User agency
> > > > > > > 
> > > > > > > I always write my own character's actions, and never let it be rephrased UNLESS it has to do with PbtA roll results (so the GM deciding I can't do something or there being consequences to my actions).
> > > > > > > 
> > > > > > > I never let the GM write my character's dialogue though.

> > > > > > > > **u/Erragon12** · 2 points

> > > > > > > > >You're not bothering at all! In fact, I've really enjoyed our conversations ever since you commented on voyage v3. So please don't hesitate if you have any other questions!
> > > > > > > > 
> > > > > > > > It goes both ways! always nice to see a fellow Stalker enjoyer in the wild, as a Polish guy...those games are iconic here, especially since we had a great dub for the first three entries. The only other games that come close are either Gothic or HoMM 😁.

> > > > > > **u/Erragon12** · 1 points

> > > > > > Hmm...now that i think of it, i wonder if putting source tags in the normal character cards wouldn't make them follow the source material better... 
> > > > > > 
> > > > > > And i wanted to ask if you encountered a very specific issue with 26B, where if the context is reaching above 10k after some chatting the reasoning starts slipping, it's completely random. The only thing to make it go away is rerolling until the thinking block appears again. 

> > > > > > > **u/Kahvana** · 1 points

> > > > > > > That is new to me, never had this before! Are you using koboldcpp?

> > > > > > > > **u/Erragon12** · 1 points

> > > > > > > > Yup, koboldcpp with Vulkan.

> > > > > > > > > **u/Kahvana** · 1 points

> > > > > > > > > Okay, can you give llama.cpp 0.7.0 a try?  
> > > > > > > > > [https://github.com/ggml-org/llama.cpp/releases?page=4#release-b11669](https://github.com/ggml-org/llama.cpp/releases?page=4#release-b11669)
> > > > > > > > > 
> > > > > > > > > Here is how I start the server (`run.bat`):
> > > > > > > > > 
> > > > > > > > >     .\bin\llama-v0.7.0-bin-win-cuda-13.4-x64\llama-server ^
> > > > > > > > >     --list-devices
> > > > > > > > >     
> > > > > > > > >     .\bin\llama-v0.7.0-bin-win-cuda-13.4-x64\llama-server ^
> > > > > > > > >     --host 127.0.0.1 ^
> > > > > > > > >     --port 5001 ^
> > > > > > > > >     --api-key "YOUR_API_KEY_HERE" ^
> > > > > > > > >     --offline ^
> > > > > > > > >     --cache-ram 8192 ^
> > > > > > > > >     --ctx-checkpoints 32 ^
> > > > > > > > >     --models-max 1 ^
> > > > > > > > >     --models-preset ./configs/llama-multimodal.ini
> > > > > > > > >     
> > > > > > > > >     pause
> > > > > > > > > 
> > > > > > > > > Here is how I configured the model in `llama-multimodal.ini`:
> > > > > > > > > 
> > > > > > > > >     [*]
> > > > > > > > >     parallel = 1
> > > > > > > > >     load-mode = none
> > > > > > > > >     mmproj-offload = off
> > > > > > > > >     prio = 2
> > > > > > > > >     device = cuda0,cuda1
> > > > > > > > >     split-mode = tensor
> > > > > > > > >     tensor-split = 1,1
> > > > > > > > >     batch-size = 8192
> > > > > > > > >     ubatch-size = 2048
> > > > > > > > >     threads = 6
> > > > > > > > >     fit = off
> > > > > > > > >     flash-attn = on
> > > > > > > > >     kv-unified = on
> > > > > > > > >     cache-type-k = bf16
> > > > > > > > >     cache-type-v = bf16
> > > > > > > > >     cache-type-k-draft = q4_0
> > > > > > > > >     cache-type-v-draft = q4_0
> > > > > > > > >     reasoning = on
> > > > > > > > >     reasoning-preserve = off
> > > > > > > > >     
> > > > > > > > >     [gemma-4-26b-a4b]
> > > > > > > > >     model = ./models/gemma-4-26b-a4b/gemma-4-26B-A4B-it-qat-UD-Q4_K_XL.gguf
> > > > > > > > >     mmproj = ./models/gemma-4-26b-a4b/gemma-4-26B-A4B-it-qat-UD-mmproj-BF16.gguf
> > > > > > > > >     model-draft = ./models/gemma-4-26b-a4b/gemma-4-26B-A4B-it-qat-UD-mtp-Q4_0.gguf
> > > > > > > > >     fit-ctx = 32768
> > > > > > > > >     ctx-size = 32768
> > > > > > > > >     predict = 24576
> > > > > > > > >     image-min-tokens = 1120
> > > > > > > > >     image-max-tokens = 1120
> > > > > > > > >     spec-type = draft-mtp
> > > > > > > > >     spec-draft-n-max = 4
> > > > > > > > >     spec-draft-p-min = 0.1
> > > > > > > > >     temp = 1.0
> > > > > > > > >     top-k = 64
> > > > > > > > >     top-p = 0.95
> > > > > > > > >     min-p = 0.1
> > > > > > > > > 
> > > > > > > > > Here is a link to the model I would use:  
> > > > > > > > > [https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF)
> > > > > > > > > 
> > > > > > > > > I am using dual RTX 5060 Ti 16GB, so you want to remove these a single GPU setup or alter it to fit your own dual GPU setup:
> > > > > > > > > 
> > > > > > > > >     device = cuda0,cuda1
> > > > > > > > >     split-mode = tensor
> > > > > > > > >     tensor-split = 1,1
> > > > > > > > > 
> > > > > > > > > If you need help with the commands, I can send you over what I got and give suggestions what to tweak.
> > > > > > > > > 
> > > > > > > > > If you use Q3 or below, it is entirely possible it came from quant damage.
> > > > > > > > > 
> > > > > > > > > Koboldcpp can have issues with parsing for Gemma specifically.
> > > > > > > > > 
> > > > > > > > > For now, avoid using a finetuned model if you did or any other model than the QAT model link provides, just to make sure it's not the finetune or your quant causing it.

> **u/Kahvana** · 2 points

> Hey man! I'm working on the new version of Voyage right now! Can you give me your feedback? I'll look into it!

> > **u/Erragon12** · 2 points

> > For sure, though i have to say, that aside for those sloppy constructions we can't eliminate Voyage 5.1 was working quite nice, the only thing i encountered is that problem, where Gemma tends to get confused sometimes when it starts to hit above 10k context and goes something like "the message in the previous turn was (some old message), no wait...it was (some even older message)" and then it settles for another that's wrong too 😂i regret i didn't made a screenshot, it goes away after one or two regens. Honestly the only thing i modified for myself is the Adult Topics switch (that part where it states the user is a consenting adult and what not) with the prompt from Sola.

> > > **u/Kahvana** · 2 points

> > > Yeah in your case specifically I really think that is due to quant damage. Poor model. I'm surprised it works at all!
> > > 
> > > Thanks for the extensive testing!

> > > > **u/Erragon12** · 1 points

> > > > I think so too, at least when it works it's still smart, so i can live with it until Gemma 5 appears on the horizon xD no way i am returning to the Nemo models! i would rather use 12B of G4 🤣.

**u/Zverevgen** · 2 points · Oct 21, 2026

Hi!
Preset it’s absolutely wonderful and works wonders when paired with "Mimo 2.6 Pro."
I’ve tested just about everything else out there—FF, RF, FS, Writer's Block, DEM, Chatfill, Ancient Access, and many more.
It’s truly surprising how effective this preset is, given its small footprint.
Here are a few things I couldn't quite figure out, or that didn't behave as I’d hoped:
1. There’s no consistent format for the "hidden tracker." The model ends up improvising its own tracking method each time; sometimes it works well, other times not so much.
2. I tried adding a custom rule to expand "Summaryception," but for some reason, the model stubbornly refuses to include it when listing points in the "Reasoning" section—which is quite strange.
3. Compared to other presets that place a strong emphasis on this, I’ve noticed that this model tends toward a "positive bias," softening a character’s negative traits unless I explicitly point them out via OOC (out-of-character) instructions.
4. The plot sometimes stalls, requiring another nudge via OOC to get things moving again.
5. Occasionally, the model gets stuck in an excessively long "thinking loop" that can span tens of thousands of tokens—though I suspect this might be related to the specific provider I’m using (I have a "Nano" subscription).

Overall, despite these points, I’m genuinely impressed by how well such a compact preset performs.
Thanks! I’ll be looking forward to future versions.
Apologies if anything sounds a bit off—English isn’t my native language, so I used a translator.

---

> **u/Kahvana** · 1 points

> Thank you so much for all the feedback! That's genuinely really helpful as I'm currently working on the next version.
> 
> * Trackers: Personally I don't use any, and the mechanic wasn't originally intended for it. Any trackers and format you prefer? 
> * Summaryception: never used it. Can you send me your custom rule? I'll experiment with it!
> * Negative traits: I feel somewhat conflicted on how to handle this; it's very model dependent. For Gemini and Gemma it would be far too much, but for other models it's too soft. I opted for not specifying it as to avoid extremities.
> * Plot stalling: This is likely because I don't have phasing rules (deliberately). My intention was for the NPCs and the world, and your interaction with them, to drive the story. This works great for Gemma and Gemini, but it seems that Mimo has issues with it. I'll take a look at if I can find a road in the middle!
> 
> I really appriciate you reaching out despite the language barrier! It's genuinely one of the most useful comments I've had in this thread. Thank you!

> > **u/Zverevgen** · 2 points

> > 1. No, perhaps I didn’t express myself clearly. It’s not exactly a "tracker" that’s needed; rather, the issue is that the `## Rule: Hidden Text` section is interpreted differently by the model each time—sometimes it includes more significant or useful information, and sometimes it doesn’t. Furthermore, both the content and its format can change quite drastically over the course of a chat.
> > 2. Yes, of course.
> > ## Rule: Story Memory
> > 
> > <%# Summary extension integration. Requires sc_summary extension. %>
> > 
> > <story_summary>
> > NOTE: This summary is a COMPRESSED AID for long-term context. It is NOT the primary source of truth. Recent chat messages always override this summary. Use only for events that have left the visible chat window.
> > 
> > {{getvar::sc_summary.assembled}}
> > </story_summary>
> > 
> > Entry set to "Relative" position, placed before the Chat History.
> > 
> > Thank you very much for your response; I’m glad the feedback proved useful to you!

**u/eastwest88** · 2 points · Oct 22, 2026

Sounds good. Lemme give it a spin

---

> **u/Kahvana** · 3 points

> The values I use are included in the preset!
> 
> Nothing special through, its Google's recommended values for Gemma 4:
> 
> * Temp: 1.0
> * Top K: 64
> * Top P: 0.95
> * Min P: 0 (disabled)

**u/Critical-Rope-5636** · 2 points · Oct 14, 2026

More gifts? Well I never...

I tried the version before this, and it made Gemma much more enjoyable! The "x but y" was heavily reduced to like 1 or 2, which can be easily edited out. 

Will try this one out too, thank you! 



---

> **u/Kahvana** · 2 points

> Thank you for liking my work!
> 
> Please let me know what you like from the preset and want see improved, so I can make Gemma or other models even more enjoyable!

**u/LeRobber** · 2 points · Oct 14, 2026

**>Improved PbtA rolling**

**Can you easily pick the attribute set? Like monsterhearts 2 vs DW vs other stuff?**

---

> **u/Kahvana** · 2 points

> Currently my preset doesn't work with attributes because I found Gemma 4 12B and 26B-A4B would fail basic math due to self-doubt in reasoning, causing it to doomloop more frequently.
> 
> If you do want it, the easiest thing to do would be to:
> 
> 1. Use manual ability check
> 2. Add a new rule block: attribute sets (explain which ones you want)
> 3. Modify manual roll inside ability check to make it use the active attribute sets
> 
> So your setup would look like:
> 
>     [...]
>     ON: pbra manual
>     ON: pbta attr: dw
>     OFF: pbta attr: motw
>     OFF: pbta attrb: mh2
>     [...]
> 
> If you want to use use automatic rolls for this, you'll need to modify both the automated roll to use numbers (range 2-12 to simulate 2d6), and to modify the ability check to use numbers with the attributes.
> 
> Hope that helps!

**u/LittleLocoCoco** · 2 points · Oct 14, 2026

Heck yeah. Been running v5. Looking forward to try! 

---

> **u/Kahvana** · 1 points

> Thank you for enjoying my work since Voyage v2! Would love to hear what you like and want to see improved!

**u/ideasmachine** · 2 points · Oct 14, 2026

ok this seems to solve the writing for user that was happening on the original v5 release, thanks!

---

> **u/Kahvana** · 1 points

> Glad to hear! Anything else you like or want to see improved?

**u/desparish** · 1 points · Oct 15, 2026

I've noticed the thought looping issue myself. In 31B also... it's impossible.

From my understanding, having any CoT section which repeats rules is just clutter though if you're not using reasoning?

---

> **u/Kahvana** · 2 points

> Now that's a first! Can you share me the thinking block and message where it occurred with Gemma 4 31B? It's fine if it's redacted.
> 
> Telling a model to explore still functions inside their internal workspace when thinking is enabled, like how they can do math without having reasoning enabled.

> > **u/desparish** · 1 points

> > Sorry, I haven't tried your preset yet. I am going to look at it soon and see how it works.

> > > **u/Kahvana** · 1 points

> > > Ah, sorry, I misunderstood you!
> > > 
> > > Tried replicating, got it to do so now too.
> > > 
> > > Adding this in the post history instruction with Voyage v5.1 caused a doomloop:
> > > 
> > >     <!--
> > >     Avoid absolute adjectives such as absolute, perfect, unwavering, total, utter, insane, superior.
> > >     -->
> > > 
> > > Because my prompts are positively worded, a negative instruction is a lot more prominent to the model's attention, and Gemma 4 has very strong tuning to post-history instructions. Those two combined causes Gemma to overthink and doomloop.
> > > 
> > > Check if you have conflicting instructions, or "negative" instructions.
