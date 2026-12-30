# Looking back on 2026

**Community:** r/LocalLLaMA · **Posted by:** u/Kahvana · **Score:** 73 upvotes · **Date:** December 26, 2026

**Source:** https://www.reddit.com/r/LocalLLaMA/comments/1yts86b/looking_back_on_2026/

---

Hey everyone,

I was writing a comment for another post but noticed how long it became. So that's why I'm making it it's own post. This is what I can mostly remember from this year's progress on local models, research, inference engines and the likes.

# Finally good enough?

I think we reached the "good enough" point in March / April 2026 with Qwen3.5 and Gemma 4. Qwen3.5 was good enough to get real work done as pair programmer and Qwen3.5-122B-A10B for small tasks autonomously, and Gemma 4 is still the gold standard for natual language tasks.

While I still hasn't seen a model capable of replacing Gemma 4 in natural language tasks in 8 months, Qwen3.8-27B / Qwen4-35B-A3B / Mistral 5 Nano Preview have been really good for programming work.

# Architecture and capabilities

For model architecture, this year we saw the rise of indexers (DSA / MSA / QSA) being heavily adopted what DeepSeek v3.2 invented. The industry seems to have settled on 3:1 layer ratio (3 linear / lightweight attention, 1 full attention). Techniques like mHC / iHC / GRR and (block) AttnRes became more commonplace on the latter half of 2026. We even got our first taste in production-ready looping models from Nanbeige 4.2, Inkling 2 Mini and GLM 5.4. Engrams and PLE became popularized this year (Gemma 4 E series, DeepSeek v4.1, Qwen3.8-Flash-Next, Longcat Flash Lite).

For model capabilities, visual understanding has standardized, and so has thinking. Reasoning effort only became standardized in the latter half of 2026 for small models (Muse Glimmer, Qwen3.8 27B). Audio understanding remains sorely lacking, especially musical, emotional and sounds. This space remains dominated by Gemma 4 and MiMo 2.6.

While we even got to see open 2T+ models, in reality sub 1T models still seem to perform best. Post training model releases incrementally has become the standard now, and it has proven it's effectiveness.

# Less discussed model types

The amount of TTS/ASR models released this year has laso been impressive, each a step up from the last. Image models also saw nice advancements with Krea 2, Qwen Image 2.1 and MOSS-Image. Music models became really capable with MiniMax Music3, Yue2 and Ace Music v1 Flash. For video models, MiniMax H3 just crushed it and the open-weight competitors haven't been able to recover.

While RAG pipeline models aren't often discussed here, Nemotron 3.5 Embed/Rerank/Parse are incredible for their size. Thanks to Gemma 4 12B and EmbeddingGemma 2, a full modality pipeline (text, audio, image, video) is now possible with just 2 models and 16GB of VRAM.

At last, we saw a new type of model popularized: decision models. While I personally haven't caught onto it yet, it seems useful for classifcation tasks (e.g. "does this text need spelling corrections?").

# Inference engines

This year we also saw the rise of specialized engines with Nimfer, <poly/rusting>Strata, Basalt, Radiance, Maya and countless others I can't remember. While VLLM and llama.cpp still remain the benchmark in correctness, if you have the need for speed or run really large models on weak hardware, then the vibe coded alternatives are real options.

llama.cpp however hasn't been sitting still. This year we got (from what I can remember):

* Activation rotations
* Tensor parallel
* Drafters (MTP, DFlash, Eagle3, etc.)
* MoE caching (ongoing)
* The token parser overhaul
* NVFP4 support
* FP8 cache
* The new web interface
* MCP support
* The model router
* Audio multimodality
* Versioned releases
* ...and a lot more!

While maybe llama.cpp feels slow to some these days, it's undeniable how gigantic of a leap it made compared to last year. It's more of a testament to how fast software development goes these days. Personally I'll stick with llama.cpp.

# Research

This is sadly an area which I didn't keep much track of, partially due to my own lack in knowledge. I can remember the mHC paper making waves here, and proving it's worth in practice. The Mixture of Recursion (MoR, aka MoE for loops) paper and Lngram (aka engrams for multimodal) remain personal favorites.

