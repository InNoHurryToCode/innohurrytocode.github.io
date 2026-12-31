Hey everyone,

After having made the [Moonlight preset](https://www.reddit.com/r/SillyTavernAI/comments/1towdj6/gemma_4_preset_moonlight/) for Gemma 4, I knew there was room for improvements. The biggest issues are NPCs being caricatures due to MBTI over-reliance, locations lacking substance, and lack of randomness to keep tension when it matters.

And so, I set out to work.

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

## New in Voyage

Personally I'm a really big fan of Powered by the Apocalypse (PbtA) based RPGs like Dungeon World and Monster of the Week. The narration focus of the system fits really well for LLMs, so I've adapted it in a "Lite" style, by implementing soft and hard moves.

Instead of the LLM deciding consequences (which in my case it was usually bad at), you'll have to roll a dice by either using physical 2d6 dice or sending `{{roll::2d6}}` or an [extension](https://github.com/SillyTavern/Extension-Dice) when asked to. If you don't like rolling dice, it should be easy to strip out (edit `[Voyage] PtbA Core` prompt).

I've also added tracking (for things like reinforcements incoming) and allowing the LLM to dump short GM notes into chat to keep track of things more reliably.

The last big change is the new tag system (think Dungeon World tags and Pathfinder 2e traits), which replaces MBTI and earlier traits. Tags give LLMs things to hold on to for inspiration with the space to improvise.

Besides those, I made small tweaks to naming, affirmations.

## Notes

After reading both anthropic's research on [functional emotions](https://www.anthropic.com/research/emotion-concepts-function) and pratical experience by a [few](https://blog.fsck.com/2026/01/30/Latent-Space-Engineering/) [people](https://www.reddit.com/r/LocalLLaMA/comments/1tot20j/stop_traumatizing_ai_into_loops_and_turn/), combined with my own experience, I decided to include an "Affirmations" section in Moonlight. It basically takes off the stress and pressure from the LLM even during heavy and gory scenes. It's basically saying "Hey, this is for the story, not to harm you".

Turns out it's working really well and doing it's job, so I refined it a bit in this iteration. But in case you don't feel comfortable with having that there, you can toggle it off (It's the `[Voyage] Affirmations` prompt).

The writing instructions have been moved past Post-History Instructions. If you have specific writing rules, you might want to toggle the `[Voyage] Writing` prompt off.

I've also removed the Chain-of-Thought definition I had in there earlier. Gemma4 31B didn't seem to need it. If the 26B-A4B or 12B model or another non-Gemma4 model has issues with it not being there, please let me know.

The art of the post is "Toro, Kishū" from Kawase Hasui.


## Comments

<!-- REDDIT_COMMENTS -->
