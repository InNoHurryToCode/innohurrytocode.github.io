# llama.cpp has come a long way

**Community:** r/LocalLLaMA · **Posted by:** u/Kahvana · **Score:** 177 upvotes · **Date:** October 17, 2026

**Source:** https://www.reddit.com/r/LocalLLaMA/comments/1x7xbf0/llamacpp_has_come_a_long_way/

---

Hey everyone,

English is not my native language (Dutch), but I write in my own words without assistance. So please let me know if any sentence flows weird, etc.

A mate of mine told me how amazing local AI was in January 2025, but I was a skeptic who took pride in writing my own code for 10 years. Knowing I can be quite stubborn and wanting to at least explore the idea, I decided to give it a try.

I started out back in March 2025 running Mistral Nemo Q4\_K\_M with 8K F16 context on an AMD Radeon RX 7800 XT 16GB, with first ollama and then lmstudio. I was blown away by the fact I could talk to my computer, and it would actually respond accordingly.

Since one of my hobbies is TTRPGs but my friends rarely had time to play, I decided to try solo adventures using SillyTavern with koboldcpp. There wasn't much it could do, but roleplaying the make-belief stories I had was a lot of fun. I've been using SillyTavern ever since, slowly replacing playing video games with it.

Mistral Small 3.2 was an awesome release, and Magistral Small 2507 Vision Rebased frankenmerge was like a dream come true; having both reasoning and vision locally in the same model! I started using llama.cpp too. Usually got 15 t/s gen from Magistral Q4\_K\_S with 16K Q8\_0 context.

By September I wanted to upgrade my PC to optimize for local LLMs. Dual RTX 3060 12GB was recommended from an economic point, the RTX 5060 Ti 16GB was perceived as overpriced back then. "Why need more than BF16? FP8 is only useful for VLLM" was common wisdom. Dual RTX 3090 was also often recommended, but outside my budget due to prices in my local market.

I took the gamble on a dual ASUS PRIME RTX 5060 Ti 16GB setup with an ASUS ProArt X870E, reasoning that if VLLM supported tensor parallel and MTP, then llama.cpp would get it too eventually. Having PCIE 5.0 x8x8 would give me the best performance for my money when tensor parallel would be supported, and NVFP4/MXFP4 seemed handy to have.

Everything was purchased in parts and in time before the price hikes, the last component arriving in January 2026. The speed in January was \~20 t/s gen for Gemma 3 27B Q8\_0 over layer split. A single RTX 5060 Ti 16GB was slightly slower than the RX 7800 XT but double as efficient (100W vs 200W) when running Ministral 8B 2410 Q8\_0.

Gemma 4 31B's release was a blast but also quite bugged the first few weeks. Q6\_K at 17 t/s gen and 970 t/s pp at 32K BF16. It was incredibly fun to use, comparable to DeepSeek v3.2 when it came to emotional intelligence and roleplay capabilities. This was the moment I realized I wouldn't be using cloud LLMs for most of my use cases, barring programming (.NET 8.0).

Around Gemma 4 31B IT QAT (June 2026) was when both tensor split and MTP was introduced in llama.cpp, and the web interface revamp too. I started using both tensor split and MTP from this point on. Now I was getting 40 t/s gen and 980 t/s pp. Llama.cpp would crash occasionally, but it was well worth the speed increase.

With Qwen3.8 27B's release, the quality of the code was so much better than Qwen3.5/3.6 at xhigh that now I could stop relying on cloud llms alltogether for any of my use-cases. The speed was around 50 t/s gen and 1200 t/s pp on llama.cpp.

Now with the 0.7.0 release, I am usually over 60 t/s gen and 1100 t/s processing with Gemma 4 31B IT QAT. Qwen3.8 27B runs even faster at around 70 t/s (with mtp, without ngram draft) for reasoning and 100 t/s when generating code.

It's genuinely been amazing to witness the progress the past 1.5 years, and how incredibly capable everything has become. Both the models and llama.cpp.

One constant I've noticed is that doom posts (regarding regulations or AI labs) often have been wrong, and that I genuinely cannot predict what the future holds. So far it's been more amazing than I can imagine, with the exception to hardware pricing and availability.

Sorry if it was a bit long winded, I hope you enjoyed reading it.

---

## Comments (10 fetched)

---

> **u/Kahvana** · 6 points

