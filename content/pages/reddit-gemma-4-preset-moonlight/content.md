Hey everyone,

English isn't my native language, please bear with me.

I've had a good time with Gemma4 so far but noticed that the model didn't generate new message content when swiping and that it's prose wasn't to my preference. I also experimented in ways to add consistency. It works for both character and narrator style cards, it's optimized for the latter.

An attempt has been made to improve it with a "somewhat" lightweight preset. it's my first chat preset as I've used Text Completion mostly before, so feedback is very much appriciated.

You can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

Still plenty of things I can improve. For now, it contains:

* The required `<|think|>` tag for the system prompt to enable reasoning
* Framing it as "Collaborative Dungeons and Dragons storywriting" (found it resulted in better NPC names and higher quality writing)
* OOC instructions using `<-- xml comments -->`
* Toggable name generator (easily extendable too)
* Toggable NPC generator
* Toggable location generator
* Toggable Post-history prose reinforcement (with permissions for the model to use various writing techniques)

I found that telling the model to generate npcs/locations and dumping the results in xml blocks inside the chat, the model produces quite different NPCs and locations each time. Also neat as you can copy-paste those blocks into a lorebook. It also helps to use MBTI for the NPCs as a functional way to add distrinct emotions.

Still want to add an event generator, a plot note dumper, maybe something for weather rotation. The core prompt still needs tighter wording, and possibly relocating some things to other prompts. Ideas and suggestions are welcome.

Might be good to know that I've tested the preset with Gemma4-31B-It Q6\_K\_L from Bartowski at 32K Q8\_0, it might work with other quants/finetunes/models of the same or different series (like Gemma4-26B-A4B or DeepSeek V4 Pro).


## Comments

<!-- REDDIT_COMMENTS -->
