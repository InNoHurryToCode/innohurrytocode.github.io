# Small vs large presets

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 107 upvotes · **Date:** December 2, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1yb0v3c/small_vs_large_presets/

---

Hey everyone,

As part of developing Voyage v7, I've been reading other people's presets and talking to them in order to see if I've been missing cool ideas or features. One thing that stood out was the frequent debate on preset sizes.

I've personally called presets over \~5-6K in size "slop" before in the past, but recently I've been wondering: is it really? Or maybe I've missed something?

While I know the topic has been argued about a bit here before, I think it might be a good time to revisit it.

# Background info

For those new to sillytavern, presets are instructions to the model that help with shaping your roleplay or adventures. We measure these in tokens, or word "chunks". The problem is, the model's context (how much of these tokens it can remember of the conversation) is limited. Presets eat up a part of that limit, like lorebooks, character cards and of course the chat history.

So the bigger the preset, the less capacity you might have for roleplaying.

**KV cache accuracy**

While modern cloud models support up to 256K or larger context, in pratice the point where they remain accurate (recalling without hallucionations) is far below that point, generally 1/4th to 1/2th of the max size, so in the 64K-128K range. Since most cache from providers is compressed (quantinized, e.g. not in BF16 or F16 format), the point is even lower (32K-64K range).

Let's say we have a context of 64K. If a preset is 15K, then that means we have 49K left for lorebooks, character card, and the chat history.

For local LLMs, this issue is exacerbated because we're limited by VRAM capacity of our devices, and the models themselves being weaker overall.

**Section importance**

In cache, the position of where something is, is quite important.

From my own testing, roughly the first 1/8th and the last 1/8th of the whole cache has the most influence. So if your cache is 64K tokens in size, the first 8K and the last 8K are the most important.

Ideally, presets fit within the first section. In this case, the first 8k tokens.

# Prompting style and influence

One that has been praticed for a while is to replace longer explantatory sentences with their direct clinical term. However, this isn't a silver bullet; clinical terms make a model comminucate colder (bored, disengaged) which in general is what we DON'T want, as it curbs the model's creativity and pulls it firmly to act more like an assistant.

In the last month we've seen a host of new techniques that one can use to reduce the size of their presets while avoiding that specific pitfall; FrankenWIRE, TeleWire TRP-AO, Voyage MD, etc. Each of them makes tradeoffs in order to make it work for their specific goal, and doesn't work for all situations or all presets.

# Assistant drift

One way to improve the roleplay capabilities of a model is by "drifting" it away from being the assistant personality, so it draws from corrolations not normally referenced. A way to do this is by assigning a new personality to the model directly.

This sounds easier than it actually is! Since the model's personality is deeply trained in, you have to prompt it in specific ways to carefully tie the new identity to the model, and to overwhelm it's internal reasoning so much that it has no other way than to think in those terms. For both those things, you need a preset of a sufficiently large size to pull it off.

The benefit of those techniques is that it directly fights refusals, as refusals are tied to the Assistant personality of a model (when local) or partially (model personality + auxiliary censor model, e.g. gpt-oss-safeguard).

* Celia does this by effectively nuking the internal workspace with kaemojis (๑ > ᴗ < ๑) and word verbiage.
* Sola on the other hand does this a lot more sophicated, by having the system prompt itself reflect the personality in every single place, including how the rules are written.
* DEUS EX MACHINA completely overrides how the model is supposed to think, and adding a new identity on top to latch onto.
* Nightfall does it partially at \~1800 tokens by reframing the system prompt itself as a story. While it does make the model far more creative by eliminating the Assistant personality, it is too small in size to prevent refusals.

# Comparisons

I've seen in comment sections where Sola and DEM have been called "Slop" due to it's size, so I decided to check it out. I also checked out a few others for comparison.

**Sola**

To get a better understanding of how the preset developed, I tested Flame v3, Flame v4, Flame v5 (\~22K tokens) and Sola Kindling v3 (\~6K tokens).

Between Sola v3 and Sola v4, it was clear that large presets do benefit from changing writing styles to improve prompt clarity to the model. Sola v4 adopted Voyage MD partially in order to reduce token size and reduce the attention span required for models to parse it. The result is that Sola v4 actually works on Gemma 4 31B IT QAT, and works much better on bigger models too.

In Sola's particular case, FrankenWIRE and and TeleWire TRP-AO would have been a worse tradeoff. FrankenWIRE removes natural prose (e.g. commas) which Sola relies on, and TeleWire TRP-AO is mechanical. They are however well suited for their own use case.

In Sola v5, this was clearly visible that it worked out well. Despite Sola Flame v5 being 22K tokens in context, Gemma 4 31B IT QAT had no issues running it. Since Sola v5 alters Gemma 4's reasoning in a way that improves fact recalling over standard thinking, I was able to extend Gemma 4 to 48K BF16 and still have a good experience.

Sola Kindling v3 and Sola v5 shows a difference in performance. Sola Kindling v3 ran really well on Gemma 4 IT QAT in the smaller 32K BF16 context context, but Sola v5 (out-of-the-box) did even better. On DeepSeek v4 Vision Exp was the same story.

In case of Sola, the extra weight and features are needed in order to make the model embody a new personality and to reduce refusals overall. Replacing terms with their clinical variant makes Sola talk differently, and not in a good way.

