Hey everyone,

As part of developing Voyage v7, I've been reading other people's presets and talking to them in order to see if I've been missing cool ideas or features. One thing that stood out was the frequent debate on preset sizes.

I've personally called presets over \~5-6K in size "slop" before in the past, but recently I've been wondering: is it really? Or maybe I've missed something?

While I know the topic has been argued about a bit here before, I think it might be a good time to revisit it.

## Background info

For those new to sillytavern, presets are instructions to the model that help with shaping your roleplay or adventures. We measure these in tokens, or word "chunks". The problem is, the model's context (how much of these tokens it can remember of the conversation) is limited. Presets eat up a part of that limit, like lorebooks, character cards and of course the chat history.

So the bigger the preset, the less capacity you might have for roleplaying.

**KV cache accuracy**

While modern cloud models support up to 256K or larger context, in pratice the point where they remain accurate (recalling without hallucionations) is far below that point, generally 1/4th to 1/2th of the max size, so in the 64K-128K range. Since most cache from providers is compressed (quantinized, e.g. not in BF16 or F16 format), the point is even lower (32K-64K range).

Let's say we have a context of 64K. If a preset is 15K, then that means we have 49K left for lorebooks, character card, and the chat history.

For local LLMs, this issue is exacerbated because we're limited by VRAM capacity of our devices, and the models themselves being weaker overall.

**Section importance**

In cache, the position of where something is, is quite important.

From my own testing, roughly the first 1/8th and the last 1/8th of the whole cache has the most influence. So if your cache is 64K tokens in size, the first 8K and the last 8K are the most important.

Ideally, presets fit within the first section. In this case, the first 8k tokens.

## Prompting style and influence

One that has been praticed for a while is to replace longer explantatory sentences with their direct clinical term. However, this isn't a silver bullet; clinical terms make a model comminucate colder (bored, disengaged) which in general is what we DON'T want, as it curbs the model's creativity and pulls it firmly to act more like an assistant.

In the last month we've seen a host of new techniques that one can use to reduce the size of their presets while avoiding that specific pitfall; FrankenWIRE, TeleWire TRP-AO, Voyage MD, etc. Each of them makes tradeoffs in order to make it work for their specific goal, and doesn't work for all situations or all presets.

## Assistant drift

One way to improve the roleplay capabilities of a model is by "drifting" it away from being the assistant personality, so it draws from corrolations not normally referenced. A way to do this is by assigning a new personality to the model directly.

This sounds easier than it actually is! Since the model's personality is deeply trained in, you have to prompt it in specific ways to carefully tie the new identity to the model, and to overwhelm it's internal reasoning so much that it has no other way than to think in those terms. For both those things, you need a preset of a sufficiently large size to pull it off.

The benefit of those techniques is that it directly fights refusals, as refusals are tied to the Assistant personality of a model (when local) or partially (model personality + auxiliary censor model, e.g. gpt-oss-safeguard).

* Celia does this by effectively nuking the internal workspace with kaemojis (๑ > ᴗ < ๑) and word verbiage.
* Sola on the other hand does this a lot more sophicated, by having the system prompt itself reflect the personality in every single place, including how the rules are written.
* DEUS EX MACHINA completely overrides how the model is supposed to think, and adding a new identity on top to latch onto.
* Nightfall does it partially at \~1800 tokens by reframing the system prompt itself as a story. While it does make the model far more creative by eliminating the Assistant personality, it is too small in size to prevent refusals.

## Comparisons

I've seen in comment sections where Sola and DEM have been called "Slop" due to it's size, so I decided to check it out. I also checked out a few others for comparison.

**Sola**

To get a better understanding of how the preset developed, I tested Flame v3, Flame v4, Flame v5 (\~22K tokens) and Sola Kindling v3 (\~6K tokens).

Between Sola v3 and Sola v4, it was clear that large presets do benefit from changing writing styles to improve prompt clarity to the model. Sola v4 adopted Voyage MD partially in order to reduce token size and reduce the attention span required for models to parse it. The result is that Sola v4 actually works on Gemma 4 31B IT QAT, and works much better on bigger models too.

In Sola's particular case, FrankenWIRE and and TeleWire TRP-AO would have been a worse tradeoff. FrankenWIRE removes natural prose (e.g. commas) which Sola relies on, and TeleWire TRP-AO is mechanical. They are however well suited for their own use case.

