Hey everyone,

I was writing a comment for another post but noticed how long it became. So that's why I'm making it it's own post. This is what I can mostly remember from this year's progress on local models, research, inference engines and the likes.

## Finally good enough?

I think we reached the "good enough" point in March / April 2026 with Qwen3.5 and Gemma 4. Qwen3.5 was good enough to get real work done as pair programmer and Qwen3.5-122B-A10B for small tasks autonomously, and Gemma 4 is still the gold standard for natual language tasks.

While I still hasn't seen a model capable of replacing Gemma 4 in natural language tasks in 8 months, Qwen3.8-27B / Qwen4-35B-A3B / Mistral 5 Nano Preview have been really good for programming work.

## Architecture and capabilities

For model architecture, this year we saw the rise of indexers (DSA / MSA / QSA) being heavily adopted what DeepSeek v3.2 invented. The industry seems to have settled on 3:1 layer ratio (3 linear / lightweight attention, 1 full attention). Techniques like mHC / iHC / GRR and (block) AttnRes became more commonplace on the latter half of 2026. We even got our first taste in production-ready looping models from Nanbeige 4.2, Inkling 2 Mini and GLM 5.4. Engrams and PLE became popularized this year (Gemma 4 E series, DeepSeek v4.1, Qwen3.8-Flash-Next, Longcat Flash Lite).

For model capabilities, visual understanding has standardized, and so has thinking. Reasoning effort only became standardized in the latter half of 2026 for small models (Muse Glimmer, Qwen3.8 27B). Audio understanding remains sorely lacking, especially musical, emotional and sounds. This space remains dominated by Gemma 4 and MiMo 2.6.

While we even got to see open 2T+ models, in reality sub 1T models still seem to perform best. Post training model releases incrementally has become the standard now, and it has proven it's effectiveness.

## Less discussed model types

The amount of TTS/ASR models released this year has laso been impressive, each a step up from the last. Image models also saw nice advancements with Krea 2, Qwen Image 2.1 and MOSS-Image. Music models became really capable with MiniMax Music3, Yue2 and Ace Music v1 Flash. For video models, MiniMax H3 just crushed it and the open-weight competitors haven't been able to recover.

While RAG pipeline models aren't often discussed here, Nemotron 3.5 Embed/Rerank/Parse are incredible for their size. Thanks to Gemma 4 12B and EmbeddingGemma 2, a full modality pipeline (text, audio, image, video) is now possible with just 2 models and 16GB of VRAM.

At last, we saw a new type of model popularized: decision models. While I personally haven't caught onto it yet, it seems useful for classifcation tasks (e.g. "does this text need spelling corrections?").

## Inference engines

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

## Research

This is sadly an area which I didn't keep much track of, partially due to my own lack in knowledge. I can remember the mHC paper making waves here, and proving it's worth in practice. The Mixture of Recursion (MoR, aka MoE for loops) paper and Lngram (aka engrams for multimodal) remain personal favorites.

