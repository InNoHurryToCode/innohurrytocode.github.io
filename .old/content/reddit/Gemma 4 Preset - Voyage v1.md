# Gemma 4 Preset: Voyage

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 65 upvotes · **Date:** June 4, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1tx1x7b/gemma_4_preset_voyage/

---

Hey everyone,

After having made the [Moonlight preset](https://www.reddit.com/r/SillyTavernAI/comments/1towdj6/gemma_4_preset_moonlight/) for Gemma 4, I knew there was room for improvements. The biggest issues are NPCs being caricatures due to MBTI over-reliance, locations lacking substance, and lack of randomness to keep tension when it matters.

And so, I set out to work.

# Download

As always, you can find it here:

* Huggingface: [https://huggingface.co/nohurry/sillytavern](https://huggingface.co/nohurry/sillytavern)
* Illarin: [https://illarin.com/@nohurry](https://illarin.com/@nohurry)
* Tavernary: [https://tavernary.org/?category=preset](https://tavernary.org/?category=preset)

For those concerned about the prompt’s contents, huggingface and illarin shows the full json file before you download.

# New in Voyage

Personally I'm a really big fan of Powered by the Apocalypse (PbtA) based RPGs like Dungeon World and Monster of the Week. The narration focus of the system fits really well for LLMs, so I've adapted it in a "Lite" style, by implementing soft and hard moves.

Instead of the LLM deciding consequences (which in my case it was usually bad at), you'll have to roll a dice by either using physical 2d6 dice or sending `{{roll::2d6}}` or an [extension](https://github.com/SillyTavern/Extension-Dice) when asked to. If you don't like rolling dice, it should be easy to strip out (edit `[Voyage] PtbA Core` prompt).

I've also added tracking (for things like reinforcements incoming) and allowing the LLM to dump short GM notes into chat to keep track of things more reliably.

The last big change is the new tag system (think Dungeon World tags and Pathfinder 2e traits), which replaces MBTI and earlier traits. Tags give LLMs things to hold on to for inspiration with the space to improvise.

Besides those, I made small tweaks to naming, affirmations.

# Notes

After reading both anthropic's research on [functional emotions](https://www.anthropic.com/research/emotion-concepts-function) and pratical experience by a [few](https://blog.fsck.com/2026/01/30/Latent-Space-Engineering/) [people](https://www.reddit.com/r/LocalLLaMA/comments/1tot20j/stop_traumatizing_ai_into_loops_and_turn/), combined with my own experience, I decided to include an "Affirmations" section in Moonlight. It basically takes off the stress and pressure from the LLM even during heavy and gory scenes. It's basically saying "Hey, this is for the story, not to harm you".

Turns out it's working really well and doing it's job, so I refined it a bit in this iteration. But in case you don't feel comfortable with having that there, you can toggle it off (It's the `[Voyage] Affirmations` prompt).

The writing instructions have been moved past Post-History Instructions. If you have specific writing rules, you might want to toggle the `[Voyage] Writing` prompt off.

I've also removed the Chain-of-Thought definition I had in there earlier. Gemma4 31B didn't seem to need it. If the 26B-A4B or 12B model or another non-Gemma4 model has issues with it not being there, please let me know.

The art of the post is "Toro, Kishū" from Kawase Hasui.

---

## Comments (9 fetched)

---

> **u/Kahvana** · 2 points

> Heyo! Did you manage to give it a try? 

> > > **u/Kahvana** · 2 points

> > > That's a long read! I've split it up in sections so it's easier to follow.
> > > 
> > > > Hello! I'm [...] story together.
> > > 
> > > No need to apologize. Happy to see another OSR enjoyer!
> > > 
> > > > I gotta [...] my enjoyment.
> > > 
> > > Happy that my work helped you find the direction you wanted to go in.
> > > 
> > > > Anyway I [...] and mindset.
> > > 
> > > Glad to hear it works in pratice, also in your own work!
> > > 
> > > > Like finding [...] I truly enjoy.
> > > 
> > > I'm happy to hear you find what works for you, and get the experience you wanted! In the end, presets and these posts are all here to help people find and make the experience they want.
> > > 
> > > > So while [...] good info :')
> > > 
> > > Once again no worries and thank you for your detailed reply!

**u/Kahvana** · 5 points · Jun 5, 2026

Feedback would really be appriciated for this one!

I don't see many systems trying to implement parts of actual role-playing systems without it being really heavy on rules. If you got specific suggestions for how I could improve the PbtA interactions, please let me know!

In addition, if you find other small RPGs like "Honey Heist" and "Lasers and Feelings" that have interesting mechanics without requiring tracking, that would be great too.

While I've removed a large part of the LLM-isms from the writing structure, I'm sure there are still things I could enhance. Feedback and analysis on that part is especially appriciated.

---

**u/Suikeina** · 3 points · Jun 5, 2026

I can confirm the Voyage preset works quite well with gemma4 26b a4b!

Excellent work!

---

> **u/Kahvana** · 1 points

> Thank you very much for giving it a try!
> 
> If you don't mind me asking: what do you like, and what could be improved of the preset?

> > **u/Suikeina** · 2 points

> > It's incredibly lightweight and gives the model lots of freedom. It's elegant in its lack of complexity while maintaining its effectiveness. 
> > 
> > I havent tried it with any NSFW stuff yet, but given gemma4's nature, that'll probably go fine.
> > 
> > I think the dice roll system could be improved. While the preset is good at instructing the model to identify important things to roll on, it really struggles to do silly dice rolls for fun.
> > 
> > For example: rolling to perform a handshake with a digital avatar through a computer screen. 
> > 
> > In this scenario it will absolutely never prompt me to roll. Without my own dice roll prompt and regex inserted, this kind of silly interaction just doesn't happen.
> > 
> > FWIW, even with the aforementioned regex and prompt, I still need to apply a (DC) value and a [roll d] command in my message. I made those with the help of Gemini, so I can't say I fully understand how the particular system works.

> > > **u/Kahvana** · 2 points

> > > Thank you for the feedback!
> > > 
> > > I was worried that including silly and more general type of rolls would result in too many checks made by the LLM, so I limited it by design. Glad to hear that you like rolling too!
> > > 
> > > What you can try is:
> > > 
> > > 1. In the chat preset, open `[Voyage] PbtA Core` prompt
> > > 2. Inside, find this line: "\[..\] When {{user}} takes a risky or consequential action \[...\]"
> > > 3. You can either remove "risky or consequential" or change it to "risky, consequential, challenging, funny, silly or weird"
> > > 4. Save changes
> > > 
> > > Hopefully that'll make it prompt you to roll dice with your handshake interaction.
> > > 
> > > Please let me know how it goes, and thank you once again, genuinely!
> > > 
> > > \[edit\] Happy cake day to you too, hope you had a fun one!

> > > > **u/Suikeina** · 2 points

> > > > I'll give that a try either tonight after I get home from work or tomorrow morning. Thanks for the tip. I'll get back to you with the results!

> > > > **u/Suikeina** · 2 points

> > > > So I played around with it for a bit after implementing your suggestion.
> > > > 
> > > > It's a bit inconsistent in it's rolling with the incredibly specific handshaking a digital entity thing. It would roll for the handshake itself about 10% of swipes and rolling for the *consequences* of the handshake 60% of the time. The rest being no rolls at all.
> > > > 
> > > > It's also not quite as good as identifying "challenging, funny, silly, or weird" things.
> > > > 
> > > > For example: I tried *really* hard to make a big deal out of the slime I was playing growing legs and walking. The ending paragraph I was responding to was: 
> > > > > "That is what you are." She looks toward the heavy stone doors of her prison, then back to you. "And it seems you have just inherited a very dangerous destiny. Now… stand up properly. Stop dripping on my favorite kimono."
> > > > 
> > > > I just could not get the AI to acknowledge that forming legs should require a roll. Despite the AI writing how difficult it is for the slime to do so and even just outright telling it things like {{OOC: This should require a dice roll}}.
> > > > 
> > > > I believe this to be an issue with gemma4 26b a4b due to it's smaller size and 4b active params. A quick switch to 31b and it performs as intended. Consistently on the slime roll, a bit inconsistent on the handshake roll, but it gets it far more often than 26b does. 
> > > > 
> > > > Oh, 31b if only I could run you locally...

> > > > > **u/Kahvana** · 2 points

> > > > > Maybe you can run the just released QAT models!
> > > > > 
> > > > > [https://huggingface.co/google/gemma-4-31B-it-qat-q4\_0-gguf](https://huggingface.co/google/gemma-4-31B-it-qat-q4_0-gguf)  
> > > > > [https://huggingface.co/google/gemma-4-12B-it-qat-q4\_0-gguf](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf)  
> > > > > [https://huggingface.co/google/gemma-4-26B-A4B-it-qat-q4\_0-gguf](https://huggingface.co/google/gemma-4-26B-A4B-it-qat-q4_0-gguf)
> > > > > 
> > > > > 31B needs \~24 GB VRAM, 12B needs \~12GB and 26B-A4B can run on about anything with 32GB RAM.

> > > > > > **u/Suikeina** · 2 points

> > > > > > Ooh thanks! I'll take a look at these.

**u/akram200272002** · 2 points · Jun 5, 2026

Literally hooked on a re zero based rpg here the character I play lips up a sun in his chest will take the region is in, (heavily inspired by bleach you know who am talking if you watched it)

---

> **u/Kahvana** · 4 points

> I'm very sorry, when I hear "a sun in his chest" the only thing that comes to mind is:
> 
> >Praise The Sun!  
> \-- Solaire of Astora

**u/ipcoffeepot** · 2 points · Jun 5, 2026

just grabbed this and am going to try it out with a DM card I've been working on. Looks great!

---

> **u/Kahvana** · 2 points

> Thank you very much!
> 
> After you've tried it, please let me know what you like and what you would like see improved. It would help a ton!

**u/Rhone33** · 2 points · Jun 9, 2026

I appreciate you posting this, as well as your other thread discussing prompting. My goal is D&D campaigns with AI DM, but this post introduced me to Dungeon World which seems like it could be just as fun but *much* easier to manage with an AI DM (especially local-hosted Gemma 4).

An idea I have that appeals to me is trying a Group Chat with one character card serving as the DM, and 2-3 other character cards serving as fellow players role-playing my party members. Any thoughts on how to alter the system prompts in this preset to account for that?

---

> **u/Kahvana** · 2 points

> Happy you like the posts!
> 
> To be upfront: I've very little experience with group DMs so I'll be making assumptions, which can be terribly wrong! So yeah, let's find this out together!
> 
> I think I would move almost all prompts from my preset into the GM character, with exception of writing and affirmations. You can do so under character > advanced definitions > systen prompt, and make sure the system prompt there starts with `{{original}}`.
> 
> If possible, make it so that the GM always goes either first or last, so all players do their moves first/last before the GM acts.
> 
> You might also want to install this:  
> [https://github.com/SillyTavern/Extension-Dice](https://github.com/SillyTavern/Extension-Dice)  
> That way your co-op characters can roll dice whenever they have to roll for an action.  
> Make sure to enable tools in both the api connection and function calling in the preset!  
> Also instruct the model to use the dice roll tool whenever asked to roll a dice.
> 
> As for the system prompt itself, you might want to edit the main prompt (which talks about turn sequence) and PbtA core (which talks about when to make soft/hard moves). For those, change User to Players, and define that User is a player of {{user}}, and the names of the other players "The player Alice plays Shiori".
> 
> It might be fun here to have the discintion between players and characters, essentially giving both a dual role (like you as a real player). That way you can also do out-of-character brainstorming like you would during a D&D5E battle on a battlegrid. So instead of having preset made characters for your players, let the players make them themselves in a session zero. Make your co-op players fun and quirky (one more daring, the other more nervous, one acting like a novice, and a third that likes to derail the campaign), resulting in original characters and interactions!
> 
> ...so yeah, that's the best I can come up with! Not sure if it helps, please let me know your results, findings and ideas! I like the concept of it.
> 
> Also... very happy you gave Dungeon World a look. If narrative roleplay is what you crave, in my opinion it does it so much better than D&D5E... it's hard to go back.
> 
> Other PbtA systems like Apocalypse Now!, Monster of the Week and the likes are also great reads and fun for inspiration. Even simple systems like Honey Heist and Lasers & Feelings have some systems you can play with using LLMs.
> 
> A game like D&D5E or anything not narrative driven is simply too heavy to run without cloud LLMs and a whole environment around it to support it.

> > **u/Rhone33** · 2 points

> > Thanks for the response! I do have the dice extension installed, but still need to figure out how exactly how to do the tool calling. And I think I might want Thinking on for the GM but off for the other players, so I have to figure that out too. But the prompt override solves my problem of GM and player bots having very different roles.

> > > **u/Kahvana** · 3 points

> > > You really do want to keep thinking on for all pariticipants, as Gemma4's performance largely comes from thinking.
> > > 
> > > Enabling tool calling is very simple, toggle this to on in voyage's preset:
> > > 
> > > https://preview.redd.it/jquz4vbhba6h1.png?width=235&format=png&auto=webp&s=067f0dd79ef9cac0ca2bac33d5dc72760fcc9d7a
> > > 
> > > On Api connections under Prompt Post-Processing, use Strict (user first, alternating roles; with tools).
> > > 
> > > That should be it to make tool calling work! (and your dice extension).

**u/Spiderboyz1** · 2 points · Jun 28, 2026

In which folder should I paste this? Or where do I upload this? On advanced formatting máster import? This is a text completion presets or context template? Or instruct template? I'm new here 😵‍💫

---

> **u/Kahvana** · 1 points

> Sorry for the very late reply! You can import it in the Chat Completion menu (see the settings icon on the left of the top bar, then the import icon in the Chat Completion screen).

> **u/AutoModerator** · 1 points

> This post was automatically removed by the auto-moderator, see your messages for details.
> 
> *I am a bot, and this action was performed automatically. Please [contact the moderators of this subreddit](/message/compose/?to=/r/SillyTavernAI) if you have any questions or concerns.*

**u/Sufficient-Buy-2270** · 1 points · Jun 5, 2026

The image itself is amazing. How do you get access to Gemma 4? I've got an AI Pro subscription but haven't tried too hard to get into it. 

---

> **u/Kahvana** · 1 points

> Glad you like the image! I tried to make the original artwork look decent by upscaling it multiple times using [bigjpg.com](http://bigjpg.com) in order to remove the noise from low-resolution pictures.
> 
> I'm running fully local, so I'm afraid I don't know exactly, except that Gemma4 31B IT is on OpenRouter, and likely available on NanoGPT.
> 
> Your AI Pro subscription seems to include Gemini, so you could try the preset with that instead. Would love to hear your results!

> > **u/Sufficient-Buy-2270** · 1 points

> > I've just tried looking at the download. Currently messing about with Flow but I don't really have any reason to be here. I'll keep looking. Although I wasn't aware of how many "tools" were open to me in AI studio. It's so cool. 
