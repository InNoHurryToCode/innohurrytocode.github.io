Hey everyone,

As always, English isn't my native language, and feedback is very much welcome!

I intended to release Voyage v4 after reading the september prompt discussion ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wpp0yn/discussing_prompting_techniques_september/)) and fixing up a couple of things in Voyage v4 Exp ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wnana0/gemma_4_preset_voyage_v4exp/)), but all the changes keep piling up and I did way too much again.

There has been quite a bit of experimentation this time! I'll focus on the preset, and share my findings in the october prompt discussions post here: ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/)).

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

I only support SillyTaven for now (as that is what I use), but if there is real demand I don't mind looking into other frontends.

## What is Voyage?

If I had to sum it up:

* Simple and elegant
* Easily customizable
* Sane defaults
* Small token usage
* High cache efficiency
* Exceptional compatiblity

Voyage internally frames the interaction to the LLM (AI / model) as a TTRPG handbook:

* It frames it as a turn-based game played with each other in separated roles
* Explaining how to do it (e.g. *how* NPCs should convene properly, and what is the purpose?)
* Giving the model permission for creativity and failing

What it gives is a way of storytelling the LLM understands, can engage with, and can frame creativity in without restricting it.

The preset works really well for slice of life, action and adventure/exploration stories. Both for narrator-style and one-on-one.

Most of Voyage's ideas comes from reading research on arxiv, the prompt discussions and countless hours of experimentation.

## Model Compatibility

The preset is designed to function for a huge range of LLMs. I've personally tested the preset with:

* Gemma 4 E2B IT QAT (16k context)
* Gemma 4 E4B IT QAT (16k context)
* Gemma 4 12B IT QAT (32k context)
* Gemma 4 26B-A4B IT QAT (32k context)
* Gemma 4 31B IT QAT (32k context)
* Mistral Small 3.2 24B (16k context)
* Magistral Small 2509 24B (16k context)
* DeepSeek v4.1 Flash 550B (32k context)

Other cloud LLMs (e.g. Gemini 3.8 Flash, Kimi K2.6, GLM 5.3, MiMo 2.6 Flash), finetunes, and old models like Mistral Nemo will work.

Personally I do almost all development locally on Gemma 4 31B IT QAT, and is the recommended model.

## Context and output

Different models have different needs:

* Default is 32K context and 4K output
* For simpler/older local LLMs, change context to 16K (Mistral Small 3.2 derivatives, Gemma 4 E2B/E4B) or 8K (Nemo and Llama derivatives) and output to 1K
* For Cloud LLMs, change context to 128K and and output to 16K

I recommend against using the full context window. Even modern cloud LLMs suffer coherency issues past 128K due to their attention architecture (e.g. lightning indexer). See MRCR v2 8-needle benchmarks.

## Switches

The preset contains a few things you can tweak, but isn't required for a good experience out of the box.

* Default configuration: \~1750 tokens
* Heaviest configration: \~2700 tokens

>**Agency**

This explains who can touch what:

* `User Agency` (ON): What the user controls (PC only)
* `Gemma Agency` (ON): What the model controls (GM only)
* `GM Agency` (ON): What the GM controls (locations and NPCs only)

You can disable them or tweak them to allow the LLM agency over your character.

>**Point of View**

Two version are included:

* `PoV Second Person` (ON): Narrates as you/your
* `PoV Third Person` (OFF): Narrates as <user>

For older models (e.g. Mistral Small 3.2), using third person helps with consistency. For Gemma 4 E2B and newer, it's up to preference.

>**Powered by the Apocalypse ability checks**

These allow you or SillyTavern to roll the outcome when your action is weird or strange or important enough that it warrants it.

The outcomes can be:

* `Success`: You get what you want
* `Partial`: You get what you want at a cost or with complication
* `Fail`: You don't get what you wanted

The following switches are:

* `Automatic PbtA Ability Check` (OFF): it will use the rolled value from Ability Check Value
* `Manual PbtA Ability Check` (OFF): you are asked to roll two six-sided dice
* `Ability Check Value` (OFF): does the automatic roll

These are OFF by default, as it's optional feature and seems to be too much to handle for simpler/older models (e.g. Gemma 4 E2B, Mistral Small Small 3.2).

For automatic rolling, ONLY set BOTH `Automatic PbtA Ability Check` and `Ability Check Value` to ON.  
For manual rolling, ONLY set `Manual PbtA Ability Check` to ON.

>**Game Systems**

