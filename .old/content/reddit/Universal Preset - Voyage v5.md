# Universal Preset: Voyage v5

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 97 upvotes · **Date:** October 10, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/universal_preset_voyage_v5/

---

Hey everyone,

As always, English isn't my native language, and feedback is very much welcome!

I intended to release Voyage v4 after reading the september prompt discussion ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wpp0yn/discussing_prompting_techniques_september/)) and fixing up a couple of things in Voyage v4 Exp ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wnana0/gemma_4_preset_voyage_v4exp/)), but all the changes keep piling up and I did way too much again.

There has been quite a bit of experimentation this time! I'll focus on the preset, and share my findings in the october prompt discussions post here: ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/)).

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

I only support SillyTaven for now (as that is what I use), but if there is real demand I don't mind looking into other frontends.

# What is Voyage?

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

# Model Compatibility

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

# Context and output

Different models have different needs:

* Default is 32K context and 4K output
* For simpler/older local LLMs, change context to 16K (Mistral Small 3.2 derivatives, Gemma 4 E2B/E4B) or 8K (Nemo and Llama derivatives) and output to 1K
* For Cloud LLMs, change context to 128K and and output to 16K

I recommend against using the full context window. Even modern cloud LLMs suffer coherency issues past 128K due to their attention architecture (e.g. lightning indexer). See MRCR v2 8-needle benchmarks.

# Switches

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

# Notes

Might be good to know that I hardcoded "Gemma" to be the name for the LLM. I didn't see issues with this in DeepSeek and other models than Gemma, but you might want to change the name to something you like.

# Changelog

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

# Mascot?

The character in the picture is based on Beegu from the children's book "Beegu" by Alexis Deacon, released in 2004. It's also the book that gave me the inspiration for the name "Voyage" together with the book "Meisho Edo Hyakkei", both on my bookshelf.

Beegu is a three-eyed yellow-colored long-eared alien who's UFO crashes onto earth. She learns to make friends and feels different emotions as she tries to find her way home, before she is picked up by her parents. You can find an online copy of the book [here](https://www.st-josephs.sheffield.sch.uk/attachments/download.asp?file=2345&type=pdf).

Since u/SilencedLover told me to make a mascot, I tried out a few things but none of the ukiyo-e style art worked out for me. It felt too cliche (samurai, oni girl, kitsune), not distinct enough (landscapes, boats), or too commonly done already (anime characters, e.g. Senko-san or Vladilena Milizé from 86).

In the end, I thought there would be no better pick than the childhood friend that owes the preset it's name. Had a devil of a time learning ComfyUI and how restrictive it is for multi-GPU setups.

I think my idea of taking pictures of the Beegu plushie and converting it into a character sheet worked out well. I've included the character reference sheet in this post, in case someone wants to re-use the character in future posts.

# Thank you!

The feedback from the past versions has genuinely been helpful, and especially everyone sharing their work, findings and ideas has been great. Thank you for all your support!

---

## Comments (14 fetched)

---

**u/Erragon12** · 9 points · Oct 10, 2026

Legendary refresh pull right there 😂 that's a one massive upgrade from the v4 exp2 it seems, definitely gonna take it for a spin!

---

> **u/Kahvana** · 5 points

> The fact that I got Gemma 4 E2B IT QAT to be somewhat consistent is already a huge improvement!
> 
> But yeah, it is a real upgrade. Hope you'll like it, and please share your thoughts! I kept your feedback from last time in mind.
> 
> Also, happy cake day!

> > **u/Erragon12** · 2 points

> > Oh, i really appreciate that NSFW addition! i will make sure to report as usual and...thank you? though my cake day was in august...so...yeah, don't know what's happening here 🤣

> > > **u/Erragon12** · 1 points

> > > Oh...i made the account on that day, that explains everything XD dammit, i was living for 8 years thinking it's a birthday thing. even though i don't recall giving them my birth date, lol.

> > > > **u/Any_Arugula_6492** · 3 points

