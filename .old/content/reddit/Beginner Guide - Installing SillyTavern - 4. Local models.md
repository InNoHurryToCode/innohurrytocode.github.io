# Beginner Guide: Installing SillyTavern - 4. Local models

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 75 upvotes · **Date:** November 25, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1y5826d/beginner_guide_installing_sillytavern_4_local/

---

Hey everyone,

This post will be more of an overview of why local models, what options there are (at the time of writing), what to look for, etc.

I am very sorry, it will be very long and quite technical! There is a lot to know, and I hope to condense it down to one post, so you don't have to suffer though multiple.

I cannot stress enough that this article has an expiration date. The article is written Nov 2026, hopefully a few years later from now we'll see DDR6 on customer motherboards and such.

# Why go local?

In most cases, you shouldn't!

The quality is simply nowhere near comparable to the big players; Gemini 4 Argon / Carbon / Neon / Hydrogen will give a much better experience than even Gemma 4 31B or DeepSeek v4 Flash Vision Exp will when ran locally.

Only problem is, you're paying for it very dearly besides with your money:

* Online models can be retired / "Sunsetted" whenever the provider feels like it
* Online model quality degrades over time (to make it cheaper to run, make space for other models, deal with peak usage, etc)
* Online models are heavily censored, and the ways around it (e.g. jailbreaks) degrade quality
* Even with ZDR (Zero Data Retention) providers profile and monitor your prompts, potentially store your data too
* You're running on someone else's computer / workstation / server, there is no privacy
* You have to worry about bills, either per X amount of tokens, or for a subscription you have to maintain

This is where local models come in!

