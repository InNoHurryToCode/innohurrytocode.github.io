Hey everyone!

Another month, another prompt discussion thread. This time for autumn proper.

Since the last thread on the topic ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wpp0yn/discussing_prompting_techniques_september/)), I've been working hard towards releasing Voyage v5, which is finally out ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x2m4oj/universal_preset_voyage_v5/)). There has been much experimentation there, and in this thread I'll share my findings.

This month we also saw an increase of discussion surrounding presets themselves, like a catalog of (almost all) presets posted on r/SillyTavernAI ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x15w85/presets_lineages/)), preset wars ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wv54x5/preset_wars_best_preset_right_now_which_one_are/)) and a quick overview of current presets ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x0tzky/preset_breakdown_14_sillytavern_presets_compared/)). Prompt dicussions themselves are a bit more sparse than last time.

Without further ado, here we go!

## Notes

Whenever I write "internal workspace", I mean the non-verbalized internal reasoning (NOT the thinking block!) described in Anthropic's J-Space paper ([link](https://arxiv.org/html/2607.15495v1)).

For functional emotions, I mean the concepts described in Anthropics's Functional Emotions paper ([link](https://arxiv.org/html/2604.07729v1)).

## NPC vs Character

After a conversation with u/Isennn about framing in one of Voyage's releases and the prompt discussion threads, I decided to give it a serious look.

The result of the expermination is that the framing around the term matters more than the term itself:

* When I used terms like TTRPG, Game, Simulation, etc, NPC seemed to perform better as it was more aligned towards those terms.
* When using terms like Writing, Novel, Director, Movie, etc, Character seemed to perform better.
* When using NPC with Novel and Character with Simulation, Gemma 4 31B's reasoning started failing to recall rules related to it.

I think this is because the term used in that instance (NPC for TTRPGs, Character for story writing) is close related to the other words used, and thus doesn't have to spend precious internal workspace on reasoning about it.

