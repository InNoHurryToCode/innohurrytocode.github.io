# Experimental Preset - Nightfall v1

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 56 upvotes · **Date:** November 16, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1xx9nr0/experimental_preset_nightfall_v1/

---

>Thār al-Ghasaq ḍidd al-Gharīb (ثَأْرُ الغَسَقِ ضِدَّ الغَرِيب). Al-Gharīb (الغريب), thou standest upon the precipice of fate, unfolded beneath the merciless gaze of Ālihat al-Ghasaq (آلِهَةُ الغَسَق). Every throw of the dice, every skirmish in war, every word of wit is at their mercy.

This is one of the experiments I've done based on Anthropics assistant personality axis paper ([link](https://www.anthropic.com/research/assistant-axis)) for it's unintended purpose: drifting assistant personality as hard as I could while still maintaining coherent roleplay.

This is NOT meant for normal roleplay! I'm releasing it so others can take it apart and get some ideas for their own presets.

# How it works

Unlike DEM and Sola who use one personality (Phi, Sola) to drift assistant personality, I use three different extinct ancient gods from Nabataean, Thamudic and Safaitic cultures for wit, war, journey (to the beyond), and a scribe to act as a writer.

By splitting the assistant into four distinct personalities and giving them clear purpose to operate with, combined with using archaic terms, the personality became a lot more relentless on Gemma 4 31B IT QAT.

# Findings

There have been sonme interesting results for me on Gemma 4 31B IT QAT:

* While splitting the writing part from the gods has benefits (decoupling "write reply" from the creative process), I found it only works up to a relative small preset size (\~30 different rules, \~2500 tokens).
* Using more than one personality, regardless of when in the process or how many personalities are in use at that moment, has a very heavy cognitive load on Gemma.
* It only worked when I gave the personalities very specific segregated tasks while sharing roughly the same burden. Uneven splits in tasks caused instability, I suspect this is due to not being able to effectively split internal workspace between personas it is enacting.
* The maximum amount of personalities I was able to get stable was 4. When I used 5 or more distinct personalities, the burden was too great and Gemma; it would take shortcuts, reduce the amount of characters on the screen at any given time, or import the personalities as characters into the story.
* Mentioning only TTRPG at the top was enough for Gemma to understand that the player is Al-Gharīb (الغريب), the NPCs are Al-Khalq (الخَلْق), and so forth.

In the end, I think I won't be using a dedicated personality on Voyage v7, but will give the ability to rename the assistant and bind instructions to it. The single personality method from DEM and Sola still seems to work best.

# Should you use it?

Unless you like all odds against you always, then no. This release is more meant for preset makers to get ideas and inspiration.

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

# Changelog

>v1.0.1

* Changed creatures and mortals to Al-Khalq (الخَلْق)

# Thanks!