Anthropics research on "Functional emotions" (a model's internal gating of attention) and "Internal Workspace" (latent reasoning) showing how important internal reasoning is to models. Their J-Lens tool has personally been quite useful to me for learning how my prompts affect the model's understanding of my instructions.

# Controversies

There has been controversy too, like the Qwen head leaving Alibaba and the wave of "Qwen open source is dead" (which wasn't), Cohere's security report on Qwen3.8-Flash-Next hallucionating URLs, the huggingface hack by openai, the purchase of huggingface by NVIDIA and Mistral fumbling model releases throughout the year, only to come back last minute with Mistral 5 Preview.

The USA has often rumoured rules and legislation to come in place, but like last year it has mostly been crying wolf. And, of course, the artificial GPU demand created by NVIDIA from buying it's own GPUs and all the scandals surrounding Jensen Huang. The hardware prices got truly atrocious this year.

# Community

With the change in local model capabilities, the community overall also changed a bit. There has been a decline in sharing research papers and technical posts in general since last year, moreoften cloud models are being discussed (especially during the influx of political articles).

Lots of slop in early 2026, mods regulating it effectively. Lots of political posts in mid 2026, discussion on what actually fits this place. Megathreads came into effect due to extensive astrosurfing on this subreddit, but killed discussion. Tons of useless benchmarks became shared instead. Now we have the influx of many useless speed posts ("300 t/s on 3060" but failing to mention tail skipping is on, etc). There will always be a new fad that stays for a few month until the Next Big Thing (tm) (e.g. decision models) becomes popular.

The MVPs for me this year have been the mods who keep this place running, the select few who keep sharing all those new model releases from huggingface, wacky LLM experiments (using embeddinggemma 2 in reverse as classifier, testing Anthropic's "Functional Emotions" in local LLMs), the unique model training posts (e.g. 1800 texts model) and those who are helpful in the comment sections. I also really appriciate Sebastian Raschka's LLM diagrams and technical discussions as well.

# What I hope for next year

Gemma 5, and at the top of my list. I really hope it won't turn out bad (it seems to have the bad->good cycle; 1:bad, 2:good, 3:bad, 4:good). I would give many things for a 120B sized Gemma 5 (or even Gemma 4!) and MXFP4 QAT instead of Q4\_0.

Mistral to release very creative models like it once did with the Mistral 3 series. A ministral series of models for everyday tasks would still be appriciated. We really need more natural language models in this space, Mistral 5 Nano Preview unfortunately sounds really robotic.

Qwen to continue what it does best (make great open models on programming), and I'm curious to see what western labs come up with. Laguna S 2.1 and Inkling 2 mini were welcome suprises.

A lot more distillation from Gemini models again. It is clear how the claudisms crept into open models, and how much more harm it did than good. For large language modes to suck at language has been a really awkweird trend this year. I hope it reverses course.

For the space to survive next year's legistlation. The first restrictions on AI access will be in place and surely there is more to come (e.g. EU KIDS act). It is also clear datacenter buildout cannot continue as-is. I'm afraid we might get further state demanded lobotmization of model capabilities (e.g. cybersecurity) and the outlawing of ablation models.

# Personal progress in 2026

When I came into this year, I was mostly using Mistral's Magistral Small 2509 for aiding me with spellchecking, helping me summerize text, breaking tasks down in steps, creative writing in sillytavern (I love Dungeon World, a PbtA system) and other language related tasks.

My dream model at that moment was a \~30B dense model with all reasoning efforts, audio(music/speech/emotion)/image/video understanding, and that it could write really well.

In early January this year I finally finished my computer upgrade to dual ASUS PRIME RTX 5060 Ti 16GB and betted on PCIE 5.0 x8x8 support from the ASUS ProArt X870E despite conventional wisdom, which paid off. Llama.cpp's work in mid 2026 (tensor parallel, mtp) has been what made my build viable.

Later this year I made the permanent switch to Ubuntu 26.04.1 LTS thanks to the bullying here (I say this affectionately) on my usage of Windows 11. It's been difficult for me but it's been well worth the effort. No speed increase, but a lot more peace of mind and stability.

While I started using Gemma 3 27B when the build finished in January, I've been using Gemma 4 31B when it dropped and quickly switched to Gemma 4 31B IT QAT when it released. It has been my mainstay since. What I'd give for Gemma 4 124B MoE...

At work I'm still programming by hand ("You lose what you don't use!") as I've been for \~10 years professionally. Unfortunately I still can't use local models for maintaining decades old legacy .NET applications as they all hallucionate features from newer .NET versions (even with RAG in place for old specs). I'm sure Claude / GPT / Gemini could do it, but it's a non-starter due to NDAs in place.

Local models (e.g. Qwen4-35B-A3B, Inkling 2 Mini) however have finally become good enough that I can trust it to dissect the commit history and get it right the first try, checking my code for potential issues, giving second opinions or when I need something to bounce ideas off to. Gemma 4 gets used the most as I need the most help with language related tasks due to my dyslexia, especialyl regarding documentation.

My dream model has changed this year to something akin to Gemma 4 Unified 124B-A8B with 3 SWA to 1 DSA attention blocks, 4 lane mHC, block AttnRes, \~36B engram on layer 2/3 and none/low/high reasoning options. No looping needed. I really hope for music/instrument understanding alongside speech, image and video. And at last, a good MXFP4 quant.

# Thank you for reading!

Sorry for the long write-up! Hopefully it was an enjoyable read, and I would love to hear what you thought of this year's progress and challenges.

Merry Christmas and happy holidays!

---

## Comments (16 fetched)

---

**u/beduwin** · 25 points · Dec 26, 2026

This post was good enough.

---

> **u/Kahvana** · 4 points

> Thank you very much! How do you look back on 2026?

> > **u/beduwin** · 5 points

> > Wild year. Local models finally got genuinely useful on modest hardware. Running Gemma4 e4b on my 4GB laptop card while actually carrying real work now?! That would've sounded crazy a couple years ago.
> > 
> > Also, Nvidia and AMD became Eskimo brothers, plugging the same motherbored.

**u/Viktri1** · 22 points · Dec 26, 2026

Qwen 3.8 27b was the inflection point. It literally caused the price of GPUs to explode. I was planning on getting the 48gb 4090s and I watched the prices on Taobao tick up every day after it was released. Crazy.

---

> **u/jikilan_** · 3 points

> Did you buy? I still monitoring til this day from 20k RMB

> > **u/Viktri1** · 5 points

> > No, I ended up getting 2x m5u 256gb instead. I was hesitating with the gpus because I was trying to figure out the motherboard, PSU, etc and how many gpus and outlet can support. The m5u is just a much simpler solution

**u/PooMonger20** · 7 points · Dec 26, 2026

This is indeed the year of Local LLM, at least for me. I attempted doing quite a few with previous models but Qwen3.8 27b + pi was where it was actually "good enough" to do proper coding projects locally on hardware some might actually have. Then came Qwen4 and now Muse Glimmer, I like telling them to cooperate and build something together.

---

**u/jacek2023** · 6 points · Dec 26, 2026

In the week of Muse Glimmer 1.5 and Mistral NemoChonk releases the top posts on r/LocalLLaMA were about Claude Code and Anthropic. This is my whole summary of 2026 LocalLLaMA. 

---

> **u/Kahvana** · 4 points

> Outside of LocalLLaMA, how do you look back on 2026? I saw you posted many interesting model releases throughout the year.

> > **u/jacek2023** · 3 points

> > Local models and local ecosystem are in the good shape. In the past I was happy I could generate some C++ hello world game with opencode now I can do magic with pi running multiple local agents. With the same hardware we can do much more each year. But the true community moved from LocalLLaMA to github, huggingface and X.

> > > **u/Kahvana** · 4 points

> > > Yeah I've been noticing the same thing on sillytavern as well. It got brain drain somewhere early 2026. It seems most knowledgeable people moved to discord instead and simply didn't want to bother dealing with reddit  anymore... which I fully get.
> > > 
> > > As for the "true community", any recommendations?

> > > > **u/jacek2023** · 5 points

> > > > Well you mentioned the discord yourself :) reading pull requests in llama.cpp is more enjoyable than reading 2026 LocalLLaMA. I also follow various HF profiles. The new thing this year are translated posts on X. You can read a lot of Chinese people there discussing tech from their pov.

> > > > > **u/Fuckinglivemealone** · 3 points

> > > > > Hi, as someone that is still eager for knowledge and high quality technical discussion (as older localllama was) instead of memes and low effort posts, what sources would you recommend specifically? I don't usually use X and only know of a few discords such as localllm, so kinda out of the loop, any specifics would be super useful.

> > > > > > **u/jacek2023** · 5 points

> > > > > > Github is for the technical discussions, the only problem is big number of claude code posts. On X start following model creators like Qwen, Gemma, Mistral, Meta, LFM, etc

> > > > > > > **u/Fuckinglivemealone** · 2 points

> > > > > > > thanks a lot!

**u/Square-Employee2608** · 5 points · Dec 26, 2026

Great effort writing this!

---

**u/jikilan_** · 5 points · Dec 26, 2026

Just need 1 small generic model <= 120B that good in coding,chatting. Native mxfp4 with QAT. Also trained with up to date information. Able to update its knowledge by replacing some files.

---

> **u/taylorvuyer** · 15 points

> calling 120b a small model is probably the best summary of 2026.

> **u/Kahvana** · 2 points

> The last point sounds like a pipe dream, but I really hope we get it.

> > **u/Previous_Care_6191** · 2 points

> > with looping and engram,it will be possible by that it will match opus 5.5 that will be awesome
> > 
> > 

**u/Appropriate-Rip6784** · 4 points · Dec 26, 2026

Qwen 3.8 27B is was the best thing about the year. Then the DeepSeek 4.1 and the unexpected bi-monthly updates to it.  It was enough. No more frontier models for regular tasks.  But my hardware was too small for that. Now I managed to fit Mistral 5 nano in my oldish but what I have hardware M1 Max 64GB. With that, I finally have an orchestrator and don't need much of them frontier closed labs except for their latest features if I need them. But mostly I don't.

---

**u/goldcakes** · 4 points · Dec 26, 2026

2026 was a great year, we were definitely eating on both the LLM / agentic front, but also Minimax H3 is when imho local video gen and eiting became good enough. Esp if you let an agent iterate over it

---

**u/BigWideBaker** · 4 points · Dec 26, 2026

Very nice write-up! Thanks for the years in review

---

**u/aarong691** · 3 points · Dec 26, 2026

tts got good fast this year, so the audio understanding gap looks odd by comparison

---

**u/DiamondHandsDarrell** · 3 points · Dec 26, 2026

Llama's tensor split was huge for me, until basalt's release. I hope basalt supports that spoon. 

---

**u/wanderer_4004** · 3 points · Dec 26, 2026

To add, the former head of Qwen Junyang Lin founded his own company and got several $100M of venture capital.

Then my personal take on 2026: Qwen 3.6 35B was a huge step together with Pi. Pi itself was a huge step forward. Then came 3.8 which needed a lot less guidance than 3.6. Then QFN which was again a huge step forward and finally Q4 35B in bundle with basalt. The latter allows for local inference on a beefy laptop for professional software development. All in all 2026 was an incredible ride. I have an M1 Max and when it was produced it could not have dreamt of what it will be capable one day.

I can't predict what 2027 will bring, personally I think a little slow down wouldn't harm. Still waiting for a frontier model to run on my Casio watch!

---

**u/Federal-Setting-3014** · 3 points · Dec 26, 2026

2026 has been amazing yeah, both for frontier AI (which whether we like it or not, sets the standard for local models) and local AI. I'd say the "good enough" point arrived with Qwen 3.6 35BA3B (at least for my hardware) but yeah, I agree with the sentiment. My prediction is that looping and related machinery will have a breakthrough in 2027 beyond experimental or one-off models like reasoning did in 2025.

---

**u/AssistantOriginal611** · 1 points · Dec 26, 2026

The Gemma 4 point rings true for me at the small end too. I've got the E2B running locally on an M4 as a little desktop agent and it's honestly fine once the task is narrow, the failures are more about format than understanding. And yeah, ASR quietly getting good is underrated. Mine is a separate Qwen3-ASR step feeding text in, and I barely think about it anymore, which is kind of the highest praise for that part of the pipeline.

---

> **u/stylome-ai-detection** · 2 points

> **Notice:** This comment appears to be AI generated.
> 
> **AI-generated** · confident · [scan results](https://stylome.io/r/d6ab42eaba1a8040)

> **u/Kahvana** · 3 points

> Thank you! Though, how was it slop? I wrote it all by hand. It is somewhat of a braindump.

> > **u/_supert_** · 3 points

> > It was clearly human written, and thank you for that.

> > > **u/Kahvana** · 2 points

> > > Thank you too for giving it a read! How do you look back on 2026?

> > > > **u/_supert_** · 1 points

> > > > The year that APIs were good enough for most things, then not much later, local was good enough for most things.

**u/throwawayerectpenis** · -9 points · Dec 26, 2026

ai slop text

---

> **u/Kahvana** · 6 points

> Why do you think it is AI slop? I wrote it all by hand.