> >That's a wild progression, the jump from Nemo on a 7800 XT to dual 5060 Tis with tensor split is night and day
> 
> It's about the same:
> 
> * The jump from Mistral Nemo to Mistral Small
> * The jump from Magistral Small 2509 to Gemma 4
> * The jump from Gemma 4 on release to Gemma 4 QAT with fixed template.
> 
> All of them feel like night and day!
> 
> Same on the hardware support side from 16GB VRAM to 32GB VRAM, and from slow 32GB VRAM to very fast 32GB VRAM.
> 
> >Also funny how the common wisdom about FP8 and VLLM-only features keeps getting outdated within months, llama.cpp devs move fast
> 
> The wisdom in context made sense, it held up for two years prior at least. Local LLMs didn't improve rapidly from 2023 to late 2025 besides coherence and context length.
> 
> No one could've predicted that DeepSeek's thinking idea (from DeepSeek R1) made models so much more capable a year later of introduction (Gemma 4, Qwen3.5, GLM 5, etc), to a point it accelerates everything around them (like optimizing hardware support).
> 
> Around the time of that wisdom, making a snake game was the benchmark because models genuinely struggled with it. Unthinkable when you look at models now.
> 
> >Your English is perfectly fine by the way, reads naturally
> 
> Thank you very much!

**u/brainExploded99** · 76 points · Oct 17, 2026

\> English is not my native language, but I write in my own words without assistance. So please let me know if any sentence flows weird, etc.  
This is better than most native speakers lol, especially the young ones today (as one of them)

---

> **u/Zaev** · 15 points

> I love this phenomenon of ESL people writing absolutely perfectly, while so many natives can't even get "there/their/they're" or "could've" right

> > **u/Kahvana** · 9 points

> > For me it is the desire to communicate, and understanding the reality that almost no one else on the internet can speak Dutch hahaha
> > 
> > And the better you write, the more you are being taken seriously and heard.

> **u/_supert_** · 12 points

> That's how you know he's Dutch.

> **u/Kahvana** · 20 points

> Thank you very much! I strive to improve each time!

> > **u/ComplexType568** · 2 points

> > You have! I've seen your posts over time and your English is very good

> > > **u/Kahvana** · 1 points

> > > Very happy to hear, thank you!

> **u/hirak99** · 5 points

> I work with some models, like Kimi. They have a different flavor of English - it's technically English, but alien. Hard to understand. Especially if it prefers to stick to those words when we are trying to diagnose if there's an issue with something it did.
> 
> Not using assistance is a good default stance when writing. It keeps the prose different from GPT flavored "and the best part which no one states?" cringe and really keeps it refreshing to read.

> > **u/Kahvana** · 2 points

> > On the second part I agree, in order to learn something you must do it. If a tool does it for you, you won't learn. Or at least, I believe so.
> > 
> > A major part also has been all the feedback I've gotten here and in other subreddits over the months. I really appreciate it and wouldn't have been able to write like this without it!

**u/toothpastespiders** · 4 points · Oct 17, 2026

>It's genuinely been amazing to witness the progress the past 1.5 years

It is. There are areas I'm not thrilled about of course. I'm sure we all have those pet niche interests that aren't getting much corporate attention. But for the most part we can ridiculously far in a short amount of time. Not just in LLMs but how they're increasingly capable as plugin components within larger systems. 

>I started using both tensor split and MTP from this point on. Now I was getting 40 t/s gen and 980 t/s pp. Llama.cpp would crash occasionally, but it was well worth the speed increase.

I had worse luck with that one. Gemma's mtp was bugged for a long time with my setup in llama.cpp. I vibe coded a way around it like two days before a new PR showed up and was merged. Still, that got me prepped to try vibe coding optimizations for my jank system which got me some really solid leaps further ahead in performance. Which opened up a lot of new fun stuff. 

>Since one of my hobbies is TTRPGs but my friends rarely had time to play, I decided to try it out by SillyTavern with koboldcpp. There wasn't much it could do, but roleplaying the make-belief stories I had was a lot of fun. I've been using SillyTavern ever since, slowly replacing playing video games with it.

If you haven't ventured into integrating LLMs with video games yet I REALLY suggest trying. We've been seeing steady improvements in game disassembly which opens all kinds of possibilities to do it with older closed source games. And with open source? There's so many amazing possibilities. Someone posted a whole instance of warcraft NPCs run by LLM. After seeing that I tried setting up competing parties in an old MMO I used to play that had an open source (if in japanese) server. Gemma 4 31b's been chugging along with the translation while I've got gemma 4 26b running the competing characters. It's just really fun watching the LLM bringing the whole setting to life like that. I've been tinkering with openmw too, and I can't even begin to list how much having AI tools has expanded what I've been able to play around with there. 

