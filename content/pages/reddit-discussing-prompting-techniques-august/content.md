Hey everyone,

Trying to keep up the tradition, here is this month's discussion following the previous one ([here](https://www.reddit.com/r/SillyTavernAI/comments/1uxp072/discussing_prompting_techniques_july/)). In this time I released Eval v1 ([here](https://www.reddit.com/r/SillyTavernAI/comments/1vpv8nk/generic_preset_eval_v1/)) and have been experimenting a bit! I can wholeheartly recommend you read my Eval v1 post, as I've discussed prompting techniques and observations there too.

The most positive suprise to me has been the uptick in discussions surrounding prompting, please keep it up! It's also eye-opening to see how widely different presets are being used and the needs around them (discussed [here](https://www.reddit.com/r/SillyTavernAI/comments/1vsrudb/what_does_a_typical_rper_want_in_a_system_prompt/) and [here](https://www.reddit.com/r/SillyTavernAI/comments/1w1wicm/comment/p6q6u2i/)).

Alright! With that out of the way, let's get started.

## Specifying characters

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

## (Ab)using biasses

I've been experimenting with small presets (< 1000 tokens) using terms like "Dungeons and Dragons" (D&D5e), "Pathfinder 2e" (PF2e), "Dungeon World" (DW) and "Apocalypse Now!" while describing core mechanics of these TTRPGs in simplistic terms. I notice increase in quality depending on how niche you go. D&D has more slop associated with it than Pathfinder 2e, and Apocalypse Now! can make your world much more brutal when putting emphasis on it and it's mechanics.

Like with using authors in your system prompt, referring to niche TTRPG or novel that a model still has enough knowledge of can really help shape it's way of thinking about the world. It loses is effect the larger your system prompt becomes.

They also serve as an excellent way to express that you're in a roleplay, without directly saying you are in a roleplay.

Another good example of this was given in this ([link](https://www.reddit.com/r/SillyTavernAI/comments/1vt6f6o/tuning_preexisting_cards_for_more_textured/)) post, where linking it to real-world locations helped the LLM understand the social dynamics of the environment. It's worth a read!

## Separating players from characters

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

## Rolling the dice

I'm especially happy about discussions involving rolling the dice (discussed [here](https://www.reddit.com/r/SillyTavernAI/comments/1vxs6cz/fortune_a_lightweight_dice_roll_implementation/) and [here](https://www.reddit.com/r/SillyTavernAI/comments/1vv5u9v/to_avoid_fighting_the_model_roll_the_dice/)) are becoming more frequent! It's such an effective way that I've used in Voyage v1/2/3 with great success, I really hope more preset makers will use it.

Personally I think we can do even more with it, specifically those nice tables we have in D&D5e, PF2e and DW. Maybe not suited to be stored in presets, but they would make for really nice lorebook entries injected at system level. For example, use name rolling from the 100-entries table, outcome tables, and whatnot.

Really looking forward reading up on these posts!

## Limited concept capacity

According to Anthropic's J-space paper ([link](https://arxiv.org/abs/2607.15495)), models hold an upper bound of roughly 25 active concepts and one up to two coherent thoughts regardless of model size (haiku, sonnet, opus are roughly the same). That means we'll need to start thinking differently about how we make our presets today: What are the limited concepts we want to convey, and how to do it in way the model can easily follow?

Personally from experience from making eval v1, voyage v1/v2/v3 and moonlight is that tutorial and procedual style presets seem to be the best way to go. Instead of saying "the output should contain", give it a step-by-step plan and bulletpoints how to get there.

It's really just like humans: overwhelm it with multiple homework assignments, and it will become too much. The simpler and directer the instructions are, the easier it is to follow them.

## ...And that's it for now!

Thank you for reading, and would love to hear what you've been experimenting with! I'll edit the post if I've missed anything.


## Comments

<!-- REDDIT_COMMENTS -->