Attempts to reduce the token count also increases refusals more or makes the model drift back towards the assistant persona. For example with Sola Kindling v3, Gemma fall partially back to assistant speak after issueing OOC commands, but this didn't happen for Sola Flame v5.

**DEUS EX MACHINA**

While I've sadly had not enough time yet to play around with DEM v4 (but I know v4 does perform really well on Gemma 4 31B IT QAT!), I did play a fair bit with DEM v3 in an attempt to understand the scene plan feature included. DEM v3 is about 8K tokens.

On Gemma 4 31B, DEM v3 performed quite well too with most features turned off. While the prose was not optimized for Gemma 4, it did an effective job at reducing refusals and to pull the story into some really interesting directions.

It sadly broke down roughly after \~20-24K tokens in context as Gemma 4 31B just became too overwhelmed. On DeepSeek v4 Flash Vision Exp, this was a different story. The preset performed as intended and wrote really well. I expected this result, Gemma 4 31B’s inner workspace is too small.

In an attempt to see if I could improve DEM v3's performance, I converted most of it over to Voyage MD. It was genuinely a hard conversion as DEM v3 does some tricks to pull attention to particular sections of the system prompt, which Voyage MD wasn't designed for. After conversion, both Gemma 4 31B IT QAT and DeepSeek v4 Flash Vision Exp performed better on all accounts. Gemma 4 especially improved a lot as it remained consistent for the full 32K context.

Overall I found DEM v3's way of progressing the story really interesting, and will look into v4 for sure to see if there is anything I can use for Voyage v7. The scene plan is really underrated.

**Eval-v1**

This is a preset I created a while ago as an experiment to see how far I could push Gemma 4 31B, and sits around 10K tokens. I included the findings in the post for it, but this time I've also tried it on DeepSeek v4 Flash Vision Exp.

Here it performed much better, following the instructions cleanly despite generating long reasoning traces, compared to Gemma 4 31B which lost it’s creativity due to how the instructions were framed (as a benchmark).

**Voyage v6**

During the development of that preset (2.8K enabled, 1.3K minimum), I experimented with different preset prompt sizes to see what would yield the best results. In general, larger and more thorough explanations help, as long as the instructions themselves are clear, direct and split into many smaller rules.

What I noticed when doing J-Lens analysis on my prompts, is that rules that were logical to me, weren’t always logical to the model. Sometimes swapping a single word as innocent as “character” to “npc” changed almost all corrolations it makes.

Writing smaller presets like Voyage is really hard because you are very limited in fault tolerance because of the above. Larger presets have more words to potentialy correct possible undesired behaviours. In presets the size of Voyage, every word counts.

# Does preset size matter?

**TL;DR: No\***

I think what matters most in the end is how the instructions are written, instead of the size itself.

There are hard limits on how much of your cache you'd want to allocate for a preset to leave enough context for the rest, but if you can afford to run it, there is no reason to keep the preset small for cloud models.

On local, the size matters more because there is simply a lot less "accurate" context available. Here the smaller presets remain a good choice, but beyond the size of the preset itself leaving you potentially with too little space for the rest, it doesn't make a 10k-30k preset perform worse on local models.

What matters most is writing the instructions in a way the model can easily understand, generalize and apply. I've talked extensively about it the few previous prompt discussion posts, so I encourage you to read those.

# That's it for now!

Thank you for reading my ramble, and I hope it was insightful to you!

---

## Comments (20 fetched)

---

**u/Difficult-Macaron636** · 18 points · Dec 2, 2026

I wrote a preset for myself, and I haven't used any of the presets in here (not that I didn't want to, I just looked at them, and found them too much for my ADHD)

What I wanted was the old-Cai kind of personality where I could argue and laugh with the roleplayer persona behind the story. So I wrote it like this: "you are a roleplayer, you are this and that", and I wrote it in my own plain language, haven't even looked up any jargon terms that would make it concise.

It's around 2k tokens, and I love how it works for me.

E.g., I wrote in my preset "NO smells allowed!! or I will make you feel the smell of my grandma's armpit istg."

And the model generated this completely randomly:

https://preview.redd.it/y4in96svr65i1.png?width=1320&format=png&auto=webp&s=439036682369206c8ef2681e932d4a226cba7bb4

I quite enjoy the way it sounds, and many models adopt this style.

Argon becomes quite argumentative when I call it out, it calls me out right back or just tells me to write the RP already before it falls asleep at the keyboard. Mimo and GLM completely abandon assistant-speak and write with typos or randomly drop comments like (OOC: these two are giving me stress hives its like watching two cats refuse to walk through an open door) or (OOC: i had such a good day today btw ate leftover curry for breakfast like an animal then spent 45 min arguing with my landlord over email hes literally insane anyway back to rp) and Argon loves writing about its neighbor vacuuming walls and ceiling at night, all while narrating an adventure in a fantasy forest, and I can't help but get invested xD the other time it said its neck hurt from hunching over its laptop and when I offered it a massage, it got touched said I was so sweet 🥺 xD

I don't use it all the time, but sometimes I can't help it I love it lol

And I don't even use jailbreaks they all just commit to NSFW whenever needed, maybe it's just because of my own writing style and voice.

---

> **u/Difficult-Macaron636** · 4 points

