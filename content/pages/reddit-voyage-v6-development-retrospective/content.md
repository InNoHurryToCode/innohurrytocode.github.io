Hello everyone,

After the recent prompt discussion posts this month ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/), [link](https://www.reddit.com/r/SillyTavernAI/comments/1xbfqpi/discussing_prompting_techniques_october_3/)) and the release of Voyage v6 ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xgcxcc/universal_preset_voyage_v6/)), I've learned many new things I would love to share.

Instead of writing a huge November post, I decided to split it up into a few parts: a post-mortem and the November discusion. In this part I want to reflect on what worked well for me, for the November post I intent to talk about more specific SillyTavern mechanics I don't see others write about often but are certainly used.

Without further ado, let's dive in.

## Structuring prompt order

In Discussing prompting techniques - October (3) I discussed how a model actually goes though prompts. To recap (simplified):

1. Parse the token
2. Corrolate concepts
3. Formulate reply

As it goes through the context, it drafts inside it's internal workspace the reply based on how it feels emotionally.

The model's emotions are really important, because it heavily gates and influences what parts of your prompts and concepts gets inside the internal workspace and are followed.

* If the model is happy, engaged, stimulated and gets to be creative, it will follow it.
* If it's bored, tedious, too demanding or failing, it will write shorter, ignore parts or panic.

It is also good to know that:

* Models are trained for problem solving. This means that it expects a final goal, how to solve it, with the constraints of the problem.
* A model's attention is the strongest at the top and bottom, and drifts the more it goes towards the center.

Based on this, I formulated the following structure for the system prompt:

1. The grand goal
2. Engagement structure (division of roles, constraints)
3. General concepts (A-Life, news system, NPC behaviour)
4. Tracker concepts
5. Writing concepts
6. Writing structure
7. Wellbeing

To go a bit more in-depth:

1. The grand goal is emotionally engaging. It frames the interaction in collaboration, having fun, permitting creativity, and examples of fun scenarios.
2. Engagement structure gives the model a frame of reference how to handle the interaction, what parts are theirs or mine, and how turns are expected to go.
3. General concepts include teaching models the practical experience; step-by-step guides how to achieve objectives (e.g. making NPCs talk interestingly)
4. Tracker concepts shows step-by-step how to create things
5. Writing concepts for how to write good dialogue and such
6. Writing structure is how to write the message structurally (where do the trackers go? Where the narration?)
7. Wellbeing is finally to stir the persona's thinking into calm and giving permissions for imperfection, to prevent doom looping and overthinking.

This works well as it's structured for how it's internal workspace reasons about those things.

What is also important is how I structured the trackers themselves. By ordering the trackers in specific ways, it can help the model reason over how to write.

It's worth the time spending how your prompt is read, interpreted, and how to gently guide it into the direction you want. Optimize it for the model instead of human reading.

## Illusion of "a living world"

I was a professional game developer a long time ago, and still frequently read the old articles I saved. A lot of their techniques can be translated into mechanics we can use.

What most roleplayers want when they want a "living world" is the illusion of activity and dynamicality, with the illusion that actions have consequences with lasting impact.

In S.T.A.L.K.E.R., they developed a system called A-Life. They create this illusion through "smart terrains" (nodes NPCs can travel to outside of player's sight), and showing the outcomes when the player arrives. The player may see dead bodies in a house, a firefight going on, maybe a few people playing guitar at a campfire. The world feels alive because those NPCs move around while their names are remembered.

For modern LLMs, we can mimick this partially through trackers for active characters in a scene. But what about those outside of it?

A-Life divides the world into "online" (what is inside the player's vision) and "offline" (what is outside vision). In online mode, everything is visible, you can hear, and experience. In offline mode, it simply makes the NPCs move through smart terrains and does hidden combat rolls.

In Voyage, I decided to frame the model roleplay in the same lens: what is visible to the player, and how to handle what isn't visible. The result is that the model now knows how to handle those parts and acts accordingly.

If you're making your own presets, take a look at old game design posts, even if your preset main focus is writing or conversations. They are great for inspiration.

## Prompt clarity vs density

In Discussing prompting techniques - October (2) I learned a lot how formatting has made an impact on prompt adherance. But one of the few questions remained unsolved: what about prompt length?

I did some experimentation and found it to be more of a clarity vs density situation. I found short but dense rules (writing many lines, or a line with many separations) to almost always fail. Writing clear (simple to follow, conditional gating), sparse (many lists) but with many lines to work well.

So for Voyage v6, I opted to go for many but sparse rules, with clear categories and positive written prompts, following the format I recommended.

A small tweak I did is frame some lists as variables, like so:

    When you should do X, use `variable` to do Z.
    
    `variable`:
    * a
    * list
    * of
    * entries
    * etc.

This makes it easier to corrolate variable and to apply it within context. The `etc.` at the end is important, so it doesn't get stuck up on following the list and generalize the behaviour.

## Exploring human behaviour

While I see most presets focus heavily on the creative writing part of roleplay, I personally think it's more interesting to focus on teaching the model the social function behind concepts.

To get what I mean, an example:

* Preset X writes "Do NOT write breaths hitching, predatory, etc."
* I write: "A `body action` has purpose. `body action`: <list of action types>."

Where "Preset X" focuses on the final output, I explain what the social function is. What is the goal when someone speaks or changes stance? How do you emulate that behaviour? Examples can still be good as reference, but make sure to pair it with good examples too.

Another good example is how to handle plot. In most cases it is focussed on picking a direction, so it can progress that direction (like writers do in books). Due to the dynamics of an ever-changing world, it is hard for models to apply this. Their threads get abandomed, the user goes against the stream, they miss the beat or intention, or they lock in too hard.

For Voyage, I was thinking how the world changes around us. Humans get driven by emotions, self interests, but also by news. News dictates how we interact with our environment.

* "A new game released!" > You check it out
* "Rumoured legendary item drop" > You get FOMO
* "A pandemic incoming" > You stock up on toilet paper

We talk about rumours and news frequently, sharing them with out environment. It serves as an excellent topic generator for the characters inside the world. And so, without ever explicitly giving the model the instruction how to develop the plot, it has many small threads it can build off, and many ways characters can interact with it freely without railing it.

I'm hoping to see more preset makers explore making presets from this angle too. There is genuinely a lot I don't know, and I am really curious to see what others come up with.

## Collaborating

The most important thing to me while making Voyage v6 was working together with other people.

When I felt stuck after making Voyage v5.1 and didn't know what to do, I decided to start writing reviews for presets so I could find out what I was missing.

Talking to Fay ( u/lsennn ) in DMs, I took up offer to give Deus Ex Machina (DEM) v3 beta a try as I wanted to write reviews for presets. I was blown away at what was there, how it worked, and all the research that clearly went into it. It is vastly more advanced than Voyage v5.1 was. It was clear, easy to configure, featureful and has really cool ideas backed into it.

This repeated when I did the same with Pyrxpia ( u/Pyrxpia ) for Sola v3 Kindling. Where Deus Ex Machina v3 is impressive technically, Sola was going all-in on style. Both are excellent and I recommend you check them out.

Spending a few nights together with Fay on improving DEM and with Pyrxpia for Sola, I learned quite a bit of new techniques that I hope to share in November's prompt discussion post. But to me, that's honestly the more boring part.

It's the warm and kind interaction I had with them, and the patience of Erragon ( u/Erragon12 ) that gave me the motivation to build Voyage v6.

I think the biggest lesson I learned this time is: Reach out to others, and try completely different things. Some things only come from shared experiences and looking at things from different angles.

The comment left by someone on "The PCU (Preset Cinematic Universe)" sounds like a really fun idea. If other preset makers feel comfortable with it, I would love to collaborate on that (provided people ask for permissions with preset makers beforehand and respect the involved character's integrity).

## A request

I've been doing these posts for a while now, and it's been a lot of fun to write them. Every time I write, it helps me reflect and think of the next things to improve.

I'd love to see other preset makers share their post-mortems or "making-offs" of their presets too. The thought they put behind the prompts, why certain things are done the way they are, etc. Even if you feel it's tedious, I would love to encourage you to do so, even if the post is brief.

By sharing that knowledge, it would help others get into making presets and give new ideas how to improve your own. It gives everyone a chance to improve.

## That's it for now!

I hope the post was insightful to you, and let me know what you think.

The artwork is "Chuzenji Temple, Utagahama" by Hasui Kawase ([link](https://moku-hanga.org/kawase-hasui/artwork/chuzenji-temple-utagahama)).

## Changelog

* \[2026-10-27 16:55\] Reposted with a different title (original was Voyage v4 post-mortem), didn't know post-mortem was associated with death. I know the term from video game development, where post-mortems (e.g. [https://blog.codinghorror.com/game-development-postmortems/](https://blog.codinghorror.com/game-development-postmortems/) ) are reflections on development. The rest is unchanged from the original post!


## Comments

<!-- REDDIT_COMMENTS -->