> > > > hello there fellow 8-year-old 😂

> > > > > **u/Erragon12** · 3 points

> > > > > Howdy partner! i don't feel like it's been 8 years at all! well...aside for my back sometimes 😂

> > > > **u/Kahvana** · 1 points

> > > > I think the cake appears next to your name when your profile was created. I guess it's to celerbrate the profile age? 8 years is one hell of a time tho!

> > > > > **u/Erragon12** · 2 points

> > > > > Yup, Google cleared it up xd i mean...they don't really explain that. And i just want to give my first impressions of v5...it might be the best version of Voyage so far, i didn't expected PEGI to be a good jailbreak, lmao.

> > **u/Erragon12** · 1 points

> > Should we use both A-Life system and Nemesis system? or only one should be turned on?

> > > **u/Kahvana** · 2 points

> > > Both should be active!
> > > 
> > > Though, their non-rule version (OFF by default) should NOT be enabled when using Gemma 4 (E2B, E4B, 12B, 26B-A4B, 31B) or cloud models.
> > > 
> > > These are meant for LLMs that struggle with the concepts (Qwen 3.x, Mistral Small 3.2, Magistral Small, etc).
> > > 
> > > Visual example:
> > > 
> > > https://preview.redd.it/fdr7ypc99puh1.png?width=444&format=png&auto=webp&s=d741072ff24d0b522d19543f507356349010c9eb
> > > 
> > > Here:
> > > 
> > > * `[V] S.T.A.L.K.E.R. A-Life` is OFF by default. It explains the concepts to LLMs lacking the build-in knowledge on the topic when turned ON.
> > > * `[V][R] A-Life System is` ON (by default), and instructs the LLM to use the system. This should ALWAYS be ON.
> > > * ditto for Nemesis
> > > 
> > > Hope that helps!
> > > 
> > > \[edit\] clarified it in the post as well, good catch!

> > > > **u/Erragon12** · 1 points

> > > > Ah, i see how it is...then i have to turn off those instructions for smaller models, thanks for the clarification.

**u/Escalante_jm** · 4 points · Oct 10, 2026

Love the mascot!!!

---

> **u/Kahvana** · 5 points

> Thank you so much!

**u/Critical-Rope-5636** · 4 points · Oct 11, 2026

Will be checking this soon, thank you!

Does this at least reduce things like "not x, but y" "didn't x; they y" "didn't x. Instead, they y" 

This is the problem I'm having with Gemma 31 B-it (I don't use local.) I don't mind it here and there, but it will always do this style without fail. I just chalked it up to me having "skill issues" which is a shame, I want to do more stories with it. 

---

> **u/Kahvana** · 8 points

