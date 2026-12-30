# Building a desktop PC that can handle Gemma 31B

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 86 upvotes · **Date:** April 26, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1svuf1e/building_a_desktop_pc_that_can_handle_gemma_31b/

---

Hey everyone, not a native speaker so please correct me if I make mistakes!

With the current trend of API providers making their models worse over time, models becoming unavailable or "sunsetted"/removed, it might be nice to know how to put your own system together capable of running Gemma4 31B.

I will highlight decisions I made during building my own PC back in January 2026, and will be using current (2026-04-26) Dutch prices as reference.

# Goal

Running Gemma4 31B (Q5\_K\_M) with 128K (Q8\_0) context + mmproj (on CPU).

>Why this target?

With MoE models we can get away with a single weaker GPU, but for dense models it would be really slow.

Running Q2/3 quant/s severely hurts the model's accuracy and performance. The difference between Q4/5 is also quite noticable, from Q5 to Q6 and higher depends more on non-latin use ( [https://localbench.substack.com/p/gemma-4-31b-gguf-kl-divergence](https://localbench.substack.com/p/gemma-4-31b-gguf-kl-divergence) ).

While I understand Q8\_0 for context isn't lossless for this model ( [https://localbench.substack.com/p/kv-cache-quantization-benchmark](https://localbench.substack.com/p/kv-cache-quantization-benchmark) ), at half the model's context (128k of 256k) I have yet to experience issues.

# System parts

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

# That's it!

**TL;DR:**

* Get the AMD Radeon AI R9700 Pro + PCIE 4.0 compatible AM4 motherboard + AMD Ryzen 5 5600 + 32GB (2x16) DDR4 3600MHz RAM if that's cheaper for the whole system combined.
* Get 2x AMD Radeon RX 9060 XT 16GB + ASUS PROART B850-CREATOR WIFI NEO + AMD Ryzen 5 7600 + 32GB (2x16) DDR5 6000MHz RAM for the cheapest PCIE 5.0 based option I know.
* Get 2x NVIDIA RTX 5060 Ti 16GB + ASUS PROART X870E-CREATOR WIFI + AMD Ryzen 5 9600 AM5 + 96GB (2x48) DDR5 6000MHz RAM if you want to run \~120B MoE (Q4\_K\_M) models in the future with CPU offloading of experts while still being able to run \~30B dense models at decent speed.

Hopefully this infodump was helpful to you! Let me know your questions or thoughts down below, I'll be happy to help where I can.

---

## Comments (13 fetched)

---

**u/MaruFranco** · 9 points · Apr 26, 2026

It's worth it, i am testing Gemma 31b against Deepseek V4 Flash back to back comparing their responses and how well they followed instructions and 31b is honestly 90% winning most of the time

---

> **u/Kahvana** · 2 points

> Thanks for your findings! I have the same.
> 
> With system prompt disabled in the preset, Gemma4 31B could pick up where DeepSeek V3.2 left without major issues. Had to tweak the system prompt for Gemma4 specifically when turned on though!

**u/Bandifishing** · 7 points · Apr 26, 2026

what's the tps for this setup when running gemma4 31b?

---

> **u/Kahvana** · 11 points

> Here ya go! This is for my rig specifically (the bold text parts)
> 
> Processing: 970 t/s at 32k, 620 t/s at 100k  
> Generation: 17 t/s at 32k, 9 t/s at 100k

> > **u/Bandifishing** · 3 points

> > Thanks for sharing this!

**u/ZBoblq** · 7 points · Apr 26, 2026

