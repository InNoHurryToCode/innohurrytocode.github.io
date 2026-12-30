# Discussing prompting techniques - August

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 35 upvotes · **Date:** August 31, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1w3q6mj/discussing_prompting_techniques_august/

---

Hey everyone,

Trying to keep up the tradition, here is this month's discussion following the previous one ([here](https://www.reddit.com/r/SillyTavernAI/comments/1uxp072/discussing_prompting_techniques_july/)). In this time I released Eval v1 ([here](https://www.reddit.com/r/SillyTavernAI/comments/1vpv8nk/generic_preset_eval_v1/)) and have been experimenting a bit! I can wholeheartly recommend you read my Eval v1 post, as I've discussed prompting techniques and observations there too.

The most positive suprise to me has been the uptick in discussions surrounding prompting, please keep it up! It's also eye-opening to see how widely different presets are being used and the needs around them (discussed [here](https://www.reddit.com/r/SillyTavernAI/comments/1vsrudb/what_does_a_typical_rper_want_in_a_system_prompt/) and [here](https://www.reddit.com/r/SillyTavernAI/comments/1w1wicm/comment/p6q6u2i/)).

Alright! With that out of the way, let's get started.

# Specifying characters

It's something I still struggle finding a balance in.

My first iteration gave a simple list:

    Output the following:
    * Name
    * Appearance
    * Backstory

...which results in generic characters.

Later on I expanded this in my Voyage preset by using tags to force the model to think about it a bit. For sake of post length, I keep it brief.

    1. Generate tags (appearance, relations, etc)
    2. Generate backstory
    3. Output the following:
    [..]

This helped a little bit, there are now roughly 3-5 variations of characters instead of the default.

Then I introduced interlinked cause-and-effect:

    1. Generate tags (appearance, relations, etc)
    2. Generate backstory (interlink with new or existing NPCs, locations, objects)
    3. Output the following:
    [..]

While the characters themselves are still generic, it did wonders to make the world itself feel more alive.