> >Does this at least reduce things like "not x, but y" "didn't x; they y" "didn't x. Instead, they y"
> 
> Reduce, yes! Remove, sadly not...
> 
> "Didn't x. Instead, they did y" is so deep-fried into Gemma 4, that I would have to waste like 500 tokens to reduce it to a tasteful amount (which is not worth it to me). I did get it to be reduced in Voyage v5, but you might need to reroll once or twice occationally.
> 
> It should reduce "not x, but y" and "didn't x; they y" to a tasteful amount however, as long as you use the preset it in a clean chat.
> 
> If other local users have this problem, finetunes like Scotoma 2 31B ([link](https://huggingface.co/ReadyArt/gemma-4-31B-it-scotoma-2)) and StyleTune 31B ([link](https://huggingface.co/ReadyArt/gemma-4-31B-it-scotoma-2)) do get fully rid of it. There is also a styletune of 26B-A4B of ([link](https://huggingface.co/Gryphe/Gemma-4-26B-A4B-StyleTune-V2)) and 12B ([link](https://huggingface.co/Gryphe/Gemma-4-12B-StyleTune)).
> 
> In case you do want to try curb it out, the closest I got was with my Eval-v1 preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1vpv8nk/generic_preset_eval_v1/)) where I managed to reduce it to once every 10 messages or so. You need ALL these, including their examples:
> 
> * [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L634](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L634)
> * [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L648](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L648)
> * [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L662](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L662)
> * [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L676](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L676)
> * [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L690](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L690)
> * [https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L326](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Eval-Generic-v1.0.json#L326)
> 
> \[EDIT\]
> 
> You can copy-paste them over into Voyage v5, just change the XML tag structure to use the markdown rules format I use.
> 
> From this:
> 
>     <rule_example>
>     rule description
>     
>     [PRS-: the bad example]
>     [PRS+: the good example]
>     </rule_example>
> 
> To this:
> 
>     # Rule: Example
>     rule description
>     examples:
>     * Bad:
>       * the bad example
>     * Good:
>       * the good example
> 
> Hope that helps!

> > **u/Critical-Rope-5636** · 6 points

> > Woah, there's a lot of useful things here, thank you once again! As long as I can reduce it to a significant amount, I will use Gemma again! 

> > > **u/Kahvana** · 7 points

> > > Stupid question maybe, but why are you being downvoted? You asked a normal question in both instances, so I don't get it...
> > > 
> > > Happy to help though! Give Voyage v5 a try, and otherwise use the prompts from Eval v1 I linked inside Voyage v5. I'm sure you'll have a good time!

> > > > **u/Critical-Rope-5636** · 3 points

> > > > Not a stupid question at all. Didn't even know I was being downvoted and to be honest, not bothered by it, maybe it's because I don't use local for Gemma? Ha! 
> > > > 
> > > > But I appreciate that, going to try out the new Voyage and Eval!

> > > > > **u/Kahvana** · 3 points

> > > > > Thank you very much for giving it a try!
> > > > > 
> > > > > Please let me know what you think of the preset(s), it helps me improve the next version!

**u/Salty-Risk-1862** · 3 points · Oct 11, 2026

I really, really like this preset. This honestly might be my favorite to use as I find it adheres to the character card the closest out of any of them. The narration also feels in tune with the characters I roleplay with, and it reminds me of rping back during JAI days when it felt like I was talking with a character and not just to the LLM. 

NSFW: I can't do it even with the toggles, but I copy/pasted FF's prompt and got it working, and it doesn't bleed into the roleplay after the scene is over.

---

> **u/Kahvana** · 1 points

> Very glad to hear you like the preset!
> 
> Which model(s) do you use the preset with? And what would you like to see improved in the next version?

> > **u/Salty-Risk-1862** · 2 points

> > I use GLM 5.3 Flash currently. As for improvements, I'm not sure! I like it the way it is: modular, low-token, great card adherence....

**u/WaveRider626** · 2 points · Oct 10, 2026

What does the \[V\] and \[R\] stand for in the preset's prompts names? Oh and do you recommend thinking or non-thinking for the model? I'm currently running a G4-MeroMero-26B-A4B variant. (Only have 12GB VRAM, 32GB System RAM)

---

> **u/Kahvana** · 1 points

> Good questions!
> 
> * `[V]` means it's a prompt from the Voyage preset.
> * `[R]` means it's a rule that will be recalled by the post-history instruction `[V] Recall Rules`. Those prompts always start with `## Rule:`  .
> 
> (also yes, that means you can add your own rules to the preset, and have them recalled!)
> 
> I recommend thinking to be enabled, unless you experience looping. I personally didn't but someone reported it.
> 
> 12GB VRAM and 32GB RAM is still very nice!
> 
> If you feel up for it, I recommend you give [Gemma 4 26B-A4B IT QAT](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF) a try; it's quite a bit smarter and my preset has been developed with it in mind.

> > **u/WaveRider626** · 1 points

> > Thanks, I'll give it a try. (I see that it has MTP. I'll give that a try as well.) Thank you for the information and the recommendations.

**u/multikertwigo** · 2 points · Oct 13, 2026

This preset is the best I've tried with Gemma 4 31B (after a minor tweaks like adding inline image generation and disabling a few rules). Thank you! Please keep up the great work.

