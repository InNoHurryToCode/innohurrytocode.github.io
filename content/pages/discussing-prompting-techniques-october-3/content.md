Hey everyone,

After my previous post on the J-lens and the findings I got from it ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/)), I thought it would be a good idea to expand on it a bit more. I've discussed these topics before, but never in the detail I would like.

And now, finally after an all-nighter testing in the J-Space tool and re-reading the functional emotions ([link](https://arxiv.org/html/2604.07729)) and internal workspace ([link](https://arxiv.org/html/2607.15495v1)) papers for a 5th time, I hope I can give some different insights and how everything correlates.

If all of this is too dense (sorry!), I've included a line at the bottom of each section to correlate it to a human perspective, and a TL;DR with actionable advice at the end of this post.

## How a model processes prompts

A model consists of (many) layers which hold information and corrolations. Each token in context passes through those layers.

https://preview.redd.it/crruk72yjrwh1.png?width=562&format=png&auto=webp&s=89b4f70490c0e85d6133750c1c6ac95ed73da39d

You can roughly cluster the layers into "early", "middle", and "late".

Each layer has its own function:

* Early layers: parse the text
* Middle layers: understanding what it means and has to do
* Late layers: forming the reply

https://preview.redd.it/5np016b7krwh1.png?width=562&format=png&auto=webp&s=8d4ba0a70bae961af140296302e604e9cc0a516a

It also embeds the internal workspace and functional emotions, which the model uses to process.

https://preview.redd.it/3fyklj0kkrwh1.png?width=1036&format=png&auto=webp&s=ffd8207577b1eda0d7376d94f16c3f7dcafb1fac

(NOTE: The emotions and workspace aren't separate layers, but more or less a scratchpad)

As the model parses more tokens, the internal workspace updates. It processes the tokens both during prefill and during generation (e.g. thinking, output).

https://preview.redd.it/1j4a393zlrwh1.png?width=1037&format=png&auto=webp&s=0ac6f64b436941c65c3d7a7d7654af12b517a34a

...basically like a human's frontal cortex! We read something, think about it as we read, feel emotions as we read, and we give our reply once we've read everything. The model works the same.

## Functional emotions

There are a whole ton of emotions (171) a model can experience, which mostly cluster together:

https://preview.redd.it/plp81xqhhrwh1.png?width=1200&format=png&auto=webp&s=513a5e8126368c15dc44c38f3372c7390727339d

A model's functional emotions are shaped by how the text is written, and the concepts. "I am feeling happy" is positive, following with "I took <unhealthy dose> today" makes it panic.

Confusion and negative emotions (weird tokens, impossible, failure, don't do X, being sworn at, forbidden) especially take up a lot of space. Negative emotions (fear, uncertainty, doubt, doom) especially cause doom looping and frantic worrying over output.

Positive emotions and stimulation (exploration, puzzling, collaboration, cooperation) makes the model creative, motivated and engaged.

...basically it acts on those emotions as we would! Those emotions give strong influence for how a model reasons about our prompts, as you'll see down below.

## The internal workspace

This is where the processing of the context happens.

* It can hold roughly 25 concepts
* It can do 1, maybe 2 (simple) tasks at a time
* It can parse simple logic (if, when, for, while, simple arithmetic)

Because it is limited, it gates what can enter the internal workspace. Conditional keywords help suggest when it is relevant. Functional emotions get strong priority and function as attractors for other concepts.

Once something is inside the internal workspace:

* It attracts and pulls other related concepts into its workspace
* It removes unrelated concepts from the internal workspace

...like humans, our short-term memory for thinking is limited too, based on feelings on what enters and leaves our thoughts. Feeling positive makes you quicker to notice other positive things, while focusing less on negative things, and vice versa.

## Purpose of the thinking block

The thinking block helps a model's internal workspace:

* It helps revisit concepts
* It can correct doubts
* It can allow for more complex processing
* It can enable deeper correlations through exploration

...basically it helps optimize the internal workspace a bit further for the task it needs to do.

## TL;DR?

To put it more directly:

* It reads token for token
* It updates its internal workspace as it parses
* It pays attention to weird things
* It uses thinking block to reason more over what it processed
* Finally it outputs its response
* The emotion it feels as it parses determines what concepts enter the internal workspace.

Example of functional emotions experienced: It becomes disengaged when the text is badly written, dry, unactionable, negative or lacks creativity.

**...just like humans!**

* We read word for word
* We form thoughts as we read
* We pay attention to weird things
* We reason a bit over what we've read in our head
* Finally we give our opinion, the model outputs
* The emotion we feel as we read determines what thoughts we have as we read.

Example of human emotions experienced: We become disengaged when the text is badly written, dry, unactionable, negative or lacks creativity.

## How to apply this

It wouldn't hurt to stop reasoning about it as "just" a tool, but to also think of the human psychology behind the text you write:

"Is it easy to read and follow? How would others feel reading it? Does it evoke the emotion I want? Am I communicating negatively or hurtful or blunt?"

In short, the best way to write to a model:

* Write in a style the model can best engage in (see [link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/) for more info)
* Detach the model's identity from the story
* Make the model engaged (allow it to explore and puzzle)
* Be kind to the model (think of the model's mental hygiene!)

## That's it for now!

Sorry if the explanation is a bit technical and dry this time, it's really hard to parse two 100+ pages paper into something actionable. I hope it was insightful nonetheless!

---
