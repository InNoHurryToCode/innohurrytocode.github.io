Hey everyone,

As always, English is not my native language. Happy to hear your thoughts, suggestions and corrections! Also I'm really sorry if I missed something, I'm really tired due to lack of sleep.

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

## Issues

Honestly I really wasn't happy with the [voyage v2](https://www.reddit.com/r/SillyTavernAI/comments/1upgraz/gemma_4_preset_voyage_v2/) release. While it has some improvements, it also has a lot of glaring issues that became evident later:

* Dialogue between NPCs are robotic.
* The preset itself became twice as large over Voyage v1.
* It gets confused over the system prompt.
* The scenario system causes many generic plots (Gemma4 shortcuts).
* The dice rolling system was suboptimal.
* It eats a ton of tokens.

I've been experimenting for a while now with rebuilding Dungeon World inside SillyTavern using Gemma4-31B-QAT, but after many sleepless nights I've realized that Gemma4 is simply not equipped to deal with it.

## Rebuilding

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

## Features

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

## Compatibility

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

## Installation

1. Download the json file.
2. In sillytavern itself, click the "AI response configuration" button (most-left) from the top bar.
3. You'll see "Chat Completion Presets". Click the import button, and select the downloaded json file.

## Thank you!

Once again, thanks everyone for your feedback and posts. Please let me know if I missed something.

The artwork is "Enoshima Island" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/enoshima)) and upscaled in multiple ways using [bigjpg.com](http://bigjpg.com) .


## Comments

<!-- REDDIT_COMMENTS -->