---

> **u/Kahvana** · 2 points

> Thank you too for trying my work!
> 
> What did you like and what would you like to see improved in the next version?

> > **u/multikertwigo** · 2 points

> > Most of all, I liked how it advances the story. The pacing feels just right - not too slow and not too fast. Also, I don't have to use OOC at all and beg it to make progress. It just happens, which is really great!
> > 
> > What I did not like - but that's not the preset's fault - is that different characters with similar behavior patterns speak \*exactly\* the same. Like, in the RP, there are two women who have never met and who have feelings for my persona. They use very similar words and phrases. Without knowing who is speaking, it's impossible to tell those two characters apart. But it has happened with any preset I've tried on Gemma so far, so I'm not sure if it can be easily fixed. Small detail: I play with the game master card which creates NPCs (no lore book whatsoever), maybe that's a part of the problem. But I don't like lore books.

**u/SilencedLover** · 4 points · Oct 10, 2026

Thanks for making a new mascot and changing prompt block names! I'm sure the latter will especially help with a lot of cloud model users. I'll try v5 and write my feedback 

---

> **u/Kahvana** · 1 points

> Thanks for the feedback you gave earlier on that, and looking forward to see your feedback!

> > **u/SilencedLover** · 1 points

> > My GLM and Kimi sub ended and I didn't bother to renew it so... I can't test it. Sorry!

> > > **u/Kahvana** · 1 points

> > > No worries, thank you regardless!

> > > > **u/SilencedLover** · 1 points

> > > > This is very sad 😭 
> > > > 
> > > > Sorry Kahvana, I couldn't deliver!

> > > > > **u/Kahvana** · 1 points

> > > > > Hmmm, if you want, I can look into setting up a mistral account you can borrow from me with some credits for glm 5.3? Depends on if they support paypal or ideal, that is.
> > > > > 
> > > > > In return, help me out with my own presets comparison on gemma 4 31b, specifically cute generated art :)

> > > > > > **u/SilencedLover** · 1 points

> > > > > > > if you want, I can look into setting up a mistral account you can borrow from me with some credits for glm 5.3?
> > > > > > 
> > > > > > I can't, I CAN'T do this! 😭 I don't want to strain you 💔 Sorry Kahvana
> > > > > > 
> > > > > > > help me out with my own presets comparison on gemma 4 31b, specifically cute generated art :) 
> > > > > > 
> > > > > > Yes I'm excited to do that! I've been useless for too long here

> > > > > > > **u/Kahvana** · 1 points

