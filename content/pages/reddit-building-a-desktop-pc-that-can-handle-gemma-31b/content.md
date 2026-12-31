Hey everyone, not a native speaker so please correct me if I make mistakes!

With the current trend of API providers making their models worse over time, models becoming unavailable or "sunsetted"/removed, it might be nice to know how to put your own system together capable of running Gemma4 31B.

I will highlight decisions I made during building my own PC back in January 2026, and will be using current (2026-04-26) Dutch prices as reference.

## Goal

Running Gemma4 31B (Q5\_K\_M) with 128K (Q8\_0) context + mmproj (on CPU).

>Why this target?

With MoE models we can get away with a single weaker GPU, but for dense models it would be really slow.

Running Q2/3 quant/s severely hurts the model's accuracy and performance. The difference between Q4/5 is also quite noticable, from Q5 to Q6 and higher depends more on non-latin use ( [https://localbench.substack.com/p/gemma-4-31b-gguf-kl-divergence](https://localbench.substack.com/p/gemma-4-31b-gguf-kl-divergence) ).

While I understand Q8\_0 for context isn't lossless for this model ( [https://localbench.substack.com/p/kv-cache-quantization-benchmark](https://localbench.substack.com/p/kv-cache-quantization-benchmark) ), at half the model's context (128k of 256k) I have yet to experience issues.

## System parts

**Buy used?**

If you're willing to bear the risk, it is a really good option (and sometimes much cheaper!)

Personally, due to the uncertain times and not being able to secure that money relatively soon in case anything goes wrong or breaks, **I did not**. So my own choices resolved buying around new hardware.

**GPU**

Most important part(s) of the system. You have a few options:

* NVIDIA RTX 5090 32GB: 3500EU (New)
* AMD Radeon AI R9700 Pro 32GB: 1500EU (New)
* **2x NVIDIA RTX 5060 Ti 16GB: 2x 560EU (New)**
* 2x AMD Radeon RX 9060 XT 16GB: 2x 480EU (New)
* 2x NVIDIA RTX 3090 24GB: 2x 1000EU (Used)
* 2x NVIDIA RTX 4060 Ti 16GB: 2x 450EU (Used)

The R9700 Pro is the best value for money here, and the least hassle. Only downside is how loud it is (blower-style fan).

Personally I went for two ASUS PRIME RTX 5060 Ti 16GB. I could buy one first and the other later. That specific model is very silent under load and draw very little power. MXFP4 / NVFP4 hardware support is a nice bonus, CUDA makes anything AI software related easy to set up.

>What about intel?

While their prices are really good, the performance isn't (slow hardware and unstable drivers). Look up B70 and B60 reviews on r/localllama for more info so you know what you're getting into.

>What about data center GPUs?

No comment as I have too little experience with them.

>Anything to be careful of?

When buying RTX 3000 series cards: they might've been used for mining, which significantly reduced their lifespan if so. Repaste them!

For RTX 5090, be very careful as they have can catch fire due to bad 12vhpr connectors required for them ( [https://gamersnexus.net/gpus/12vhpwr-dumpster-fire-investigation-contradicting-specs-corner-cutting](https://gamersnexus.net/gpus/12vhpwr-dumpster-fire-investigation-contradicting-specs-corner-cutting) ). Undervolting is a good idea!

**Motherboard**

If you choose the RTX 5090 or R9700 Pro, any used PCIE 4/5 x16 motherboard is fine.

Otherwise, you really want a motherboard that supports PCIE 5.0 x8x8 mode. Not doing so results in a performance penalty, which is especially bad for the RTX 5060 Ti. Options I know supporting it include:

* **ASUS PROART X870E-CREATOR WIFI: 380EU (New)**
* ASUS PROART B850-CREATOR WIFI NEO: 270EU (New)
* ASUS Pro WS B850M‑ACE SE: 400EU (New)
* Gigabyte B850 AI TOP: 400EU (New)
* ASRock X870E TAICHI LITE: 410EU (New)

I went with the PROART X870E as it has the best chipset available for a good price and good PCIE x16 slot placement for the cards I want to use. Most 2/3-slot GPUs are actually 3/4-slot due to their cooler's size.

It also supports display routing: Connect the monitor to the motherboard's display port (HDMI or DP), during inference the GPUs can use their full 16GB each and the iGPU handles the display. When playing games, the motherboard uses the GPUs and not the iGPU without having to change cables around.

>What about intel?

No clue! Too many motherboard series for me to track.

**CPU**

It kinda depends.

* AMD Ryzen 5 5600 AM4: 130EU
* AMD Ryzen 5 7600 AM5: 170EU
* **AMD Ryzen 5 9600 AM5: 200EU**

If you choose the RTX 5090 or R9700 Pro, you can get away with the the Ryzen 5 5600 or better.

Otherwise, an AMD Ryzen 7600 and better will do.

I went with the AMD Ryzen 5 9600X as I wanted the AVX-512 improvements from the Ryzen 9000 series for my work.

>Why not 8+ cores?

You won't get much benefit of having more than 6 cores, you're getting RAM bandwidth starved ( [https://www.reddit.com/r/LocalLLaMA/comments/1qdtvgs/comment/nztj6g7](https://www.reddit.com/r/LocalLLaMA/comments/1qdtvgs/comment/nztj6g7) ).

>Why not Ryzen 5500 or Ryzen 8000 series?

The AMD Ryzen 5 5500 and older doesn't support PCIE 4.0, Ryzen 8000 series doesn't have the PCIE bandwith for PCIE 5.0 x8x8 support. You need 24 PCIE 5.0 lanes usable.

>What about intel?

No clue! Their power efficiency was too low for me.

**RAM**

You want to have at least 32GB RAM, prefer 2x 16GB. More capacity is always really useful but a luxury.

I personally have **96GB (2x 48GB) DDR5-6000 CL30** which I bought before the RAM demand increase.

Having at least 96GB is needed when running 120B MoE models, but you don't need it to run Gemma4 31B.

**Other hardware**

Make sure there is at least 1 slot space between the graphics cards inside your case, and that a strong fan is carrying away the heat of the GPU's backplate.

If you have an iGPU, attach the display to it to free up a little more VRAM. Every byte counts!

**The software side**

You really want to use llama.cpp or koboldcpp directly for the least overhead.

Make sure to specify when using two GPUs:

    device = cuda0,cuda1 (or vulkan0,vulkan1 when using AMD)
    tensor-split = 16,16 (or 24,24 when using RTX 3090)

That way llama.cpp / koboldcpp knows how to handle the dual GPU setup.

## That's it!

**TL;DR:**

* Get the AMD Radeon AI R9700 Pro + PCIE 4.0 compatible AM4 motherboard + AMD Ryzen 5 5600 + 32GB (2x16) DDR4 3600MHz RAM if that's cheaper for the whole system combined.
* Get 2x AMD Radeon RX 9060 XT 16GB + ASUS PROART B850-CREATOR WIFI NEO + AMD Ryzen 5 7600 + 32GB (2x16) DDR5 6000MHz RAM for the cheapest PCIE 5.0 based option I know.
* Get 2x NVIDIA RTX 5060 Ti 16GB + ASUS PROART X870E-CREATOR WIFI + AMD Ryzen 5 9600 AM5 + 96GB (2x48) DDR5 6000MHz RAM if you want to run \~120B MoE (Q4\_K\_M) models in the future with CPU offloading of experts while still being able to run \~30B dense models at decent speed.

Hopefully this infodump was helpful to you! Let me know your questions or thoughts down below, I'll be happy to help where I can.


## Comments

<!-- REDDIT_COMMENTS -->