Anthropics research on "Functional emotions" (a model's internal gating of attention) and "Internal Workspace" (latent reasoning) showing how important internal reasoning is to models. Their J-Lens tool has personally been quite useful to me for learning how my prompts affect the model's understanding of my instructions.

## Controversies

There has been controversy too, like the Qwen head leaving Alibaba and the wave of "Qwen open source is dead" (which wasn't), Cohere's security report on Qwen3.8-Flash-Next hallucionating URLs, the huggingface hack by openai, the purchase of huggingface by NVIDIA and Mistral fumbling model releases throughout the year, only to come back last minute with Mistral 5 Preview.

The USA has often rumoured rules and legislation to come in place, but like last year it has mostly been crying wolf. And, of course, the artificial GPU demand created by NVIDIA from buying it's own GPUs and all the scandals surrounding Jensen Huang. The hardware prices got truly atrocious this year.

## Community

With the change in local model capabilities, the community overall also changed a bit. There has been a decline in sharing research papers and technical posts in general since last year, moreoften cloud models are being discussed (especially during the influx of political articles).

Lots of slop in early 2026, mods regulating it effectively. Lots of political posts in mid 2026, discussion on what actually fits this place. Megathreads came into effect due to extensive astrosurfing on this subreddit, but killed discussion. Tons of useless benchmarks became shared instead. Now we have the influx of many useless speed posts ("300 t/s on 3060" but failing to mention tail skipping is on, etc). There will always be a new fad that stays for a few month until the Next Big Thing (tm) (e.g. decision models) becomes popular.

The MVPs for me this year have been the mods who keep this place running, the select few who keep sharing all those new model releases from huggingface, wacky LLM experiments (using embeddinggemma 2 in reverse as classifier, testing Anthropic's "Functional Emotions" in local LLMs), the unique model training posts (e.g. 1800 texts model) and those who are helpful in the comment sections. I also really appriciate Sebastian Raschka's LLM diagrams and technical discussions as well.

## What I hope for next year

Gemma 5, and at the top of my list. I really hope it won't turn out bad (it seems to have the bad->good cycle; 1:bad, 2:good, 3:bad, 4:good). I would give many things for a 120B sized Gemma 5 (or even Gemma 4!) and MXFP4 QAT instead of Q4\_0.

Mistral to release very creative models like it once did with the Mistral 3 series. A ministral series of models for everyday tasks would still be appriciated. We really need more natural language models in this space, Mistral 5 Nano Preview unfortunately sounds really robotic.

Qwen to continue what it does best (make great open models on programming), and I'm curious to see what western labs come up with. Laguna S 2.1 and Inkling 2 mini were welcome suprises.

A lot more distillation from Gemini models again. It is clear how the claudisms crept into open models, and how much more harm it did than good. For large language modes to suck at language has been a really awkweird trend this year. I hope it reverses course.

For the space to survive next year's legistlation. The first restrictions on AI access will be in place and surely there is more to come (e.g. EU KIDS act). It is also clear datacenter buildout cannot continue as-is. I'm afraid we might get further state demanded lobotmization of model capabilities (e.g. cybersecurity) and the outlawing of ablation models.

## Personal progress in 2026

When I came into this year, I was mostly using Mistral's Magistral Small 2509 for aiding me with spellchecking, helping me summerize text, breaking tasks down in steps, creative writing in sillytavern (I love Dungeon World, a PbtA system) and other language related tasks.

My dream model at that moment was a \~30B dense model with all reasoning efforts, audio(music/speech/emotion)/image/video understanding, and that it could write really well.

In early January this year I finally finished my computer upgrade to dual ASUS PRIME RTX 5060 Ti 16GB and betted on PCIE 5.0 x8x8 support from the ASUS ProArt X870E despite conventional wisdom, which paid off. Llama.cpp's work in mid 2026 (tensor parallel, mtp) has been what made my build viable.

Later this year I made the permanent switch to Ubuntu 26.04.1 LTS thanks to the bullying here (I say this affectionately) on my usage of Windows 11. It's been difficult for me but it's been well worth the effort. No speed increase, but a lot more peace of mind and stability.

While I started using Gemma 3 27B when the build finished in January, I've been using Gemma 4 31B when it dropped and quickly switched to Gemma 4 31B IT QAT when it released. It has been my mainstay since. What I'd give for Gemma 4 124B MoE...

At work I'm still programming by hand ("You lose what you don't use!") as I've been for \~10 years professionally. Unfortunately I still can't use local models for maintaining decades old legacy .NET applications as they all hallucionate features from newer .NET versions (even with RAG in place for old specs). I'm sure Claude / GPT / Gemini could do it, but it's a non-starter due to NDAs in place.

Local models (e.g. Qwen4-35B-A3B, Inkling 2 Mini) however have finally become good enough that I can trust it to dissect the commit history and get it right the first try, checking my code for potential issues, giving second opinions or when I need something to bounce ideas off to. Gemma 4 gets used the most as I need the most help with language related tasks due to my dyslexia, especialyl regarding documentation.

My dream model has changed this year to something akin to Gemma 4 Unified 124B-A8B with 3 SWA to 1 DSA attention blocks, 4 lane mHC, block AttnRes, \~36B engram on layer 2/3 and none/low/high reasoning options. No looping needed. I really hope for music/instrument understanding alongside speech, image and video. And at last, a good MXFP4 quant.

## Thank you for reading!

Sorry for the long write-up! Hopefully it was an enjoyable read, and I would love to hear what you thought of this year's progress and challenges.

Merry Christmas and happy holidays!


## Comments

<!-- REDDIT_COMMENTS -->