> > > > > > > https://preview.redd.it/gm39d5dtjgvh1.png?width=900&format=png&auto=webp&s=3a7e1fc440f78d75c923271b5225f06864ea667a
> > > > > > > 
> > > > > > > What might be fun (and something I wanted to work on later but it doesn't have to be me) is to have the characters from presets in a character reference sheet format, so it'll be easier to later generate them in new poses for crossover posts.
> > > > > > > 
> > > > > > > For example Sola from the Sola preset, Paige from Writer's block, Megumin from megumin, ancient-access's snake brain from multiple angles, etc!
> > > > > > > 
> > > > > > > Maybe an announcement post would be better so others can contribute to it?
> > > > > > > 
> > > > > > > My goal's going to do a roundup of all these presets on Gemma 4 31B (only their latest version):  
> > > > > > > [https://www.reddit.com/r/SillyTavernAI/comments/1x15w85/presets\_lineages/](https://www.reddit.com/r/SillyTavernAI/comments/1x15w85/presets_lineages/)
> > > > > > > 
> > > > > > > Might give some fun insights!
> > > > > > > 
> > > > > > > >I can't, I CAN'T do this! 😭 I don't want to strain you 💔 Sorry Kahvana
> > > > > > > 
> > > > > > > That's fine, I can understand that, no worries!
> > > > > > > 
> > > > > > > If beegu could secretly sneak into the post to just wave hi at the audience, that would be really cute too!

> > > > > > > > **u/SilencedLover** · 1 points

> > > > > > > > I'm all for it but... can we not talk about this in DMs or something? I feel like that's not the place here 

> > > > > > > > > **u/Kahvana** · 1 points

> > > > > > > > > Sure!

> **u/Kahvana** · 2 points

> Thank you for trying! Can you share the bits that causes looping for you? Which model(s)? I never had this over the 2000+ messages across multiple models (at least 100 per conversation).

> **u/Kahvana** · 1 points

> Are you using Gemma 4 12B or Gemma 4 26B-A4B? If so, you might want to turn off their thinking when it causes looping. They are for whatever reason REALLY insecure. Session size doesn’t matter.

**u/Luuukxz666** · 1 points · Oct 11, 2026

works incredibly well with Gemini 3.0 Flash, i did several tests with several models, local and in the cloud, this is really REALLY good.

---

> **u/Kahvana** · 1 points

> Glad to hear that you enjoy it!
> 
> What do you like or find good, and what would you like to see improved in the next version?
> 
> \[edit\] also not sure why you got downvoted there, I appricate your comment!

> **u/Kahvana** · 1 points

> Did you just write a description without giving Gemma something to move the scene with?
> 
> e.g. “Today is a sunny day. The clouds are beautiful.”
> 
> That’s the only moments that happens to me.
> 
> It helps to write: “Today is a sunny day, so I go to the nearest bar and open the door.”

> > > **u/Kahvana** · 1 points

> > > Okay, that is really interesting! I might need to tighten up the wording in some places.
> > > 
> > > Do you have conversation snippets and (redacted) thinking blocks for me to inspect? These would help me with debugging. Screenshots would work.
> > > 
> > > Thanks for your report, appriciated!

**u/Business-Metal-1632** · 1 points · Oct 12, 2026

Hi I wanna try it on janitor ai how do I use it?

---

> **u/Kahvana** · 1 points

> I’ve never used JAI, I don’t think it supports sillytavern presets. Sorry!
> 
> Your best bet is to ask an online ai (e.g. chat.deepseek.com) to extract the prompts from the preset and to put it together yourself.

> **u/saikoPusit** · 1 points

> I just copy-paste it on custom prompt, using it with gemini 3.7/ 3.8 flash
> 
> edit: using the voyage 4 exp 1, I like it more

> > **u/Kahvana** · 1 points

> > Hey thanks for the feedback! What do you like more of Voyage v4-exp1 compared to Voyage-v5?

> > > **u/saikoPusit** · 1 points

> > > the responses are more natural for me

**u/dragonfly427** · 1 points · Oct 13, 2026

Does anyone else have an issue of the gm wanting to roll in situations that make no sense? Something as simple as using an app on a phone has them rolling to see if the phone glitches.

---

> **u/Kahvana** · 1 points

> It’s a “weird” or “unusual” situation, so the GM wants to roll.
> 
> You can edit the “automatic pbta ability check” prompt to remove those two words, and it will want to roll only when it’s important to.
> 
> You can also prompt “OOC: don’t roll for situations like x,y,z” and “OOC: rewind. Proceed as if you didn’t roll.” whenever it comes up.

> > **u/dragonfly427** · 1 points

> > I assume you mean the 'Automatic PbtA Ability Check' as the 'automatic pbta ability roll' doesn't exist nor does the word unusal and I have tried wording it in many different ways to no luck. Used words in the no-rolling category like: Mundane, so simple there's no reasonable way to fail doing it, and such words. Gonna try more variations to see if any words stick, but the LLM really wants to roll with a failure chance.

> > > **u/Kahvana** · 1 points

> > > Yeah its indeed that! Sorry, typed that from memory. It’s past midnight here! Edited my comment above. Thanks!

> **u/Kahvana** · 1 points

> Glad to hear!
> 
> If you don't mind me asking: Which other presets did you try, what do you like of Voyage v5, and what would you like to see improved?