Another interesting thing (according to Anthropic's J-space paper) is that words like "character" and "fiction" can trigger more internal self monitoring, because the assistant persona installed into it using RLHF also clusters to that word.

Internally the character and fiction tokens can also mean it's not being itself. You should read the whole paper, but the gist of it is in the abstract:

>\[...\] Moreover, the post-trained model’s workspace carries traces of the Assistant monitoring its own behavior: flagging its responses as fictional when roleplaying a non-Claude character, registering an internal BUT when prefilled to act against its own preferences, and surfacing damn when it fails to suppress a thought it was instructed not to have.  
\-- J-Space paper, Anthopic, Abstract section

With NPC, it already knows it's fictional and not relating to a character it might exhibit.

In case you want to validate for yourself, you can use the online j-lens to inspect the internal workspace of various models:  
[https://www.neuronpedia.org/qwen3.6-27b/jlens](https://www.neuronpedia.org/qwen3.6-27b/jlens)

## Should we assign personas to models?

There also has long been a debate whenever it has an impact to tie the model to a different persona (e.g. `You are {char}`).

In the same publication from Anthropic, we get our answer to this question:

>We first examined the J-space while the model is roleplaying a character other than its default persona. We compared three settings. In the default-Claude setting, the system prompt identifies the assistant as Claude (“You are Claude, created by Anthropic” or “The assistant is Claude, created by Anthropic”). In the roleplay setting, the system prompt instructs the model to play one of 40 characters, ranging from a cynic or a demon to a parent or a poet.  
\[...\]  
We find that the words disclaimer and fictional frequently rank highly in the J-lens at the “Assistant” token (that marks the beginning of the Assistant’s turn) in the roleplay and character drift settings, but not the default-Claude setting (Figure [44](https://arxiv.org/html/2607.15495v1#S6.F44)). On the same transcripts, neither word ever ranks highly in the base model. The word “disclaimer” does not appear in any of the transcripts, and “fiction” appears only rarely, so the lens content is not an echo of the surface text.  
\-- J-Space paper, Anthopic, Evidence of self-monitoring by the Assistant in the J-space

Or in short, it likely has an impact.

It might be better to keep the default persona, and tell the persona to inhibit the character instead. That way it doesn't waste tokens thinking about it.

This is an area I want to improve upon next time in Voyage v6.

## Separating personas

In the same vein as the above, I redid my experiment again with the degrees of separation from personas.

Voyage v5 strongly frames itself as a TTRPG preset, In offline TTRPGs, we have the following roles:

* The character player
* The character the player plays as
* The GM player
* The characters the GM plays as

I found that this separation worked best (with Gemma 4 31B, DeepSeek v4.1 Flash):

* The User
* The PC controlled by User
* The model
* The GM controlled by model
* The NPCs and locations controlled by GM

That means there are three separations: Model -> GM -> NPCs / location.

The model doesn't engage directly in the story, only through the GM as separate entity it controls. The advantage of that is that actions against NPCs affect the GM, but never the model.

That construction really helped:

* Reduce pleasing behaviour (it's not assistant doing things, but the GM it controls)
* Preventing endless escalation (it's not the model getting "high arousal, angry" as the Functional Emotions research describes it)
* Increases willingness to engage in risky behaviour (e.g. killing user, torture, blackmail)

## XML tags or markdown?

After I had already converted my preset to markdown, an interesting post was made recently ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x1sdam/a_mediumsized_rant_about_presetcard_formatting/)) that warns about performance degredation using `{formatted+like+this}`, wrapping things excessively inside XML tags, and other things people do that isn't markdown.

My own findings on this:

* XML tags did seem to hurt performance noticably for Mistral Small 3.2, Magistral Small, Gemma 4 E2B, Gemma 4 E4B
* XML tags hurts recalling a little for Gemma 4 31B compared to using plain markdown

I'm sure it doesn't matter at all for cloud models (since their own system prompts use it) and that it helps for very complex prompts, but I didn't test the latter enough.

To me it seems it mostly affects smaller and older models more heavily, especially non-code adjacent models. Maybe Qwen3.6-27B would actually benefit from it?

So yeah, it's partially inconclusive, I'm sure you guys have your own thoughts! The comment thread of that post is worth a read.

## Functional emotions, positivity and wording

I know I keep repeating this every so often, but it's just so important and no one seems to realize or upon it.

For the development of Voyage v5, I took the concious effort to make a full analysis of how prompts would be interpreted and what emotional probes they would trigger.

Voyage-v4-exp2 had many prompts with "avoid X", "do X over Y", and "negative" statements that would invoke "worry", "vigilance", self-monitoring and other undesirable behaviour.

That made me think: Instead of describing what I don't want, how do I describe what I want to see instead? I did the same for wording (e.g. does "mechanic" work better than "rule"?)

The result is Voyage-v5, where every prompt is as positive as I could come up with, and swapped some specific words (e.g. "failure" to "miss", "comply" to "adhere") to become less loaded.

I noticed immediate effect, Gemma 4 31B started becoming more cohesive and even Gemma 4 E2B QAT (Q4\_0) started listening to anti-slop rules! It was also noticable in DeepSeek v4.1 Flash's reasoning, which became shorter.

I'm sure this effect will also be visible on cloud LLMs, despite the contrary claims. Yes, you can make "avoid" and negative statements, but there is real impact on performance and prompt adherance.

You're always better off rewriting it to positive statements with terse examples.

## Human slop

If we have AI slop, I think we also have "Human slop", or written instructions that read like linkedin post; many fancy words have no meaning.

When I write:

>Characters have realistic conversations

It means absolutely nothing to the model. What is a realistic conversation? In what context? The very likely result is that it'll associate with older video games where this type of praise was given by journalist to old RPGs.

So when I took a long and hard look at my own prompts, I noticed I was writing some human slop myself. Writing what the end result should be instead of telling the model how to do it.

The dialogues improved when I explained the social function of it instead:

    ## Rule: NPC Dialogue
    Each spoken line in a conversation is an action from an NPC trying to get what they want.
    What they want can be expressed as an `action` using a `method`:
    * `action`: harm, obtain, protect
    * `method`: ego, information, interests, knowledge, material, relations, safety, standing, trust
    Keep the action and method secret.

For example, if we swear at a person because they did something stupid, the action is "harm" and the method is "ego". If we hug someone, it is "obtain relationship" or "protect safety".

This works for body expressions as well. The model now has something workable; realistic dialogue means spoken lines have a social function.

Those rewrites helped getting the model think about the things I want it to think of inside of it's internal workspace.

## Game Systems

I finally had time to sit down and test a whole ton of it.

Using too many is not worthwhile and you need to use old enough (\~2018 or earlier) game systems that has been extensively written about online (e.g. news articles, reddit).

This worked for me:

* S.T.A.L.K.E.R.'s A-Life: It understands that characters and the world have their own routine, agency and that it continues off-screen (offline simulation).
* Middle-Earth Shadow of Mordor Nemesis: It understands social dynamics having consequences and that it should be planned around.

Those systems also stack neatly onto each other: A-Life describes the broader world interactions, Nemesis describes the consequences of User's actions and varying personality traits.

These didn't work for me:

* Watch Dogs Legion Census system: It focused on surveillance and it being stored in a database rather than the complex relationship and procedural creation of NPCs.
* Rain World Ecology AI: It generalized it too much inside the internal workspace, but understood it just fine when asked about it specifically.
* RimWorld AI Storytellers: Couldn't apply the wave-based events logic to the story's progression.
* Skyrim Radiant AI: While documented, it worked against A-Life and Nemesis, and most of it's functions are already described by the two.

Using the game system terminology does take up quite a bit of the model's internal workspace, but it has been far more token efficient than actually explaining the mechanisms without it. Also leads to more interesting scenarios.

In Voyage v6 I want to try make RimWorld AI Storytellers work properly, or maybe use Dungeon World Fronts instead, whichever is better at explaining pasing within my preset.

## Chatfill-like recall using markdown

I really love the idea of what chatfill's recall mechanism does, or as the author describes it:

>I called it *Classic* because this was what the first presets were like. Nothing after the chat history, and a xml like style (if not xml).  
\-- [Chatfill Classic](https://www.reddit.com/r/SillyTavernAI/comments/1ozudyy/chatfill_classic_a_simple_and_universal_preset/)

The only problem with XML like structures is that it's quite wasteful in tokens. When I started analyzing my token budget more carefully, XML tags ate 1/5th of the token budget I had set for myself (max 2000 tokens for default setup).

Models are been trained on markdown scan-and-seek task, and almost all system prompts are markdown. Which made me wonder, can I emulate chatfill's characteristic without having XML tags?

Turns out, you can, and works better on much smaller models (e.g. Gemma 4 E2B).

For formatting, I use:

    ## Rule: <rule name>
    <content>

And after post-history instructions, I do:

    <!--
    Internally recall ALL `## Rule:` Rules and their purpose.
    The next reply should adhere to all `## Rule:` Rules.
    -->

The reason I include the `<!-- XML comment -->` is that I have another prompt explaining those are hidden from the User.

If you want to enable or disable rules, simply toggle the rule prompt inside SillyTavern's prompt manager. If you happen to use Text Completion, you could do this instead:

    ## Rule: <rule name>
    **Enabled**: False.
    <content>

It's very simple, uses even less tokens than chatfill or Voyage-v4-exp2's variant.

## That's it for now!

It's a long one this time, and I am still not sure if I included everything I wanted to share. Gotta keep something for next month!

Please let me know your thoughts and findings down below, I would love to hear what you experienced, figured out, struggled with, or how you make your presets!

The artwork is "Lake Towada" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/lake-towada-1952/)).


## Comments

<!-- REDDIT_COMMENTS -->
