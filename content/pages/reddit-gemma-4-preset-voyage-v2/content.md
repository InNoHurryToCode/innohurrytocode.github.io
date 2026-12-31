Hello everyone,

As always, not a native speaker. I appriciate your thoughs, ideas, and corrections!

After [gathering](https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/comment/os1qyt6) [feedback](https://www.reddit.com/r/SillyTavernAI/comments/1uic8va/comment/ouf6oqi) and [reading](https://www.reddit.com/r/SillyTavernAI/comments/1u06qml/chat_preset_prompt_opinions_and_discussion/) [new](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1codk) [ideas](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os2jmh7) and [techniques](https://likesumiink.substack.com/p/building-engines-and-making-hairballs) that others shared, I got inspiration to make a followup of [my Voyage preset](https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/gemma_4_preset_voyage/). While it's a clear improvement over v1, I see this v2 release more like an experimental checkpoint as I try out various things and see what sticks.

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

## What's changed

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

## Recommendations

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

## Thank you!

Your feedback really helped me identify issues, work out the kinks and gives inspiration where to take the preset next. This version wouldn't have been here without you.

Please let me know what you think of it, and hope you enjoy!

The art in the picture is "Lake Near The Mountains" by Kawase Hasui, my favorite ukiyo-e artist.


## Comments

<!-- REDDIT_COMMENTS -->
