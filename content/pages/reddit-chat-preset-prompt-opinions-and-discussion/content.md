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


## Comments

<!-- REDDIT_COMMENTS -->
