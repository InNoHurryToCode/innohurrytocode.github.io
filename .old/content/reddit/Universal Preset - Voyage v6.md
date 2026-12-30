# Universal Preset - Voyage v6

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 229 upvotes · **Date:** October 27, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/universal_preset_voyage_v6/

---

>"After the adventure in the umbrella boat, Coco (red) and Beegu (yellow) arrived home. By chance they met Phi and Sola, who were nearby to view the lantern festival. Coco knew a good place for the viewing, and Beegu was eager to share the joy."

\[EDIT\] Deus Ex Machina v3 released! Problem is, reddits filters are acting up and likely shadowbanned, unable to make the post. Please check her work instead of mine! ([link](https://www.reddit.com/user/lsennn/comments/1xivjri/comment/19ruitb0mptc4)).

Hello everyone,

After two weeks of research ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/)), learning the shortcomings of Voyage v5.1 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x5h8xt/universal_preset_voyage_v51/)), reading through both Deus Ex Machina v3 beta and Sola v3 Kindling, I realized there was a lot I could improve.

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

# What is Voyage?

Voyage is first and foremost focussed on the adventure, exploration, relationships and wonder.

It is also a token efficient and cache efficient preset that works on virtually any LLM released past 2023:

* LLAMA 3? Mistral Nemo? Gemma 3? Check!
* Mistral Small 3.2? Magistral Small 2509? Check!
* Gemma 4 E2B / E4B / 12B / 26B-A4B / 31B? Check!
* Qwen3.6 37B / 35B-A3B? Check!
* DeepSeek v3.2 / v4 flash / v4 pro / v4.1 / v4.1-1017? Check!
* Gemini 3 Pro / 3.8 Flash / 4 Argon? Yup!
* GLM 4.5 / 4.6 / 4.7 / 5 / 5.1 / 5.2 / 5.3? Aha!
* Mimo Flash / Pro? Sure does!
* ...etc

Compared to other presets who frame roleplay as creative writing, Voyage works by framing it internally as a TTRPG instead. Voyage spends the tokens on teaching the model practical experience opposed to what the final result should look like or what not to do.

The preset works well for action, adventure, exploration, love, slow-burn, high-fantasy, isekai, post-apocalyptic and many other type of stories.

No jailbreaks are included as these are heavily model dependent and break frequently. Instead, I've left the "Post-History Instructions" section empty so you can add one you like. Gemma 4 31B will happily do NSFW on this preset without one though!

The only thing that might be a dealbreaker for you is that it's not written with NSFL in mind. It can do NSFW, but it is not the primary focus.

# What changed?

>**Dynamic news system**

This is, to me, the coolest feature introduced in Voyage!

Other presets frame the engagement as creative writing, so they can use narrative pacing rules. But those don't align well with how Voyage functions internally.

In the offline world, we act based on news and rumours, which influences our behaviour (new game announcement, youtube vids, etc). Now in Voyage, NPCs do too.

Every few turns, "news" is generated. It can be a rumour, a fact. something stupid or big. It always comes with an effect and an origin.

[A snippet, there are more fields in the whole thing](https://preview.redd.it/0tmph1fe8wxh1.png?width=596&format=png&auto=webp&s=bed0e592555c61ff18072416bc7b8f583218707b)

Effectively it functions as topics that NPCs can talk about or can get influenced by. And because it spreads to you, you'll end up interacting with it, and thus generating new storylines without having to steer for it directly.

>**online-offline simulation**

In S.T.A.L.K.E.R. A-Life, NPCs can be online (within view) or offline (outside of view, on other maps). I mimick the same system here; NPCs in the scene are online (get full actions and involvement) while offline NPCs participate in generating news and events outside of your view.

>**Scene tracker**

Like most presets include, I've added a small scene tracket that keeps track of location, region, date, time, weather, active NPCs, tasks and an OOC section for the model to plan.

>**Tracker markup**

I finally got around doing it; you can view the generated trackers now without editing the message.

[As you can see, writing improved considerably too!](https://preview.redd.it/n7q3g5kn7wxh1.png?width=944&format=png&auto=webp&s=2a58d55c388bba3ffcdee90965159cbbfa93ed34)

By default only the header is visible:

[Works fine on mobile too, I tested!](https://preview.redd.it/nuvljv029wxh1.png?width=954&format=png&auto=webp&s=c2652d723fa9bd71d1e54ff8ff2efac8d2120810)

For mobile users, that does mean the preset is using regex now.

>**Configuration**

I've made it easier to configure the preset;

[Emojis and categories included for clarity](https://preview.redd.it/i68dqbd99wxh1.png?width=966&format=png&auto=webp&s=9c7a8a0af9e2f719076ed5a2945fc23627d2d80b)

You can now toggle all relevant options at the top, a readme is included for various configurations and for explaining what everything does.

# Options

There are a few! I'm open for suggestions to include other ones, too.

* Point of View (2nd person / 3rd person)
* Scene tracker (the amber bar, enable / disable): tracking scene information
* New location tracker (enable / disable): creating guided location sheets
* New NPC tracker (enable / disable): creating guided NPC sheets
* New news tracker (enable / disable): creating guided news sheets
* Adult content (enable / disable): for consenting to being an adult and NSFW stuff
* Improved names (enable / disable): to improve name generation, but can be heavy
* Dialogue colour (enable / disable): for adding colors to people speaking
* Simple concepts (enable / disable): slim down explanations (meant for weaker models)

# Context use

For some rough numbers;

* The bare minimum is \~1300 tokens
* Mimicking Voyage v5.1 is \~1800 tokens
* The default is \~2800 tokens

While the default is high for my taste, even Gemma 4 E4B can handle it well due to how the preset is written.

# Context size and response length

For local models and DeepSeek (what I personally use and test with):

* Context size: 32768
* Response length: 4096

For cloud models (e.g. GLM 5.2), change them to:

* Context size: 131072
* Response length: 16384

For old and small models (e.g. Gemma 4 E2B, Mistral Nemo), change it to:

* Context size: 16384
* Response length: 2048

# Questions?

>**Enable or disable thinking?**

In almost all cases, enable! It does have a positive influence on this preset.

For loop prone models (e.g. Gemma 4 26B-A4B, Qwen3.5 / 3.6, etc.) disable it.  
It will still write nicely due to the way I wrote the preset.

>**Should I modify my character cards?**

Voyage is essentially a narrator, so you can remove in you character card anything related to narrator or game master (GM). Also check out this comment for improving the character card formatting ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/comment/19rel945asqv4/)).

>**Regexes! My arch enemy! My poor phone!**

Fear not, the regexes (9 in total) are optional and the preset can function fine without. For all regexes I've tried my hardest to optimize them as much as I could to lighten resource use.

You do want to keep the cleanup regexes enabled (those regexes are light on resources and give your roleplay better stability on small models).

>**Where is ability check / dice rolling?**

Despite all the hard work, I didn't manage to make the Ability Check rolls to work the way I wanted, and I want to figure out tracking and html styling too. I didn't want to hold off the release, I know I'd end up rewriting the whole preset again.

I've cut them for this release, but will reintroduce them as an option in an upcoming version. If you really want them, you can copy over the prompts from Voyage v5.1 into Voyage v6 and it will work the same.

>**My output is broken!**

First of all, I apologize for the inconvenience!

A few things; v6.0.1 and older:

* Had bugs as my preset export was broken; missing JSON fields
* Used streaming by default, which triggers censors more easily
* Used wording that could trigger censors (e.g. "When PC is killed")
* Used 32k context size and 4k output, this wasn't enough for GLM 5.3

Those issues I couldn't find before, because my local copies of GLM 5.3-flash, MiMo v2.5 Flash,  DeepSeek v4.1 and Gemma 4 don't have these issues, neither did DeepSeek v4,1-1017 from DeepSeek API.

I've hopefully fixed them now in v6.0.2!  
I know for certain that the huggingface version will work.

Please let me know if you still have issues on this version.

# Changelog

>**Version v6.0.2**

Released: 2026-10-30 04:37+02:00

* Simplified tracker generation triggers
* Improved tracker generation consistency
* Improved NPC name usage
* Changed default context size to 128K
* Changed default response length to 16K
* Reduced chance of broken output
* Reduced some refusals
* Fixed missing `"trimStrings": []` bug
* Fixed spelling mistakes
* Simplified CSS regex
* Removed two regexes

>**Version v6.0.1**

Released: 2026-10-27 13:40+02:00

* Fixed typos
* Improved the readme

# Afterword

In all honesty, after Voyage v5.1 I got a bit burned out after I have been making 7 presets and doing all the prompt research in a short 1/2 year.

While each was better than the last, I personally felt I had hit a wall. I started caring about upvotes more than the actual work, feeling like I did something wrong because I could never get close to the numbers Voyage v3 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/)) had.

