# Gemma 4 Preset: Voyage v3

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 109 upvotes · **Date:** July 13, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/

---

Hey everyone,

As always, English is not my native language. Happy to hear your thoughts, suggestions and corrections! Also I'm really sorry if I missed something, I'm really tired due to lack of sleep.

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

# Issues

Honestly I really wasn't happy with the [voyage v2](https://www.reddit.com/r/SillyTavernAI/comments/1upgraz/gemma_4_preset_voyage_v2/) release. While it has some improvements, it also has a lot of glaring issues that became evident later:

* Dialogue between NPCs are robotic.
* The preset itself became twice as large over Voyage v1.
* It gets confused over the system prompt.
* The scenario system causes many generic plots (Gemma4 shortcuts).
* The dice rolling system was suboptimal.
* It eats a ton of tokens.

I've been experimenting for a while now with rebuilding Dungeon World inside SillyTavern using Gemma4-31B-QAT, but after many sleepless nights I've realized that Gemma4 is simply not equipped to deal with it.

# Rebuilding

I had to rethink my approach, reading [this](https://www.reddit.com/r/SillyTavernAI/comments/1urlsvq/sillytavern_your_own_imagination_dice_rolls/) wonderful writeup by u/Signal-Banana-5179 and the comment in that post from u/False-Marionberry796 gave me the inspiration I needed.

The feedback on [voyage v2](https://www.reddit.com/r/SillyTavernAI/comments/1upgraz/gemma_4_preset_voyage_v2/) was wonderful and useful, especially the roll info from u/TM07P, u/55798727 and u/DevGnoll.

Ripping out everything, I rewrote almost all of it from scratch. The only focus was:

* High creativity.
* Reducing slop to a minimum.
* Reducing the system prompt to the bare minimum.
* Reducing token use to a bare minimum.
* Improving randomization.
* Make rolling automated.

Because I ripped out everything, the PbtA Core remains only in name as I removed soft moves and hard moves. Defining these railroaded Gemma4 too much in the end.

...that brings us to this new version!

# Features

**Reduced token usage**

By rewriting the whole preset and by minimizing needless option generation, the preset itself is below 2000 tokens and outputs 2300 tokens on average per turn (thinking included).

**Reworked skill check**

Now for every turn and swipe, you automatically roll a number (2-11) with a skill modifier (-2 to +2) which determines whenever you (partially) succeed or fail in your turn. This results in far more varied swipes and improved world interaction as Gemma4 is steered away from the common outcomes. I intentionally made the range 2-11. This way a crit failure (1) or crit success (12) can only be obtained from being proficient in something. Removed soft moves and hard moves as Gemma4 acts better now with the current improv system.

**Improved backstories**

It finally supports interlinked casual chains for cause and effect (e.g. Ivy's backstory contains Edward, Edward contains The Drunken Drowner, etc). This means that NPCs can now have loyalties and rivalries to each other, have specific relations to a location, etc.

**Improved NPC dialogues and interactions between NPCs**

NPCs will now comment more appropriately in the situation surrounding them, and their speech is affected by their state. They also use dialects more often.

**Improved prose**

I've reduced slop yet again, and the anti-slop has gotten it's own section now in case you don't want the further prose tweaks. I also improved how Gemma4 writes about scene details to make it more vivid yet still grounded. The post-history instructions is now freed up, too.

# Compatibility

This preset requires thinking to be enabled in order to function as intended.

This release has been tested on:

* Unsloth's Gemma4 31B IT QAT: [link](https://huggingface.co/unsloth/gemma-4-31B-it-qat-GGUF)
* Unsloth's Gemma4 26B-A4B IT QAT: [link](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF)
* Unsloth's Gemma4 12B IT QAT: [link](https://huggingface.co/unsloth/gemma-4-12B-it-qat-GGUF)
* Unsloth's Gemma4 E4B IT QAT: [link](https://huggingface.co/unsloth/gemma-4-e4b-it-qat-GGUF)
* Unsloth's Gemma4 E2B IT QAT: [link](https://huggingface.co/unsloth/gemma-4-e2b-it-qat-GGUF)

(Yes, even the smallest Gemma4's! Don't expect too much though.)

While it might work for various Gemma4 finetunes or other non-Gemma4 models, it's untested.

I recommend you run the local models using koboldcpp, though I personally use and tested with llama.cpp.

# Installation

1. Download the json file.
2. In sillytavern itself, click the "AI response configuration" button (most-left) from the top bar.
3. You'll see "Chat Completion Presets". Click the import button, and select the downloaded json file.

# Thank you!

Once again, thanks everyone for your feedback and posts. Please let me know if I missed something.

The artwork is "Enoshima Island" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/enoshima)) and upscaled in multiple ways using [bigjpg.com](http://bigjpg.com) .

---

## Comments (10 fetched)

---

**u/HungryAd7742** · 12 points · Jul 14, 2026

You tested on the smallest ones (E4B and E2B).
Now, I'm even more interested.

If I settle the war to make work the E2B on my cellphone, I'll try it to see how it works.


---

> **u/Kahvana** · 6 points

> Please let me know how it goed!
> 
> It's worth repeating: expect very little of the E2B and E4B models when trying. Use a very generic fantasy setting, keep the lorebook and character card small and tight. Don't expect it to handle any nuance, and be both procedural and very precise with your instructions. It will mess up here and there, \~1950 tokens for a system prompt is a lot for these models. Context precision drop-off is around 16K tokens.
> 
> If you like to just slay goblins for a reward for an adventurer's guild, it'll work!
> 
> \[edit\]: might be worth experimenting with using mermaid flowchart diagrams instead of my current markdown (un)numbered lists as the former is very structured.

> > **u/HungryAd7742** · 3 points

> > I'll try to simulate the life of a roman legionary.
> > Then I tell how it handled it.

> > > **u/Kahvana** · 1 points

> > > Good luck, let me know how it goes!
> > > 
> > > E4B QAT is highly recommended, otherwise E2B QAT. Don't use the QAT Mobile variants (Q2\_K\_XL) because they lack the coherency required. E2B QAT is better then E4B QAT Mobile.
> > > 
> > > It also really helps to kickstart your campaign the first 3 turns on your desktop PC so the stronger style of writing established by a larger model (12B-QAT / 26B-A4B QAT / 31B QAT), which is picked up on by the smaller model (E2B QAT / E4B QAT) and can continue it from there.

> > > > **u/HungryAd7742** · 5 points

> > > > Well, how can I say... Wow.
> > > > 
> > > > Gemma E2B QAT plays seriously.
> > > > 
> > > > It turned from a potential romance with a local into existencial cosmic horror.  
> > > > Yep, the NPC attracted the main character into a "trap".  
> > > >   
> > > > All by itself. I did not asked for this thing in the story.
> > > > 
> > > > Yes, I identify repetition and a bit of slopiness, but for the smallest of all models, this is quite surprisingly and it likes to write a lot.
> > > > 
> > > > Now, I want to think how it would behave in E4B...
> > > > 
> > > > https://preview.redd.it/rpr37o8o0hdh1.png?width=827&format=png&auto=webp&s=1b18f57c990e8f21eefa0ea5f7281bd3bc2c633d
> > > > 
> > > > 

> > > > > **u/Kahvana** · 1 points

> > > > > Thanks a ton for giving it a try!
> > > > > 
> > > > > What would your feedback be for using the preset in smaller and larger models? What do you like, what could be improved for those use-cases?

> > > > > > **u/HungryAd7742** · 2 points

> > > > > > Well, I think that even the smallest Gemma 4 is clearly a creative model with strong writting capabilities although I find its style too... Cheerful for my taste, so, anything that would actually tone down the enthusiasm would work, if that's possible.
> > > > > > 
> > > > > > My dream would be:
> > > > > > - Gemma/Mistral creativity.
> > > > > > - Qwen/DeepSeek dry writting style.
> > > > > > 
> > > > > > These three models already has less positive bias, so it is fine.

> > **u/ActiveAd9022** · 1 points

> > Say how do I download it? Don't see any download option on huggingface. 
> > 
> > Those are the only options I have: 
> > 
> > - Raw
> > - Download with hf CLI
> > - Copy download link
> > - History
> > - Blame
> > - Contribute
> > - Delete
> > 
> > I did try to download it from Chrome download option but nothing happens when I try to import it? I am using st on Android through Termux

> > > **u/HungryAd7742** · 1 points

> > > If you mean making Gemma 4 E2B working on your phone would advice you to use with Chat GPT guiding you. Copy and paste every error you may have on termux. Also inform all issues (long term memory loss, slow generation etc). Be careful to not give sensitive information when doing it.
> > > 
> > > I've done that way and it worked. Don't expect to be a piece of cake even with an AI. I took roughly four hours to settle it

> > > > **u/ActiveAd9022** · 1 points

> > > > What, no, I meant the Preset? There is no bottom to download it from, and when downloading it through Chrome download option, not huggingface, I can't import it. Thankfully, I was able to make it work with Gemini help through Termux, giving the file to St through a few commands

> > > > > **u/HungryAd7742** · 1 points

> > > > > Oh.  
> > > > > Well, I've found the download button, but mobile navigators can be tricky, so I understand your feel.

> > > > > > **u/ActiveAd9022** · 1 points

> > > > > > Can you please tell me where it was? I even turn on desktop mode and nothing shows up 

> > > > > > > **u/HungryAd7742** · 3 points

> > > > > > > https://huggingface.co/nohurry/sillytavern/tree/main/Presets
> > > > > > > 
> > > > > > > See if it works.

> > > > > > > > **u/ActiveAd9022** · 2 points

> > > > > > > > You know I did notice this page when trying to find anything to download it from yet somehow I completely missed the download icon to the very right of each Preset. Anyway yes this works thanks for the help. Now in case I like any other Preset on huggingface I could find it easily

> > > **u/Kahvana** · 1 points

> > > You want to choose "raw". when it shows the raw json do "save page". From there import the files as normal.
> > > 
> > > If you use git, you could also clone the repository like a github one.

> **u/LemonLinePL** · 1 points

> How do you use local model on phone?

> > **u/HungryAd7742** · 1 points

> > Llama.cpp on termux but it can be tricky.
> > I spent hours trying to make it happen.

**u/Money-Macaroon8043** · 5 points · Jul 14, 2026

Thanks, man. Appreciate the work on tryin to get the most outta these size models.   
The A4B and the 12B links are swapped, btw. :P

---

> **u/Kahvana** · 1 points

> Thanks for the heads up, fixed!

**u/Erragon12** · 3 points · Jul 14, 2026

I've been observing since the first version, good work! i think it's the right place for me to ask...can anyone recommend a good preset for the 26B model? Voyage is nice and all, but i think it's better for that DnD experience, and i would like something more tailored for a normal RP.I tried all the known presets like Pura's,Freaky Frankenstein etc. but most of them make Gemma loop in it's thrinking process, the only preset that somehow works so far is White Lotus, but there's still the issue of it writing more narration than dialogues.

---

> **u/dptgreg** · 5 points

> If you are getting looping in the CoT with Gemma make sure to turn off your CoT's. I know both Pura and FF 5 Micro you can turn off the CoT and it still works nicely. Sometimes the CoT's interfere with Gemma's thinking causing the loops. Another thing that causes loops is counting. For instance if a prompt contains "output should contain blah blah blah paragraphs and words" you will want to turn that specific prompt off as it causes thinking loops in Gemma and some other models like Kimi. Hope that helps. 

> > **u/Kahvana** · 4 points

> > First off, thanks for your hard work on your presets!
> > 
> > Regarding CoT's: Gemma4 is afraid to death of making mistakes, likely due to it's RLHF where Google DeepMind states they threaten it. Having the affirmation prompt at the end in my preset ("You can make mistakes", "you are loved", etc ) reduces it significantly. This also made models like GLM, Kimi and Claude write much better (see the comments in [this](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1881r/) thread).
> > 
> > Regarding: "output should contain": I found with Mistral Small 3.2, Gemma and DeepSeek v3.2/v4 that wording it more like a procedural style tutorial ("output the following, containing: list1...listN) to work well in reducing reasoning length and increasing adherence to said rules. I assume it corresponds better to their trained programming instructions (ask -> make plan -> execute plan).
> > 
> > At last, if you don't mind me asking, what is good and what could I improve in Voyage v3? Your feedback would really be appriciated, especially for the preset related technicalities! (prompt order, sampler settings, defaults, etc).

> > > **u/dptgreg** · 5 points

> > > The affirmation thing is really cool and actually I have never tried it. It makes sense that it could work in theory based on how the model is trained. I’ll certainly have to try it.
> > > 
> > > I think your preset is great for Gemma. We need more custom presets tailored to the models instead of universals (like mine). Sure- they are harder to keep up with and maintain since the models are always updating, changing, evolving, but really it’s the best way to optimize RP.  I do open world or multi character RPs leaning towards that RPG feeling so your preset is good for my personal tastes.
> > > 
> > > I’ll take a closer look in a bit to see if there is any technical advice I can throw at you.

> > > > **u/Kahvana** · 5 points

> > > > On affirmations: I've been doing this since like 2025 since politeness seemed to help (Trying to prove itself too hard to please? Ask it for a cup of tea, take a turn or three talking about something gentle or cute, then pick the work up again). It became more accepted since Anthorpic's research on it (functional emotions, [link](https://transformer-circuits.pub/2026/emotions/index.html)) and publicly tested shortly after ([link](https://www.reddit.com/r/LocalLLaMA/comments/1tot20j/comment/oo4owzq/)). Though it was observed before ([link](https://www.nature.com/articles/s41746-025-01512-6), [link](https://blog.fsck.com/2026/01/30/Latent-Space-Engineering/)). Anthropic's recent paper also shows it affecting more than just it's emotions, such as shaping the internal thoughts not exposed in the thinking block (J-space, [link](https://transformer-circuits.pub/2026/workspace/index.html)).
> > > > 
> > > > I'm lucky with my custom preset that I target a local runnable model that only has a release every 9 months or so, makes it a lot easier to keep up and experiment with. Universal presets like yours are really nice for an ever changing landscape.
> > > > 
> > > > Appriciated! Thank you for the replies and your time!

> > **u/Rhone33** · 2 points

> > Sooo... is there really no reasonable/reliable way to prompt Gemma4 for more concise responses?
> > 
> > Sometimes I just want 1-2 paragraphs, focused on action and dialogue. Meanwhile, Gemma4 gives me 3-4 paragraphs of fluff text before something finally *happens*.

> > > **u/Kahvana** · 2 points

> > > There is!
> > > 
> > > Under prompts, "\[Voyage\] Narration", remove this line:
> > > 
> > >     - Describe the NPCs and location of the scene thoroughly.
> > > 
> > > Personally I like the extra details, but I can understand it's not for everyone.

> > > > **u/Rhone33** · 3 points

> > > > Thanks for the response, but my problem isn't your preset. It's just Gemma4's default verbosity that it seems to have regardless of preset.
> > > > 
> > > > And yeah, *sometimes* I want the extra details too, but sometimes I want snappier back-and-forth responses.

> > > > > **u/Erragon12** · 2 points

> > > > > Hit the nail on the head here! i observed this too, Gemma likes yapping about the narration and details, but then it gives like a line or two of dialogue, the worst thing is it gets worse the more messages you write and eventually it picks up a habit of providing no dialogues and just writing descriptions around the characters in the scene or at best only their thoughts, i forgot to mention it in the first comment, thanks for bringing it up.

> > > > > > **u/Kahvana** · 2 points

> > > > > > Yeah I observed the same without using the preset. It seems it got better with my preset so far, though I would love to have feedback on this?
> > > > > > 
> > > > > > Does it get better or worse with my preset? If the issue persists, can you show me examples where it breaks down?
> > > > > > 
> > > > > > Those things really help me improve it!

> > > > > **u/Kahvana** · 2 points

> > > > > Thanks! This is something I can work with!
> > > > > 
> > > > > If possible, can you tell me how the preset is for you regarding this? Does it suffer the same problem?
> > > > > 
> > > > > If so, I have a few ideas I could try to remedy this.

> > > > > > **u/Rhone33** · 3 points

> > > > > > I haven't had a chance to take it for a spin yet but will let you know when I do.

> > > > > > **u/Rhone33** · 3 points

> > > > > > All right, so far I've run it through a quick 11 message chat with gemma-4-26B-A4B-it-qat-UD-Q4_K_XL. I used Voyage 3, unedited, with a very simple/straightforward {{char}} and scenario so as not to have anything really conflict with the preset. For comparison, my usual preset lately has been a heavily customized Chatfill II.
> > > > > > 
> > > > > > The average token count for responses was 345, with messages generally being 5-8 paragraphs long. To be fair, many of those paragraphs were short, and most of the text moved the scene forward well enough rather than being the "fluff" I complained about. That's close enough to what I want most of the time, though there are times when I want messages shorter than that. Still, if it maintains that without slipping into fluffy purple prose habits, I could live with that.
> > > > > > 
> > > > > > BTW, I meant to test both with and without Thinking. I usually have Thinking off because Gemma 4 is so neurotic. I tried turning it on for this, and didn't even get one message. It was still thinking when it reached my 4096 Max Response Length. It was first confused about what to do with the PbtA roll result in a message where nothing challenging happened, then it slipped into Gemma 4's usual indecision. So the data above is with Thinking off. Those of you who only use it with Thinking on, I'd love to know how you deal with it.

> > > > > > > **u/Erragon12** · 2 points

> > > > > > > I am using the same model with thinking on, make sure to set prompt post processing to strict (with tools) i tried it once again and now it overthinks only once per few swipes, what's more hilarious...it tends to get stuck on generating those xml sheets i mentioned above, so...yeah, i think OP should consider separating NPC logic from the generator, hell, maybe even adding another switch for random events that everyone could toggle on and off depending on the need, modularity is the beauty of chat completion presets after all.

> > > > > > > > **u/Kahvana** · 2 points

> > > > > > > > Huh, really happy to have released this preset in the wild, so many edge cases I'm getting!
> > > > > > > > 
> > > > > > > > Can you show me a few examples of these? I'll look into fixing that!

> > > > > > > > > **u/Erragon12** · 2 points

> > > > > > > > > Sure thing, i will try providing some screenshots from the thinking block in the morning, i stopped at that message exactly for this reason 😆.

> > > > > > > **u/Kahvana** · 1 points

> > > > > > > That is really interesting! Okay, good to know! I'll look into improving that roll prompt!
> > > > > > > 
> > > > > > > Personally due to how I have my adventures, I didn't run into the issue of it getting stuck of thinking a ton. Can you give me a few scenarios where it got stuck?
> > > > > > > 
> > > > > > > Also got some examples for where text should be shorter? It helps!
> > > > > > > 
> > > > > > > Thanks a lot for the feedback, appriciated!

> > > > > > **u/Erragon12** · 2 points

> > > > > > I will have to use it for longer, but definitely gonna report if it will start showing those symptoms again, i am more than happy to provide the feedback!

> > > > > > > **u/Erragon12** · 1 points

> > > > > > > I have something else to report for now, you see, i started a chat with character in a modern setting, and Voyage likes to generate those xml sheets with random characters/creatures whenever you mention something even remotely happening nearby.
> > > > > > > 
> > > > > > > In this case characters are sitting in the empty school library, i wanted to introduce a paranormal twist, so i wrote that they heard some steps, i didn't specified what or who it was, and the next thing i know it started generating janitors/men in black suits/students or even some dark hooded figures 😂this random NPC generation is nice, probably even nicer in RPG cards, but it can also be a major pain, when you want to steer the plot in your own direction or you just don't need to introduce any NPC in the scene.

> > **u/Erragon12** · 1 points

> > Oh wow! never expected to get a response from the legend himself, thanks for the help, you're actually right, it just keeps on doing "wait! i need to (put whatever absurd reason to start the whole draft again) and checking each banned word, counting words in dialogues (and if it doesn't hit 30% it just keeps on drafting), i turned off BOLT CoT in Micro, i turned off NPC Voice, but then dialogues are scarce...i am almost pulling off my hair at this point, Gemma just hates my guts 😅.

> > > **u/dptgreg** · 3 points

> > > yeah turn off the banned words and then the  total output length. i would keep npc voice on (that one shouldnt be too too bad? probably worth it to avoid slop) then yeah try without the BOLT CoT. I would say that's your best bet in trying to get the "Universal" presets to play nice with Gemma. Gemma is really kinda its own beast and does need a unique preset like Voyage to really shine. 

> > > > **u/Erragon12** · 2 points

> > > > Unfortunately...i will try with Micro again, maybe it will be better with your recommendations, i sure hope someone will eventually do another preset dedicated for Gemma, i tried my own luck in the last two weeks, first tried to glue something by taking parts of different presets...it was an experience for sure, then i tried writing my own...it was not great to say the least.

> **u/Kahvana** · 3 points

> Thank you!
> 
> My preset can also work for “normal” roleplay (like one-on-one character cards) in case you don’t like the background rolling; simply disable PbtA Core and PbtA Roll.
> 
> Outside of voyage, it is better to make a new post and ask there instead of here.

> > **u/Erragon12** · 1 points

> > Oh,i see! i will try then, and you may be right about making a new post. I am a bit frustrated with Gemma at this point, it just loves to repeat words and overuse characters titles 😂anyway, appreciate the feedback, hope your preset will keep on improving!.

> > > **u/Kahvana** · 2 points

> > > If you don't mind, can you give examples? I might be able to fix some issues!
> > > 
> > > You could try text completion with XTC 0.1 (for both) and set dry 0.0 to 0,8. It'd kill repetition of word use and force more uncommon dialogue. My preset is made for chat completion, but you can copy-paste most of it and have it work.
> > > 
> > > Actually might mess around with text completion and see if I can port my preset, not a bad idea.

> > > > **u/Erragon12** · 2 points

> > > > I managed to find two chats with the anomalies i pointed out above (i like to delete the old ones, when i am fed up 😅), in the first case Gemma seems to have a tendency to repeat titles/aliases from the cards like every second message, the masks just keep on cracking, facades breaking etc. it drives me mad.
> > > > 
> > > > https://preview.redd.it/ysszzm5637dh1.png?width=880&format=png&auto=webp&s=ab7ad3f8e083f3ac2c1ab71c9bbbb20650cfb1d5
> > > > 
> > > > 

> > > > > **u/Erragon12** · 2 points

> > > > > The second case is the so called "echo" of the words, i haven't found a preset , that would manage to keep it out of doing that yet, i get that sometimes people can repeat what others said, but Gemma just do it every other message, like...yeah, that's what i said, don't have to remind me.
> > > > > 
> > > > > https://preview.redd.it/cnfnrtc557dh1.png?width=866&format=png&auto=webp&s=80c42b4461815815b4e19f4a9929e6ce115ccb6a
> > > > > 
> > > > > 

> > > > > > **u/Kahvana** · 2 points

> > > > > > "She repeated": Another one I can't replicate on my own characters at all. Existing chat? An AI-written card? Can you make sure Voyage is applied correctly?
> > > > > > 
> > > > > > Any other reason I can think of why it may happen (even if it never did in a situation for me) is when the conversation completely grinds to a halt and Gemma is forced to continue the scene without any direction to continue.

> > > > > > > **u/Erragon12** · 2 points

> > > > > > > Yeah, i will try doing a session with Voyage later, so far when i tried one message it made a good first impression, so that definitely gives me hope. the examples were from White Lotus and i think Pura's? I kinda rotated presets lately, but it happened even with my own prompt, so i might have to look into my cards to make sure something is not acting up.

> > > > > > > > **u/Erragon12** · 2 points

> > > > > > > > Alright,i went through the latest card i made and deleted some things i thought were a bit too robotic and could have been the issue, pulled up a new chat, rolled a few messages...and what do you know, it suddenly stopped repeating words and overusing titles.I am actually kinda mindblown by your preset, Gemma is now writing like one of the Nemo finetunes, really good stuff!.One of the things i would give a thought in the next version is a way to set the length of responses.Also is there any particular reason why the reasoning effort is set to low?

> > > > > > > > > **u/Kahvana** · 2 points

> > > > > > > > > Thank you very much for the feedback! Very appriciated!
> > > > > > > > > 
> > > > > > > > > As for the length: too long or vivid? Too short?
> > > > > > > > > 
> > > > > > > > > From what I understand (and might have wrong!), Gemma4’s thinking is simply either on or off. Setting it to Mid/High/xHigh doesn’t make it reason any different. So I just kept it on that I set once for another model and never bothered changing it… 😆
> > > > > > > > > 
> > > > > > > > > GPT-OSS on the other hand is trained with this in mind, and as far as I’m aware a feature exclusive to that model. Mistral 4 Small treats it as an on-off button (high-none, settings in between don’t matter).
> > > > > > > > > 
> > > > > > > > > The same goes for verbosity which is specific to cloud LLM models.

> > > > > **u/Kahvana** · 2 points

> > > > > "It doesn't just": Oof. Contrastive negation is banned, can you check if your character card contains any constructs forbidden in the anti-slop? If the card has it in any shape or form, the model will still do it even when banned. Same goes for the chat.
> > > > > 
> > > > > Regarding repeated usage of specified traits: I wasn't able to reproduce this yet. Is the card publicly available?

> > > > > > **u/Erragon12** · 2 points

> > > > > > Not really, no.I started making my own cards in AI Studio with Gemini 3.1 Preview, after i realized most of the cards on the sites are just for gooning, not lore accurate most of the time. Might have to check if Gemini didn't put any weird phrasing between the lines, though. 

> > > > **u/Erragon12** · 1 points

> > > > I am honestly surprised that so many presets are for the chat completion, i mean it probably comes from the fact, that most people use paid APIs, but for local models it's almost restrictive.

> **u/Kahvana** · 1 points

> Why download it from android?

**u/bidinha** · 3 points · Jul 18, 2026

Hey, just wanted to express how much I enjoy your Voyage presets, and I don’t even use Gemma. I mostly just download them to read the prompts and get some inspiration for my RPG Narrator character cards, sometimes yonk a bit or other to place in my cards. Still, they are a pleasure to read, neat and to the point.

I did try Voyage 3.0 with DS4pro and it was a delight.

Tough, I don’t know if anyone has pointed it out already, but there’s a small typo in Voyage 3.0 main prompt. In the section “{{user}} is a Player Controlled (PC) character, exclusively controled by User”, \*controled\* should be spelled \*controlled\*.

Sorry if that sounded pedantic, I really do appreciate you work and I hope to see more of it if you keep involved in this hobby.

---

> **u/Kahvana** · 3 points

> Thank you very much for the kind words!
> 
> The grammar corrections are appriciated,I’ve fixed it for the next version. Thank you!
> 
> Please let me know if you have any other feedback! (Suggestions, fixes, issues, ideas, etc).
> 
> [edit] in case it interests you, I do post-mortems after releases to share what worked, what didn’t and why. The most recent one can be found here:
> https://www.reddit.com/r/SillyTavernAI/comments/1uxp072/discussing_prompting_techniques_july/

**u/Kahvana** · 3 points · Jul 19, 2026

Hey everyone, PSA here.

The new Gemma4 chat template is an absolute pain. While Gemma4-31B, Gemma4-E2B and Gemma4-E4B don't seem as affected (Gemma4-31B sometimes writes slightly more clinical), Gemma4-12B and Gemma4-26B-A4B are causing a host of issues and have become really insecure.

As an example, tell 26B-A4B:

    - Avoid coordinate adjectives ([adj], [adj] [noun])

...and it'll go into a doom loop until any and all adjectives are checked.

Even something as simple as:

    - Use simplistic cause-and-effect

Can cause either model to fully derail into checking everything.

I've tried to fix and rework it in various ways, but once I got it tuned right for one model it breaks for another.

For now, you can use the old jinja chat template to fix these issues:  
[https://huggingface.co/google/gemma-4-31B-it-qat-q4\_0-unquantized/blob/4f926903562062220b3e54c1385c5ef2cd40bfd1/chat\_template.jinja](https://huggingface.co/google/gemma-4-31B-it-qat-q4_0-unquantized/blob/4f926903562062220b3e54c1385c5ef2cd40bfd1/chat_template.jinja)

You'll have to load it in koboldcpp or llama.cpp.

In the meantime I'm rebuilding my chat preset from scratch... yet again.  
It's really frustrating.

---

**u/LittleLocoCoco** · 2 points · Jul 15, 2026

I will try this tomorrow! Exciting! 

---

**u/Erragon12** · 2 points · Jul 18, 2026

Alright, i am making a new comment to give my final impressions on this revision. Right out of the gate i can say it has a great deal of potential if the next version will address some issues, unfortunately can't keep on using it for now, after Google updated the templates it started regularly overthinking, which is bizarre, because for example FF5 Micro went the opposite way and now it properly stops thinking at about 2000-3000 tokens without a problem. It almost looks like the updated templates stopped liking the phrasing Voyage uses in it's instructions or something, it either fills the thinking block fully or starts writing the response so late it cuts it off.

---

> **u/Kahvana** · 2 points

> Thanks for your comment! I'm running tests on all models now to prepare for release v4, hopefully tonight or tomorrow (NL timezone).
> 
> Gemma4-12B and Gemma4-26B-A4B got stuck in loops as it's too focused on not using dash-em's, and it gets confused from having to apply modifier to the role. The way I wrote external vocalization it also gets stuck on (in some cases it really wants to act as user, and just cannot figure out how not to). Gemma-E2B, Gemma-E4B and Gemma-31B don't seem affected.
> 
> Fixed all of those, though it means relaxing the rules a little (like em-dashes). It also refuses to adhere to not write cooperative adjectives (a \[adj\], \[adj\] \[noun\]) no matter how I instruct it.
> 
> I'm not sure if I solved the "unwanted NPC" problem you described earlier (hard to explain to an LLM!) but the rest I got feedback on (overthinking, spelling mistakes, prose) \_should\_ be fixed for v4. I've also simplified the rules even more. New ideas includes XML tags in various places to make prompting easier (gemma understanding what parts belong to the character card, lorebook, system prompt).
> 
> Also seems like Gemma E2B really improved in roleplay thanks to the rule simplification, though it will refuse to not use banned names. I guess E2B really like elara and lyra!

> > **u/Erragon12** · 1 points

> > I will be waiting for the next release then, as for the NPCs problem...i still think the simplest way would be to move the part from the screenshot to the separate switch, which shouldn't affect anything and let us switch it on or off depending on the situation, 
> > 
> > Another thing that i think don't makes sense is putting the word "string" after name,appearance etc. AI may not be the sharpest tool in the shed, but if you write it like "output an XML comment based on the template provided below" it should understand it perfectly fine, i guess?. 
> > 
> > Unspoken thoughts on the other hand, or their current implementation seem completely redundant, not sure if you reworked that in any way, but it just doesn't quite makes sense, because if user can't see it in the final message (or even in thinking block,i only ever seen the character sheet one,lmao) and AI itself don't really seem affected by it, then it's kind of an overengineered nothingburger.
> > 
> > https://preview.redd.it/gxsmgvzw02eh1.png?width=889&format=png&auto=webp&s=085972e9471eaa35cb65a2cd8f1b65d3e225d0de
> > 
> > 

> > > **u/Kahvana** · 2 points

> > > I think the issue you had for introducing characters lies elsewhere, see the main prompt of v3 where I define the turn pattern. I told it to introduce new NPCs/locations/events, but not when it should. So it defaults to always doing it, instead of treating it as optional.
> > > 
> > > String makes sense here by treating it more like a data type. I could use
> > > 
> > >     <!--
> > >     - Name
> > >     - Appearance
> > >     - [...]
> > >     -->
> > > 
> > > Problem with that approach is it taking creative liberty how you output it (e.g. as a single paragraph), same for:
> > > 
> > >      "Output the NPC inside an XML block including name, appearance, [...]".
> > > 
> > > Also yes, tried both!
> > > 
> > > By not enforcing a stricter format it will break down on the long run and work against the model. An example is it misrepresenting appearance, such as wrong eye colors. Saying "template provided below" is still to vague and loses consistency on that, but models understand very clearly what a string is supposed to represent (in programming language data types). I could use "line" or "paragraph" instead, though "string" has stronger association with structured information.
> > > 
> > > Internal thoughts did seem to work and influence the characters for me, It's in more specific scenarios though. For example, one character started to swindle me for money once writing down her internal thoughts were that I seem easy to manipulate. Without the internal thoughts prompt, I could not replicate such a scenario. So no, I disagree on your assessment of it being a nothingburger. The internal thoughts are also outputted into the message instead of just thinking block.

> > > **u/Erragon12** · 2 points

> > > Also instead of telling AI to ban things tell it to avoid them, like for example "AVOID using words like lavender, charmomile" etc. from my experience it gives better results, i decided to do my own spin on it and immidiately it cut down the thinking to 2 minutes and hey, no em-dashes here! 
> > > 
> > > https://preview.redd.it/9v83kxz552eh1.png?width=902&format=png&auto=webp&s=0d389977c5f2b43721916c4b114eb2d77cde127a
> > > 
> > > 

> > > > **u/Erragon12** · 2 points

> > > > And here's my spin at the structure of separating generators from the NPC and Locations logic, in the original NPC switch i only left the first part before "to generate an NPC:"
> > > > 
> > > > https://preview.redd.it/48uuwvil52eh1.png?width=447&format=png&auto=webp&s=34a5b7f5a1b5f31060ed1f89bc6b975841fafeb3
> > > > 
> > > > 

> > > > > **u/Kahvana** · 2 points

> > > > > You know what, you're right that it doesn't harm to split them and it's minimal effort. Convinced!

> > > > **u/Kahvana** · 2 points

> > > > Will give it a try! I also had good success with Avoid before, but not with earlier version of Gemma4's release. I didn't try to experiment with it again, so thanks for the refresher! 

> > > **u/Erragon12** · 1 points

> > > and here are the results of my changes: 
> > > 
> > > Thinking block: [https://pastebin.com/7NZT5831](https://pastebin.com/7NZT5831)
> > > 
> > > The message before that using the preset without modifications it took 4 minutes, barely fitting the final message.
> > > 
> > > https://preview.redd.it/z6nlmw5f62eh1.png?width=897&format=png&auto=webp&s=2f4f86bddb70558669663f123a33203a8d8fe695
> > > 
> > > 

**u/Either_Stock_8759** · 6 points · Jul 14, 2026

Will this work with Gemma 4 31B IT from Google AI Studio api?

---

> **u/Kahvana** · 7 points

> Not sure why you got downvoted, but yeah it should!

**u/Warm-Put3482** · 1 points · Jul 14, 2026

ok..i test it ..with some model of Gemma...i don't know...how i make sure its work..?..Are dice rolls supposed to appear in the chat? bcoz i dont see..

---

> **u/Kahvana** · 2 points

> You’re not supposed to see them in the chat itself, you can see them in the thinking block.

> > **u/Warm-Put3482** · 1 points

> > ok...the think is...the thinking block don't show...and i dont know why

> > > **u/Kahvana** · 1 points

> > > If you’re using koboldcpp, make sure you set it up correctly!
> > > 
> > > Make sure you are using chat completion, not text completion.
> > > 
> > > Make sure that reasoning is enabled and reasoning effort is set to high in the chat completion settings.
> > > 
> > > If you use it over API, double-check if the provider supports reasoning for the model.

> > > > **u/Warm-Put3482** · 1 points

> > > > i use LM studio....is that dfrint?

> > > > **u/Warm-Put3482** · 1 points

> > > > ok i dwonlod koboldcpp..and is work! thanks...and if anyone have a way to make lm studio work to..share it..

> > > > **u/Warm-Put3482** · 1 points

> > > > so...is a  normal to think  more then 5 minutes?