* No one can take away what you have
* It will always keep running at the quality you specified
* You can run models uncensored out of the box
* No need to worry about privacy (it's on your own computer or network)
* You don't have reoccuring bills
* **You own it.**

Yes, the quality will be less, but there is a lot of tricks you can do locally that wouldn't make sense on paid models (due to cache misses), e.g. running embedding models for triggering lorebooks by meaning alongside keywords).

And so, despite the lesser quality, you can make it work and bridge the gap to become "good enough". But yes, that means putting in the work.

If you care about privacy, don't want to pay a dime, want to roleplay sensitive topics (such as personal traumatic experiences), or want long-term stability, local is the only way.

# What do we look for?

When you're looking for a roleplay model, in most cases you want the following properties:

* Is a general (jack-of-all-trades) model
* Has strong performance in writing natural English (or language of your choice)
* (Preferrably) NOT a coding(-optimized) model
* Can be instructed to change writing styles, etc.
* Has broad internal knowledge of topics

To go over them:

>Is a general (jack-of-all-trades) model

Roleplays are diverse; sometimes in space, sometimes isekais, romance or whatever you can think of. The broader the knowledge, the better it can adapt to a variety of situations

>Has strong performance in writing natural English (or language of your choice)

Reading is the thing you'll be doing most. If the prose is very dry and of low quality, the roleplay won't be as enjoyable.

>(Preferrably) NOT a coding(-optimized) model

The problem with these type of models is that they're the antithesis of what you'd be looking for.

* They need to only follow the objective, but creative models should read between the lines.
* They need to be dry and direct, but a roleplay model needs creativity with a bit of flourish.
* They need to solve problems instantly by themselves, but roleplay should leave problems unsolved (to solve by the user)
* They need only strong "generalized" reasoning, but roleplay needs internal knowledge.

(Note: "generalized" reasoning means the model start to sacrifice internal knowledge for stronger reasoning during training.)

I can go on, but you get the point.

>Can be instructed to change writing styles, etc.

The LLM should at least be able to follow basic instructions on writing style, so you can change how the model talks to you.

>Has broad internal knowledge of topics

You want most of the knowledge you need to be internal, so you don't waste precious context and capacity on explaining to the model what something is, or why something is done.

For example, if I want the model to roleplay Firefly from Honkai Star Rail, ideally I have the model understand at least the basics of her character, so I have to explain less for the model to embody her well.

The more I need to write, the more context it takes up, the less capacity I have for roleplaying itself.

# Model families

There are a few popular model families today (written in nov 2026, will be outdated later!):

|CREATOR|MODEL SERIES|
|:-|:-|
|Google DeepMind|Gemma|
|Mistral AI|Mistral, Magistal, Ministral|
|Hangzhou DeepSeek|DeepSeek|
|Zhipu AI|GLM|
|Alibaba|Qwen|
|Meta|Llama, Muse|

**Gemma**

Gemma 4 is best in class for local models when it comes to roleplaying and creative writing. Fantastic general-use models, well steerable for writing style, and has a lot of potential that SillyTavern presets (such as the Voyage series ([link](https://www.reddit.com/r/SillyTavernAI/comments/1x5h8xt/universal_preset_voyage_v51/)) can unlock out of it, making it as capable as the big boys.

Gemma 3 on the other hand was butchered due to the politics of it's time. While being capable, Gemma 4 is a very big step up.

**Mistral / Magistal / Ministral**

Used to be popular for the Mistral Nemo 12B (2024) and Mistral Small 3.2 24B / Magistral Small 3.2 2509 (2025) models, but has fallen out of favour.

Mistral Medium 3.5 128B (2026) is awesome, but requires a workstation / enterprise setup to run.

**DeepSeek**

Extremely cheap over API. DeepSeek v4 Flash and DeepSeek v4 Flash Vision Exp can be ran on costumer hardware.

DeepSeek v3.x / DeepSeek v4.x Pro unfortunately cannot, but are great over API. Especially DeepSeek v3.2 has been my favorite LLM of all time.

DeepSeek v4.1 Flash can only be ran with specialized inference engines (e.g. Basalt), but with heavy downsides.

**GLM**

Well known for GLM 4.5 / 4.6 / 4.7 where they trained the model with roleplay in mind.

Since GLM 5.0, the model grew out of scope for most at 700B+ parameters.

GLM 5.3 Flash can be ran with specialized inference engines (e.g. Maya) on costumer hardware, but it comes with heavy downsides.

**Qwen**

These models are a no-go. They are heavily optimized for programming, to a point where each new version loses internal knowledge the previous version knew of.

Even the latest Qwen3.8-Flash-Next (\~125B-A6B + 55B N-gram) is weaker than the much smaller Gemma-4-26B-A4B when it comes to roleplay.

**Llama**

Old models from 2023-2024, and where the local scene began. Might be fun for a blast in the past, but no longer applicable. Best avoided now.

**Muse**

Muse Glimmer 30B writes a lot like models from 2025, making it feel a bit dated but with some work it can still be a fun experience.

Muse Open is far too big to run by any practical means.

**What should I pick?**

To get started in 2026, **Gemma 4 will give you the best experience locally for most users**. If you're rocking a monster rig, Take a look at DeepSeek v4 Flash or GLM 5.3 Flash.

If you want the classic 2025 experience, Mistral Small 3.2 or Magistral Small 3.2 2509 are nice picks. For something a little bigger, GLM 4.7 Flash or GLM 4.5 Air are popular ones too.

For the rest of this guide, I'll be focussing on the Gemma 4 series.

# Finetunes

A finetune is when someone takes the base model (e.g. Gemma 4 12B) and trains it further on specialized data (e.g. roleplays, spatial awareness, etc).

While finetuning doesn't make programming-oriented models like Qwen3.8 good at roleplay, they can help make models perform better (read: more bearable) at roleplaying. In other cases, it can also remove refusals so a model that is trained to refuse NSFW scenes.

In general, the following creators make some really nice finetunes:

* ZeroFata ([link](https://huggingface.co/zerofata))
* TheDrummer ([link](https://huggingface.co/TheDrummer))
* Delta-Vector ([link](https://huggingface.co/Delta-Vector))
* ReadyArt ([link](https://huggingface.co/ReadyArt))
* Gryphe ([link](https://huggingface.co/Gryphe))

# Model file types

It's pretty much comparable to music files, except that most music players are specific to a file type!

* safetensor: these are the original weights (the "brain" as it was trained). Think of these as FLAC / WAV files.
* GGUF: the most popular format, used by llama.cpp. If safetensors are like FLAC / WAV (lossless), GGUF are MP3 files (lossy). GGUF files are generated from safetensors.

There are many more formats, but these two are the only relevant ones for this guide.

# GGUF Compression loss

Think of a quant type more as a compression level, like we have with MP3s. The higher the compression, the more something gets lost.

What is lost depends on how the model is trained. Unlike music files, it is hard to predict what gets lost. For some it's the ability to reply in Norweigian well, for others it's programming capabilities. One model might be more resillient to compression than other, meaning they might lose less or more.

In almost all cases, it progressively worsens the ability to think clearly and to understand nuance.

In case of Gemma, these models are very sensitive to compression. The highter the compression, the much worse they get.

# GGUF Quant types

This is more a quick overview and a general direction rather than a hard spec. In most cases, the quants are actually mixed in some places to reduce loss in sensitive places.

Q-quants are integers (bits), whereas F-quants are floating point (and can represent wider ranges). "Accuracy" means how often the original model would pick the same generated tokens.

|TYPE|ACCURACY|NOTES|
|:-|:-|:-|
|(B)F16|100%|Original model|
|Q8\_0|99%|Half the size of (B)F16|
|Q6\_K|98%||
|Q5\_K\_M|97%||
|Q5\_K\_S|96%||
|Q4\_K\_M|95%||
|Q4\_K\_S|94%|1/4th the size of (B)F16|
|Q3 and below|85% and lower|Not recommended|

Why the sudden drop at Q3? Because the information inside a weight inside a model is roughtly 3.6 bits in size. Starting at Q3 (3 bits), it removes too much information from the weights.

There is an exception though! Some models train for a specific quant, allowing them to retain more intelligence despite the quant. A few examples:

* Gemma 4 IT QAT was trained natively in Q4\_0, performing the same as Q6\_K while being smaller
* DeepSeek v4 Flash was trained natively in MXFP4
* Inkling 2 Small was trained natively in a mixture of NVFP4 and MXFP8

That makes it a bit of a problem to make this exact science!

So, as a rule of thumb:

* Use a QAT / QAD version of the model when available, otherwise Q4\_K\_S
* Can run a bigger quant after fitting context? Use a bigger quant
* Can run a bigger model after fitting context? Use the bigger model
* Pick bigger models at high compression over smaller model with little compression (e.g. Mistral Small 3.2 Q4\_K\_S is better than Mistral Nemo 12B Q8\_0, both are the same size)
* Does the model fit only at Q3 or below? Use a smaller model instead

If you want to have high-quality quants, I recommend you download from the following people (in order):

* Unsloth ([link](https://huggingface.co/unsloth))
* Bartowski ([link](https://huggingface.co/bartowski))
* Mradermacher ([link](https://huggingface.co/mradermacher))

Usually their quants are better than what corporations provide themselves.

# Context size and compression

...placeholder!

(Note: low RULER 128K 8-needle and MRCR v2 128K 8-needle scores of local LLMs)

(Note: accumulation of error over long distances)

(Note: quant sensitivity of Gemma 4)

# Model construction

You can think of LLMs as a big lasagne; it has layers stacked upon each other. The more layers, the more intelligent it gets because it can store and trigger more corrolations. The total amount of parameters is referred to as a "backbone".

A MoE (Mixture of Expert) model is like cutting the lasagne in sections; only small parts get activated, but it still has to store all the layers in (V)RAM. The benefit here is that it's much more friendly on compute weak systems, as only a small section needs to be active at a time.

An engram or PLE is on top of backbone, like adding a layer of cheese on top of the lasagne. You can keep the PLE or engram on the SSD (like you can keep the cheese crust separate from the lasagne), and still get good speeds.

A looped model means it goes through (a few or all) layers multiple times. This gives it more time to think internally, and thus becomes smarter at the expense of compute.

# Hardware support

For sake of keeping this guide simple, I won't cover CPU offloading.

**Backends**

Most engines ship with different backends fot you use. A quick support table:

|BACKEND|NVIDIA GPU|AMD GPU|INTEL GPU|CPU|
|:-|:-|:-|:-|:-|
|Vulkan|Yes|Yes|Yes|No|
|CUDA|Yes|No|No|No|
|ROCm|No|Yes|No|No|
|SYCL|No|No|Yes|No|

While Vulkan is supported everywhere and great for compatibility, it's not the fastest on all platforms. In general, CUDA has the most mature support and the fastest speeds. On costumer cards, ROCm can be a pain to set up to get working.

(Note: CUDA / ROCm / Vulkan)

**Hardware acceleration**

One of the trickiest thing here is hardware support. Most platforms only support a variety of features.

|FEATURE|NVIDIA GPU|AMD GPU|INTEL GPU|AMD CPU|INTEL CPU|
|:-|:-|:-|:-|:-|:-|
|FP16|RTX 20 Series|Radeon XT 6000 series|Arc A-series|Zen 6|Sapphire Rapids|
|BF16|RTX 30 Series|Radeon RX 7000 series|Arc B-series|Zen 4|Cooper Lake|
|FP8|RTX 40 Series|Radeon RX 9000 series||||
|MXFP8|RTX 50 Series|||||
|MXFP6|RTX 50 Series|||||
|MXFP4|RTX 50 Series|||||
|NVFP4|RTX 50 Series|||||

As you can see, the RTX 50 series is the best one can buy if you want hardware acceleration. It is also the most expensive.

* For text models: At least FP16 support on GPU, ideally NVFP4 support
* For image generation: At least FP8 support on GPU, ideally NVFP4 support
* CPU in general is less ideal, use BF16 or Q-quant models with them

For text models, having FP16 support is mostly for cache and doing complex calculations fast, but the weights are fine as those are compressed in a different format (integers).

For image generation, you're likely loading in the model without compression. FP8 models means you'll have a much easier time fitting the model into VRAM, especially with NVFP4 support being common on image models.

**(V)RAM speed matters!**

Besides hardware acceleration, you also want to have really fast (V)RAM because LLMs are bandwidth bound. This means that large volume of data they need to transfer is bottlenecked by how fast that data can move and be operated on.

The higher the frequency (and thus bandwidth), the better.

|TYPE|SPEED|NOTES|
|:-|:-|:-|
|DDR4|Very slow|Avoid|
|DDR5|Slow|Okay for MoE models|
|(G)DDR6|Decent|Only on GPUs|
|(G)DDR7|Great|Only on RTX 50 series|

**Integrated GPUs**

Something that confuses beginners is that AMD and Intel integrated GPUs list themselves as having dedicated VRAM, when in reality they read from fenced-off system RAM. Make sure you are using a discrete GPU that has the memory onboard!

**VRAM Capacity matters most**

Now, in order to load a model, you want it to fit in VRAM and leave \~20% available for the model's context. If your GPU is 16GB, you want to leave \~3.1GB available.

A rough rule of thumb is: 1B total parameters == 2GB in F16, 1GB in Q8\_0 and 0.5GB in Q4\_K.

As example, trying to fit Mistral Small 3.2 24B into a 16GB GPU:

|QUANT|SIZE (GB)|FITS?|
|:-|:-|:-|
|Q8\_0|25.1|No, not enough VRAM for model|
|Q4\_K\_S|13.5|No, not enough VRAM for context|
|IQ4\_XLS|12.8|Yes!|

When using discrete GPUs, there are multiple ways to get the VRAM you need:

* Have one card with all the VRAM onboard (e.g. an RTX 5090 32GB)
* Have two or more cards that combined have all the VRAM onboard (e.g. dual RTX 5060 Ti 16GB)

**Multi-GPU builds**

When running multiple cards and wanting to get good performance, you need tensor parallism. This means it uses all GPUs at the same time for processing.

In order to do that, you need to specifically build for it:

* A CPU that provides all the required PCIE lanes
* A GPU wired for the right amount of PCIE lanes
* A motherboard with the slots, chipset and physical wiring to support PCIE bifurcation, the right PCIE spec and the right spacing to support both GPUs
* A case that can fit both the motherboard and all GPUs

...as you can see, that's getting technical quite quickly!

Look at the 32GB VRAM example build below to see what such a build would look like.

When you don't build for this, your best option is running layer parallism. This means only one GPU will be used at a time for processing, but all VRAM of all GPUs will be used.

To illustrate the speed differences on my RTX 5060 Ti 16GB build:

|Parallism|Context|Generation|Processing|Response time|Watt|kWh|
|:-|:-|:-|:-|:-|:-|:-|
|Tensor|32K BF16|60 t/s|1200 t/s|\~45s|280|3.5|
|Layer|32K BF16|20 t/s|400 t/s|\~140s|145|5.64|

This means that layer parallism is 3x slower and uses \~1.1 kWh more to produce the same result. Quite inefficient!

Sometimes it might be your only option depending on your computer and your budget, in order to reach the target VRAM you need to fit the model you want to run.

**An example 32GB VRAM build**

Okay! Let's say we want to run Gemma 4 31B IT QAT, one of the best roleplay models you can run locally.

In today's economy, this would set you back in the Netherlands (buying new from a reputable vendor, 21% VAT):

|COMPONENT|AMOUNT|PRICE (EUR, total)|
|:-|:-|:-|
|ASUS PRIME RTX 5060 Ti 16GB|2x|1860,-|
|ASUS ProArt X870E CREATOR WIFI|1x|430,-|
|AMD Ryzen 5 9600|1x|210,-|
|32GB (2x16GB) DDR5-6000MHz RAM|1x|650,-|

A total of 3150 EUR.

...and that's without an NVME 5.0 SSD, 750W power supply and case.

**And example 16GB VRAM build**

Let's go for something reasonable: *much* cheaper, simplify it and set realistic expectations.

Our goal is going to be running Gemma 4 12B IT QAT with \~20 t/s generation and 600 t/s processing at 32K F16, which is a great model to roleplay with if you never have done so before.

Since it can fit that model on most GPUs, we can go for much cheaper components.

|COMPONENT|AMOUNT|PRICE (EUR, total)|
|:-|:-|:-|
|ASUS PRIME Radeon RX 9060 XT 16GB|1x|750,-|
|MSI PRO B550M-B|1x|80,-|
|AMD Ryzen 5 5600|1x|140,-|
|16GB (2x8GB EXPO) DDR4-3600MHz RAM|1x|210,-|

That puts the total at \~1200 EUR. A lot more afforable, and still fun to game on!

While the RX 9060 XT uses PCIE 5 and the motherboard and CPU only supports PCIE 4, the GPU's bandwidth is slow enough that it fits within PCIE-4 spec.

...this also means that it won't be blazing fast, but it certainly will get the job done.

# Inference engine

Inference engines are like music player for music files; you need one in order to run an AI model.

* **Llama.cpp**: The backbone of most other inference applications, e.g. Koboldcpp and LMStudio. Very flexible and capable, but not the fastest.
* **Koboldcpp**: Uses llama.cpp internally. It provides an all-in-one package for a variety of roleplay-oriented things, with a basic user interface to use. Also has special integration in sillytavern!
* **Basalt** / **Maya**: Build with specific models in mind for specific hardware. "Only use this if you know what you're doing and you know you really need it" kind of tools.
* (**Poly**/**Rusting**/etc.)**Strata**: Avoid like the plague. In non-technical terms, it heavily lobotomizes the model in order to make big models run. However, at that point you're better off running any version of Gemma 4.
* **Ollama**: An old fork of llama.cpp that is poorly maintained, and REALLY slow. Avoid like the plague.
* **VLLM** / **SGLang**: Tools for professsionals and enterprise users. Pain to setup, but the best there is.

# What to start with?

For the inference engine, **Koboldcpp** ([link](https://github.com/lostruins/koboldcpp)) is your best pick!

For models, it depends on your discrete GPU's onboard VRAM:

|AMOUNT|MODEL|LINK|
|:-|:-|:-|
|8GB|Gemma 4 E2B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-E2B-it-qat-GGUF)|
|12GB|Gemma 4 E4B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-E4B-it-qat-GGUF)|
|16GB|Gemma 4 12B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-12B-it-qat-GGUF)|
|24GB|Gemma 4 26B-A4B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF)|
|32GB|Gemma 4 31B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-31B-it-qat-GGUF)|

If you only have an integrated GPU, then base it on your system RAM:

|AMOUNT|TYPE|MODEL|LINK|
|:-|:-|:-|:-|
|16GB|DDR4|Gemma 4 E2B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-E2B-it-qat-GGUF)|
|16GB|DDR5|Gemma 4 E4B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-E4B-it-qat-GGUF)|
|32GB|DDR5|Gemma 4 26B-A4B IT QAT|[link](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-qat-GGUF)|

In the next chapers I'll use Koboldcpp and Gemma 4 E2B IT QAT to show how to set it up, but the process is the same for the other models listed here.

# Resources

While the performance metrics listed in these posts and their comment sections are no longer accurate (due to the introduction of tensor parallel, mtp, and other advancements), their questions and answers might still be useful:

* Building a computer (1): [link](https://www.reddit.com/r/LocalLLaMA/comments/1qdtvgs/not_as_impressive_as_most_here_but_really_happy_i/)
* Building a computer (2): [link](https://www.reddit.com/r/SillyTavernAI/comments/1svuf1e/building_a_desktop_pc_that_can_handle_gemma_31b/)
* Building a computer (3): [link](https://www.reddit.com/r/LocalLLaMA/comments/1svwx1x/guide_on_building_a_system_for_30b_dense_models/)

# That's it for now!

Next up: downloading local models.

---

## Comments (5 fetched)

---

**u/MazieMeanders** · 8 points · Nov 26, 2026

Just saying, appreciate these guides. You’re the type of person we need more of in the world. I hope both sides of your pillow are cool and you are blessed with all the best luck! 

---

> **u/Kahvana** · 3 points

> They were indeed, thank you!

**u/KitanaKahn** · 4 points · Nov 28, 2026

BLESS this guide came just in time. i've officially joined the local gang with the humble rx 9060xt 16gb, not super amazing but enough to try out gemma4 26b, using a finetune and you know what... the writing is really not so much worse than what I'm used to from API models (then again, i never touched gemini 4 or claude). Its actually somewhat refreshing, obviously not super smart or fast, it's probably going to drop off faster, but prose wise its different. 

---

> **u/Kahvana** · 4 points

> Glad it worked well for you! Was the guide helpful? Also, I can recommend you try out Gemma 4 12B Q8\_0 as well!

> > **u/KitanaKahn** · 3 points

> > it was very helpful, thank you! I can actually understand \*some\* words now :) I'll check out the 12b too. If you've used both, do you think its worth versus running a q4 26b?

> > > **u/Kahvana** · 3 points

> > > Yeah! While 26B-A4B has more knowledge overall, it is a tad dumber due to having less active parameters. 12B is able to handle more details and corrolations because it goes through all layers. Also has the benefit that you can use MTP with it on your machine!
> > > 
> > > If it doesn't fully fit, Q6\_K and the QAT versions of 12B are also really good.

**u/Perfect-Island-4619** · 2 points · Dec 1, 2026

Thanks for this, exactly what a neewbie needs! But one question; what for Mac users with 32Gb of RAM (shared) What would you recommend?

---

> **u/Kahvana** · 2 points

> Try Gemma 4 26B-A4B IT QAT!

**u/Aphid_red** · 1 points · Dec 4, 2026

Cool. I would say something about bandwidth requirements. You can home in on what kind of hardware you'd wnat/need more easily with some estimation. If you're thinking of purchasing hardware: Outside of renting a GPU to try it out (which would be step 2), step 1 is to do some basic calculation.

=====

1. How many parameters does my model have?
2. How fast is my memory?
3. Divide (1) by (2) to get a tps cap. Realistically you will see about 70% of that.

So, for example, with 1TB of DDR4 at 3200 MHz running a 600B Q8 with 40B active, it's streaming 40GB/token through a 240-ish GB/s bus that's probably going to cap at 180 GB/s, so you get 4.5 tps per stream.

But what's 4.5 tps? Take 40x of that to get rough WPM. So 180 WPM. Will that feel acceptable? It's likely faster than you can type at least. A typical reader is 240 WPM but that includes slower elderly people, a person in their prime probably averages around 300. Some can go as high as 400-500. It'll feel a bit slow compared to reading so you're waiting on the output. It's why people tend to target say 10 tps as a benchmark for 'good', with 5 being 'barely acceptable'.

So 'if I buy a terabyte of second-hand DDR4 to run deepseek (v3.x), is it going to be fast enough for my roleplay?', the answer to that is probably 'No, should've bought DDR5 a year ago when it was $5/GB instead of $40'. (Though if it's any consolation, the sheer volume of memory in servers probably means the second hand market will have to crater once DDR6 comes out)

=====

Next, Compute *can* be important to depending on how you roleplay. If you use engines and/or lorebooks a lot, or roleplay with many characters and hide their text when off-scene, or do various other things that can cause the top of the context to change often, caching isn't nearly as effective. I think it's important to at least mention this or you end up in a situation where a model is running off the CPU at a barely acceptable 3-5 tps, but it takes *a literal hour* before it starts to answer once the context fills up with a longer story.

TTFT **is** important. As a general benchmark I would say 'give it a 64K token prompt, does it answer within a minute or two?' Otherwise it feels like correspondence chess, not roleplay.

Before the big MoEs (which I don't have the memory to run), with dense models a decent estimation of it was 4X the size of the model converted to FLOPs compared to the rated FLOPs of the card or CPU used is roughly the speed you can expect if everything is well-optimized. Iirc at the time for llama.cpp it didn't matter if you had a GPU for it much, if some of the model is in the regular RAM, it's slow. This might be better now...

But here a *lot* depends on the engine and settings... and it gets very, very confusing very fast. Everyone's now vibecoding too and these models gaslight and lie all the time, so *who knows* how fast things really are? Are there shortcuts with tradeoffs being taken? What really matters? Is it really wise to spend $40K on a pair of RTX 6000 pro, or can you build something with 2 4xV100 boards instead? (probably not, and probably yes but getting the software to work properly will be hell, and LLM coding isn't improving things, just making things more confusing).

---

**u/Far_Philosopher_4933** · 1 points · Dec 19, 2026

heyy do you mind helping me in dm so we don't flood the comments here? basically i'm about to build a pc strong enough for local ai, so I'm curious about your gemma 4 setup and whether it could run smoothly on my planned specs, as well as some other things. ty!

---

> **u/Kahvana** · 2 points

> I sadly don't have time to sit down in DMs due to the holidays, but I hope this comment will help!
> 
> While a bit old, these discussions can give you a starting point:  
> [https://www.reddit.com/r/SillyTavernAI/comments/1svuf1e/building\_a\_desktop\_pc\_that\_can\_handle\_gemma\_31b/](https://www.reddit.com/r/SillyTavernAI/comments/1svuf1e/building_a_desktop_pc_that_can_handle_gemma_31b/)  
> [https://www.reddit.com/r/LocalLLaMA/comments/1svwx1x/guide\_on\_building\_a\_system\_for\_30b\_dense\_models/](https://www.reddit.com/r/LocalLLaMA/comments/1svwx1x/guide_on_building_a_system_for_30b_dense_models/)  
> And this contains more recent numbers for performance:  
> [https://www.reddit.com/r/LocalLLaMA/comments/1x7xbf0/llamacpp\_has\_come\_a\_long\_way/](https://www.reddit.com/r/LocalLLaMA/comments/1x7xbf0/llamacpp_has_come_a_long_way/)
> 
> My current build is:
> 
> * CPU: AMD Ryzen 5 9600X
> * RAM: dual DDR5-6000 CL30 48GB (96GB total)
> * GPU: dual NVIDIA RTX 5060 Ti 16GB (32GB VRAM total)
> * MB: ASUS ProArt X870E Creator Wifi
> * PSU: BeQuiet! Dark Power 13 850W
> * Boot NVME: Kingston Fury Renegade 1TB (in NVME 3 slot)
> * LLM NVME: Kingston Fury Renegade G5 2TB (in NVME 1 slot)
> * OS: Ubuntu 26.04.1 LTS
> 
> For the text model I use:
> 
> * Model: Gemma 4 31B IT QAT (Unsloth, Q4\_K\_XL, MTP Q4, MMPROJ BF16)
> * Context: 32K F16
> 
> For the embedding model I use:
> 
> * Model: embeddinggemma 2 (Unsloth, BF16, MMPROJ BF16)
> 
> It takes roughly 25.5 GB VRAM, leaving some (\~5.5GB) for running image models and ASR/TTS.
> 
> Performance in sillytavern at 32K context:
> 
> * Engine: llama.cpp v1.1.1 cuda-13.5, tensor parallel, 8192/2048 batch, unified kv, mtp max 4
> * Prefill: 1200 t/s
> * Generation: \~60 t/s
> * Thinking: \~15 seconds
> * Total time: \~45 seconds
> 
> Personal notes:
> 
> * NVIDIA CUDA is the best you can afford, especially NVIDIA 50 series for the hardware accelation. AMD ROCm support can be a hassle but got a lot better than last year. Intel GPUs aren't worth the effort.
> * I'm really happy with my setup. I can run 32B dense really fast, or 120B MoE at decent (\~20 t/s) speeds.
> * The RTX 5060 Ti is specifically very useful for it's PCIE 5.0 x8 wiring, so you can run PCIE 5.0 x8x8 with tensor parallel on prosumer motherboards, which makes it generate super fast. Though tensor parallel isn't always supported on llama.cpp (takes time to support new models / features).
> * I designed my build specifically for least noise / heat / energy comsumption (120w average, 350w peak) while still getting good performance.
> 
> Today, I would buy an AMD Radeon AI R9700 Pro 32GB (about the same price as two of my cards) with a cheap PCIE 5.0 x16 MSI motherboard (EZ Debug LED support) and my current CPU, undervolt the GPU to 200W. About the same price, but 32GB continuous memory makes fitting large models like MiniMax H3 easier on ComfyUI and no need to deal with the complexities multi GPU.
> 
> For a cheaper build with CUDA support, AMD Ryzen 5 5600 with dual RTX 4060 Ti 16GB and ProArt B550-CREATOR could be something to check out. Make sure to check if you get PCIE 4 x8x8 when you add an NVME drive as well, otherwise check the X570 variant.
> 
> Finally, used Mac Studio could be an idea, but I've never used those myself so can't say anything useful about them. I know people over at r/LocalLLaMA sometimes use them. Get at least an M4 Max / M5 Max with 48GB RAM or more, the memory bandwidth is REALLY important and those chips are fast enough.
> 
> I really advise you to not go below 32GB VRAM total whether possible, even if it means saving up a bit longer. I know I would've regretted it if I went for 24GB VRAM total. The 8 extra VRAM really makes a difference in which recent models can fit in the quality I want them.