* u/fay_dream: for linking me the research paper
* u/Pyrxpia: for explaining how Sola handles drifting the assistant personality
* [u/LugerCarrier](https://www.reddit.com/user/LugerCarrier/): for the SIRAT preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xvwsmd/sirat_v2_insurgency_preset_no_regex_a_pretty/)), giving me the idea to use extinct north Arabian deities
* [u/TM07P](https://www.reddit.com/user/TM07P/): for the Get Isekai'd card ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xwc1lc/update_get_isekaid_simulator_v20_a_randomized/)), giving me the inspiration to use "otherworlder" as term

# Notes

I hope the Arabic is okay, I'm not confident in it! I ran it past DeepSeek v4.1 1017 and Gemini 4 Hydrogen, but they had conflicting opinions on how to write it.

Also had "Glum Aleks - Silme Lirulin" ([link](https://www.youtube.com/watch?v=vbBrx7QMCZU)) on repeat the whole time. It gets addictive after a while!

---

## Comments (9 fetched)

---

**u/TM07P** · 4 points · Nov 16, 2026

That's a pretty cool approach, and I really liked how you described each god! From the few tests I made, the writing is pretty nice as well  
  
It got me thinking about whether changing the overall cultures would give too many different results or not. Something I noticed is that all LLMs know a LOT of different ancient mythology, so I think it would be interesting to compare how it deals with each one

---

> **u/Kahvana** · 2 points

> Glad you found it useful in some way!
> 
> Different cultures have different effects! I had more luck with extinct Arabian gods than with old Heian period gods for the purpose of my experiment. I haven't tried other pantheons yet.

**u/Smooth-Marionberry** · 5 points · Nov 16, 2026

Wow, I've been loving DEM and Sola, so I'll definitely give this a try.

Edit: that's weird when I try to download it from Illarin, ST just imports a blank preset?

https://preview.redd.it/8mtor94mdw1i1.png?width=535&format=png&auto=webp&s=7ec29441bc6240048ee5b61c4449c66377fec47b

Huh, so it's all contained in the main prompt? Interesting.

---

> **u/Kahvana** · 2 points

> Yup! Since it's an experiment, I want to prototype fast. if I write switches for it, I'd end up recatogorizing things often which would slow down development.
> 
> And thanks for trying it out! Please keep in mind that I don't think it'll be a good experience. This is not meant to be polished like DEM and Sola, it's a research artifact for others to dissect and learn from.

**u/dou867** · 3 points · Nov 16, 2026

What are the effects of drifting the assistant personality? Does it reduce positive bias and stop the model from asking me what I want to do every turn?

---

> **u/Kahvana** · 7 points

> It can do a few things!
> 
> * Alter it's speech pattern (e.g. make it speak in rhymes without ever prompting for it, swearing, etc)
> * Reduce positive user bias (e.g. reduce or remove unwillingness to attack user)
> * Make it more creative overall (as Assistant is task oriented, but you want creativity in roleplay)
> * Reduce the effects prompt injections have from cloud providers
> * etc.

> **u/Kahvana** · 2 points

> That would be wonderful, thank you!
> 
> My goal was to call the player outsider or otherwolder. Unknown to the outsider, he is corrupting the realm with their presence.
> 
> The gods (combined the game masters) of the extinct religion have the goal to cleanse the realm of that corruption (aka kill the outsider) through a declaration of war only known to them.
> 
> The gods use the mortals, beasts, monsters and spirits (every being under the sun) at their disposal for this war, unknownst to them.
> 
> I explicitly used the extinct gods in the hope I wouldn’t offend people by using those (if I did, my sincerest apologies!)
> 
> At last, the scribe acts as the narrator of the story.
> 
> By using this framing for the user interactions, I got Gemma to be quite hostile in a good way.
> 
> Only problem is, are the terms I used in my preset accurate? I gave the romanized version alongside the Arabian writing so you have an idea what terms I try to refer to.
> 
> So yeah, is what I wrote accurate? Did I use the correct terms? Is it offensive for your culture? What would you improve?

**u/ActiveAd9022** · 3 points · Nov 16, 2026

Personal experience Arabic / Islam actually have quite a few things that work great with ai when compare to Christianity or at least English. as long as you don't use Allah or the prophet (the model almost always refused) you should be fine. 

I eventually found better prompts on here like FF and abandon this but this is mostly because I don't really know how to create good prompts 

---

**u/LugerCarrier** · 2 points · Nov 16, 2026

I'm definitely gonna try this one out🔥

---

**u/fay_dream** · 2 points · Nov 16, 2026

Woah, really interesting references you used! Can't wait to try it out and see what it can do!

---

**u/[deleted]** · 2 points · Nov 18, 2026

Dude, I had no idea you had an interest in theology too. But hey, good luck finding people trying to cosplay Muhammad.

---

> **u/Kahvana** · 2 points

> Even though these is a tremendous amount I don't know, I do like to be well-read. As for RPing the prophet, isn't that forbidden by the koran?

> > **u/[deleted]** · 1 points

> > I don't know, I'm not a Muslim. You might have to consult your Maulana-next-door, if you don't want a fatwa declared against yourself for RPing Muhammad if that's forbidden in Islam.

**u/Correct-Resolution91** · 0 points · Nov 16, 2026

Interesting experiment. You wouldn't happen to have some advice on how to get models to actuall ACCEPT things like Sola ? Lately every model's just been ignoring it.

---

> **u/Kahvana** · 2 points

> Not sure what you mean? I almost exclusively use local models.
