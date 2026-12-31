Hey everyone,

As always, English isn't my native language. Any correction is welcome!

I found myself editing way too much again, so I decided to make a release now before I'll start rewriting the preset by accident.

The feedback from Voyage v5 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/universal_preset_voyage_v5/), [link](https://huggingface.co/nohurry/sillytavern/discussions/2)), the october prompt discussion thread ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/)) and the recent discussions around natural conversations made me realize there was room for immediate improvement.

And so, three days later, here we are!

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

## What is Voyage?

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

## Size? Switches?

Size is barely 1800 tokens in it's minimal configuration.

Switches are documented in the Voyage v5 post ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/universal_preset_voyage_v5/)).

## What changed?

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

## Another mascot?

Introducing... Coco! A red plushie that used to be from the "Daatje" line of plushies, produced by DA ("Drogisten Associatie", a Dutch drugstore chain), also my oldest plushie. The picture reminds me of the time my younger brother and I used to play with those plushies in the garden and go on adventures. Fitting for the Voyage theme.

Also, yes, Beegu's umbrella has become a boat in this version!

## Thank you!

All the feedback has been genuinely helpful, and it's been a lot of fun to work on this! If you have any questions, suggestions, ideas or feedback regarding the preset, I would love to hear it.


## Comments

<!-- REDDIT_COMMENTS -->