With 32gb of video memory can't you run a nvfp4 version of gemma 31b fully in memory using VLLM instead of llamacpp? I expect that to perform much better in both speed and accuracy as any regular q5 quant on 50x nvidia hardware. I only have a single 5060ti so I'm waiting for llamacpp to finally implement full nvfp4 hardware support (https://github.com/ggml-org/llama.cpp/pull/22196) , so I can use some of these larger models in a partially offloaded way, but with 32gb I assume gemma should be able to be fully offloaded.

---

> **u/Kahvana** · 1 points

> Yeah you absolutely can! I just haven't taken the time yet to learn and experiment with vllm. 

**u/LeRobber** · 6 points · Apr 26, 2026

Thank you for explaining all this! I'm a mac fan, and am curious about what you'd do with PCs, but precisely for this application, not typical gaming. This is exactly the budget + multicard stuff I'd love to see.

---

> **u/Kahvana** · 1 points

> You're welcome! If you had to give advice to a person buying a mac to run Gemma4 31B, what mac (configuration) would you recommend and why?

> > **u/LeRobber** · 2 points

> > Oh, so I have a M2 Max 64GB unified memory (which allows up to 48GB for VRAM). You CAN run it with that, but slowly. The quality difference between it and 26B isn't big  enough that I can tell to make me do the considerably slower version compared to the ultra fast 26B. It's bound by the processor memory bandwidth of 400GB/s
> > 
> > So technically, anything faster than that would work.
> > 
> > What sizes would I strongly consider: I'd strongly consider both 512 and  256 GB mem macs. I'd always take the fastest memory bandwidth available. They can be networked together with ultra low latency stuff, but I don't know how that'd play for real. There are some youtube videos I watched on it from a guy who does stuff at home. They  borrowed 4 512GB ones and chained them together as a counterpoint to clustered DGX sparks.
> > 
> > 128 GB macs might be strong enough but I'd really love to fight SLIGHTLY bigger models in play.
> > 
> > What do you do with too much VRAM when you don't want to run even larger models?
> > 
> > You run multiple models, that way cache works for you. You outsource trackers and stuff to one, and then point your main story at the Gemma 31B one or whatever you want.
> > 
> > The M3 ultra is the highest bandwidth 819G/s, M4 max is **546 GB/s**.
> > 
> > You might wait until the M4  Ultra shows up, maybe in June, or maybe, just get your M3 Ultra.  I've heard M3 ultra is better than the M4 from third parties too, and independently saw that from the numbers. (For LLMs).
> > 
> > Macs have very high resale value, so if something else comes out, you likely can sell and upgrade for only a small loss.
> > 
> > (Fwiw, this is all done while watching anime in the background and off a couple looks at the apple site, and googling for the memory bandwidths)
> > 
> > For LLMs i'd GUESS chaingin the $5999 configuration of M3 Ultras 28-core CPU, 60‑core GPU version with 256 GB ram is the only way to get very fast 512/1TB of Ram right now. (They chained 4 in the video, used it with opencode)
> > 
> > edit: **614 GB/s**. is the m5 max in the laptop, forgot to check that, $5399 for 128GB configuration. Mb one of those and one studio with M3 ultra + 256gb in a studio would be the convenience price point yet get the good LLM coder model tier if you could wire in for ultra low latency networking.
> > 
> > edit: Everything here is way overspecced of course, the mac mini with the m4 pro $2199 with 64GB at **273 GB/s would run it slower than mine (maybe faster if you quantized to MLX due to prompt processing improvements in the M3+ architectures), but technically could run it. That's the fastest a mini could do it, and a lower spec macbook laptop with a  fast chip, like the m5 max, would run it too.**  $4599 is the lowest I can get to buy an equivalent memory bandwidth speed laptop to mine on the storefront. You could possibly find a used/refurb for cheaper.
> > 
> > edit: Everyone trying to think "The PC is a much better value", I'll point out the mac will likely work flawlessly/be under warrenty barring dropping it for a decade. It has usually quieter fans, not video card sized crazy ones, and is slightly more reliable, and, is often better about dust damage.

> > > **u/Dark_Pulse** · 1 points

> > > M5 Ultra Mac Studios are supposed to show up later this year.
> > > 
> > > Assuming that Apple does what they've done for awhile now (The Ultra basically being two Max chips fused into one), since we know the M5 Max has a bandwidth of 614 GB/sec, an M5 Ultra would have a bandwidth of 1228 GB/sec.
> > > 
> > > This would make it faster than even a 5080 (that's 960 GB/sec) and slower only than a 5090 (1792 GB/sec). So the 5090 will be better as long as whatever you're doing fits into 32 GB of VRAM. Anything bigger? Time to get that Mac Studio.
> > > 
> > > It's going to be an absolute beast for AI. But it might be limited to 256 GB memory configs - they might not offer the 512. That can still make the 512 GB M3 Ultra Mac Studios a viable option for some edge cases with 300B+ models.
> > > 
> > > I'm looking into one... I've got a 4080 Super, but that's only about 736 GB/sec. And of course, they do support NVFP4 - giving extra quality I can't get on my card. I'm very wary of doing AI generation stuff on a GPU with that damn power plug just melting... if I'm going to drop thousands of something, I expect it to LAST, damn it, and an Apple device definitely will.

> > > > **u/Kahvana** · 1 points

> > > > NVFP4 is only for Blackwell (RTX 50 series) and not Ada Lovelace (RTX 40 series) though? You might be confused with Hopper, that's datacenter-only GPUs but I don't think those include it either.
> > > > 
> > > > >NVFP4 is an innovative 4-bit floating point format introduced with the NVIDIA Blackwell GPU architecture.  
> > > > [https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/](https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/)

> > > > > **u/Dark_Pulse** · 2 points

> > > > > Got slightly misinformed - it supports it in the sense that ollama running on MacOS supports it via MLX if you hook an nVidia GPU up to one.
> > > > > 
> > > > > Not quite native support like I'd thought.

> > > > > > **u/Kahvana** · 1 points

> > > > > > Happens to the best of us! The M5 Max does seem very appealing even if it doesn't support NVFP4.

> > > > > > > **u/Dark_Pulse** · 1 points

> > > > > > > It's definitely better than my 4080 Super, and I'm crying to run even a 27B model at Q4_K_S.
> > > > > > > 
> > > > > > > I've honestly never been an Apple fan (I scoured them for decades due to the high price relative to the hardware cost), but there's simply nothing better for AI right now. DGX Spark and Ryzen AI Max will cost you several grand too, but neither even top 300 GB/sec of bandwidth.

> > > > **u/LeRobber** · 1 points

> > > > >Assuming that Apple does what they've done for awhile now (The Ultra basically being two Max chips fused into one), since we know the M5 Max has a bandwidth of 614 GB/sec, an M5 Ultra would have a bandwidth of 1228 GB/sec.
> > > > 
> > > > >This would make it faster than even a 5080 (that's 960 GB/sec) and slower only than a 5090 (1792 GB/sec). So the 5090 will be better as long as whatever you're doing fits into 32 GB of VRAM. Anything bigger? Time to get that Mac Studio.
> > > > 
> > > > It's not as simple as just looking at that. After the M2 series, MLX did get quite a bit faster at prompt processing, you even encode your MLX quants differently for M1/M2 vs M3/M4/M5.
> > > > 
> > > > Actually, even some apple MLX stuff runs better on the video cards, there is a 3d feature finding thing they do on linux NVIDIA stuff (mlx-engine) you can download off their site that doesn't work on apple silicon yet! So it's really not just a simple numbers game. oMLX as a back end (in particular) should be compared vs very good rolling cache backends to 'really' get a good high performance LLM for RP 'shootout'
> > > > 
> > > > If you read the local LLama subreddit you can see some people doing benchmarks with oMLX and various quants and getting results at processing and stuff that seems faster than the raw T/s would be predicted to be through GGUF. You could probably ask them to run some GGUF benchmarks for you too, it's just a 30GB download and 10 minutes of their time for someone who already has the 5-15k worth of compute you're evaluating.
> > > > 
> > > > \_\_\_\_
> > > > 
> > > > Here is the different architecture encoding processes (you probably only want to bother making one of the two. The q-bits is actualy 0.5 more precise than the specified q-bits too:
> > > > 
> > > > `model='Darkhn/Magistral-2509-24B-Text-Only'`
> > > > 
> > > > `outputdir="$HOME/.lmstudio/models/LeRobberQuants"`
> > > > 
> > > > `echo "Outputting to $outputdir"`
> > > > 
> > > > `#prompt processing is sped up by -dtype float16 on M1 and M2 apple silicon`
> > > > 
> > > > `mlx_lm.convert --hf-path $model -q --mlx-path "$outputdir/Darkhn_Magistral-2509-24B-Text-Only_q8_mlx_m2andlower" --q-bits 8 --dtype float16`
> > > > 
> > > > `# prompt processing default is correct for M3-M5`
> > > > 
> > > > `mlx_lm.convert --hf-path $model -q --mlx-path "$outputdir/Darkhn_Magistral-2509-24B-Text-Only_q8_mlx_m3andhigher" --q-bits 8`

**u/Icetato** · 2 points · Apr 26, 2026

Thanks for the detailed info and research!


What are the reasons you go with 5060ti other than price and being new? Also how's the temp on heavy load?

---

> **u/Kahvana** · 3 points

> You're very welcome!
> 
> The situation when I bought my first 5060 Ti was a bit different than it is now; Back in November 2025 I was still using my AMD Radeon RX 7600 XT 16GB. While everything I wanted at the time worked on it (Mistral Magistral Small 2509 Q4\_K\_S with 16K Q8\_0 context), it came with big downsides at the time:
> 
> * Very energy inefficient for it's performance
> * Newer (32B) models simply wouldn't run on it
> * Image generation was really slow, like 3 minutes for 35 passes
> * Image generation required special compiled builds of ROCm to work
> 
> With that in mind, I planned on optimizing my system. I went for the RTX 5060 Ti because:
> 
> * I needed 16GB minimum
> * I wanted future expandability to 32GB for running 30B dense and 120B MoE (which I did in January 2026!)
> * I REALLY didn't want a 12vhpwr connector for it's bad reputation of melting (and causing fires)
> * Support for newer formats like NVFP4 is really important to me, because I want it to last and not become obsolete in the coming 5 years
> * CUDA support, because it was hassle-free on the software side
> * It needed to be energy efficient to reduce electricity bills and future expansion for going as much off-the-grid as possible
> * It was too expensive to buy one big card for 1000+ EU at once, I had to spread the cost around
> * I also want to game on it (not max graphics, but high 1080p for current titles like Ghost of Tsushima)
> 
> In that scenario, the RTX 5060 Ti 16GB made sense to me.
> 
> I went with the ASUS PRIME RTX 5060 Ti 16GB specifically because it features a beefy cooler also included for the RTX 5080 model (really overkill, but has benefit) and was the best tested for quietness while retaining it's original performance ( [https://www.techpowerup.com/review/asus-geforce-rtx-5060-ti-prime-16-gb/](https://www.techpowerup.com/review/asus-geforce-rtx-5060-ti-prime-16-gb/) ). It was 480EU, which is 10EU above MSRP of the normal RTX 5060 Ti 16GB.
> 
> Since it's a PCIE 5.0 x8 card, I know I wanted PCIE 5.0 x8x8 support for my motherboard too. At the time, ASUS PROART X870E-CREATOR WIFI was the only one that made sense for the pricing. Really good IO, lots of expansion slots (for PCIE, NVME) and is really sturdily build.
> 
> I traded my AMD Radeon RX 7800 XT (+ spare PC parts I had to build him a full computer) with a friend for him buying me that motherboard new (380EU) as a friend's bargain. The parts were worth much more, but selling to strangers is a hassle and he needed a PC.
> 
> In December hearing the news (Gamer's Nexus), I knew the prices would increase drastically. I wanted to get my second ASUS PRIME RTX 5060 Ti 16GB for 500EU but I cancelled my original order in January as shipments took long (Paradigit wasn't delivering) and paid 590EU for it by a different retailer (Azerty), delivered next day.
> 
> Two days after the announcement came from HardwareUnboxed ( [https://www.youtube.com/watch?v=yteN21aJEvE](https://www.youtube.com/watch?v=yteN21aJEvE) , the 5060 ti production would be cut very low), I was very happy for the price I bought it as prices shot to 750EU. My card specifically (ASUS PRIME RTX 5060 Ti 16GB) is currently 600EU.
> 
> ...
> 
> Having said all of that, was it worth it? Heck yeah! Sure it isn't the fastest, but perfect is the enemy of good enough.  I haven't regretted it at all, It does what I need it to.
> 
> The 2x RTX 5060 Ti 16GB setup is unmatched for it's low electricity use, while also supporting the latest formats (NVFP4) and CUDA 13, having very low noice production, and is likely to remain supported for years to come (see RTX 20 series still being supported by NVIDIA).

> > **u/Icetato** · 2 points

> > Holy shit, so detailed! Gonna save for when I can afford an upgrade later.
> > 
> > 
> > I'm probably going with 2ndhand RTX 3060 12GB for now; much more affordable and way better than having a borderline unusable GPU (GTX 1650 4GB).
> > 
> > 
> > GPU price is bad here too lol. I just checked and a new 5060ti 16GB cost the same as a used 3090.
> > 
> > 
> > Thanks a lot for the explanation!

> > > **u/Kahvana** · 3 points

> > > Sorry if it was a bit too much! I though it would be more useful to you to have all information, rather than too little.
> > > 
> > > TL;DR is that soft factors (electricity cost, heat, noise, efficiency, longlivity) were more important to me than hard factors (like raw performance).
> > > 
> > > I would strongly recommend you to buy new if you don't know how to service a 5 y/o graphics card. For the RTX 3000 series, you'll likely need to repaste it and reapply thermal pads to keep it running nicely.
> > > 
> > > 12GB is a ton better than 4GB, but try to aim for at least 16GB even if it's more expensive. That money you paid will carry you further. 12GB is nearly not enough already these days for even gaming in 1080p, let alone 1440p.
> > > 
> > > AMD (with vulkan) is fine too, and usually quite a bit cheaper second-hand. Those include:
> > > 
> > > * AMD Radeon RX 6800 XT (16GB)
> > > * AMD Radeon RX 7800 XT (16GB)
> > > * AMD Radeon RX 7900 XT (20/24GB)
> > > 
> > > If you don't absolutely require CUDA, the AMD Radeon RX 9600 XT 16GB is a very good buy new.

> > > > **u/Icetato** · 2 points

> > > > > Sorry if it was a bit too much!
> > > > 
> > > > 
> > > > Appreciate the details, especially the motherboard. Earlier I looked for one that supported multi-GPU but didn't find much info about it, even on Reddit (understandably since multi-GPU setup before AI boom was very rare for gamers except power users). I didn't even know there's a motherboard that could swap GPUs without replugging! That means I can buy a CPU with iGPU as backup.
> > > > 
> > > > 
> > > > > I would strongly recommend you to buy new if you don't know how to service a 5 y/o graphics card.
> > > > 
> > > > 
> > > > Can't deny that. But honestly it feels like a waste buying old GPU for new especially when it's twice as expensive as the 2ndhand. It's pretty much just as an "affordable stepping stone" until I figure out my usecase, as my current GPU is basically useless for AI related stuff. Ngl I'm kinda worried since the price is slowly rising even for old GPUs, both new and used...
> > > > 
> > > > 
> > > > > 12GB is a ton better than 4GB, but try to aim for at least 16GB even if it's more expensive. That money you paid will carry you further. 12GB is nearly not enough already these days for even gaming in 1080p, let alone 1440p.
> > > > 
> > > > 
> > > > Pretty much agree with that. Though unfortunately 5060ti 16GB is double the cost of new 3060 12GB, triple if used. It's way out of my budget range. I still need to get at least 32GB RAM and more storage too, and they're all also getting more expensive 🥲. I feel like this time is worse than the crypto boom a few years ago. Hope I can still afford it before regular consumers can't afford GPUs anymore, or even decent PC.
> > > > 
> > > > 
> > > > > If you don't absolutely require CUDA, the AMD Radeon RX 9600 XT 16GB is a very good buy new.
> > > > 
> > > > 
> > > > My main use is for AI art, so definitely no AMD 😂
> > > > 
> > > > 
> > > > Thanks for sharing the info so far. Hope they were wrong that the future of PC is cloud PC. That would be dystopian.
> > > > 
> > > > 
> > > > Edit: wtf I just checked online and there's some sort of shortage for both RAM and SSD here.

> **u/Kahvana** · 2 points

> For temps: 60c under full load when using Quiet mode (A physical switch on the ASUS PRIME 5060 Ti 16GB) for the first card, 50c for the second. When downvolting slightly, you get 55c and 40c. Even when running full load you can hardly hear the cards.

**u/DerGefallene** · 2 points · Apr 26, 2026

What kind of PSU would be recommended for such a setup?

---

> **u/Kahvana** · 1 points

> Thanks for asking!
> 
> You can get away with 750W for sure (tested it, BeQuiet! Straight Power 11, gold rating), maybe even 650W.
> 
> I'm currently running the BeQuiet! Dark Power 13 850W because I wanted all protections I can get, Japanese capacitors and titanium efficiency rating.
> 
> If the power supply fails or doesn't protect for a specific scenario and it happens, it can take the whole system with it. So please don't skimp out!

> **u/Kahvana** · 1 points

> Components:  
> 1x [https://www.megekko.nl/product/8197/1169049/AMD-Socket-AM5-Moederborden/ASUS-PROART-B850-CREATOR-WIFI-NEO-moederbord](https://www.megekko.nl/product/8197/1169049/AMD-Socket-AM5-Moederborden/ASUS-PROART-B850-CREATOR-WIFI-NEO-moederbord)  
> 1x [https://www.megekko.nl/product/8200/156727/Socket-AM5-Processoren/AMD-Ryzen-5-9600-Processor](https://www.megekko.nl/product/8200/156727/Socket-AM5-Processoren/AMD-Ryzen-5-9600-Processor)  
> 1x [https://www.megekko.nl/product/7962/959097/DDR5-Geheugen/Crucial-DDR5-PRO-2x16GB-6000-CP2K16G60C36U5B-geheugenmodule](https://www.megekko.nl/product/7962/959097/DDR5-Geheugen/Crucial-DDR5-PRO-2x16GB-6000-CP2K16G60C36U5B-geheugenmodule)  
> 1x [https://www.megekko.nl/product/5093/959091/SSD-M-2/Crucial-T705-1TB-M-2-SSD](https://www.megekko.nl/product/5093/959091/SSD-M-2/Crucial-T705-1TB-M-2-SSD)  
> 2x [https://www.megekko.nl/product/1962/194492/AMD-Videokaarten/ASUS-Prime-Radeon-RX-9060-XT-16GB-OC-Videokaart](https://www.megekko.nl/product/1962/194492/AMD-Videokaarten/ASUS-Prime-Radeon-RX-9060-XT-16GB-OC-Videokaart)  
> 1x [https://www.megekko.nl/product/4186/967849/PC-Voedingen-PSU-/be-quiet-Power-Zone-2-750W-PSU-PC-voeding](https://www.megekko.nl/product/4186/967849/PC-Voedingen-PSU-/be-quiet-Power-Zone-2-750W-PSU-PC-voeding)  
> 1x [https://www.megekko.nl/product/2013/971578/PC-Behuizingen/ASUS-ProArt-PA401-TG-PWM-Zwart-Behuizing](https://www.megekko.nl/product/2013/971578/PC-Behuizingen/ASUS-ProArt-PA401-TG-PWM-Zwart-Behuizing)
> 
> Total price: 2289,70 EUR.
> 
> You can save money replacing:
> 
> * CPU: AMD Ryzen 5 9600 -> AMD Ryzen 5 7600
> * NVME: Crucial T705 1TB -> Crucial P310 1TB
> * GPU: ASUS Prime Radeon RX 9060 XT 16GB OC -> ASRock Challenger Radeon RX 9060 XT 16GB
> * PSU: be quiet! Power Zone 2 750W -> DeepCool PF750
> * Case: ASUS ProArt PA401 TG PWM -> Antec AX20
> 
> That would cost 1931,75 EUR total. But personally I wouldn't do that except for maybe the AMD Ryzen 5 7600 and the case, because of the (lack of) component quality and reduction in lifespan in the other parts.
> 
> Keep in mind that this is Dutch prices with 21% VAT included, it's well known how expensive tech is compared to other EU regions. In germany it would've been less expensive.

**u/OkCancel9581** · 2 points · May 1, 2026

I was glad to find out it fits on a 5090 I bought last autumn (I also kept my 12gb 3080) so I have \~40-42gbs of spare vram on my gaming PC, I can fit a 6bit quant and still have around 30k worth of context (in 8bit iirc), and the model has been pretty great.

---

**u/Initial_Bad_7457** · 2 points · May 7, 2026

Thanks a lot for your post, it's very detailed but easy to understand. I've always been more of a fan of owning my own stuff rather than renting, I prefer the control over it and, of course, it's fun to tinker with it. :D

---

> **u/Kahvana** · 1 points

> Glad it was helpful to you!

**u/BriefImplement9843** · 3 points · Apr 26, 2026

it would take 100 years of constant use for the gemma 4 api costs to equal this.

---

> **u/Kahvana** · 5 points

> Yes I know it almost never makes sense to run AI local when compared to API costs, if price is your only objective.
> 
> But that's not the point nor the objective in this post (as I outlined).
> 
> Running local does garuantee:
> 
> * You own it
> * It will work offline (during internet outages and electricity outages when running on UPS)
> * it is very electricity efficient (in case of 2x RTX 5060 Ti 16GB + AMD Ryzen 5 7600 in ECO mode) and can even run off-the-grid, doesn't pollute as bad as using datacenter over API
> * You know the model and kv cache quant
> * You can run multiple different roleplay optimized models on it not tied to provider's willing to serve or having capacity available
> * The model doesn't get sunsetted/removed at another's whim
> * A single up-front payment, no longer montly API bills
> 
> For the price class I'm talking about, most people already use PCs like this for gaming or work. Adding a second GPU isn't too bad of an expense compared to alternatives (like buying a mac mini for the purpose).

**u/overand** · 1 points · Apr 26, 2026

You mention "less hassle" with the Radeon card - I'd love to hear from someone using these to hear if they feel like it's actually not a lot of hassle to run with them, or if the lack of CUDA is an issue. (I imagine it depends on the workload.)

---

> **u/dizzyelk** · 6 points

> With my old Radeon, text generation was fine with it. The real problem came when I was trying to go image generation. Then my dumbass bought a 5090 and hit the problem that nothing would work with Blackwell. But this was a year ago. Blackwell support is much better now, and I have no clue about any issues with AMD GPUs now.

> **u/nvidiot** · 4 points

> Nowadays, many major backends support AMD Radeons out of the box without any extra configuration needed. Lack of CUDA isn't a problem for inference workload today.

> **u/Kahvana** · 1 points

> For comfyui it would be a real pain for sure, but for inference you can simply use vulkan on llama.cpp and get decent token generation at the expense of prompt processing, with ROCM it's the other way around.
> 
> Reason why I call it less hassle here is that x8x8 has it's own (and in my eyes more) hassle to get set up and working. 32GB unified is easier to fit models than 32GB parallel, not all models offload their layers neatly when split.

> > **u/nvidiot** · 7 points

> > A good news for you: ComfyUI used to be a real pain ass to get it to run on Radeons, but recently they made huge stride in this regard and now they have just one-click portable installer archive just like they do for GeForce. No tons of extra work needed anymore.

> > > **u/Kahvana** · 2 points

> > > That's fantastic to hear, thanks for letting me know!

**u/AdDifferent1592** · 1 points · Apr 26, 2026

Why Q5 with 128k context though? I run Q6 with 24k context (fp16) on my 5090. Tested Q5 and above 32k context it's getting fucking textbook sloppy. If you already quantize kv, do yourself a favor and grab the Q6 with ~48k context in Q8

---

> **u/Kahvana** · 1 points

> Maybe preset or sampler issues? Don't have those issues on my end with a 100k context in q8\_0. Also check your llama.cpp/koboldcpp version and released quants, it was quite broken until like 4 days ago.

> > **u/AdDifferent1592** · 1 points

> > You don't understand. It's not broken, it's just shitty quality. The quality difference between Q5 >40K context & Q6 <40K context is like day and night. Even the big API models start getting incoherent at 100K context

> > > **u/Kahvana** · 1 points

> > > I do understand because I've experienced it firsthand with Magistral Small 2507. And no it's not the case for me. Yes quality does degrade, but not to the extend you are describing.

**u/Thisguy2728** · 1 points · Apr 26, 2026

I’m just starting this hobby and I’m curious. Why use a traditional graphics card like a rtx3090 vs a Tesla p40? 

---

> **u/Kahvana** · 1 points

> Due to architecture, availability and support.

> > **u/Thisguy2728** · 1 points

> > Yea architecture makes sense, though I feel like in terms of a discount rig discussion it’s worth mentioning as support isn’t very difficult so far imo. I bought a p40 for $185 a few months ago. 

> > > **u/Kahvana** · 1 points

> > > That depends; an MI 50 on windows would require special 3rd party drivers for example.
> > > 
> > > As for the P40 I have a hard time recommending it due to their bandwith and lack for BF16 support. Ideally you get a FP8 supported GPU but for a 3090 the VRAM with raw performance makes that less of a must-have.
> > > 
> > > Also, what is thr support status of a P40 on CUDA 13? I would worry about the longlivity despite the low price.