>I genuinely cannot predict what the future holds

Yeah, I realized that with the gemma 4 release. I think about a month before that I had gotten to a point where I was unsure if there even would be a gemma 4 and because of the controversy with Senator Blackburn 'and' how locked down gemma 3 was, that it'd be "safe" to the point of being unusable or unreliable. Then it came out as one of the least locked down models we have. My reasoning was valid, but that drove the lesson home even harder. I have no ability to predict the future here no matter how much data might point in any given direction. There's just too many variables and too many of them within black boxes.

---

> **u/Kahvana** · 3 points

> >I'm sure we all have those pet niche interests that aren't getting much corporate attention.
> 
> To me it's surprising how easy it is these days to create a functional workaround one way or another.
> 
> For example Gemma 4 31B doesn't have enough knowledge on S.T.A.L.K.E.R. to faithfully represent the world. But with SillyTavern's lorebook system and running an embedding model, it bridges the gap in knowledge to something workable.
> 
> >If you haven't ventured into integrating LLMs with video games yet I REALLY suggest trying.
> 
> As stupid as it might sound, the more I roleplay in SillyTavern the less interested I get in playing video games. The fun for me has been to create worlds and play inside them in a way that my imagination can do the rest. Text is a very convenient format for that.
> 
> It does sound fun to try RimWorld, Stardew Valley or the likes with LLMs though!
> 
> >it'd be "safe" to the point of being unusable or unreliable.
> 
> I think around that time there was a lot of controversy around LLMs in general, especially around GPT-4o and "AI psychosis" induced from sycophancy.

**u/i5031337** · 5 points · Oct 17, 2026

I just got my second 5060 Ti, pls post llama config

---

> **u/Kahvana** · 13 points

> Sure! I'm also quite certain you can optimize it further (and would love to hear suggestions!):
> 
> Router params:
> 
>     .\bin\llama-v0.7.0-bin-win-cuda-13.4-x64\llama-server ^
>     --list-devices
>     
>     .\bin\llama-v0.7.0-bin-win-cuda-13.4-x64\llama-server ^
>     --host 0.0.0.0 ^
>     --port 5001 ^
>     --api-key "YOUR_API_KEY_HERE" ^
>     --webui-mcp-proxy ^
>     --offline ^
>     --cache-ram 8192 ^
>     --ctx-checkpoints 32 ^
>     --models-max 1 ^
>     --models-preset ./configs/llama-multimodal.ini
>     
>     pause
> 
> Model config:
> 
>     [*]
>     parallel = 1
>     load-mode = none
>     mmproj-offload = off
>     prio = 2
>     device = cuda0,cuda1
>     split-mode = tensor
>     tensor-split = 1,1
>     batch-size = 8192
>     ubatch-size = 2048
>     threads = 6
>     fit = off
>     flash-attn = on
>     kv-unified = on
>     cache-type-k = bf16
>     cache-type-v = bf16
>     cache-type-k-draft = q4_0
>     cache-type-v-draft = q4_0
>     reasoning = on
>     reasoning-preserve = off
>     
>     [gemma-4-31b]
>     model = ./models/gemma-4-31b/gemma-4-31B-it-qat-UD-Q4_K_XL.gguf
>     mmproj = ./models/gemma-4-31b/gemma-4-31B-it-qat-UD-mmproj-BF16.gguf
>     model-draft = ./models/gemma-4-31b/gemma-4-31B-it-qat-UD-mtp-Q4_0.gguf
>     fit-ctx = 32768
>     ctx-size = 32768
>     predict = 24576
>     image-min-tokens = 1120
>     image-max-tokens = 1120
>     spec-type = draft-mtp
>     spec-draft-n-max = 4
>     spec-draft-p-min = 0.1
>     temp = 1.0
>     top-k = 64
>     top-p = 0.95
>     min-p = 0.1
>     
>     [qwen-3.8-27b]
>     model = ./models/qwen3.8-27b/Qwen3.8-27B-UD-Q4_K_S.gguf
>     mmproj = ./models/qwen3.8-27b/Qwen3.8-27B-mmproj-BF16.gguf
>     cache-type-k = q4_0
>     cache-type-v = q4_0
>     fit-ctx = 200000
>     ctx-size = 200000
>     predict = 200000
>     image-min-tokens = 1024
>     image-max-tokens = 1024
>     spec-type = draft-mtp
>     spec-draft-n-max = 4
>     spec-draft-p-min = 0.1
>     temp = 1.0
>     top-k = 20
>     top-p = 0.95
>     min-p = 0.1
>     presence-penalty = 0.0
>     repeat-penalty = 1.0
>     reasoning-preserve = on
> 
> I am using Unsloth's quants for both. Gemma 4 can run at 128K Q8\_0, but I rarely need more than 32K context. I run EmbeddingGemma 2 with Gemma 4:
> 
>     .\bin\llama-v0.7.0-bin-win-cuda-13.4-x64\llama-server ^
>     --host 127.0.0.1 ^
>     --port 5002 ^
>     --offline ^
>     --no-ui ^
>     --parallel 1 ^
>     --load-mode none ^
>     --no-mmproj-offload ^
>     --prio 2 ^
>     --device cuda1 ^
>     --batch-size 4096 ^
>     --ubatch-size 4096 ^
>     --threads 6 ^
>     --fit off ^
>     --flash-attn on ^
>     --kv-unified ^
>     --cache-type-k bf16 ^
>     --cache-type-v bf16 ^
>     --model ./models/embeddinggemma-2/embeddinggemma-2-BF16.gguf ^
>     --mmproj ./models/embeddinggemma-2/embeddinggemma-2-mmproj-BF16.gguf ^
>     --embedding ^
>     --pooling mean
>     
>     pause
> 
> That should be everything!
> 
> I can recommend you give Gemma 4 12B also a try, since it has full modality support (audio, image, video) with reasoning. It's genuinely a fantastic model to have. E4B and E2B are also great for smaller tasks.
> 
> Also good to note for Qwen3.8 27B is that I'm trading precision for context length. It does make the model more confused at times. I personally don't mind it.

