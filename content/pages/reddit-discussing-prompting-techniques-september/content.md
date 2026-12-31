Hey everyone!

After the prompt discussion from August ([here](https://www.reddit.com/r/SillyTavernAI/comments/1w3q6mj/discussing_prompting_techniques_august/)), I had enough inspiration to work on and release experimental versions of Voyage v4 ([here](https://www.reddit.com/r/SillyTavernAI/comments/1wnana0/gemma_4_preset_voyage_v4exp/)). The whole chibi debacle (see [this](https://www.reddit.com/r/SillyTavernAI/comments/1wj16g8/its_not_just_greg_a_plea_from_a_rabbit/), [this](https://www.reddit.com/r/SillyTavernAI/comments/1wknqg4/well_this_is_fucked_up/) and [this](https://www.reddit.com/r/SillyTavernAI/comments/1wkty52/about_the_chibi_situation_reposted_due_to_request/) for context) finally gave me the motivation to sit down and write a beginner guide to making presets (found [here](https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner_series_creating_your_own_preset/)).

There has also been a steady increase of prompts and techniques being shared in comment sections this path month, I hope that continues! Knowledge is to be shared after all.

To complement the beginner preset guide, in this post I want to focus on more beginner-oriented topics that couldn't make the cut into the guide.

Alright, let's get started!

## Using XML comments

Back in early 2025 I discovered this in a post from 2024, and I've been using it ever since (Moonlight and Voyage use it extensively). I haven't seen other preset makers do this, so I thought it would be neat to highlight!

You can use XML comments in ST to hide the output for the user. This is particularely useful for generating characters when using narrator cards, or simple tracking:

    GM TURN:
    
    <!--
    * Name: Anya
    * Body: ...
    * Voice: ...
    * Backstory: ...
    -->
    
    When you walk through the door, a girl greets you. "Hello stranger, I am Anya. It is my pleasure to meet you."
    
    <!--
    GM: Front "Project SolarWind" started.
    -->

The only part the user sees is the narration.

It also helps inprove long-term coherency, as the NPC or events are injected directly into context.

If you on long term want to store it inside a lorebook, simply edit the assistant message and move the XML comment into a lorebook.

## Should we use Chain of Thought (CoT) prompts?

One of my favorite posts this month one has been about testing CoT instructions against procedual instructions (found [here](https://www.reddit.com/r/SillyTavernAI/comments/1weljxs/do_cot_prompts_help_a_scuffed_test_effortpost/)). It's worth a read if you haven't already.

For context, CoT prompts refers to prompts being written as question or checks:

    1. Draft your reply.
    2. After drafting, review the draft:
      * Did I use contrastive negation?
      * Did I not stick to the formatting specified?
    3. If one of those questions is yes, fix the draft.
    4. Output the reply

Notice the "Did I...?" question here. It can also be written as:

    When replying, make sure:
    
    * That plot has progressed
    * To comply to the formatting
    * That the characters are represented faithfully

Here it's written as a check ("make sure").

This differs from procedual instructions:

    The session follows a turn-based order:
    
    1. PC sends actions/reactions/dialogue
    2. GM advances advances the plot:
      - Show the consequences of PC actions
      - Create new NPCs, places or events
      - Progress the ongoing event

The conclusion of the post is that CoT prompts are redundant.

After testing it out and experimenting with it on my end using Gemma 4 31B, I share the findings (at least for that model). In most instances it just increased token count without improvement in output quality.

## Specific wording

It really cannot be stressed enough how important this is.

In the beginning I used to write instructions like:

    Don't use "It's not X, it's Y"

The problem here is monkey paw:

* If you use small or older models, it (sometimes) ignores the "Don't" bit and you get the pink elephant problem.
* If you use a sufficently modern LLM, can interpret it as "Only THAT SPECIFIC phrase is no-go", meaning it will now switch to "It didn't do X. Instead, it did Y".

Rule of thumb is that the LLM will ALWAYS take the path of least resistance, unless the behaviour is too deep ingrained.

A solution is to use specific phrasing, and tell the LLM what to do instead:

    Use only the positive statement over contrastive negation.

Here we specifiy what to do instead of the other statement.

If you do this instead:

    Don't use contrastive negation, instead use the positive statement only.

You run into a different problem. Suddenly your character will write:

    She didn't just sit. Instead, she stood and grabbed a cookie.

The reason is that whenever you do something you forbid it to, it can be interpreted as clearance to do it implicitly. The way you write your system prompt also reinforces how the LLM writes. Keep that in mind!

## Debugging prompts

During my experimentation with eval-v1 and voyage-v4-exp, I frequently ran into issues: Unexpected behaviour, prose quality suddenly degrading or instructions not being followed.

**Don't know the construction?**

Usually when something pops up of which I don't know the professional term, I head to <insert your LLM of choice> and ask:

    Me: Hey! I see "It's not cookies, but a feast" in a piece of text. What are the professional writing terms for this?
    
    LLM: Epanorthosis, contrastive negation, auxesis, contrastive emphasis

Great! Now I got very specific words to describe the concept.

**Looping and not adhering**

Usually when I get those issues, it's me giving them instructions that are:

* Too ambigious
* Conflicting with other instructions
* Causing the model stress (see functional emotions section of the presets beginner guide)
* Trying to remove too deeply ingrained behaviour (e.g. Gemma 4's `[adj], [adj] [noun]`)

Inspecting the reasoning model's thinking block (if exposed like with Gemma 4 or DeepSeek) helps figuring out what went wrong.

## Context attention

It's well known by now that LLM attention is the strongest at the beginning and the end of it's attention, meaning whatever is at the beginning of the conversation (your system prompt) and at the end of the conversation (your latest message) is the most strongly focussed on. The further it is from there points, the weaker the attention is on those things.

This is why the system prompt and post-history instruction fields are so powerful, but also that how you stack your prompts in ST's Chat Completion Prompt Manager matters significantly.

When stacking, make sure to put the most important instructions at either the top or bottom of the stack, and let less important prompts get closer to the middle (just before where lorebooks live).

## Preset size

As more and more presets have come out, it has becomes clear that system prompt size matters less for modern cloud LLMs, but more that prompts don't conflict with each other and that you don't overwhelm it with too many different concepts at once

For \~30B LLMs, their internal workspace simply doesn't permit that luxury for either case.

Personally I still subscribe to the old school of thought: the more tokens I spend on writing rules, the less tokens I spend on the actual story itself, and the more restrictive (less creative or surprising) the LLM becomes.

Sometimes whenever I get too tempted to increase the preset size above 3K or want to stack 100+ rules, I have to remember that LLMs aren't game engines (even if I wish they were!)

## That's it for now!

Sorry if this post feels less focussed than the others, I've suffering from cholinergic urticaria (heat hives) the past days, so I've been writing it bit by bit on my netbook whenever I wasn't in pain.

I would love to hear your thoughts, ideas, findings and opinions from editing and creating prompts and presets, or on this post.

The artwork is "Fukuroda Waterfall, Ibaraki" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/fukuroda-waterfall-ibaraki/)).


## Comments

<!-- REDDIT_COMMENTS -->