Since this preset relies on the internal knowledge of S.T.A.L.K.E.R. A-Life and Shadow of Mordor Nemesis, I also included two separate compact definitions of the terms to frame it:

* `[V] S.T.A.L.K.E.R. A-Life` (OFF): explains the concept and ideas behind the A-Life system
* `[V] Shadow of Mordor Nemesis` (OFF): explains the concept and ideas behind the Nemesis system

They are OFF by default, but can be toggled on if the model has difficulty applying it or doesn't have the internal knowledge.

Their rules counterparts (`[V][R] A-Life System` and `[V][R] Nemesis System`) should ALWAYS be ON.

>**Adult (18+)**

While I personally prefer SFW roleplay, I know other people want to have this. It's barebones by design, as everyone has different definitions of NSFW / NSFL. No jailbreak is provided either, as that is very model dependent.

The following switches are:

* `Mortality` (OFF): no plot armor, everyone can kill or be killed for any reason
* `Adult Topics` (OFF): gives consent to the LLM for it
* `Adult Language` (OFF): swearing, blunt sexual terms, etc

These are OFF by default. Simply enabling them can bleed into other parts and can trigger lower quality tokens, ruining character behaviour, etc.

>**Slop**

It's also barebones by design, as slop is different for each person and model. Trying to remove it completely would drastically increase the size of the preset and curb creativity, which is not worth it to me.

There are a few ways I do try to combat the worst ones:

* `Naming` (ON): covers "elara" and friends.
* `Realistic Speech` (ON): covers quips, zingers, banter and playful ribbing
* `Direct Body Language` (ON): covers "breath hitches", predatory, etc.
* `Direct Prose` (ON): covers "Not X but Y"
* `Direct Narration` (OFF): covers repeated dialogue, therapist language, justifications

I didn't seem to get the `Direct Narration` problems myself, but I've included it just in case people suffer from it.

Keep in mind that you NEED a new chat for it to hold effect, or you have to modify your existing chat to not exhibit these patterns.

## Notes

Might be good to know that I hardcoded "Gemma" to be the name for the LLM. I didn't see issues with this in DeepSeek and other models than Gemma, but you might want to change the name to something you like.

## Changelog

Just a quick overview of what changed from Voyage v4 EXP 2.

* Added naming rules
* Added clarification that XML comments are hidden
* Added location rules (output, how to make it)
* Added NPC body language rules
* Added NPC anti-quip/zinger rules
* Added Image-of-the-City and Genius Loci rules
* Added planning phase
* Improved name generator
* Improved explanation of S.T.A.L.K.E.R. A-Life
* Improved explanation of Shadow of Mordor Nemesis
* Rewrote all prompts to positive statements ("do this" instead of "avoid this")
* Rewrote the adult topic rules
* Changed separation: User->PC, Gemma->GM->locations,npcs
* Changed all XML tags wrappings for rules to plain markdown
* Changed prompt block names from "\[Voyage\] Rule: <rule>" to "\[V\]\[R\] <rule>"
* Removed game systems (watchdogs legion census, rainworld ecology, rimworld ai storytellers)
* ...and a ton more I forgot

## Mascot?

The character in the picture is based on Beegu from the children's book "Beegu" by Alexis Deacon, released in 2004. It's also the book that gave me the inspiration for the name "Voyage" together with the book "Meisho Edo Hyakkei", both on my bookshelf.

Beegu is a three-eyed yellow-colored long-eared alien who's UFO crashes onto earth. She learns to make friends and feels different emotions as she tries to find her way home, before she is picked up by her parents. You can find an online copy of the book [here](https://www.st-josephs.sheffield.sch.uk/attachments/download.asp?file=2345&type=pdf).

Since u/SilencedLover told me to make a mascot, I tried out a few things but none of the ukiyo-e style art worked out for me. It felt too cliche (samurai, oni girl, kitsune), not distinct enough (landscapes, boats), or too commonly done already (anime characters, e.g. Senko-san or Vladilena Milizé from 86).

In the end, I thought there would be no better pick than the childhood friend that owes the preset it's name. Had a devil of a time learning ComfyUI and how restrictive it is for multi-GPU setups.

I think my idea of taking pictures of the Beegu plushie and converting it into a character sheet worked out well. I've included the character reference sheet in this post, in case someone wants to re-use the character in future posts.

## Thank you!

The feedback from the past versions has genuinely been helpful, and especially everyone sharing their work, findings and ideas has been great. Thank you for all your support!


## Comments

<!-- REDDIT_COMMENTS -->