Helping Fay ( u/lsennn ) with the upcoming Deus Ex Machina release and Pyrxpia ( u/Pyrxpia ) with the upcoming Sola release was what gave me back my motivation. I learned a whole lot from their work (Both are seriously amazing! Please check out their work!) and I hope they did of mine. Seriously both, thank you.

This release I dedicate to them, which is why they are included in the cover art.

u/Erragon12 has been kind enough to help me test experimental builds of my release, and gave me the feedback I needed, even if I didn't always want to hear it. Thank you!

At last, I can't remember how often I looped "Metro 2033 - Guitar Song 2" ([link](https://www.youtube.com/watch?v=-_QAohVU4VQ)), but it's worth a listen. Kept me sane during endless hours of late-night debugging. It's a very gentle tune.

# Thank you!

No, seriously.

Without all the feedback and the warm words I've gotten the past weeks, I wouldn't be here today.

Thank you for using my work, and I hope you'll enjoy this release (too).

---

## Comments (37 fetched)

---

**u/Coolermonkey** · 31 points · Oct 27, 2026

The PCU is crazy (Preset Cinematic Universe) 

---

> **u/Kahvana** · 11 points

> I hope others will join in on the fun too, it's a blast to do these crossovers!
> 
> \[edit\] character reference sheets from various presets can be found here:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1x5vyrq/request\_character\_reference\_sheets\_for\_crossover/](https://www.reddit.com/r/SillyTavernAI/comments/1x5vyrq/request_character_reference_sheets_for_crossover/)

> > **u/Coolermonkey** · 5 points

> > the lore! 🤤 
> > 
> > Can’t wait to go and test it. Good work!

> > > **u/Kahvana** · 6 points

> > > Added some, just for you!

**u/Pyrxpia** · 20 points · Oct 27, 2026

Yaaaah we love world generation!!! Voyage continues being a journey of peak! :d

---

> **u/Kahvana** · 7 points

> Thank you very much! I hope to find that peak one day! (pun intended)

**u/Kahvana** · 15 points · Oct 27, 2026

https://preview.redd.it/y4frti0rnwxh1.png?width=1920&format=png&auto=webp&s=4f157565d1552dd4700b77b7344a9cfc0004b579

Generating the cover picture was a bit of a challenge on my hardware.

I run dual RTX 5060 Ti 16GB, but ComfyUI can only use one of them (the multi-GPU node has been archived). I think I've had to restart 20 times to finally get it to not crash from running out of VRAM.

I take suggestions for better setups, especially multi-GPU use!

The prompts and workflow are inside the images:  
[https://huggingface.co/nohurry/sillytavern/blob/main/Images/voyage-v6-notext.png](https://huggingface.co/nohurry/sillytavern/blob/main/Images/voyage-v6-notext.png)  
[https://huggingface.co/nohurry/sillytavern/blob/main/Images/voyage-v6.png](https://huggingface.co/nohurry/sillytavern/blob/main/Images/voyage-v6.png)

---

**u/Kirux13** · 10 points · Oct 27, 2026

That cover art is pure joy. Seeing Sola made me double take. Can't wait to try this out!

---

> **u/Kahvana** · 5 points

> I'm glad you like it, hope you'll enjoy the preset just as much!

**u/HungryAd7742** · 8 points · Oct 27, 2026

Here we go!
One of my favorite presets!

---

> **u/Kahvana** · 7 points

> Thank you for using my work for so long! I can't wait to hear your findings this time.
> 
> Just for you I've made sure the preset will work properly with all it's features on Gemma 4 E2B, since I remembered you tried it before ([link](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/comment/oxd13r1/)).

> > **u/HungryAd7742** · 2 points

> > Wow.
> > I can try again.
> > Just for clarify: should I turn on the reasoning on models that I can switch between reason and no-reason?
> > 
> > Also: I can also test on DeepSeek v4.1 Flash 0713  and see if solve it obsession with comparisons and metaphors.

> > > **u/Kahvana** · 2 points

> > > Yes and yes!
> > > 
> > > No garuantee on thr metaphors, I don’t ban those as it tends to make the prose too dry otherwise.

> > > > **u/HungryAd7742** · 3 points

> > > > I've tested in my laptop: Gemma 4 E2B Q8.  
> > > > With the recommendation of 16384 of context size and 2048 of max output.
> > > > 
> > > > So far, so good. It has a good prose. Although it sticks with one text structure with a vengeance. I dunno if it will be different on 12b or 31b.  
> > > > Also, the regex gave a new breath.
> > > > 
> > > > https://preview.redd.it/mx83u3p0b3yh1.png?width=1267&format=png&auto=webp&s=90b9e8605dca6c04e649f33e3cc048a51ba00ac8
> > > > 
> > > > 

> > > > > **u/Kahvana** · 1 points

> > > > > Not sure why you keep getting downvoted, thank you for sharing it!
> > > > > 
> > > > > Reply structure: I had much better luck with Gemma 4 31B IT QAT, but it's been noted before that Gemma suffers from this.
> > > > > 
> > > > > I know DEM has an interesting fix for it, so I will wait for that preset to release before I borrow ideas from it.

> > > > > > **u/HungryAd7742** · 1 points

> > > > > > About the downvote... I think it is because I remove my upvote when I post because I don't feel so good by giving myself an up - even if it is default by Reddit.
> > > > > > 
> > > > > > And what's DEM?

> > > > > > > **u/Kahvana** · 2 points

> > > > > > > DEM: Deus Ex Machina, the preset series

> > > > > > > > **u/HungryAd7742** · 0 points

> > > > > > > > I saw that the creator posted the v3 here, but something happend.

> > > > > > > > **u/HungryAd7742** · 0 points

> > > > > > > > https://github.com/lsennn/Deus-ex-machina/tree/main
> > > > > > > > 
> > > > > > > > Looks like it launched the v3.
> > > > > > > > 
> > > > > > > > Also, which extensions do you recommend to use alongside with your preset?
> > > > > > > > And which optiom do I choose in the Prompt Post Processing?

**u/dou867** · 10 points · Oct 27, 2026

I've been using Voyage recently. One issue I experienced, and not limited to Voyage is the NPC will ask me some question, or make some comments and the scene just keeps going. 

And if I add a turn end rule: Stop at the first response opportunity or at a natural point. Do not continue and stack additional events. Then it will quickly devolve into the chatbot assistant pattern, asking me what I want to do at the end of every turn.

I'm using Gemini models and this is particularly noticeable. Any advice on how to fix that?

---

> **u/Kahvana** · 7 points

> This is a tough one; Voyage can do it, but not always. The problem is that I don't know how to explain to the model the practical experience of phasing. Might be a fun discussion topic for the next prompt discussion post!

> > **u/ValiantNightshade** · 7 points

> > This was a pretty big headache for me.  I think the part that seemed to help most in my preset was the anti-monologue rule (although I haven't tried it on Gemini yet): "NPCs must not monologue unless they are giving a speech or lecture when silence is expected.  During an interactive dialog, NPCs may only speak for one to three beats and then control is returned to the user, although their comments about anyone point may be a few sentences."
> > 
> > The problem of "they ask a question and then talk about a bunch of other stuff" is pretty similar to "they talk about twelve topics and I really would like my character to get a word in edgewise".

> > > **u/dou867** · 5 points

> > > Gemini models are very eager to advance the scene. Sometimes I get a question and the NPC keeps talking, another NPC comes and talks about other topics, or they leave, or the entire scene moves on. 
> > > 
> > > Getting the model to yield its turn is easy, but I think too many model turns ending in questions makes it match with the chatbot assistant pattern and the NPCs become assistants. So the hard part is ending the turn without turning everyone into assistants.
> > > 
> > > I've seen whole preset dedicated to giving NPC autonomy, removing the special status and attention given to the user character. That is really hard to do correctly and brings other problems.

> > > > **u/Kahvana** · 4 points

> > > > Deus Ex Machina v3 and Sola v3/4 will be your answer! They have build in assistant persona overrides that cause the model to drift from it's assistant behaviour.
> > > > 
> > > > Honestly Voyage should include one too, but that's for another read. I really encourage you to give those presets a try!
> > > > 
> > > > Deus Ex Machina v3 and Sola v3 can both be found on illarin, Sola v4 is going to be released Soon(TM).

**u/ILuveBaraTiddies** · 7 points · Oct 27, 2026

Voyage is great, been using v5.1 on both Argon and Gemma and it has been a blast. Looking forward to trying v6 later tonight. Thanks for your hard work on this and the discussion posts you make!

---

> **u/Kahvana** · 6 points

> Thank you for using my work! I can't wait to hear your findings!

**u/lofi_llm** · 7 points · Oct 27, 2026

Thank you for all of the work involved and for sharing it with us! I’ve found your prompting discussions to be super informative, thoughtful, and intriguing. I don’t typically use presets because I’ve always just used text completion with local models, but I’m totally looking forward to trying this one out and seeing how it goes. Thanks again!

(Also this image is just straight up cute and joyful)

---

> **u/Kahvana** · 3 points

> Thank you very much for enjoying my work!
> 
> I used to exclusively use text presets for a year or so until I started making the "Moonlight" preset to see what the fuzz is all about.
> 
> It's worth a try! If you don't want to lose out on sampler settings, you can use llama.cpp and configure them on llama.cpp's side.
> 
> If there are topics you like to see covered in upcoming discussion posts, I would love to hear them.

**u/NoInvestigator2390** · 6 points · Oct 27, 2026

Why he's just dying on this part

https://preview.redd.it/0g5qnuhcxxxh1.jpeg?width=1080&format=pjpg&auto=webp&s=ef3b168d853cf4f44eeb0f1e82a953154aeef24d

---

> **u/hkkh16196** · 3 points

> Im having the same and you can fix it by change the token size and length but not fixed it all the time becouse a lot of characters are not make me chat once! And i just said (Hi) becouse is censored and im using glm5.3 but when it worked, the chating are amazing!!! 

> > **u/Kahvana** · 1 points

> > >becouse a lot of characters are not make me chat once! And i just said (Hi) becouse is censored
> > 
> > Oh! I'm not sure if I understand the issue correctly, but I would love to fix the issue you're having.
> > 
> > Can you share with me the chat file, or try to replicate it inside a separate chat that you feel comfortable sending over in it's entirety? That would give me enough to diagnose the issue and try to fix it.

> **u/kasaraga** · 3 points

> Same here when using model Kimi K3 and The tracker doesn't show up when using Gemini 3.8 Flash either...
> 
> Even tried changing the context size, but its still the same
> 
> https://preview.redd.it/96zhcya72zxh1.jpeg?width=1080&format=pjpg&auto=webp&s=119d41b974791e257aed71b84cc59855e345f78d

> > **u/Kahvana** · 4 points

> > Sorry for the inconvenience!
> > 
> > Please see my comment here how to fix it:  
> > [https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/comment/19rplx9ocdl37/](https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/comment/19rplx9ocdl37/)
> > 
> > I've also added the "Context size and response length" to the main post.

> **u/Kahvana** · 3 points

> Sorry for the inconvenience!
> 
> Please see my comment here how to fix it:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/comment/19rplx9ocdl37/](https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/comment/19rplx9ocdl37/)
> 
> I've also added the "Context size and response length" to the main post.

**u/haneybaterchimkin** · 7 points · Oct 27, 2026

I’m using Nano and trying out the GLM 5.3 model, but somehow it always gets cut off during the thinking process after around 100 tokens-ish.

If I turn off the options, do I need to turn off the trackers too?

---

> **u/Kahvana** · 3 points

> Ah! The default is optimized for local models. Sorry for the inconvenience!
> 
> You want to change response length to 16384 and the context size to 131072,
> 
> https://preview.redd.it/h6mlsdxh9xxh1.png?width=300&format=png&auto=webp&s=5250255f84a7608c9e299f800dceef534f766cde
> 
> (Image shows the default values of the preset.)
> 
> Once you tweaked those two, it will work fine again.
> 
> \[edit\] I've also added the "Context size and response length" to the main post.

> > **u/Nailer087** · 2 points

> > Hi first of all love all your presets. Have changed how I use them. Please keep it up
> > 
> > I follow this but still getting that cut off around 120 tokens in. Context and response length set as you described 

> > > **u/Kahvana** · 1 points

> > > That is really interesting! Can you send me a screenshot of edit message? (So I can see the raw response)

**u/JohnMolorov** · 6 points · Oct 27, 2026

Just fyi there's a missing } in the first trim in "output location sheet".

I also suspect "their five senses in precognition" in "NPC perception" may be a typo.

And "player agency" says "recall gemma agency", which should probably be player agency.

I'm a big fan of your work, both because you're one of the few preset makers who prioritizes worlds rather than cards, and because you're one of the few who seems keenly targeted on local models.

If I might be so bold as to suggest a feature, now you're using variables you could have a variable for model name, that way people using it with models other than gemma could set the correct name. Would presumably get the benefits of naming the model directly without the downsides of making things model-specific.

---

> **u/Kahvana** · 3 points

> Appreciated! I'll release a patch for it tomorrow, it's 04:00 AM over here.
> 
> Interesting enough, calling the model Gemma on DeepSeek gave me better results than using DeepSeek as name on DeepSeek.
> 
> I suspect it has to do with assistant drift. Fay and Pyrxpia also see this happening with Phi and Sola by redefining the assistant's persona. While Voyage doesn't go as all-in on it as they do, it does have an effect.
> 
> Will look into adding the option!

> **u/Kahvana** · 3 points

> Okay I've updated the preset. While the rename feature will be for a major version, I've applied the fixes you suggested. Thanks for letting me know!

> **u/Kahvana** · 8 points

> It's thanks to Pyrxpia (used Sola Kindling's header as a base) and Erragon (he pushed me to make it look pretty with multiple trackers at the same time). Making it work on mobile was a sleepless night of debugging flexboxes...
> 
> Thank you very much! I hope you'll find the preset just as enjoyable in use.

> > **u/LeRobber** · 3 points

> > Mobile webdev is so so so painful at times.

> **u/Kahvana** · 2 points

> The good news is: you can configure Voyage v6 to be like Voyage v5.1 while still retaining the improved prompts and tweaking.
> 
> In the readme I've included the full configuration to mimic Voyage v5.1 inside Voyage v6. The regexes are fully optional and can all be disabled.
> 
> >I have some issues dealing with formatting issues like the html and rules always being shown, 
> 
> I've only ever used SillyTavern, and unlikely to move to a different frontend. But I'm willing to accommodate where I can! Can you send over screenshots and tips how I can fix these issues for you?

> **u/HungryAd7742** · 2 points

> It would be nice a Marinara Engine version, although I don't known how to do it.

**u/Fai_Z** · 5 points · Oct 27, 2026

dammit, after you mentioning Metro now i got the urge to playing it again.... especially since they just got new update. 

Great preset for local model though, i test it with Gemma 4 26B-A4B.

---

> **u/Kahvana** · 5 points

> What a mellow guitar song does to someone... Yeah, I feel you! I can hear the tunnels calling for me.
> 
> Thank you for using my work, hope you like this release as well!

**u/TM07P** · 4 points · Oct 27, 2026

Incredible preset once again! I'm liking it very much, and it works pretty well with Gemini 3.8 Flash! 

---

> **u/Kahvana** · 5 points

> Glad to hear it, and thank you very much as always for using my work!
> 
> If you don't mind, I wonder (since you helped me initially with the PbtA Ability Check rolling in Voyage v2): How would you write the ability check into this preset?
> 
> Since I noticed Gemma 4 is eager to output the rolled result in chat, I'm thinking of simply turning it into a tracker. That way the User can clearly see the rolled result.
> 
> Not sure how I would do the roll trigger condition though, "weird, substantially consequential, etc" has been too vague. Always rolling causes the model to doomloop in scenarios where it can't be applied cleanly.

> > **u/TM07P** · 5 points

> > Turning it into a tracker could work well, yeah. I think FF and the DnD Sim outputs the roll as a tracker too, doesn't it? It's pretty clean in there.
> > 
> > For the roll trigger condition, I mostly think of something like this (tried to write in the style of your preset but didn't test it exactly):  
> > 
> > 
> >     ## Rule: Ability Check 
> >     let the dice decide risky actions from {{user}}, and let everything else simply happen. 
> >     
> >     most turns have no check. when {{user}} acts, a **check** is made only if all of these are true: 
> >     1. {{user}} is acting right now, not asking, thinking or talking. 
> >     2. the outcome is uncertain, not trivial, not impossible and not settled by the roleplay. 
> >     3. failure would change the situation with a threat, a cost or a lost opportunity. 
> >     when any of these is false, or when no move fits cleanly, the check is **none** and the dice are ignored. 
> >     
> >     **none** looks like: 
> >     * walking around, opening an unlocked door, making tea 
> >     * small talk, questions, sharing feelings 
> >     * driving across town in normal traffic, writing a routine email 
> >     * something {{user}} is plainly good at, with nobody opposing 
> >     * repeating an action that was already resolved 
> >     * looking around, planning, resting 
> >     
> >     **check** looks like: 
> >     * sneaking out after curfew while a parent is still awake downstairs 
> >     * lying to a detective who already doubts the story 
> >     * convincing a hostile NPC who has a reason to refuse 
> >     * pulling an all-nighter to finish a project that is due by morning 
> >     * swerving on an icy road to avoid a crash 
> >     * hacking a locked terminal before security arrives * climbing a wet wall with enemies below
> > 
> > It's definitely too clunky, and I'm not sure it would even fix the problem for Gemma 4 since it uses a lot of examples, but maybe this approach would be better? Definitely can optimize it  
> >   
> > Also, maybe there is a good and popular semantic anchor to use? PbtA's Defy Danger could be worth exploring.

**u/PhysicalKnowledge** · 4 points · Oct 27, 2026

So, this is the first preset from you that I actually peeked into, and it made me chuckle when I reached "🌿Rule: affirmations".

Bro. I do the same thing (somewhat, kinda) to my personal preset:

> *[... my post history instructions ...]*
>
> Hey, {{model}}, remember this: mistakes are fine! Irrationality is fine! Just be wild and creative! As I, the player, welcomes anything, okay? Cool!
>
> Now it's your time to write!

Injected as a User message at depth-0 and the very-very last prompt. 

From my own personal testing with DeepSeek V4-Pro it doesn't tend to overthink that much with the prompt above. Allowing mistakes and irrationality cuts down the thinking process (the "Hmm, but wait.."), but still having some passable reasoning.

I'll be playing a bit with your preset, but I am already agreeing with some of the "🌿Rules" (especially at writing quality and npc) at first glance.

~~ill be yoinking some of your ideas, hope you dont mind lol~~

---

> **u/Kahvana** · 3 points

> >I do the same thing (somewhat, kinda) to my personal preset:
> 
> I like your prompt too! I've been affirmations prompts since Moonlight (my first preset).
> 
> >I'll be playing a bit with your preset,
> 
> Please let me know what you think of it, especially what I can improve!
> 
> >~~ill be yoinking some of your ideas, hope you dont mind lol~~
> 
> Please do! Knowledge is there to be shared, not to be hoarded.

> > **u/PhysicalKnowledge** · 2 points

> > Some immediate feedback: this is about the tracker.
> > 
> > You worded it like:
> > 
> > >...must match the XML literally  
> > >  
> > ><!-- tracker\_start -->
> > 
> > 
> > DeepSeek V4 Pro (I'm to stubborn to use other models, sry) gets stuck in a loop debating to include HTML comments or not, at just the tracker start / end headings. Although this doesn't happen often, but I know it got stuck here if its reasoning for 40s+.
> > 
> > Setting reasoning level to "Low" helps a lot, but not really. Rewording it, by removing the html comments, reduces this loop. Could be a deepseek only issue, as I wont know lol.
> > 
> > You'll notice this is my only issue with the preset right now. Since I actually like how it makes the characters speak and it handles the flow.
> > 
> > edit: I hate the reddit mobile app, cant remove the backslash in the underscore. >:|
> > 
> > https://preview.redd.it/p3iy6ue3j1yh1.png?width=1080&format=png&auto=webp&s=18c5670cb5674789b2214c129d2ba91337204191

> > > **u/Kahvana** · 2 points

> > > \> Setting reasoning level to "Low" helps a lot, but not really. Rewording it, by removing the html comments, reduces this loop. Could be a deepseek only issue, as I wont know lol.
> > > 
> > > I do have some DeepSeek v4 Pro credits left to debug this tonight! Can you send me chats / card to reproduce it, and what prompt helped for you to reduce it?
> > > 
> > > Interesting though!
> > > 
> > > I use tracker start/end so I can inject the stylesheet and close the trackers properly, I wrapped everything into XML comments so the trackers wouldn't show up if regexes are disabled.
> > > 
> > > It might be too complicated, my wording might be off too. I know Gemma 4 had no issues with it, even E2B seems to only fail once in 10 rerolls.
> > > 
> > > ...I suspect it might be the wording for injecting it. Try remove the "at the start of the turn" bit, there is another prompt which instructs when to inject it. It's fine if it injects tracker\_start only instead of a XML comment (I remove those with regex).

> > > > **u/PhysicalKnowledge** · 2 points

> > > > Honestly if my chats weren't degenerate, I'd share my chats to you, lol. I'll skip this part.
> > > > 
> > > > Rewording "the following XML literally" to "the following text literally" and removing the HTML comments helps it A LOT. It doesn't spend multiple paragraphs rationalizing on why the instruction said one thing, but sees the chat history differently.
> > > > 
> > > > DSV4Pro is a agentic, it somewhat expects the history to be the result of its instructions, so if the two doesn't match... it becomes suspicious and really think about it.
> > > > 
> > > > "Instruction says with comment... but my chat history shows no comments. Let me think. Hmm" (my interpretation of its reasoning)
> > > > 
> > > > Removing XML comments via regex does work, but it trips dsv4pro in the process.
> > > > 
> > > > But, if comments is absolutely necessary, output...
> > > > 
> > > >     <!-- tracker_start
> > > >     ...
> > > >     tracker_end -->
> > > > 
> > > > ...instead, and unwrap all of the trackers and not remove the comment tags via regex. Since I believe you do that to cut tokens.
> > > > 
> > > > I hope I explained it well enough, its 2am here and my english is running out lol
> > > > 

> > > > > **u/Kahvana** · 2 points

> > > > > >It doesn't spend multiple paragraphs rationalizing on why the instruction said one thing, but sees the chat history differently.
> > > > > 
> > > > > AH!
> > > > > 
> > > > > In regexes, disable these two, like so:
> > > > > 
> > > > > https://preview.redd.it/tp9ax3rjp1yh1.png?width=508&format=png&auto=webp&s=e59b4bc6638f82195f28ca7127c65fe5561c279d
> > > > > 
> > > > > Then export your chat into visual studio code, and quickly replace all occurances to use XML comments.
> > > > > 
> > > > > I'll think about how I'll improve this for the next major release!
> > > > > 
> > > > > The preset might need a structural overhaul for that... as always ahaha...

> > > > > > **u/PhysicalKnowledge** · 2 points

> > > > > > I'm so sorry for becoming the unexpected edge case 😭
> > > > > > 
> > > > > > But I believe its not that major? Currently it affects just the chat with xml comments removal, and your tracker HTMLs take into account on whether it exists or not:
> > > > > > 
> > > > > >     (?:<!--\s*)?
> > > > > >     (?:\s*--\s*>|\n|$)

> > > > > > > **u/Kahvana** · 2 points

> > > > > > > It's more that I'll need to find more robust ways to deal with it and take a look at how other presets creators try to make the same thing.
> > > > > > > 
> > > > > > > I've uploaded v6.0.2 for now! Should fix your issue, it did on my end. Do note that I explicitly instruct it now to output XML, and I no longer strip the XML tags out.

> > > > > > > > **u/PhysicalKnowledge** · 2 points

> > > > > > > > From my similar tests, it does resolve it. Thanks for the update!
> > > > > > > > 
> > > > > > > > I've been also peeking around presets, your post that lists them all helps a ton.
> > > > > > > > 
> > > > > > > > I hate that I need to update my own preset, but I love that I have so much reference now. Thanks for that, again!
> > > > > > > > 
> > > > > > > > 

**u/Erragon12** · 4 points · Oct 27, 2026

Mom, i am famous!!! 🤣but in all seriousness it was a pleasure working with you on improving this version, and i can see that the improvement in writing wasn't just a placebo effect from my side. It had by far the most checkpoints compared to previous versions and it shows!. Also really appreciate, that you linked my comment with the template for character cards. 

 At the same time i hope Voyage, Sola, Deus Ex Machina and other presets will keep on gaining popularity and have more contributors come forward with ideas and feedback. Seriously, if someone out there is reading it and lurks like i did for most of the time before, then don't be afraid to come out and speak your mind, OP is one of the nicest people you will find on the sub.

PS. sorry if i was coming on too strong at times, the perfectionist inside sometimes gets the better of me 😅.



---

> **u/Kahvana** · 3 points

> >PS. sorry if i was coming on too strong at times, the perfectionist inside sometimes gets the better of me 😅.
> 
> Please keep that perfectionism, I genuinely appriciate it! It pushed the preset to where it should be.

**u/Jazzy-Drummer** · 3 points · Oct 27, 2026

Great stuff - I was trying some of your experimental versions, and it's a big improvement over 5.1 in my opinion.

---

> **u/Kahvana** · 2 points

> I didn't think people would notice, thank you for trying them!  
> Hopefully the final release is just as good for you.

**u/KarmaRBLXVN** · 3 points · Oct 27, 2026

Always love to read your botmaking techniques, Dutchman. But I think this part of the README is duplicated.

https://preview.redd.it/tpp8tq4f1yxh1.png?width=474&format=png&auto=webp&s=08204d144027948fc1b2c0cd8a6394a777b8c082



---

> **u/Kahvana** · 3 points

> Ahhhh yup! Thank you for letting me know! Will be patched in a bit. I got a bit lost with how big the preset has become.

> **u/Kahvana** · 3 points

> I've updated the preset and fixed the issue. Thanks for letting me know!

**u/Babs2Britches** · 3 points · Oct 27, 2026

I don't know why but it's making GLM 5.2 overdraft 😭 I think I might be cooked

---

> **u/Kahvana** · 3 points

> Sorry for the inconvenience!
> 
> Please see my comment here how to fix it:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/comment/19rplx9ocdl37/](https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/comment/19rplx9ocdl37/)
> 
> I've also added the "Context size and response length" to the main post.

> > **u/Babs2Britches** · 3 points

> > Ok that *kinda* helped, thank you, but now I'm dealing with an even weirder problem.
> > 
> > https://preview.redd.it/epo3jqgcd0yh1.jpeg?width=1080&format=pjpg&auto=webp&s=3b7c1e250f66ac4efa0014fa737b36fed89e8adb

> > > **u/Kahvana** · 3 points

> > > Okay, that's really interesting!
> > > 
> > > I have a rough an idea of what happened there:
> > > 
> > > Basically the tracker outputs a few fields, and it MUST match those field for it to work correctly. If this is inside an existing chat where it already went wrong, GLM 5 might be mimicking the faulty structure.
> > > 
> > > Three options:
> > > 
> > > 1. Remove the previous trackers in it's entirety
> > > 2. Fix the trackers by including the right fields and removing the wrong ones
> > > 3. Start a new chat
> > > 
> > > I've uploaded Examples to huggingface that you can download so you can see what the correct versions should look like:  
> > > [https://huggingface.co/nohurry/sillytavern/tree/main/Examples](https://huggingface.co/nohurry/sillytavern/tree/main/Examples)
> > > 
> > > To find the correct fields, the prompts from the image are responsible for it. The `<!-- XML comment ->` parts get stripped out by the regex later.
> > > 
> > > https://preview.redd.it/o864vvk1e0yh1.png?width=456&format=png&auto=webp&s=e8d0b9d535b3739c8ab7059475940cfbc7b18a16
> > > 
> > > If you send me over the chat, I am willing to fix it up for you as an apology for the trouble!

> > > > **u/Babs2Britches** · 1 points

> > > > 👍🏾 Alright. Can I dm you the chat? 

> > > > > **u/Kahvana** · 1 points

> > > > > Sent you a DM, hope it works fine!

**u/Suikeina** · 3 points · Oct 27, 2026

Great work, as always Kahvana. Thanks for your continued work on this excellent and smol friendly preset!

---

> **u/Kahvana** · 3 points

> Thank you for your ongoing support!

**u/Pure-Elephant-6546** · 3 points · Oct 27, 2026

Does Voyage have trackers now? I saw that the old versions didn’t have them. Is that true?

---

> **u/Kahvana** · 2 points

> The old versions had them for created NPCs and locations, just not visible as I wrapped inside XML comments.
> 
> But yes, it has more detailed trackers now!

**u/BewilderedBrocket** · 3 points · Oct 27, 2026

thank you so much for sharing! i really love your discussion posts and even though i'm not much for TTRPG myself i think the dynamic news addition is such a fun concept. it feels like it could actually help combat the issue i've faced with opus 5.5 where it decides A Thing and then fixates on it over several replies (it loves making it rain and then talking about all the effects of the rain - but maybe if it's occupied with the dynamic news it'll fixate on DIFFERENT things). i'll have to try it out!

---

> **u/Kahvana** · 2 points

> Thank you for enjoying my work!
> 
> Ha! That is really interesting. In case the default prompt isn't strong enough for you, you can change in "Rule: reply structure":
> 
> https://preview.redd.it/a2r9sqvetzxh1.png?width=806&format=png&auto=webp&s=f6efd25af13d91abc251cfa7a9ff8fb5d9195821
> 
> To `one news sheet` (remove the `zero to` bit)
> 
> This way it will constantly generate news each scene.

**u/Head-Quit-369** · 3 points · Oct 27, 2026

Thank you very much for this preset! I don't usually RP in such way but decided to give it a try. Testing, and I already like it! 🐈 

---

> **u/Kahvana** · 3 points

> Thank you for trying my work!
> 
> If you don't mind me asking, how do you usually RP? What can I add/change to accomodate your style?

> > **u/Head-Quit-369** · 3 points

> > hello! oh,I was mostly chatting using a more roleplay-character focused approach — I have more than a thousand character cards and only a few "scenarios", though thinking about creating more (maybe I even do for testing characters with preset in a more fitting way, I already have some cards with a lorebook containing characters within setting). Sometimes it's nice to use rather "narrator", though! 
> > 
> > So, great job, decided to use the preset with one of few of scenarios card I created. I like that there is NPC tracking stuff. I mean sociology, psychology and etc — interesting and quite inspiring for tweaking my own prompt! I like how neat the preset already is. (\^-\^)v 
> > 
> > Also the image of the post captured my attention and thank you for leaving the guide. 
> > 
> > You seem like a very nice person, I wish you a lot of inspiration and the best!

**u/evildark_08** · 3 points · Oct 28, 2026

Lol i was having fun testing voyage v5.. I started yesterday using it with gemma 31b

And now we are on v6. Thank you! I'll play with this! I was wanting to have some trackers to have at least hp so I will experiment with that. I am a bit new yet xD

---

**u/Top-Desk-3191** · 3 points · Oct 29, 2026

Hopefully my account is now old enough to ask this now...  
I just had a question about the trackers. I've been using Voyage 4 with the tracker from writers block appended to it, and it has been working quite well! But the thing with that specific tracker is that it is at the bottom of the message, instead of at the top of it. This personally serves me really well, as I can see where the message is going and if I don't like it, I can stop and swipe to a new one without the 20 seconds it would take to generate a tracker.

So I'm just wondering: Does it make a difference if the tracker is at the end of the message ,or at the start of it?

---

> **u/Kahvana** · 2 points

> Yes!
> 
> If the tracker is at the top, it will stir the narrative of that message. If it's at the bottom, it will stir the character's next message.
> 
> The reason I put mine at the top is that I wanted to have the model write well even with thinking off. By putting it at the top, the model has more time to reason internally how to write the narrative, and is guided by the trackers it generates.

> > **u/Top-Desk-3191** · 1 points

> > Alright, that's good to know. Thanks for the response!

**u/Attempt7er** · 2 points · Oct 29, 2026

regex is kinda weird for mobile on sillytavern, when I open the rumors drop-down I can't close it back, I'll send a photo since I suck at explaining. What's probably happening is that once the inner scrollbar reaches the top, it doesn't transfer over to the outer scrollbar, making it stuck

https://preview.redd.it/fny86oum8gyh1.png?width=1003&format=png&auto=webp&s=32a018d777883311512e7a0f66864958c1fb2d6e



---

> **u/Attempt7er** · 2 points

> nvm it isn't actually stuck but it's a bit annoying to have to drag in-between the two scrollbars. Would be a tiny bit more ergonomic if once the inner scrollbar reaches the top it scrolls up for the outer one 

**u/JohnMolorov** · 2 points · Nov 1, 2026

Something I've noticed on v6 is that often multiple things the player should respond to happen in the same scene. This is most jarring with dialogue, where a character will ask a question then another character will say something unrelated ending with a different question. It also has a high propensity to have characters that aren't in a scene speak to the player, using phone/radio in modern settings or magic in fantasy ones. I'd guess these are resulting from the news system. I've observed it using multiple models.

---

> **u/Kahvana** · 2 points

> Yeah looks like the news system needs some refinement.
> 
> For devices: I listed this explicitly, can be removed from “Rule: a-life news system.”
> 
> NPCs saying unrelated things is partially by design.
> 
> You can disable the news tracker, and the news system (“Rule: a-life news system”) in case it is too much.
> 
> Thanks for the feedback! Will look into it.
> 
> If you can, please send me the chatlogs (with thinking traces) for reference, it does help me with debugging!

**u/Deeblock** · 2 points · Nov 2, 2026

Hi! Really liking the prose produced by this preset, thank you! However, is all the prose supposed to be within the orange box? Is it possible to have the generated prose outside the orange box dropdown and only the scene details, new location, new npcs tracker etc. inside the dropdown? A bit annoying to have to click the dropdown everytime to see the prose.

---

> **u/Kahvana** · 1 points

> Ai, it looks like the end tracker is not emitted for you! I wonder why that is. Wanna DM? I don't mind helping fixing your chat and debug what is going wrong :)

**u/Erragon12** · 2 points · Nov 9, 2026

Since i used the latest version for quite some time now, i think i can share my impressions. The quality of writing definitely went up compared to 5.1, but there are also issues. that i simply can't get over...the first issue for example is with the trackers. Something about how they work make the model output the message in the header itself sometimes. I would say modularity took a hit in a way because of this, since once you turn off let's say colored dialogues it just ends up wasting time on writing them anyway in NPC tracker, the only alternative is turning the trackers off completely, which kinda sucks. It's too hardwired in my opinion. 

Colored dialogues itself are far from perfect in my experience, the idea itself is great, but it's inconsistent. The narration stays on the default ST color, and with multiple characters in a scene it can straight up break and not color some parts of the dialogues, lol.

I also want to ask about the 2nd person PoV switch, why make it "{{ .setting\_pov\_3rd = 0 }}" instead of "{{ .setting\_pov\_2nd = 1 }}" like the rest of them? it just doesn't make sense to me.

---

> **u/Kahvana** · 3 points

> >make the model output the message in the header itself sometimes
> 
> In your case, it's likely brain damage from a low quant Gemma 4 26B-A4B (Q3).
> 
> However, I am looking into making it more robuust! My plan is to change:
> 
>     <!--
>     **header**:
>     * ...
>     -->
> 
> To:
> 
>     <npc>
>     * ...
>     </npc>
> 
> It costs about the same amount of tokens, but it's easier to parse and clearer for the model how to output it.
> 
> I also want to split up the instructions into "blocks"
> 
>     <trackers>
>     * zero to many ...
>     </trackers>
>     
>     <narration>
>     story goes here.
>     </narration>
> 
> That way I can define it clearer to the model how to generate the output.
> 
> >I would say modularity took a hit in a way because of this,
> 
> Not sure how I want to deal with this. XML makes it easier to parse, but also costs a ton of tokens which I'm not willing to pay for it. Smaller, more specific trackers maybe? Open for suggestions!
> 
> >Colored dialogues
> 
> I couldn't get it to work well, I think I'll simply remove it next release.
> 
> >why make it \[...\]
> 
> Originally I supported 3 narration types in my unreleased prototype, but stripped it in the end.

> > **u/Erragon12** · 2 points

> > I think people should just use an extension for the dialogues, as for the trackers...yup, seems like coming up with lighter ones might be the way to go. I noticed that with no trackers it thinks way quicker like 5.1 did.

> **u/Erragon12** · 2 points

> Oh, and i almost forgot...you changed PEGI to ESRB in the first switch, but in the "adult content" one it's still PEGI, it's not changing a thing for Gemma users, but might be good to change it for the big models?

> > **u/Kahvana** · 2 points

> > Recently I learned that PEGI has legal consequences in some countries (e,g, UK), so models could behave far more cauciously with that enabled. ESRB doesn't have that.

> > > **u/Erragon12** · 2 points

> > > That's why i asked about that being left in the second switch, it basically clashes with ESRB in the "adult consent"

> > > > **u/Kahvana** · 2 points

> > > > Ahhh I forgot to replace that one then, good catch!

> > > > > **u/Erragon12** · 0 points

> > > > > And what about that 2nd person switch? it's like...you tell it to disable third person, which is a default, but don't really tell it to use the other one. It's kinda like turning off shaders in a game and expecting something else to pop up in their place, but the game don't know what it should render instead 😂.

**u/frenshaped** · 2 points · Nov 26, 2026

I'm a bit of a weirdo in that I modified (read: butchered) the previous v5 to work for lazily guided cowriting in 3rd person limited which is not at all what the preset is designed for.

Still, I particularly enjoyed the different systems, how rules are laid out, the simple CoT, and how it introduced NPCs and locations. My only annoyance (likely from my own configuration) was when I had a side NPC orbiting my main characters. Used Sola recently and it was nice to see servant NPCs actually leave food behind and return to work/the kitchen without needing to stick around and intrude on their superiors' breakfast, lol. Little too token heavy for me though, and I'd rather strip out all Sola's personality and be boring.

Anyway, your work on these presets is awesome. I haven't tested v6 yet because it'd be a pain in the butt to butcher it again, and then it wouldn't really be testing it at all. The rule on professional language is very funny knowing GLM's quirks. The name use based on social context is great; my characters are typically Chinese in Chinese settings and it takes a lot of extra prompting to get it to remember dynamic address, honorifics, birth/courtesy names, etc. in English. For name gen, I tell it to gen names in Hanzi first while referencing classical poetry to theoretically shift token weights and reduce the amount of plain "Chen" I see.

Minor things: Not sure if it was intentional to describe locations as having independent lives, goals, and needs while acting out of self interest, or that they're capable of being promoted, but that could be me not understanding the systems. 

In A-life relations, ranges → range; depending through → depending on.

NPC perception is a little awkwardly worded; is it meant to be "using the news read from others" / "using the rumors heard from others"? Or perceive *by* reading news and hearing rumors?

I'll likely steal your writing quality rules among other things and pile them onto my own mess of a preset. Sorry for the ramble—keep up the great work! It's useful for even people like me who do non-traditional "RP." :)

---

> **u/Kahvana** · 2 points

> Thank you so much for the long writeup!
> 
> Yes, it was intentional. I usually roleplay in the S.T.A.L.K.E.R. universe, where "The Zone" (the location where the story takes place) is describes as being it's own living and breathing entity. That's what inspired me to write the rules the same way, to make the model think of locations in that sense.
> 
> Thanks for the spelling correction too!
> 
> For Voyage v7, what would you like to see (added/changed/removed)?

> > **u/frenshaped** · 2 points

> > Sounds like I need to read up on the S.T.A.L.K.E.R. universe, then. :) Knowing that, it's pretty funny to throw your presets at some ancient China xianxia power fantasy goobers. Though there *is* some faction, hierarchy, and power struggles there, just in an Eastern flavor with more Chens.
> > 
> > I'm not sure if I can make any valuable recommendations or changes since we have different approaches to RP. I guess if you ever want to dip your toes in Writer's Block style presets someday, there'll be an audience for it!
> > 
> > Oh wait, I know: add a pregnancy tracker. It's absolutely mandatory. (/j)

> > > **u/Kahvana** · 2 points

> > > >like I need to read up on the S.T.A.L.K.E.R. universe
> > > 
> > > I'd recommend playing the video games instead of the published books, as all of those are more akin to fanfic. The original triology does run on potato PCs, and S.T.A.L.K.E.R. Anomaly is a free mod based on those games, but even more impressive.
> > > 
> > > >Ancient China xianxia power fantasy goobers
> > > 
> > > If you have a card and lorebooks for it, please share on [https://illarin.com](https://illarin.com) ! I would love to run tests on such a card, even if it would confuse the crap out of me.
> > > 
> > > I used to read the translated light novel "Divine Doctor: Daughter of the First Wife" (神医嫡女), was fun! Hard to keep track of who's who, but Da Heng's attitude and the schemes within schemes inside the story prepared me well for the interactions I had in the Chinese community of SPTarkov.
> > > 
> > > >add a pregnancy tracker. It's absolutely mandatory.
> > > 
> > > HA! You had me rollin' there!
> > > 
> > > >\[edit\]
> > > 
> > > Actually, makes me wonder, what is the Chinese community for SillyTavern like? What could I do to accomodate the players over there? (Provide translated documentation? What about distribution?)
> > > 
> > > While I was still the project lead on SPTarkov, the Chinese playerbase took care of that on their own, but got invited by them to hold an account and write English blogposts there which in turn got translated by a human translator.
> > > 
> > > I genuinely enjoyed the interaction there (on [sns.oddba.cn](https://sns.oddba.cn) ), players felt very appriciative of that I took the effort to comminucate, and also protected their interest despite the negative connotations Chinese players had initially within the English community. That changed around to "they make cooler mods than we do" under my leadership.
> > > 
> > > Using QQ while not understanding Chinese was a wild experience!

> > > > **u/frenshaped** · 2 points

> > > > Unfortunately no cards or lorebooks! I write simple character sheets for whatever characters I'm feeling at the time, brainstorm some plots with the LLM, and away I go. The bigger models don't need a lorebook to understand xianxia, so I only keep one for summarization and extra character/location sheets. AI has gotten me addicted to reading again like an absolute nerd; I really gotta start playing video games again, *cough*.
> > > > 
> > > > Since you mentioned web novels, I used to find fun in trying to prompt a Chinese webnovel writing style. It's even more authentic if you get it to reply in Chinese and either edit in the Google translation (as typical bad online translations do) or let it keep cooking. Maybe I should try something like that for a long-term chat and see how long it takes to drive myself crazy.
> > > > 
> > > > Missed your edit because I took a while to write this comment, oops. I'm not Chinese so I'm unfamiliar with their community, but I'd love to see more overlap someday!

**u/[deleted]** · 2 points · Oct 27, 2026

Congratulations! We need high-quality presets like these, not whatever coomer slop that passes off as great.

---

> **u/Kahvana** · 2 points

> Thank you!

**u/Jack92783** · 1 points · Oct 27, 2026

Using Gemma4 31B finetunes, I think it might be useful to add a toggle for response length. I find I need to add an author's note requesting about 900 token response length after the backgrounds stuff to hit a response in the 500ish token length I typically look for.

I also find myself growing tired of the strict player agency rules, especially when it comes to dialogue. A rule saying "If {{user}}'s turn contains only action, model can add 1-2 lines of dialogue for {{user}}" might be appreciated. Typically, the models will extrapolate and add some action for my user if I just include dialogue in my response, which I'm fine with, but they're very careful not to put words in my mouth. I think the experience might be richer if it worked the other way too.

---

> **u/Kahvana** · 3 points

> For those points, I think the upcoming Deus Ex Machina v3 will fit wonderfully for those requirements.

> **u/AutoModerator** · 1 points

> This post was automatically removed by the auto-moderator, see your messages for details.
> 
> *I am a bot, and this action was performed automatically. Please [contact the moderators of this subreddit](/message/compose/?to=/r/SillyTavernAI) if you have any questions or concerns.*

**u/Devrous_** · 1 points · Nov 3, 2026

Hey so I have a question. I don't use silly tavern myself, mostly cause I do all of my roleplaying on my phone. Is it possible to use your prompt on something like Saucepan ai? 

---

**u/Admirable-Hurry9439** · 1 points · Nov 8, 2026

Can this preset handle first-person perspective—where the {{char}} refers to themselves as "I"?

---

**u/Global-Difference512** · 0 points · Oct 27, 2026

I get no responses whatsoever using this preset outside of the orange box that I assume is the thinking. Tried all models

---

> **u/Kahvana** · 1 points

> You haven’t changed the context size and response length!
> 
> Give the post another read! I mention what you need to configure.

> > **u/Global-Difference512** · -1 points

> > Nope I def set those right 👍
> > 
> > 
> > Context 131072
> > 
> >  Max length 16384

> > > **u/Kahvana** · 2 points

> > > Huh! Then that’s a new case.
> > > 
> > > Please send me over an exported chat where it happens with the full reasoning block included, would love to see what causes it.
> > > 
> > > The model doesn’t matter, as long as it has thinking enabled.

> > > > **u/Global-Difference512** · -1 points

> > > > Can't seem to msg you on reddit...

> > > > > **u/Kahvana** · 2 points

> > > > > Ah, that might be my privacy settings. Invite sent!

> > > > > > **u/Global-Difference512** · -1 points

> > > > > > Yeah...I still can't send anything 

> > > > > > > **u/Kahvana** · 2 points

> > > > > > > I'm very sorry, thank you for trying so much though, I appreciate it!
> > > > > > > 
> > > > > > > Okay, I've made a version where I know the defaults are right:  
> > > > > > > [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Universal-v6.0.2.json](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Universal-v6.0.2.json)
> > > > > > > 
> > > > > > > What I need you to check is edit message:
> > > > > > > 
> > > > > > > https://preview.redd.it/z91nk5web3yh1.png?width=648&format=png&auto=webp&s=1497708fc529ac1b3f38788bf4e9dd5f5dc71da9
> > > > > > > 
> > > > > > > If you only see that, then your response got cut off. Maybe the preset did not apply your changes correctly earlier.
> > > > > > > 
> > > > > > > Simply remove any place where the tracker failed to generate by editing your messages, then regenerate (NOT swipe, regenerate!) the message.
> > > > > > > 
> > > > > > > Once again, sorry for the inconvenience, thank you for trying!

> > > > > > > > **u/DajMiChwile** · 2 points

> > > > > > > > I had the same problem, then downloaded the preset you sent here and it worked.

> > > > > > > > > **u/Kahvana** · 1 points

> > > > > > > > > I'm glad it worked for you!
> > > > > > > > > 
> > > > > > > > > 

> > > > > > > > **u/Global-Difference512** · 0 points

> > > > > > > > Sorry but I've moved on to a different preset in the meantime and cba doing all that

> > > > > > > > > **u/Kahvana** · 1 points

> > > > > > > > > Appreciate the honesty

> **u/Global-Difference512** · -5 points

> In fact it bricked my chat file when i restarted...lol is this a virus
> 
> 
> Hahahah what the fuck, this preset has to be a virus, any chat I send a message in, it does nothing except the orange box and like 4 lines of thinking and if I close and try to reopen it, chat file is bricked every single time 🤣

> > **u/Kahvana** · 3 points

> > Dude, what?
> > 
> > Set the right response length and context size.