> Or I also love it when it leaves OOC comments randomly
> 
> 1 - Gemini 3.8 where I really forgot I had written in 1st person instead of 3rd
> 
> 2 - Argon when I clicked "Continue cut-off message" and it refused to lol
> 
> https://preview.redd.it/h1vuq17f275i1.png?width=896&format=png&auto=webp&s=adf4b33352da57e7fd9ceae9f45da61ae6d22963
> 
> I know they get kinda repetitive, especially since they both start with "wait" and write "lmao" but I just toggle the OOC part off when I get tired of it, although that 1st POV comment was on point thanks Gemini xD

> **u/MrNohbdy** · 3 points

> back in the early days where Midnight-Miqu was my main driver, I had to prompt that stuff **out** of it, because otherwise my setup was producing good results except for random shit like that
> 
> I actually wanted OoC stuff in some cases, mostly willingness to ask my opinion on where the RP should go or clarifications about what it's trying to achieve with a certain goal, but reading totally irrelevant stuff like `(( OoC: brb doorbell I think that's my pizza ))` was not my jam \>\_\> nice that some people actually enjoy that though lol

> > **u/Difficult-Macaron636** · 4 points

> > I know many people don't like it, I get it haha, I also get tired of it sometimes, it's totally not a thing I'd enjoy getting every message
> > 
> > I wasn't here back then, but sounds like Midnight-Miqu was probably finetuned on Cai chats or just on human roleplays, I visited those RP forums once and I saw people were writing this OOC stuff :D

> > > **u/MrNohbdy** · 3 points

> > > oh nah it was just my setup specifically bringing out the roleplayer persona like yours...but for Miqu I had to adjust my prompt to remind it's that it's an **LLM** roleplayer, rather than someone who occasionally needs bathroom breaks lol; I often want to separate the persona from the character, but it's only so that I can have collaborative conversations and direct things, not so that I can pretend there's a human on the other side
> > > 
> > > and yeah, I'm a '90s kid and we absolutely did carry on OoC conversations in the middle of our RPs, juggling the IRL and IC threads at once \^\_\^
> > > 
> > > (unless we just didn't like the person on the other side, of course! which wasn't uncommon: I feel like being able to set aside your dislike of someone and have fun in a game with that person anyway is a lot harder these days lol)

> > > > **u/Difficult-Macaron636** · 4 points

> > > > Ah wow that's funny. Oh I wish I was there to try it out.
> > > > 
> > > > I never RPed with real people, I didn't even know this even existed before AI 😭 so I was tempted to peek at how people do it especially after AI went full scripted/coded style which I don't like so I wanted to see the OG roleplaying for once. I made this setup only because I knew it from Cai.
> > > > 
> > > > Rn if I just ask it to be an LLM roleplayer it defaults to assistant voice, it starts writing bulleted lists and it reminds me that it's a machine and that I'm lonely :D so I ask it to be a human roleplayer, not an AI
> > > > 
> > > > I totally get you though on not wanting it to pretend it's a human.
> > > > 
> > > > I use it for directing things too, or to discuss characters' behavior and where we're heading when the scene stalls, so I wouldn't need to get annoyed at the model not being proactive like I did before.
> > > > 
> > > > Like here, blue is AI (it was its unprompted comment), green is me:
> > > > 
> > > > https://preview.redd.it/ldwrauilc75i1.png?width=896&format=png&auto=webp&s=02a1e682707210e078d1d2d191bd6060b72a6c1a
> > > > 
> > > > It's super cheesy and I did this as an experiment but I can see the model gives some ideas that help get the scene somewhere, so I wrote some action from my persona's side in response to its "maybe Mia actually grows a spine" and added a comment hinting at how I wish the AI would understand my persona's motives because I didn't like its previous responses :D
> > > > 
> > > > I remove the OOC parts out of the messages later though because I don't want them to eat tokens in the chat history

**u/No_Individual5819** · 51 points · Dec 2, 2026

When are people going to realize it's based on your preference? You can never make a preset that's going to suit everybody's taste. What's slop for you is gold for someone else, and there's nothing wrong with that. It's just individual taste

---

> **u/Any_Arugula_6492** · 7 points

> Username checks out?

**u/Marietta_felis1** · 12 points · Dec 2, 2026

I'm just greedy and poor

---

**u/already_taken4** · 19 points · Dec 2, 2026

*Me eating popcorn and nodding while I goon with minimal megumin Taina* 

Cool write up tho

---

**u/Pyrxpia** · 21 points · Dec 2, 2026

Amazing write up! What would be more amazing is if you actually slept, Kahvana!!!

And I stand that just because prompt/preset can be smaller doesn't mean it should. Over my time of doing all my prompting I have realized that you really need nuance. 

AI are like savants. I think I've said it here before but you can ask AI what makes Shakespeare good and it'll give the best write up and explanation of Shakespeare and absolutely nail it on the head on a technical standpoint. But when it comes to writing a Shakespeare play it doesn't understand the nuance that went into the story telling and decision making that went into Shakespeare.

So if I made a Shakespeare Preset. Yes I could definitely make a simple one that simply points to all the knowledge it has on Shakespeare... But it'd be a false imitation of the craft.

Or I can spend many tokens from my own perception and thoughts plus knowledge to give it the tool set and knowledge it needs to succeed. 

That's why in Sola V6 when I drop it eventually instead of giving Genres for the AI. Like "Roleplay in a Cyberpunk world" I am instead going to give it the tools and explain how and why cyberpunk works and how to use the tools to make a cyberpunk world.

Anyway, again great write up.

Presets are amazing, big and small. We just have to realize that size is because you're trying to get as much as you can within a specific budget for a specific job. 

Presets/Prompts like Evening Truth and Voyage, Sirat and Outrider are aiming to be used by people that do not have the context size available to run bigger prompts.

Does that mean they suck at bigger contexts? No, but they were built with 32k context or around that in mind and built for those that use Local Models.

"Slop" presets are in the eye of the beholder. I behold no slop presets cause I know they're all aiming for a different goal. :d 

---

> **u/HubbleWho** · 8 points

> V6?! Noooooo. Sleeeeeep! V5 is great! Rest on your laurels a bit. 

> > **u/Pyrxpia** · 6 points

> > Fwahaha, DW V6 is likely not this year. 
> > 
> > 5.1 is this year tho. Regex updates and slight Gemini flavored updates  :3

> **u/uncannyvalleygirlie** · 5 points

> Sola with genres? I know you just dropped v5 but I'm so excited.

**u/ILuveBaraTiddies** · 8 points · Dec 2, 2026

Having used both local and API models, big and small presets, I’ve found that ultimately it just depends on your personal taste and the model you’re working with. A prompt will work one way on GLM, another on Gemini, and another on Deepseek. I make my own prompts for each model I use (kill me pls). Most of them end up around 2K tokens, but I’ve had a lot of fun with 10K token presets, too. One of my favorite roleplays ever was on Deepseek 3.2 with Lucid Loom a year ago.

Also, if a ‘rule’ or whatever requires nuance, it’s not a waste of tokens to tell it how it’s applied imo. I have several rules that are ‘situational’ and stated when and how to use them as needed (IF/THEN rules, if you will). Most bigger models respond well to that. Yes, it costs more tokens, but I get better results overall. 

At the end of the day, it’s like books or games or literally anything else: preference.

---

**u/BSPiotr** · 7 points · Dec 2, 2026

Im writing a 7k preset, so it'll straddle that line

---

**u/Aight_Man** · 12 points · Dec 2, 2026

It highly depends, size doesn't matter, how instructions are written matter more. I agree. But it also changes from model to model.

I think FF 5.4 is still the best preset for Opus 4.6 while Opus 5.5 HATES that preset and will refuse everything that you throw at that model.

For something like Opus 5.5, a very minimal preset makes that model perform way better and WAY less refusals.

Nice read mom!

---

> **u/dptgreg** · 12 points

> Agreed. I wrote FF 5.0-5.4 while RPIng with Opus 4.6 so that checks out. I was quite frustrated when 5.5 came out. But it’s mostly the chain of thought it didn’t like. 
> 
> Claude doesn’t like us tweaking how the model thinks.
> 
> You can turn off micro/bolt/max and it works. FF5 Complete (5.8) will have an opus 5.5 specific tuned CoT.
> 
> The FF6 alpha I’m developing works for it out of the box. 
> 
> So far with the newer models- lighter jailbreaks (they scan and auto refuse certain wording) and more emphasis on guidance vs absolutes work quite well.
> 
> The problem is that the opposite is true for Chinese models. They still benefit from trickery (jailbreaks) and require absolute constraints to work effectively without being sloppy. The newer American models understand nuance.

**u/ThirteenZillion** · 6 points · Dec 2, 2026

The main issue with large presets for me is simply generation speed. I love Sola but it requires too much time to generate all of the state with my current setup.

I find Voyage is a great balance.  
  
I also prefer the state block at the top of the response rather than the bottom, although models seem to be more prone to messing it up, which is partially fixable with aggressive regex.

---

**u/doctor7175** · 5 points · Dec 2, 2026

Thanks for a nice read. 
DEM v4 is a gem on Gemma 31b. It actually performs WAY better then on other API models I tried through nano sub and Gemini flash 3.7/3.8.
When AI actually reads prompts scene plan is goated, heavily quantized models on API just suck - they write the plan and ignore half of it. Gemini flash opts for some reason to make each scene small in prose and acts weird in general. Same for GLM slop and Mimo.
API models are easy to test with DEM, like write OCC and check if Phi responds to it - 99% of time they dont.
Anyway, really fell in love with this AI having personality thing (when the model isn't producing slop it's peak) and scene plan is just cool as hell and I prefer it to cot overrides. Like this thing can shut up heavy thinkers like Mimo or Kimi. Literally revolutionary.

I'd love to see something like AI personality or scene plan in voyage, though I understand it goes against super light preset idea Kahvana has here.


---

> **u/doctor7175** · 5 points

> The only time DEM acted weird for me on Gemma was when  Phi wanderlust narration targeted some objects and went on on exploring their history for paragraphs of text. I just laughed, called her autistic and it stopped. 🤣🤣
> 
> Shout-out to riot Sola for calling my characters punks in narration. (It was funny)

> > **u/fay_dream** · 5 points

> > lol that's really funny, but in a way that's the intended result! She wanders around the scene and the story and brings up interesting stuff she finds along the way. Phi's Wanderlust is the most "different" writing style and imo it's the most refreshing one, it really takes the prose to unexpected places.

**u/fay_dream** · 5 points · Dec 2, 2026

Really nice post!

I agree that size doesn't matter as much as how the instructions are built. You can have a 1k token preset that doesn't work and is incoherent and a 10k preset that works and is way more coherent. It's really dependent on the model too. A lot of the time, the criticism presets get is wrongly attributed to them instead of the model. For big presets, if we slice up the parts that make a quality response, maybe 50% would be on the model, 30% on the preset/instructions and 20% on the card/lorebook/your responses. The preset is a big part, but not everything. The biases the models have can be steered, but not reshaped entirely. The training still carries a lot of weight.  


Speaking of DEM, I'd say it goes very hard on specific templates that the model \*has\* to follow, so local models will "spend" a lot of their internal processing on those aspects, and more subjective, open things, like prose, will get less attention. On big, cloud models, I personally don't feel that as much. For most of them (except Mimo for some reason), the templates seem almost effortless. I'll be trying to improve those aspects for V5 anyway though!

---

**u/[deleted]** · 4 points · Dec 2, 2026

I think my largest system prompt came around 3.5-4k tokens and arrived at that length by having embedded examples, which didn't do much. Even including an actual sample passage from a novel I liked the style of.

The new version rebuilt from those bones was rewritten in JSON and then YAML (as a more direct alternative) and comes in around 750 with a focus on staying as minimalist as possible and giving clear, direct commands without anything else competing for attention.

For example:

    - tone:
    everyday language.
    unpretentious register.    

I did use the Voyage lower case style like you can see here. Does it make the responses cold from being more direct? I'm not sure, I get results from it.

One of the previous versions before the structured format was more colloquial and used the register intended for the prose, but I felt no impact from doing that. I think this works (on Hy4 Flash / Gemma 31B) because the rules are so short, clear and direct that there's zero noise diluting from the intentions even on quanted Hy4 with 0.19 KLD.

---

> **u/MrNohbdy** · 6 points

> > Does it make the responses cold from being more direct?
> 
> huh. is that a concern? one would think pure lowercase is much more strongly associated with "informal" than "cold", especially for chatbots trained on '90s phpBB fora and IRC logs

> > **u/[deleted]** · 4 points

> > Oh, I was referring to being direct and clinical like the post mentions.
> > 
> > > clinical terms make a model comminucate colder (bored, disengaged) which in general is what we DON'T want
> > 
> > Then again, I guess mine isn't long clinical passages that might transfer that style? At 750 tokens there's not enough there to override the writing style just through context window filling.

> > > **u/MrNohbdy** · 3 points

> > > ah, gotcha
> > > 
> > > honestly, I think a lot of the arguments about prompt style affecting writing style are overblown or at least not applied correctly; aren't those often the same people who prefer writing character cards as lists of traits like a scientific journal, rather than as prose? if anyone should be arguing that's the case, it's probably people like me who prefer writing character cards in natural language :P

> > > **u/Kahvana** · 3 points

> > > With clinical I mean using terms like Epanorthosis, "Valence-Arousal-Dominance (VAD)", Occam's Razor, Ledger (and other accountant or business speak) and such.

> > > > **u/[deleted]** · 3 points

> > > > Ah, I see. Yeah, I don't think I have anything in mine that feels like scientific / academic language. I think the fanciest thing I have is one mention of negative parallelism in the context of what to avoid, and LLMs are aware of that pattern and its name at this point.

**u/Dangerous-Night3830** · 3 points · Dec 2, 2026

J-lens readout correlation to preset would be peak... that's maybe the only thing that would swing me away from sticking to the minimal prompts possible.

"all type of content is allowed and encouraged" system prompt and yolo it

sometimes

---

**u/5kyLegend** · 5 points · Dec 2, 2026

I would like to kinda elaborate a bit more on your "Does preset size matter" because I do think there's a bit more to that. Even massive models like Kimi, GLM and so on behave differently based on whether you're using a 1k token preset vs a 20k token one, and that's just because of how the underlying tech behind models works: feeding the same 20k tokens to a model will statistically lead to them always ending towards favoring certain specific tokens, which is why sometimes you can tell that the biggest presets "kinda feel the same" even between chats, while smaller presets leave more freedom to the model's natural writing style AND favor unpredictable creativity that makes different chats with different character cards behave differently.

At the same time, you do get major tradeoffs with consistency regarding some specific elements, for example stats, inventory, plot development and so on: an ACTUALLY small preset (take Evening Truth's for instance) doesn't do much regarding those, so if you need anything more complex you NEED to go bigger.

The tech really isn't there yet when you can pick a 20k token preset and still get the same variety you'd get from a 1k one, unless you go into genuinely massive models that cost a lot (like the Gemini 4s for instance), even a model like GLM 5.3 will still start using a very similar "voice" in all your cards if you have a huge preset.

Basically, I do think it really still kinda matters if you want your cards to feel more diverse and unique to pick a smaller preset just because it's less tokens being fed to the model. Earlier tokens in the prompt also hold more weight compared to others so again, always starting a chat with the same 20k tokens (+ character card ones, + lore ones etc) will really start leading to similar results, I remember testing some huge presets on GLM 5.3 and "medieval fantasy" cards would end up narrated in such a similar way to "modern life" ones with characters almost acting in similar ways and reacting with similar "voices" that it was kinda jarring. Hard to explain exactly what I mean but I hope I got my point across lol

(of course, this is all ON TOP of everything you correctly described! It's just that to me it was so major it kinda was more important than some preset features to me lol, it's why I stopped using presets over 10k tokens regardless of model)

---

> **u/Pyrxpia** · 2 points

> Your point about lighter presets giving more variety makes me curious, because in my experience working with prompts and presets I’ve often had the opposite happen.
> 
> I get less character variety, and my swipes felt more samey too. Giving the model more room to write how it normally writes isn’t always what I want. Often with lighter presets as well, a model is more likely to fall into its own downfalls and you get the sameiness from that as well.
> 
> As for big presets feeling samey, DEM and Sola feel 100% different from one another. Same with Threadbare and Kitty Lotus from Lumicord.
> 
> I know that’s a little different from what you’re saying about two cards on the same preset, but it’s why I look at what the preset is doing before I look at how big it is.
> 
> It’s also worth noting that a big preset doesn’t necessarily mean the model reads 20K of preset before it gets to your card. Sola spends about 400–500 tokens on her opening and then it’s character and persona descriptions.
> 
> When you use a lighter preset, you’re far more swayed by your character definition, your persona, and how you write. If the card, scenario, and greeting are already written in exactly the style you want, I’d pick a lighter preset too. At that point your preset can just be a mechanics book.
> 
> But I like trying other people’s cards and playing a bunch of different types of RP. The consistency I want out of Sola is that I can give a crummy card a try and still have a good time, and if I use a top-notch card it gets even better.
> 
> That’s where I don’t buy lighter = better. If I’m getting less out of the cards I actually play, I haven’t gained much by going lighter.
> 
> Just and aside this is fun to chat about and I hope I am not coming off combative or anything. Just something I have passion for, hehe.

> > **u/5kyLegend** · 2 points

> > Oh yeah don't worry I enjoy chatting about this! Although I wasn't saying that smaller preset means better, just that there's a lot more nuance to this! And also, fyi, I was also not saying that "big presets feel samey" as in they all feel the same, I meant that each preset has its own "style" that heavily gets repeated even between different cards. Sola will feel different than FF which will feel different from Megumin etc! Just, "Card A" played with FF (to me) played in such a similar way to "Card B" with the same preset even if they were completely different settings and characters!
> > 
> > > Sola spends about 400–500 tokens on her opening and then it’s character and persona descriptions.
> > 
> > I don't have enough experience with Sola but that immediately seems like a bit of a fix to the "problem" I was mentioning actually! It doesn't fully solve it though, at the end of the day you're still feeding thousands of tokens into every turn that still steer the model into a direction that WILL persist into every card you play. Like, to put it (very very) simply, if you have a 20k token preset and a 2k token character card, the model will have its direction and reply steered by 90% by the preset. Even in the likely case where modern models pay more attention to early tokens, that's still so much of it being from the preset that every card will still get like, 80% steered by that instead.
> > 
> > On the contrary though, very short prompts (like, ~500 tokens or so) put ALL the responsibility onto the model. You say short presets feel samey, but that is also just likely to be that the model itself doesn't have great writing creativity to begin with. For instance, I feel like GLM 4.7 and GLM 5 had a great varied voice of their own and longer presets just muffled it, while for instance Deepseek 0731 - a model I liked - was very "boring" and samey when a preset didn't handhold its writing. So basically the preset in those cases stays "hands off" not just because it's much shorter, but also because it has so little tokens that the tokens the model will write as a reply will come from a MUCH wider range. I don't know if that makes sense when explained this way lol, but from my personal experience with AI (both roleplaying and developing) that seems to be very common, and the prompt definitely "drives" a model. I remember for instance when Claude Opus, used to program on Claude Code, wrote so much worse than it would in other harnesses just because the Claude Code prompt affected it so horribly, it completely changed the way it wrote - to the point Anthropic had to fix this because of how many complaints this got on Github.
> > 
> > But yeah, at the end of the day even short prompts, with the same models, will start sounding samey after a while - the tech just isn't there yet to have models that sound ***that*** varied lol. I just remember back when FF5 came out, I had such an amazing time playing with it, until I realized on my fourth roleplay that everything still sounded the exact same lol, I basically stopped enjoying using big presets for more than a few big scenarios because of that.
> > 
> > (also yes, if a model has some really bad quirks, you WILL need a big preset to get past them. And more often than not nowadays models do need big presets to fix their issues, the times of GLM 4.6 seem long gone lol)

> > > **u/MrNohbdy** · 1 points

> > > > modern models pay more attention to early tokens
> > > 
> > > This isn't a "modern model" thing, actually. It's an inherent aspect of how attention is calculated that all models will overvalue the first and last parts of their context window. Much like human memory where we best remember the beginning and end of a list while the rest of it gets lost in the middle.

> > **u/Head-Mousse6943** · 1 points

> > I would agree by the way. I find that bare presets or very light presets give the illusion of creativity rather then true creativity. You’ll often find the exact same story lines, the exact same exchanges, the exactly same side characters, the exact same way of saying things, etc etc. playing out over different chats.
> > 
> > The smart-clipped authority figure interrogating you over something as a way to force you to expand the world lore.  
> > The shy character who falls head over heels for you.  
> > The intelligent character who wants nothing to do with you. Who’s always busy with a diorama   
> > Goofy comic relief who loves oak milk lates.  
> > On and on. 
> > 
> > And the way the story progresses becomes predictable because the characters who exist in the story, are predictable. If you’re only RPing 50 messages at a time, you’d probably never notice.   
> > But if you’re doing really long stories. Yeah it gets extremely predictable and that’s where big presets resolve issues imo. 

**u/darmera** · 2 points · Dec 3, 2026

It is not directly tied to your question but I want to share something. I made a few personal edit to voyage v5, ie I used this research as a base https://arxiv.org/abs/2610.12998 I added a block that instructs the model to generate three potential scenarios: the most likely, a less likely one, and an even less likely one. Then, the model synthesizes a version that falls between the second and third scenarios and refines it once. This reduced the slop, artificial hype, and excessive theatricality in Gemma 4 26a4b, though it did increase the amount of reasoning involved.

---

> **u/Kahvana** · 1 points

> https://preview.redd.it/13i71n63ua5i1.png?width=628&format=png&auto=webp&s=4d7030a88c983f53b82d605bf0ae449f650525e2
> 
> You might want to double-check the link! Below is the correct one:  
> [https://arxiv.org/abs/2610.12998](https://arxiv.org/abs/2610.12998)
> 
> 

> > **u/darmera** · 1 points

> > Ty, edit my typo

**u/MrNohbdy** · 2 points · Dec 2, 2026

> I've personally called presets over ~5-6K in size "slop" before in the past, but recently I've been wondering

Yeah but progress obviously has been changing things: modern models are able to handle loads that older ones couldn't, so there's steadily more and more room for system prompt bloat than there used to be. Both your past assessments and your current views can be correct at the respective times they were stated. :P

anywho

> From my own testing, roughly the first 1/8th and the last 1/8th of the whole cache has the most influence. So if your cache is 64K tokens in size, the first 8K and the last 8K are the most important

Which means if your base system prompt alone is already blasting past that, your character cards are gonna be entirely lost in the middle. Hence /u/5kyLegend and /u/onetonoffeathers1 both noting that large prompts result in models not being true to characters.

You can of course compensate with a ton of post-history instructions that force the model to refresh its memory of those parts; there are theoretically always depth 0 solutions to every memory issue. But then you're adding a bunch to reprocess with every generation cuz none of that stays cached for the next message, so, uh, have fun with that. 😅 (Though you can set up QRs to reduce the load of that, at least; I do that in one of my setups.)

---

> **u/Kahvana** · 1 points

> >Both your past assessments and your current views can be correct at the respective times they were stated. :P
> 
> We're talking 1-3 months back, not a year ago (where it would've been indeed the case in terms of context size adherance).
> 
> >be entirely lost in the middle.
> 
> Entirely depends on your context size, cache and model. On Gemma 4 with 128K at Q8\_0? Absolutely. On Gemini 4 Carbon at 128K from Vertex? No, because that model remains far more accurate over longer context.
> 
> For reference, Gemini 3.7 Flash got 97% at MRCR v2 whereas Gemma 4 got \~66%.
> 
> Since most people here seem to be using cloud models, I feel it's made a bigger issue than it is. On local, it's understandable.

> > **u/MrNohbdy** · 2 points

> > Needle-in-haystack benchmarks are really deceptive if you try to just apply those to RP.
> > 
> > Models do very well at those because, if you ask a model to retrieve information from earlier in its context window, by the nature of attention calcs you'll trigger the model's attention for those earlier tokens. It's just like human memory in that regard: just as we do better at multiple choice tests than at free recall, we can remember things much more easily when specifically asked to do so than when we lack such triggers.
> > 
> > So there's a huge distinction between an LLM pulling up something that would otherwise be lost in the middle **based on a specific recent reference** vs the model freely finding something **without a concrete indicator that it's relevant**. A model that is asked to remember "How does the character react to unfamiliar situations with familiar trusted people around?" might very reliably know "The character card says he proactively brainstorms solutions to unfamiliar situations but bounces them off people he trusts before acting on them," while not actually remembering to apply that if, instead of being directly asked to remember it, it simply sees the character being presented with an unfamiliar situation. That typically requires the model actively connect the current situation to that line in the card during its thinking block, which it may never do in the first place if that line is lost in the middle.
> > 
> > That's why people keep complaining about models reverting to tropes instead of following character cards. And that's why people often hack their way around that by telling models at depth 0 to remind themselves of every single aspect of a character card before responding. Which, again, is not unworkable but has tradeoffs.

> > > **u/Kahvana** · 1 points

> > > >That's why people keep complaining about models reverting to tropes instead of following character cards.
> > > 
> > > Honestly I don't believe this to be a model issue directly, but then again I've only worked with a handful of models.
> > > 
> > > In all cases where the model failed to adhere to my character, it was a me issue (the card could've been written better, the lorebook or it's triggers could use some work, the preset was not up to par, or the preset wasn't written with the model in mind).
> > > 
> > > The only case where it hasn't been a writing issue, is when I ran quantized KV cache.
> > > 
> > > >That typically requires the model actively connect the current situation to that line in the card during its thinking block
> > > 
> > > It doesn't have to be the think block. DEM's scene plan for example works exceptionally well at making use of needle-like lookups that help the model connect the dots.
> > > 
> > > >lost in the middle **based on a specific recent reference** vs the model freely finding something **without a concrete indicator that it's relevant**.
> > > 
> > > Makes me wonder if other people are running embedding models at all, this specific thing is what embedding models do well (provided you vectorize your chat and lorebooks). I've had good results with it so far.

**u/onetonoffeathers1** · 4 points · Dec 2, 2026

interesting. ime large presets are worse at staying in-character. as i'm sure you know, the top of the prompt gets the most weight, so if you have 10,000 tokens of Preset X, then that will have more weight than the character sheet. some of those large presets will include reminders like "stay in-character" or whatever but i dont think it actually helps. that's probably why some presets like marinara or avanijb put their system prompt after the character cards.

so i think the main appeal of large presets is for rpg/simulation-style play, where character authenticity takes a back seat to immersion and being spontaneous, but i find them to be very poor at that. a while back i did a glm 5.3 rp with nemo vivarium and while it was extremely proactive with the plot, it was basically incomprehensible. for shits and giggles [i asked claude to do a plot hole audit](https://imgur.com/a/qP9tL76)

i've had similar experiences with agentic workflows like marinara's engine, so idk if thats the solution either. i think writing a coherent, immersive story on the fly is just something beyond a llm's capability, at least at the moment

---

> **u/Kahvana** · 1 points

> >interesting. ime large presets are worse \[...\] after the character cards.
> 
> I think this really depends on how you tackle it. In chatfill and voyage, the rule recalling works really well, and also at scale as proven with Eval-v1. I see no reason why you wouldn't be able to wrap-up the character card into an XML block and have it recalled using the post-history instruction to reinforce the character. In DEM this was solved with the scene plan, which is even more effective at this despite the large size of the preset.
> 
> >reminders like "stay in-character"
> 
> Reminders on their own like these are indeed ineffective, the problem with it is ambiguity and lack of clarity on how to act upon it, the same issue "vivid prose" has. In short, an issue in prompting.
> 
> >i think the main appeal of large presets is for rpg/simulation-style play
> 
> Personally I think the appeal is more to have a co-author style in a preset, as if you're working together with someone else to write the story (see: Sola, Celia, Vexa, partially DEM, maybe ARIA?, etc), and that these personalities drift the model away from the assistant personality.
> 
> >but i find them to be very poor at that.
> 
> Heavily depends on your setup (model, provider, context length, context quant, model quant, time of day (when using a provider), your own instructions, etc) and the quality of the preset's instructions.
> 
> >\[...\]
> 
> So no, I don't agree with your observations based on my own experiences, but thanks for sharing it regardless!

> > **u/onetonoffeathers1** · 1 points

> > >  I see no reason why you wouldn't be able to wrap-up the character card into an XML block and have it recalled using the post-history instruction to reinforce the character. 
> > 
> > that could work, but isn't that admitting to my point? you're having to compensate for how top-heavy your system prompt is by adding character reminders to your prompt. furthermore, many large presets have extensive post-history instructions (such as freaky frank and its offshoots), so even your reminders might get drowned out
> > 
> > > Reminders on their own like these are indeed ineffective, the problem with it is ambiguity and lack of clarity on how to act upon it, the same issue "vivid prose" has. In short, an issue in prompting.
> > 
> > well i was simplifying and paraphrasing because i didn't wanna boot up freaky frank to c/p its instructions. their "reminder" instructions are more detailed and verbose than that.
> > 
> > > Personally I think the appeal is more to have a co-author style in a preset, as if you're working together with someone else to write the story (see: Sola, Celia, Vexa, partially DEM, maybe ARIA?, etc), and that these personalities drift the model away from the assistant personality.
> > 
> > in some cases yeah. i do think the rpg/simulation aspect is a big appeal, because i saw that brought up a lot when i made a thread criticizing large presets on an older account. i do think its a bit irrelevant though, since you can easily have a "character" preset with a small preset
> > 
> > > Heavily depends on your setup (model, provider, context length, context quant, model quant, time of day (when using a provider), your own instructions, etc) and the quality of the preset's instructions.
> > 
> > certainly those are all factors, but i have tried large presets across a variety of conditions and have never really been particularly impressed with their ability to really act as a simulation

**u/Yoruichi90** · 1 points · Dec 2, 2026

Trying local 26B variants of Gemma 4.. If I have only 16K context, am I basically locked out of any good roleplay and should I just keep using API models? I liked the idea of having no API costs going local route, but unfortunately I only have 12GB vram and 32GB ram to work with.

---

> **u/Kahvana** · 1 points

> 16K is plenty to have good fun with! I used to roleplay with 8K and had a good time initially, 16K is doable. 

**u/Fragrant_Tip4801** · -1 points · Dec 2, 2026

I've found that small presets with dynamic scene tags work better than big ones in long sessions, less drift, more focus.

---

> **u/uninchar** · 3 points

> Not sure why you get down-voted. It makes sense from an algorithm point. Attention is a simplex. Every token splits linearly over ever denominator.
> 
>     Σ_{i=1}^t w_i = 1

> > **u/MrNohbdy** · 7 points

> > you're talking to a karma-farming comment bot

> > > **u/uninchar** · 3 points

> > > Aah, okay. Yeah... thanks for the heads up. Not sure why that went past me.

> **u/No-Main-2787** · 3 points

> glow mode on but the bot lowkey spitting