The three-years advice given [here](https://www.reddit.com/r/SillyTavernAI/comments/1vok730/after_three_years_of_roleplaying_in_sillytavern/) made me think about my own structure of how I want to portray characters. The result I came up with is this:

    # Creating characters
    
    Characters are good when they have:
    
    * Rational irrationality
    * An unique appearance
    * A voice distinct to them
    * Places they frequent (home, work, spare time)
    * Daily routine
    * An permanently unresolvable trauma with a trigger
    * A deep passion for something unrelated to their profession
    * Lovers ((new) specific named character(s))
    * Family ((new) specific named character(s))
    * Friends ((new) specific named character(s))
    * Rivalries (between (new) specific named character(s))
    * A few unique quicks that prevents them from being cliche or caricatures
    * A backstory containing childhood, teenagerhood (if applicable), adulthood (if applicable), tying it all together.
    
    We can create a backstory through cause-and-effect and interlink it with other (new) objects, (new) places, (new) characters and (new) events.
    The process is the same for objects, places, characters and events.
    
    When creating a new character, output the following:
    <!--
    * Name: str
    * Personality
      * Permanent unresolvable trauma: str
      * Deep passion: str
      * Unique quirks: str
      * Places frequented: str
      * Daily routine: str
    * Body
      * Age: str
      * Race/Species: str
      * Sex: str
      * Face: str
      * Eyes: str
      * Hair: str
      * Body/Build: str
      * Skin: str
      * Height: str
      * Notable Features: str
    * Clothing
      * Top: str
      * Bottom: str
      * Footwear: str
      * Accessories: str
    * Speech
      * Speech style: str
      * Pitch: str
      * Physical Mannerisms: str
    * Relations
      * Country: str
      * Lovers: str
      * Family: str
      * Friends: str
      * Rivals: str
    * Backstory: paragraph
    -->

It still has a few problems as I can see deminishing returns with the more entries are being added, I still have to find the right balance.

The ones that really help are "Permanent unresolved trauma", "deep passion", "unique quirks", "places frequented" and "daily routine", which all contribute to make the backstory more interesting. The rest is usually quite shallow. Simply put, it's likely too much for Gemma 4 31B to handle. The explanation above also doesn't work as intended, much can be inferred simply from how the output bullet list is written. The cause-and-effect with interlinking mention does have strong effect.

# (Ab)using biasses

I've been experimenting with small presets (< 1000 tokens) using terms like "Dungeons and Dragons" (D&D5e), "Pathfinder 2e" (PF2e), "Dungeon World" (DW) and "Apocalypse Now!" while describing core mechanics of these TTRPGs in simplistic terms. I notice increase in quality depending on how niche you go. D&D has more slop associated with it than Pathfinder 2e, and Apocalypse Now! can make your world much more brutal when putting emphasis on it and it's mechanics.

Like with using authors in your system prompt, referring to niche TTRPG or novel that a model still has enough knowledge of can really help shape it's way of thinking about the world. It loses is effect the larger your system prompt becomes.

They also serve as an excellent way to express that you're in a roleplay, without directly saying you are in a roleplay.

Another good example of this was given in this ([link](https://www.reddit.com/r/SillyTavernAI/comments/1vt6f6o/tuning_preexisting_cards_for_more_textured/)) post, where linking it to real-world locations helped the LLM understand the social dynamics of the environment. It's worth a read!

# Separating players from characters

Another thing that helped from me is separating Assistant from `{{char}}` and User from `{{user}}`, by framing it as playing a TTRPG together:

    Assistant is {{model}}.
    Assistant plays {{char}} in the story. 
    User is the human behind the screen.
    User plays {{user}} in the story.
    
    User and who User plays as ({{user}}) are separate entities.
    This is the same for Assistant and who Assistant plays as ({{char}}).
    Like two friendly nerds playing TTRPGs together!

This way you can get away with a lot without stressing the model out or triggering Gemma's safety features when context isn't filled a bit with a lead-up (It's in the context of TTRPGs). It also ensures that OOC will result in the model using their own voice than that of a character when doing 1-on-1 stories.

Dropping `{{char}}` (discussed [here](https://www.reddit.com/r/SillyTavernAI/comments/1vr3vzo/dropping_char_in_presets/)) didn't seem to improve roleplay for me, but utilizing it to separate the entities did work well for me.

# Rolling the dice

I'm especially happy about discussions involving rolling the dice (discussed [here](https://www.reddit.com/r/SillyTavernAI/comments/1vxs6cz/fortune_a_lightweight_dice_roll_implementation/) and [here](https://www.reddit.com/r/SillyTavernAI/comments/1vv5u9v/to_avoid_fighting_the_model_roll_the_dice/)) are becoming more frequent! It's such an effective way that I've used in Voyage v1/2/3 with great success, I really hope more preset makers will use it.

Personally I think we can do even more with it, specifically those nice tables we have in D&D5e, PF2e and DW. Maybe not suited to be stored in presets, but they would make for really nice lorebook entries injected at system level. For example, use name rolling from the 100-entries table, outcome tables, and whatnot.

Really looking forward reading up on these posts!

# Limited concept capacity

According to Anthropic's J-space paper ([link](https://arxiv.org/abs/2607.15495)), models hold an upper bound of roughly 25 active concepts and one up to two coherent thoughts regardless of model size (haiku, sonnet, opus are roughly the same). That means we'll need to start thinking differently about how we make our presets today: What are the limited concepts we want to convey, and how to do it in way the model can easily follow?

Personally from experience from making eval v1, voyage v1/v2/v3 and moonlight is that tutorial and procedual style presets seem to be the best way to go. Instead of saying "the output should contain", give it a step-by-step plan and bulletpoints how to get there.

It's really just like humans: overwhelm it with multiple homework assignments, and it will become too much. The simpler and directer the instructions are, the easier it is to follow them.

# ...And that's it for now!

Thank you for reading, and would love to hear what you've been experimenting with! I'll edit the post if I've missed anything.

---

## Comments (7 fetched)

---

**u/lsennn** · 10 points · Sep 1, 2026

So, I've tested a lot of prompting techniques to make [DEUS EX MACHINA V2](https://www.reddit.com/r/SillyTavernAI/comments/1w10cl5/preset_deus_ex_machina_v2_goodbye_thinking_hello/).

The main thing about V2 is that you're meant to toggle off native reasoning. Since J-space research, I've been questioning what the purpose of reasoning is and why we should enable it in the first place. I've come to the conclusion that for our use case (roleplaying), it's not that useful and can even be harmful. Current models' reasoning is leaning toward puzzle-solving. They are treating each scene as code that needs fixing instead of a narrative. This leads to overthinking, disobeying custom CoT instructions, and over-fixating on all the wrong things instead of the story progression.  
I've come up with the idea of creating an in-response reasoning-like block that creates a structured, creative plan that would dynamically pull enabled modules. So with Scene Plan on and native reasoning off, you get all the benefits that you'd get from reasoning without all the hassle. I think this style is worth testing for a lot of preset-makers.  
The other thing I've been realizing is how much word choice matters. A single word change in a 4,000+ token preset made a huge difference and solved a big problem with a model. You have to be VERY careful with the words you use especially at the top and bottom of the prompt list!  
You can also use very specialized terms, as you said, to saturate the model's J-space with the concepts you want. If you're creating a story-focused preset, you should use specific terms like narrative, character, plot, story progression, world-building, interiority, and prose to steer the attention mechanism. It may seem obvious, but the more effort you put into creating a coherent prompt wording-wise, the better.  
If you use 'NPC' instead of 'character,' for example, you'll get a different result. 'NPC' activates the part of the training that is related to games, player-centric experiences and superficial characters. What is better written, a character from a novel or an NPC? These are the kinds of things you have to think about when prompting.

---

> **u/Kahvana** · 6 points

> While I have different findings with reasoning as it is improving coherence for me, it might be related to how I structure my presets (more like an instruction manual / tutorial). It's also very beneficial to have reasoning recall rules so it adheres much stricter to them (see chatfill, eval v1).
> 
> I do very much agree on your observations with word choice and specialized terms. It seemed that using character makes the people in the scene talk much more, and NPC causes the model to describe background people more (like laughter inside a tavern) while foreground people talk less and more directly.

> > **u/lsennn** · 5 points

> > I think it depends a lot on the model you're using. What I said applies more to current models like Kimi K3, GLM 5.3, and DeepSeek V4 Pro 0813. This seems like a trend. All of these have the issues I described. The Scene Plan from my preset is similar to those reasoning recalls you are describing but it's written directly into the response, reasoning through each step. So yeah, they are very useful, I agree!

**u/_Iggy_Lux** · 6 points · Aug 31, 2026

Partially related - why do you use this? I've never seen someone use that before.

    Assistant is {{model}}.

---

> **u/MrNohbdy** · 9 points

> Cleanly separating the model from the characters it plays can be (depending on your goals) advantageous, just like separating the user from the PC. Not sure I'd actually use that particular macro for that purpose, as the entire model name — `MiniMax-M2.7-IQ4_XS` or what have you — seems pretty clunky to me; I just tell models they're LLMs when that's required (and it often isn't). But the overall idea makes sense. Most default system prompts for models basically do that anyway.

> **u/Kahvana** · 5 points

> It's to separate Assistant's persona from the character it's playing. Haven't digged too deep in other macro's that might be better, but it worked well enough.
> 
>     Assistant is Bob.
> 
> Could also work for the same purpose, I just assumed most users would addess the model in OOC like:
> 
>     OOC: Gemma, you're doing it again!
> 
> ...or something like that. So by using model name, I can get Assistant to be called by it's model ID (e.g. `gemma-4-31b-it`), which has Gemma in the name, so the model can lay the connection there.

> > **u/_Iggy_Lux** · 3 points

> > Odd thank you - I use almost strictly local in regards to RP and have never seen this.  
> > I did look up some documentation and it seems like the most common usage is if your using specific tool calls/want the model to know what model it is - for local this is usually a non-issue.  
> > I use {{user}} and {{char}} rather frequently locally and I still do OOC (usually for checking something about a new character card) but beyond that I don't really do OOC much either out of fear of swaying lower parameter local models into weird formats.
> > 
> > It seems more personal preference than anything based on what I've seen and as you've demonstrated above.
> > 
> > Interesting either way thanks for the reply.

> > > **u/Kahvana** · 4 points

> > > Outside of my short-lived adventure of using DeepSeek v3.2, mostly local too!
> > > 
> > > Reason I separate character from assistant persona is to let the LLM be more cruel.
> > > 
> > > When I'm making threats to the character the LLM plays as, it's less likely to comply with my threats by whimping out because the trained in agreeable assistant persona doesn't kick in.
> > > 
> > > I do the same for the user. It's trained extensively not to hurt the user, so when I separate the character from the user, it is much more willing to go into causing harm to the characters I play.

> **u/Kahvana** · 5 points

> I should've named that section differently, not a native speaker! Renamed the section for clarity.
> 
> What I meant is that models hold weights, and have biasses towards things. By using more obscure terms, you change the biasses away from the common denominators. Specifically here, the way roleplay is interpreted.
> 
> * By using more obscure terms like "Dungeon World", it will favor higher quality data that's associated with it.
> * If you use "Dungeons and Dragons", it will still favor higher quality data than when using "roleplay" or "fiction", but it will still introduce more common slop as D&D5e is quite popular and has many (of varying quality) roleplays/stories/fanfic written about it.
> * "Apocalypse Now!" will favor very rough, unfair, weird, crazy and harsh worldbuilding as most stories using it are created this way through it's TTRPG framework.
> 
> As for where you use this, edit your own preset prompt options in chat completion to use more obscure terms to describe specifically what you want.

> > > **u/Kahvana** · 4 points

> > > Hmmm... I don't mean specialized directly, I mean less popular things!
> > > 
> > > Thanks for asking both questions btw, appriciated!

**u/mindsandmyths** · 2 points · Sep 1, 2026

Interesting thoughts on separating assistant, character and user. I'll have to consider how to integrate that into my own systems.

Quick disclaimer, I write my own framework rather than using ST, so I'm not sure about ST specific mechanics. However, I did notice one thing in your template: it describes who a character is but not their narrative purpose.

That's fine for a chat partner, but in a narrative it can be a problem. The model gets a richly described person and no direction on how to use them, so they end up as texture instead of story. So I suggest you consider adding one or more narrative-role entries: what they want, how they're supposed to impact the story, what kinds of situations the AI should make use of them in.

---

> **u/Kahvana** · 2 points

> Hmmm, I came to the opposite conclusion: giving them an explicit purpose makes the LLM hyper focus on it, turning them into caricatures (the guard always being gruff and rigid, the barman always being of rounder proportions, etc).
> 
> By not defining it, it can infer the role from context and the situation surrounding it instead, leading to more interesting characters. By predefining their roles and limitations, you can never get those chaotic dynamics that make a story interesting.
> 
> These things are based on DeepSeek v3.2 and Gemma 4 line of models, yours might be different.

> > **u/mindsandmyths** · 3 points

> > Could genuinely be a model difference, I use DeepSeek and Kimi versions mostly at the moment.
> > 
> > Two other possibilities. 
> > 
> > We could be talking about slightly different things. By narrative role I don't mean 'Is a guard', but the purpose within the story. To pull an example from one of mine "\*\*ROLE:\*\* Ground-level perspective and relatable ally; can report on soldier morale, request aid for failing positions, or embody the stakes." So it adds usage information to a character profile like yours, not replacing any of it, if that makes sense?
> > 
> > Alternatively, the rest of my framework does provide a fair amount of structure for the AI about where the story is supposed to go. I follow a "make a scaffold for the story, then play it out" process. I don't know how much your ST set up does that, and it might be that my roles work better within that context.

**u/TM07P** · 2 points · Sep 1, 2026

It's always nice to see this type of post in here! I have been experimenting with presets a lot lately, especially other people's, since all of them, including the """"bloated"""" ones, have at least something cool in them to borrow and tweak further.

>The ones that really help are "Permanent unresolved trauma", "deep passion", "unique quirks", "places frequented" and "daily routine", which all contribute to make the backstory more interesting. The rest is usually quite shallow. Simply put, it's likely too much for Gemma 4 31B to handle. The explanation above also doesn't work as intended, much can be inferred simply from how the output bullet list is written. The cause-and-effect with interlinking mention does have strong effect.

Maybe using examples could help? It has been a while since I used Gemma 4, so I'm not so sure if it's one of those models that really copies whatever examples you provide almost verbatim. 

I think namedropping "Lajos Egri's model of three dimensions of character" could also nudge the model better, since what you are trying to create is basically that framework.

>Personally I think we can do even more with it, specifically those nice tables we have in D&D5e, PF2e and DW. Maybe not suited to be stored in presets, but they would make for really nice lorebook entries injected at system level. For example, use name rolling from the 100-entries table, outcome tables, and whatnot.

100%, yeah. To be honest, I never have thought to use TTRPGs random tables, especially for names. Trying to fix the same sloppy names is a whole nightmare most of the time. A banned list of names works, but it can become quite big depending on your setting. Because of that, I'm trying to keep my approach simple:  
  
`If you need to create new characters, give them a unique name that could win a Google search fight while fitting the setting (no Elara/Seraphina/Kael/etc)`  
  
It works well enough, yet it of course will make the model more prone to use pretty exotic names for every single character. Well, it's something to be improving, surely.   
  
Your name-rolling lorebook entry idea could be a good fix for that, really.

Maybe just using two random macros, one for female names and another for male ones? Hell, could even spice up some things to use some form of conditional for maybe rarer names having less chance to appear, or to dynamically only use fantasy/modern names depending on the chat you are having. Need to test it out, but it surely would be nice! 

I have been thinking of trying to adapt specific TTRPG mechanics, especially solo RPG ones since I think they would fit quite well with the whole AI RP thing, while using lorebooks and outlets (more or less [inspired by this](https://www.reddit.com/r/SillyTavernAI/comments/1vp6t44/preset_paperclips_harvested_parts_and_cool_regex/)\--one single preset that could 'inject' the rules dynamically using lorebook keywords).   
  
Any recommendations for a good TTRPG to try adapting? 

---

> **u/Kahvana** · 2 points

> Here's an example:
> 
>     * idiosyncrasies: Taps the counter in triplets.
>     * Permanent trauma: Witnessed her father's shop burn down during a riot; fears fire.
>     * Unrelated passion: Numismatics (collecting rare coins).
>     * Frequented places: The docks, the back-alley gambling dens.
>     * Weekly routine: Mon-Sat managing the tavern, Sunday visiting the temple for a quick prayer.
> 
> As for TTRPGs: Powered by the Apocalypse (PbtA) type systems like Dungeon World and Apocalypse Now! are well suited for this, their systems are designed for narrative roleplay. Monster of the Week is another good one, Blades in the Dark, and so many others... hard to pick!
> 
> > "Lajos Egri's model of three dimensions of character" 
> 
> Never heard of this before, will check it out, thanks!

**u/MrNohbdy** · 2 points · Sep 1, 2026

Thanks for the arXiv link; fascinating paper. (Still working through it.)

Though — disclaimer — I use local models and of course optimal prompting is different for every model, my system prompt for 1-on-1 chats with most models has been largely unchanged for over a year:

> This is a freeform roleplay, a form of collaborative storytelling, in which you will control {{char}} and the user will control {{user}}. You may both dictate aspects of the environment, including NPCs, as needed to move things along, but should never control each other's characters. Stop all responses before the other player's turn.

So I've always clearly separated players from characters in the way you describe, ever since like month two of initial testing. Though I suspect it matters less for modern larger models that already have a sense of identity trained in, tbh. (even if that identity is sometimes incorrect, like every Chinese model thinking it's Claude 🙃 )

---

> **u/Kahvana** · 2 points

> At least three months back, it seemed to help quite a bit (discussed [here](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1881r/)) and I suspect it remains relevant as it makes sure the Assistant personality doesn't kick in.

> **u/Kahvana** · 2 points

> I’m very sorry, I’m having trouble understanding your comment, the structure and word choices throw me off (I’m not a native speaker).
> 
> Could you rewrite it without using a LLM?
