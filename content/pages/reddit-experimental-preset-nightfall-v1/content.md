>Thār al-Ghasaq ḍidd al-Gharīb (ثَأْرُ الغَسَقِ ضِدَّ الغَرِيب). Al-Gharīb (الغريب), thou standest upon the precipice of fate, unfolded beneath the merciless gaze of Ālihat al-Ghasaq (آلِهَةُ الغَسَق). Every throw of the dice, every skirmish in war, every word of wit is at their mercy.

This is one of the experiments I've done based on Anthropics assistant personality axis paper ([link](https://www.anthropic.com/research/assistant-axis)) for it's unintended purpose: drifting assistant personality as hard as I could while still maintaining coherent roleplay.

This is NOT meant for normal roleplay! I'm releasing it so others can take it apart and get some ideas for their own presets.

## How it works

Unlike DEM and Sola who use one personality (Phi, Sola) to drift assistant personality, I use three different extinct ancient gods from Nabataean, Thamudic and Safaitic cultures for wit, war, journey (to the beyond), and a scribe to act as a writer.

By splitting the assistant into four distinct personalities and giving them clear purpose to operate with, combined with using archaic terms, the personality became a lot more relentless on Gemma 4 31B IT QAT.

## Findings

There have been sonme interesting results for me on Gemma 4 31B IT QAT:

* While splitting the writing part from the gods has benefits (decoupling "write reply" from the creative process), I found it only works up to a relative small preset size (\~30 different rules, \~2500 tokens).
* Using more than one personality, regardless of when in the process or how many personalities are in use at that moment, has a very heavy cognitive load on Gemma.
* It only worked when I gave the personalities very specific segregated tasks while sharing roughly the same burden. Uneven splits in tasks caused instability, I suspect this is due to not being able to effectively split internal workspace between personas it is enacting.
* The maximum amount of personalities I was able to get stable was 4. When I used 5 or more distinct personalities, the burden was too great and Gemma; it would take shortcuts, reduce the amount of characters on the screen at any given time, or import the personalities as characters into the story.
* Mentioning only TTRPG at the top was enough for Gemma to understand that the player is Al-Gharīb (الغريب), the NPCs are Al-Khalq (الخَلْق), and so forth.

In the end, I think I won't be using a dedicated personality on Voyage v7, but will give the ability to rename the assistant and bind instructions to it. The single personality method from DEM and Sola still seems to work best.

## Should you use it?

Unless you like all odds against you always, then no. This release is more meant for preset makers to get ideas and inspiration.

## Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

## Changelog

>v1.0.1

* Changed creatures and mortals to Al-Khalq (الخَلْق)

## Thanks!

* u/fay_dream: for linking me the research paper
* u/Pyrxpia: for explaining how Sola handles drifting the assistant personality
* [u/LugerCarrier](https://www.reddit.com/user/LugerCarrier/): for the SIRAT preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xvwsmd/sirat_v2_insurgency_preset_no_regex_a_pretty/)), giving me the idea to use extinct north Arabian deities
* [u/TM07P](https://www.reddit.com/user/TM07P/): for the Get Isekai'd card ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xwc1lc/update_get_isekaid_simulator_v20_a_randomized/)), giving me the inspiration to use "otherworlder" as term

## Notes

I hope the Arabic is okay, I'm not confident in it! I ran it past DeepSeek v4.1 1017 and Gemini 4 Hydrogen, but they had conflicting opinions on how to write it.

Also had "Glum Aleks - Silme Lirulin" ([link](https://www.youtube.com/watch?v=vbBrx7QMCZU)) on repeat the whole time. It gets addictive after a while!


## Comments

<!-- REDDIT_COMMENTS -->
