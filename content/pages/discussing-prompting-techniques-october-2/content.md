Hey everyone,

After running into issues with my Voyage v5.1 preset ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x5h8xt/universal_preset_voyage_v51/)), I decided to try a whole bunch of things inside the online jacobian lens viewer ( [https://www.neuronpedia.org/gemma-3-12b/jlens](https://www.neuronpedia.org/gemma-3-12b/jlens) ). These are quick notes I wrote down, hopefully they are of use to you as well.

First post from october is [here](https://www.reddit.com/r/SillyTavernAI/comments/1x2ru26/discussing_prompting_techniques_october/).

## What is a J-Lens?

The thinking block you see is only a small part of how a model thinks; the internal workspace (J-Space, arxiv [link](https://arxiv.org/abs/2607.15495)) is where the actual magic happens. But this is not something you can see normally; you need a tool for that.

A J-Lens is such a tool. It shows what it was thinking internally inside it's internal workspace as it processed the prompt.

https://preview.redd.it/d1orume1zlwh1.png?width=1323&format=png&auto=webp&s=7fc35f63fcfdd9c573cc9b66e146c8e6465c9860

In the picture you can see the concepts triggered, how often, and in which layers (what stage of reasoning).

This is really beneficial, and down below I hope to show why. These findings I could not make without the tool.

## Debug with Gemma 3 12B

To me this was the most insightful AI model to use of the available ones. Due to Gemma 3's lack of intelligence but very deep knowledge (for it's time), you get to deal with the raw internal workspace over post-trained reasoning optimized for puzzle solving.

It's also remarkably easy to work with: `_crappy` means you did something wrong, `_checkboxes` means it will treat it as something to tick off without reasoning over, `_etc` means the model stops paying attention, and `kwargs` if it considers to function call.

My findings with Gemma 3 did generalize across other models.

## Grammar

It matters so much that it isn't even funny;

    markdown list:
    * this
    * is
    * a
    * list
    
    markdown list:
    * this.
    * is.
    * a.
    * list.
    
    markdown list:
    - this
    - is
    - a
    - list

These three lists are intepreted completely different, surfacing different topics from each other.

    Entries:
    * this
    * is
    * a
    * list
    * of
    * multiple
    * items
    
    Entries: this, is, a, list, of, multiple, items 

Those two also are interpreted completely differently.

Or another one:

    This is a sentence.
    this is a sentence.
    this is a sentence
    This, is a sentence.
    this, is a sentence.
    this, is a sentence

Are all also interpreted differently.

I'll go into detail a bit below.

## Goal first, method second

Consistently I was getting better results inside the J-lens and with writing my preset when I gave the goal first, and then the method of reaching it. With that I mean I get more tokens with higher hitrate of topics and corrolations I want, rather than using it's internal workspace being confused and trying to figure it out.

This seems to coincide with how they are trained: given a goal, and then left to discover how to achieve said goal.

It's so simple in hindsight, yet I didn't think of this.

## Almost always write lowercase

Interesting enough, fully lowercase sentences gave better results than using uppercase at the start of the sentence.

>so this. sentence.

...Is better than...

>This sentence. Weird, no?

In most tokenizers, the lowercase word uses less tokens and also has a lot more associations and corrolations, simply because the lowercase term is written far more often. For an explanation why, see my preset tutorial's advanced section ([link](https://www.reddit.com/r/SillyTavernAI/comments/1wnv6d7/beginner_series_creating_your_own_preset/)).

The exception seems to be when writing markdown headers, these are pretty much always uppercase in training data and in general use. Another exception is specialized terms, such as "A-Life".

## Prefer lists over concatenation

Whenever I use the longer sentence version (comma separated and co):

    Entries: this, is, a, list, of, multiple, items 

...the model consistently produces `_etc` and checks out.

When using the 9 items and turning it into a markdown list:

    Entries:
    * this
    * is
    * a
    * list
    * of
    * multiple
    * items

...it stays focussed.

While I haven't extensively tested yet, I do believe there is a limit to how many bullet list points the model can handle. Try to keep it to up to 10 entries per list.

## Prefer commas to separate condition from function

The difference between this:

>when an NPC moves or speaks they are taking an **action** to get what they **want**.

...and this...

>when an NPC moves or speaks, they are taking an **action** to get what they **want**.

...is that the second sentence has stricter adherence (notice the comma). And by that extend:

>NPC are taking an **action** to get what they **want** by moving or speaking

Has worse adherence than the second sentence.

The reason why is that the model only has to parse the first part of the sentence, in order to understand if it applies to what it's doing. This results in freeing up the internal workspace for other tasks you want it to do.

So write your condition first, then what it will do, and separate it with a comma.

## Prefer to emphasise with bold

As example:

    1. when an NPC moves or speaks they are taking an action to get what they want.
    2. when an NPC moves or speaks they are taking an `action` to get what they `want`.
    3. when an NPC moves or speaks they are taking an **action** to get what they **want**.

It seems that:

* plaintext causes the model to only parse the general topic (`conversation`, `npc`, `backstory`)
* `backticks` triggers `regex`, `kwargs` and other programming related concepts
* **bold** causes the model to actually think of what I wanted (`storytelling`, `reputation`, `backstory`)

This is quite consistent across different prompts.

## Prefer asterisk lists

Between these two:

    markdown list:
    * this
    * is
    * a
    * list
    
    markdown list:
    - this
    - is
    - a
    - list

The asterisk variant was the most often accepted (Gemma, DeepSeek), but it is model dependent (Qwen prefers stripes). The stripes variant Gemma found `crappy` and triggered `checklist` consistently.

Your safest bet is to use asterisk for lists.

## List: terminate sentence?

When writing a list like this:

    * This is a long item on a list with multiple words
    * Here is another long item on the list that is also using multiple words

It is best to terminate each sentence, like so:

    * This is a long item on a list with multiple words.
    * Here is another long item on the list that is also using multiple words.

The reason is that the model knows when to stop parsing the sentence.

When we have a list with shorter entries:

    * choco chip
    * biscuits
    * zaanse huisjes

It can be harmful to terminate, as it will internally mark it as `checklist`. That would be undesirable for banning names for example.

## XML or Markdown for rules?

I'm talking specifically about these structures:

    // XML
    <rule_npc_dialogue>
    content.
    </rule_npc_dialogue>
    
    // MARKDOWN
    ## Rule: NPC Dialogue
    content.

While XML tags will produce somewhat different rankings from markdown, it doesn't seem to harm the results noticably, even on Gemma 3 12B.

This seems to be more of a tradeoff between token count vs prompt adherance (for complex presets).

Rule of thumb: Use markdown in almost every scenario (less tokens, keeps it simple). If your preset gets sufficiently complicated (e.g. introducing an automated narration path picker), spending the extra tokens on XML tags can help maintain adherence.

## A practical example

In Voyage v5.1 I had the following rules:

    ## Rule: NPC Dialogue
    Each spoken line in a conversation is an action from an NPC trying to get what they want.
    What they want can be expressed as an `action` using a `method`:
    * `action`: harm, obtain, protect.
    * `method`: ego, information, interests, knowledge, material, relations, safety, standing, trust.
    Keep the action and method secret.
    
    ## Rule: NPC Body Language
    Each posture or expression change is an action from the NPC trying to signal intent.
    Each action of an NPC's body is an attempt from the NPC trying to get what they want.
    Keep the action and method secret.

It was working well for Gemma 4 31B IT QAT, but it was stressing the model too hard. My 5000+ chat would consistently cause the model to doomloop.

After puzzling for a while, I finally reduced the whole thing to:

    ## Rule: Social Intention
    when an NPC moves or speaks, they are taking an **action** to get what they **want**.
    
    **want**:
    * safety
    * relations
    * trust
    * attention
    * ego
    * status
    * information
    * knowledge
    * material
    
    **action**:
    * obtain
    * protect
    * harm

Not only is it much lighter on tokens (72 vs 131), it also surfaces the concepts I actually want and it's much clearer to adhere to.

## That's it for now!

There is still so much I would love to talk about here, but this will have to do. I got a preset to write!

---