> > **u/tmvr** · 2 points

> > I would set the Qwen3.8 27B KV to q8\_0 and drop context to 160-170K or if you want to keep it closer to 200K then keep mmproj in system RAM and maybe set spec-draft-n-max to 3.

**u/HanHeld** · 6 points · Oct 18, 2026

I just spent the last ~24 hours setting it up and I'm amazed at how much I can do with it.  

The key thing -for me, that you don't hear much about is llama-server. That gives you a front end which is pretty capable. You can browse your model list (but can't download), apparently can hook into mcp servers (I have literally no idea about that -it's a feature I noticed but haven't used) and even chat directly.  

Basically 90% of what I did with LM Studio's bionic, without the overhead of another program.  

I'm hardware poor (4gb vram) so I'm not sure how much use I'll get out of it practically speaking -but if I get priced out of API usage in the future it's comforting to know I'll still have some sort of local AI to use and play with.

---

**u/zomerbk** · 4 points · Oct 17, 2026

One useful comparison would be tokens per second at the same model, quant, context length, and batch settings for layer split versus tensor split. That would make it easier to see how much of the jump came from the new parallel mode versus MTP and other llama.cpp changes. Either way, seeing a setup go from 20 to 60+ t/s locally is a pretty striking snapshot of how quickly the tooling has improved.

---

> **u/obnoxious-rat717** · 1 points

> Somewhat unrelated, but would you think people would be interested in a sort of tool built specifically for llama.cpp that would allow them to automate the setup of different engines and benchmark the performance of any model under different conditions? I'm working on something like this and I'm just asking around to see if there would be any merit in sharing what I'm making! 

> **u/Kahvana** · 1 points

> For Gemma 4 31B IT QAT on the first day of support for MTP with tensor parallel, I think it was:
> 
> * Layer: \~20 t/s gen
> * Tensor: \~30 t/s gen
> * Tensor+MTP: 40 t/s gen
> 
> I know for certain that I used Q4\_0 context and quant for the drafter, and that it was Google's quant for the model and the drafter. Context was 32K BF16, 2048 ubatch and 8192 batch,
> 
> A few weeks later switched to Unsloth's quant. Didn't give a meaningful performance gain but it did give higher accuracy for my tasks.

**u/Emotional_Type_3629** · 1 points · Oct 26, 2026

I'm running 30 tokens a second on 80B P40 rtx 3060 xenon x99 2699 llama.cpp

---

> **u/Kahvana** · 3 points

> Everything up to Gemma 4 (non QAT) is layer split, yes. From Gemma 4 QAT it is all with tensor split enabled. You can see my config in this comment section.
> 
> \[edit\]  
> I've modified the post so it hopefully show it clearer now!

**u/Silver-Champion-4846** · 1 points · Oct 17, 2026

You're making me griev at being unable to get a gpu-supported build more and more

---

> **u/Kahvana** · 2 points

> >P.S. Any more downvotes, the spirits of the Underworld would haunt you! 
> 
> I can appreciate the company! The more, the merrier.
