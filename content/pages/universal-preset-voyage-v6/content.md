>"After the adventure in the umbrella boat, Coco (red) and Beegu (yellow) arrived home. By chance they met Phi and Sola, who were nearby to view the lantern festival. Coco knew a good place for the viewing, and Beegu was eager to share the joy."

\[EDIT\] Deus Ex Machina v3 released! Problem is, reddits filters are acting up and likely shadowbanned, unable to make the post. Please check her work instead of mine! ([link](https://www.reddit.com/user/lsennn/comments/1xivjri/comment/19ruitb0mptc4)).

Hello everyone,

After two weeks of research ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/)), learning the shortcomings of Voyage v5.1 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x5h8xt/universal_preset_voyage_v51/)), reading through both Deus Ex Machina v3 beta and Sola v3 Kindling, I realized there was a lot I could improve.

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

## What is Voyage?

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

## What changed?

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

## Options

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

## Context use

For some rough numbers;

* The bare minimum is \~1300 tokens
* Mimicking Voyage v5.1 is \~1800 tokens
* The default is \~2800 tokens

While the default is high for my taste, even Gemma 4 E4B can handle it well due to how the preset is written.

## Context size and response length

For local models and DeepSeek (what I personally use and test with):

* Context size: 32768
* Response length: 4096

For cloud models (e.g. GLM 5.2), change them to:

* Context size: 131072
* Response length: 16384

For old and small models (e.g. Gemma 4 E2B, Mistral Nemo), change it to:

* Context size: 16384
* Response length: 2048

## Questions?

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

## Changelog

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

## Afterword

In all honesty, after Voyage v5.1 I got a bit burned out after I have been making 7 presets and doing all the prompt research in a short 1/2 year.

While each was better than the last, I personally felt I had hit a wall. I started caring about upvotes more than the actual work, feeling like I did something wrong because I could never get close to the numbers Voyage v3 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/)) had.

Helping Fay ( u/lsennn ) with the upcoming Deus Ex Machina release and Pyrxpia ( u/Pyrxpia ) with the upcoming Sola release was what gave me back my motivation. I learned a whole lot from their work (Both are seriously amazing! Please check out their work!) and I hope they did of mine. Seriously both, thank you.

This release I dedicate to them, which is why they are included in the cover art.

u/Erragon12 has been kind enough to help me test experimental builds of my release, and gave me the feedback I needed, even if I didn't always want to hear it. Thank you!

At last, I can't remember how often I looped "Metro 2033 - Guitar Song 2" ([link](https://www.youtube.com/watch?v=-_QAohVU4VQ)), but it's worth a listen. Kept me sane during endless hours of late-night debugging. It's a very gentle tune.

## Thank you!

No, seriously.

Without all the feedback and the warm words I've gotten the past weeks, I wouldn't be here today.

Thank you for using my work, and I hope you'll enjoy this release (too).

---