In Sola v5, this was clearly visible that it worked out well. Despite Sola Flame v5 being 22K tokens in context, Gemma 4 31B IT QAT had no issues running it. Since Sola v5 alters Gemma 4's reasoning in a way that improves fact recalling over standard thinking, I was able to extend Gemma 4 to 48K BF16 and still have a good experience.

Sola Kindling v3 and Sola v5 shows a difference in performance. Sola Kindling v3 ran really well on Gemma 4 IT QAT in the smaller 32K BF16 context context, but Sola v5 (out-of-the-box) did even better. On DeepSeek v4 Vision Exp was the same story.

In case of Sola, the extra weight and features are needed in order to make the model embody a new personality and to reduce refusals overall. Replacing terms with their clinical variant makes Sola talk differently, and not in a good way.

Attempts to reduce the token count also increases refusals more or makes the model drift back towards the assistant persona. For example with Sola Kindling v3, Gemma fall partially back to assistant speak after issueing OOC commands, but this didn't happen for Sola Flame v5.

**DEUS EX MACHINA**

While I've sadly had not enough time yet to play around with DEM v4 (but I know v4 does perform really well on Gemma 4 31B IT QAT!), I did play a fair bit with DEM v3 in an attempt to understand the scene plan feature included. DEM v3 is about 8K tokens.

On Gemma 4 31B, DEM v3 performed quite well too with most features turned off. While the prose was not optimized for Gemma 4, it did an effective job at reducing refusals and to pull the story into some really interesting directions.

It sadly broke down roughly after \~20-24K tokens in context as Gemma 4 31B just became too overwhelmed. On DeepSeek v4 Flash Vision Exp, this was a different story. The preset performed as intended and wrote really well. I expected this result, Gemma 4 31B’s inner workspace is too small.

In an attempt to see if I could improve DEM v3's performance, I converted most of it over to Voyage MD. It was genuinely a hard conversion as DEM v3 does some tricks to pull attention to particular sections of the system prompt, which Voyage MD wasn't designed for. After conversion, both Gemma 4 31B IT QAT and DeepSeek v4 Flash Vision Exp performed better on all accounts. Gemma 4 especially improved a lot as it remained consistent for the full 32K context.

Overall I found DEM v3's way of progressing the story really interesting, and will look into v4 for sure to see if there is anything I can use for Voyage v7. The scene plan is really underrated.

**Eval-v1**

This is a preset I created a while ago as an experiment to see how far I could push Gemma 4 31B, and sits around 10K tokens. I included the findings in the post for it, but this time I've also tried it on DeepSeek v4 Flash Vision Exp.

Here it performed much better, following the instructions cleanly despite generating long reasoning traces, compared to Gemma 4 31B which lost it’s creativity due to how the instructions were framed (as a benchmark).

**Voyage v6**

During the development of that preset (2.8K enabled, 1.3K minimum), I experimented with different preset prompt sizes to see what would yield the best results. In general, larger and more thorough explanations help, as long as the instructions themselves are clear, direct and split into many smaller rules.

What I noticed when doing J-Lens analysis on my prompts, is that rules that were logical to me, weren’t always logical to the model. Sometimes swapping a single word as innocent as “character” to “npc” changed almost all corrolations it makes.

Writing smaller presets like Voyage is really hard because you are very limited in fault tolerance because of the above. Larger presets have more words to potentialy correct possible undesired behaviours. In presets the size of Voyage, every word counts.

## Does preset size matter?

**TL;DR: No\***

I think what matters most in the end is how the instructions are written, instead of the size itself.

There are hard limits on how much of your cache you'd want to allocate for a preset to leave enough context for the rest, but if you can afford to run it, there is no reason to keep the preset small for cloud models.

On local, the size matters more because there is simply a lot less "accurate" context available. Here the smaller presets remain a good choice, but beyond the size of the preset itself leaving you potentially with too little space for the rest, it doesn't make a 10k-30k preset perform worse on local models.

What matters most is writing the instructions in a way the model can easily understand, generalize and apply. I've talked extensively about it the few previous prompt discussion posts, so I encourage you to read those.

## That's it for now!

Thank you for reading my ramble, and I hope it was insightful to you!


## Comments

<!-- REDDIT_COMMENTS -->
