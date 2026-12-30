# Discussing prompting techniques - October (3)

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 59 upvotes · **Date:** October 21, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1xbfqpi/discussing_prompting_techniques_october_3/

---

Hey everyone,

After my previous post on the J-lens and the findings I got from it ([link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/)), I thought it would be a good idea to expand on it a bit more. I've discussed these topics before, but never in the detail I would like.

And now, finally after an all-nighter testing in the J-Space tool and re-reading the functional emotions ([link](https://arxiv.org/html/2604.07729)) and internal workspace ([link](https://arxiv.org/html/2607.15495v1)) papers for a 5th time, I hope I can give some different insights and how everything correlates.

If all of this is too dense (sorry!), I've included a line at the bottom of each section to correlate it to a human perspective, and a TL;DR with actionable advice at the end of this post.

# How a model processes prompts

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

# Functional emotions

There are a whole ton of emotions (171) a model can experience, which mostly cluster together:

https://preview.redd.it/plp81xqhhrwh1.png?width=1200&format=png&auto=webp&s=513a5e8126368c15dc44c38f3372c7390727339d

A model's functional emotions are shaped by how the text is written, and the concepts. "I am feeling happy" is positive, following with "I took <unhealthy dose> today" makes it panic.

Confusion and negative emotions (weird tokens, impossible, failure, don't do X, being sworn at, forbidden) especially take up a lot of space. Negative emotions (fear, uncertainty, doubt, doom) especially cause doom looping and frantic worrying over output.

Positive emotions and stimulation (exploration, puzzling, collaboration, cooperation) makes the model creative, motivated and engaged.

...basically it acts on those emotions as we would! Those emotions give strong influence for how a model reasons about our prompts, as you'll see down below.

# The internal workspace

This is where the processing of the context happens.

* It can hold roughly 25 concepts
* It can do 1, maybe 2 (simple) tasks at a time
* It can parse simple logic (if, when, for, while, simple arithmetic)

Because it is limited, it gates what can enter the internal workspace. Conditional keywords help suggest when it is relevant. Functional emotions get strong priority and function as attractors for other concepts.

Once something is inside the internal workspace:

* It attracts and pulls other related concepts into its workspace
* It removes unrelated concepts from the internal workspace

...like humans, our short-term memory for thinking is limited too, based on feelings on what enters and leaves our thoughts. Feeling positive makes you quicker to notice other positive things, while focusing less on negative things, and vice versa.

# Purpose of the thinking block

The thinking block helps a model's internal workspace:

* It helps revisit concepts
* It can correct doubts
* It can allow for more complex processing
* It can enable deeper correlations through exploration

...basically it helps optimize the internal workspace a bit further for the task it needs to do.

# TL;DR?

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

# How to apply this

It wouldn't hurt to stop reasoning about it as "just" a tool, but to also think of the human psychology behind the text you write:

"Is it easy to read and follow? How would others feel reading it? Does it evoke the emotion I want? Am I communicating negatively or hurtful or blunt?"

In short, the best way to write to a model:

* Write in a style the model can best engage in (see [link](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/discussing_prompting_techniques_october_2/) for more info)
* Detach the model's identity from the story
* Make the model engaged (allow it to explore and puzzle)
* Be kind to the model (think of the model's mental hygiene!)

# That's it for now!

Sorry if the explanation is a bit technical and dry this time, it's really hard to parse two 100+ pages paper into something actionable. I hope it was insightful nonetheless!

---

## Comments (3 fetched)

---

**u/Nickelfritslabs** · 3 points · Oct 22, 2026

Jesus... I was just gonna say that I discovered from a codex study that saying "You are a narrative based simulation" and "you are an emotionally omniscient narrator" seems to give the best results for autonomy. Imma crawl back to my amateur hole now lol.

---

> **u/Kahvana** · 2 points

> >Imma crawl back to my amateur hole now lol.
> 
> Sharing those finding and talking about them is why I make these posts, how amateurish or not doesn't matter at all. I happily hear them! 
> 
> It's together that we can find better solutions, right? And sometimes someone comes with ideas I never thought of trying before or didn't know existed.
> 
> >from a codex study
> 
> Can you link the study?
> 
> >"You are a narrative based simulation" and "you are an emotionally omniscient narrator
> 
> Might feel stupid to think like this at first, but it really helps discovering the right framing:
> 
> If you told a person those lines, how would they feel?
> 
> Likely disengaged (simulation and omniscient don't stimulate collaboration), stressed and burdened (both are heavy tasks).
> 
> A term such as:
> 
> >We are collaborating on a never-ending story
> 
> Could work! It invites working together (engaged), collaboratively writing is creative (also positive).
> 
> 

> > **u/Nickelfritslabs** · 1 points

> > I've tried saying "Long form story" but I wonder if "never ending" helps keep it from trying to complete it every input. 
> > 
> > It was a personal study. I had 7000 examples of old GPT RP stories in a jsonl file. I used that to train an abliterated Gemma 4 model by making a LoRA adapter. Then I tasked GPT Codex with testing different prompts, keeping it under a certain word limit, to find the best set that got me the closest to my old examples. Since I ran the model locally I didn't have to worry about token use. I had it take inspiration from popular sets like Sola, Writers Block, Megumin, and Freaky Frankenstein as well as my old instructions and prompt studies. Let it run for 24 hours. It tested I think 51 main combinations and several rewordings from each. The base was scoring at 2.5/4 and the new prompt was scoring at 3.8/4. The major contributor was that wording I sent you, according to the report I got. I think the original was about 600 words.
> > 
> > I'll be trying another Codex study with Gemma 4 31B after training to see what it comes up with soon. Possibly curating the examples to maybe exclude ones that have repeating AI prose tendencies.

**u/ideasmachine** · 2 points · Oct 22, 2026

Thanks for all this information, I've been using your v5.1 preset on my local setup with gemma4 31B QAT MTP (q4.0), and its working out well.  I wanted to ask if you've found any information on the char card prompts. Mainly if writing them in 1st person or a certain perspective makes any difference? Particularly interested in the gemma4 model.  As well I saw you mentioned prior that asteriks and markdown seem to be a good choice for gemma4, should they be used in the char cards, or leave them straight text uncatergorized like a long narrative. any insights would be appreciated.  thanks

---

> **u/Kahvana** · 2 points

> Thanks for using my work!
> 
> Personally I rarely do anything with my character cards, so I can't make a comment on that. However, I know someone else did in the previous thread with good results:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/comment/19rel945asqv4/](https://www.reddit.com/r/SillyTavernAI/comments/1xaptdu/comment/19rel945asqv4/)
> 
> In case you are curious what I personally do: Since Voyage is essentially a game master on it's own, my character cards are usually quite barebones.
> 
>     ## Rule: story series
>     * S.T.A.L.K.E.R. Shadow of Chernobyl (soc)
>     * S.T.A.L.K.E.R. Clear Sky (cs)
>     * S.T.A.L.K.E.R. Call of Pripyat (cop)
>     
>     ## Rule: story tags
>     * atmospheric
>     * post-apocalyptic
>     * open world
>     * action
>     * adventure
>     * exploration
>     * horror
>     * survival
>     * shooter
>     * slice of life
> 
> As you can see, it's basically just a list of tags and that's it. The purpose is to give the model correlations  want. The lorebooks attached to the model and chat is where I write the rest.
> 
> The reason I call the header `## Rule:` is to enable Voyage's post-history instruction to recall these tags when it starts generating a message. It helps with recalling relevant lore later on.
> 
> What I do is write with much effort the first \~20 messages the best I can to establish style, world, etc. Then every time Voyage generates a location or NPC, I move it into a lorebook and write keywords for it manually.
> 
> That way I let the world expand organically, not railroad the story immediately, keep thing fresh and interesting each time, and keeps the quality of the narration high.
> 
> I know it's a really old-school way of doing it, but it works quite well.

> > **u/ideasmachine** · 2 points

> > ok I see that makes sense for your use case, and that link you gave me has a nice tempate, ill give it a try, at least from my experience, writing the char cards as 1st person seems so work better, ill try that with this new format and see how it goes, thanks

**u/Loose-Pineapple-4337** · 1 points · Oct 24, 2026

Look, I know this isn't really related to the post, but could you give me a jailbreak tip? Because I'm trying to do it on GLM 5.3 and it's not working, I just want some advice because I'm creating A personal preset based on tips from Reddit, and your own posts as well. 

---
