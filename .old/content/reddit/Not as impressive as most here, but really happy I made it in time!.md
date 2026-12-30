# Not as impressive as most here, but really happy I made it in time!

**Community:** r/LocalLLaMA · **Posted by:** u/Kahvana · **Score:** 150 upvotes · **Date:** January 15, 2026

**Source:** https://www.reddit.com/r/LocalLLaMA/comments/1qdtvgs/not_as_impressive_as_most_here_but_really_happy_i/

---

I'm in the Netherlands, I apologize in advance for my grammar (Happy to be corrected!), not using AI for translation.

Over here, getting cards is increasingly more difficult and prices are quite steep.

It was a bit of a gamble to get the second GPU; I had the RTX 5060 Ti on order for 509EU by Paradigit but it wasn't delivered for 2 weeks straight, and they still aren't sure when supply will arrive. Cancelled the order and payed the premium for Azerty's model in stock (600EU), but it arrived the next day!

So if you're in the Netherlands, I recommend calling up the store to ask about stock availability in advance. The listings on Tweakers wasn't accurate for this card.

Today the announcement from HardwareUnboxed came that the RTX 5060 Ti 16GB is becoming unavailable. Really happy it arrived just in time.

Specs:

* AMD Ryzen 5 9600X
* Crosair Vengence 96GB (2x48) DDR5-6000 CL30
* ASUS ProArt X870E-Creator Wifi
* 2x ASUS Prime RTX 5060 Ti 16GB
* BeQuiet! Dark Power 13 850W

Notes:

* I don't use the CPU for inference much (embeddings) and the PCI lanes are the same across all models, so I went with the lowest TDP.
* Wished I had more (192GB) for dataset generation / RAG but I can hold off.
* Picked the motherboad specifically for it's PCI-E 5.0 splitting to get the most out of the GPUs.
* Power draw during inference is \~300W.

---

## Comments (15 fetched)

---

**u/Kahvana** · 14 points · Jan 15, 2026

Actually, I have a question! Would using a 9800X3D increase inference speed in a meaningful way for my rig? Like running a MoE model such as GPT-OSS 20B on CPU.

---

> > **u/Kahvana** · 1 points

> > I notice BLAS using all 12 threads during inference and 16 threads on a 8 core machine a friend of mine has. Won't the extra 4 threads the 9800X3D provide a slight boost with inference speed as it can handle more in parallel?

> > > **u/ac101m** · 5 points

> > > It probably would help, but the best processor for LLM inference would likely be the 9950x. 8 cores are better than 6, but 16 are better than 8.
> > > 
> > > I wouldn't expect the cache to make much of a difference though. I'd expect the speed to be about the same as the non x3d part.
> > > 
> > > If you want to play some games on it as well as do LLM stuff, then go for it!

> > > > **u/BigYoSpeck** · 4 points

> > > > I have a 12 core Ryzen 9 5900X and in llama.cpp it's hit the limits of RAM bandwidth at 5 threads, and performance actually decreases by 8
> > > > 
> > > > Even on DDR5, with a more powerful modern CPU like the Zen 5 series memory bandwidth is still going to be the limiting factor before core count

> > > > > **u/ac101m** · 1 points

> > > > > Additional threads should still help for prompt processing I believe. At least in theory.

> > > > > **u/Kahvana** · 1 points

> > > > > That is very good to know, thank you very much for the insight!

> > **u/ac101m** · 0 points

> > Apologies for being a pedant here.
> > 
> > You're right that the cache mostly intended for gaming, but your reasoning as to why it affects performance is totally off.
> > 
> > What cache does in essence is reduce average memory latency. Adding more of it benefits applications with more random memory access patterns which would otherwise end up fetching stuff from RAM a lot.
> > 
> > LLM inference however has very regular access patterns (by design for optimisation reasons). Which is why it won't have much of an effect on inference.

> > > > **u/ac101m** · 3 points

> > > > Oh I see...
> > > > 
> > > > Saw the word "static" and my mind took it in the wrong direction... My bad.

> > > > **u/Prudent-Ad4509** · 1 points

> > > > The funny thing is… it still would. I’ve made 40x speed improvements many years ago during one interview by improving cache usage. The key was to keep a couple of numbers in registers and process a large range of memory in sequence doing math stuff on it. This was part of matrix multiplication. Eventually you will be limited by the overall ram speed, but there is plenty to do before you actually reach that point. The other guy picked the rows/columns for multiplication in a different order and it was hilarious how slow his solution was by comparison, and the only real difference was that his solution did not take cpu cache into account.

> > > > > **u/ac101m** · 1 points

> > > > > Ah yes, the old loop ordering problem.
> > > > > 
> > > > > One way you can handle this is by "tiling" the loop, such that the data for each tile fits into cache. You could even tile hierarchically to fit the organization of the cache subsystem L3, L2, L1 etc.
> > > > > 
> > > > > I actually got a nearly 150% speed increase on a *GPU* based N-body simulation just by adding barrier instructions that improved the cache usage. It was a pretty naive implementation but I thought it was entertaining. It's not often you add waits to your code and it goes faster!

> **u/Fabulous_Fact_606** · 3 points

> This might be my next rig if I can't find a 5090 in stock.

**u/muxxington** · 9 points · Jan 15, 2026

Too tidy. Sorry, but we don't like that here. Leave a cable hanging somewhere and attach a cable tie to it, then it'll be fine.

---

> **u/Kahvana** · 4 points

> You had me rolling for that one, thank you for the laugh!

**u/LocoLanguageModel** · 4 points · Jan 15, 2026

I think I have that same case.  My dual 3090s got kinda hot during longer inference, so I ended up doing a riser cable and using the optional vertical side mount GPU screw holes that put the 2nd GPU up against the glass case cover.

---

> **u/Kahvana** · 3 points

> We might! The case is the ASUS Prime 303 TG.  
> I don't seem to have a vertical side mount slot from what I can tell though.

**u/chitown160** · 4 points · Jan 16, 2026

This is great bang for buck build - better prompt processing than a strix halo, faster inference of dense models up to 32 gb than a dgx spark and can still run gpt-oss 120b and still able to process video. You did good.

---

> **u/Kahvana** · 2 points

> Thank you very much!

**u/Repsol_Honda_PL** · 2 points · Jan 15, 2026

I have very similar specs, also 96 GB of RAM DDR5, two GPUs (5070 TI and 5060 TI), AM5 Ryzen 7800 X3D and currently I am looking for good MOBO that will **make good use of two GPUs**. Could anyone recommend AM5 MOBO? Thanks! The best mainboard would be without WIFI / BT and ARGB :)

---

> **u/Kahvana** · 2 points

> The one I got is really nice! (see specs). Not sure if there is one which gives 16x PCI-E 5.0 and 8x PCI-E 5.0, mine does 8x PCI-E 5.0 on both slots. No RGB, but wifi is included. You can take out the adaptor though! Also the cheapest to offer that PCI-E feature in my country (400EU).

> > **u/legit_split_** · 3 points

> > 16x PCI-E 5.0 and 8x PCI-E 5.0 is not possible because the processor doesn't have that many PCI-E lanes.
> > 
> > 
> > That's one of the main differences between consumer and workstation builds. 

> > > **u/Kahvana** · 1 points

> > > Good to know, thanks for clarifying!

> > **u/Repsol_Honda_PL** · 1 points

> > Looks good. Here in Poland it is 500+ Euro. Not cheap, but OK.
> > 
> > Do you know some good alternatives to this board?

> > > **u/Kahvana** · 2 points

> > > Honestly, no... because I didn't need it (RTX 5060 Ti uses x8). You might need more PCI-E 5.0 lanes than X870E can offer for full speed.

**u/VenomFN** · 2 points · Jan 15, 2026

Are you on linux? Were there any tutorials you followed? Looking to set something similar up for myself

---

**u/SweetHomeAbalama0** · 2 points · Jan 15, 2026

Very clean! Certainly cleaner than mine

---

> **u/Kahvana** · 1 points

> Thank you!

**u/PAChilds** · 2 points · Jan 15, 2026

Looks really nice. Learned that different mobo's have different PCI features. In process of building based on Asus 870E with 1 5070ti and I 5060ti, both 16G versions.

---

**u/a-wiseman-speaketh** · 2 points · Jan 16, 2026

This is probably as good as my build for 1/4 the price, kind of jealous :-D

---

> **u/Kahvana** · 2 points

> Hahaha thanks! If I may ask, what is your build and how much did you pay for it?
> 
> For me, the price breakdown is (estimated):
> 
> * AMD Ryzen 9600X: 200EU
> * Crosair Vengence 96GB DDR5-6000 CL30: 360EU (before DRAM crisis)
> * ASUS Prime RTX 5060 Ti 16GB: 470EU (the first one!, bought 27-11-2025)
> * ASUS Prime RTX 5060 Ti 16GB: 600EU (the second one, bought 14-01-2026)
> * Kingston Fury Renegade 1TB: 90EU (before DRAM crisis)
> * ASUS Prime 303 TG Black: 110EU
> 
> The following I received for "free" (with estimated value):
> 
> * ASUS ProArt X870E-Creator Wifi: 400EU (A trade; in return for my RX 7800 XT and enough spare parts to put together a PC for my best friend. Taught him how to build a computer with those parts!)
> * Used BeQuiet! Dark Power 13 850W: 240EU (A close friend gave away as he wanted a bigger one)
> * BeQuiet! Pure Rock LP: 40EU (That same friend bought a RGB cooler instead)
> * 2x 2.5" 1TB HDD: \~50EU each (Recycled)
> 
> ...it's honestly weird to realize how expensive the whole project is (1830EU is a lot of money!). I've been working on it for months on a small income, it's doable when the costs are spread out but still a significant investment.

> > **u/a-wiseman-speaketh** · 2 points

> > I spent probably $5000 USD on a 5090 build with the option to upgrade to 2x6000 at some point, I hope. Most of that was the gpu and ram, \~$4000.
> > 
> > I hardly ever spend money so I don't  feel too bad, especially given I've become one of the deal facto AI platform engineers at my company.. but it's still a lot of money. It's worth more than my car...
> > 
> > I managed to reuse my psu (Corsair 1500w) and 2TB sn850x but nothing else.
> > 
> > I do have a 4090, 4x16gb ram, an i14900k, and a msi z790 to sell when I get a minute, though, so there's that. I really should have reused the ram, I just got terrified I wouldn't be able to upgrade for years, so I grabbed 2x64gb. I would have bought 4x64gb but literally couldn't find any.
> > 
> > The problem for the 5090 for me is that it's not that much better than the 4090. It's got more vram, but so do 2x5060ti. And honestly I haven't found a ton I want to run in 24-32gb, the context pushed out the models I thought I'd use more.
> > 
> > Granted it's great for games, and I do really like it. But it's very far from the price/performance peak. I think it might even be in a valley between multiple lowest-priced cards and the RTX Pro 6000.
> > 
> >   
> > So yeah, I think you will be much happier with the value!

> **u/Kahvana** · 1 points

> Before the prices skyrocketed, I bought the first card for 470EU (MSRP is 460EU for that specific card in the Netherlands).
> 
> If you want to sell, hold on! The price will get much higher this year.

**u/grabber4321** · 2 points · Jan 16, 2026

Man you're getting 300W only? Thats interesting.

---

**u/albsen** · 2 points · Jan 16, 2026

I have the same board, did you have to set something in the BIOS to make it work with both card? which slot has the SSD?

---

> **u/Kahvana** · 1 points

> Nope, it should detect and split the lanes automatically!
> My NVME PCI-E 4.0 SSD is in the first slot.

> **u/Kahvana** · 1 points

> Haven't had issues yet and I don't mind waiting, but thanks for the heads up!

**u/anudeepnallapareddy** · 1 points · Jan 16, 2026

I have a similar setup with 3090 and 4080 super.. where can I use them effectively.. I use comfy UI and most of the time it uses single gpu

---

**u/Mangostickyrice1999** · 0 points · Jan 17, 2026



I’ve got a pretty similar setup:

– CPU: AMD Ryzen 9 9950X
– RAM: 96 GB DDR5
– GPU: NVIDIA RTX 3090 (24 GB VRAM)
– Storage: Samsung 990 Pro 4 TB NVMe
– Motherboard: ASUS ProArt X870E-Creator
– Cooling: custom water cooling
– OS: Windows 11

I’m currently working on building a local AI setup, using models like Qwen2-VL-7B-Instruct for extraction and Qwen3:30B-A3B for reasoning using ollama. 

It’s been a lot of trial and error so far. Curious what you guys think about building with this kind of setup — anything you’d do differently or watch out for?

---

> **u/Kahvana** · 0 points

> >Here’s an informal Reddit-style English post:
> 
> Lol! At least put in some effort in your message. Google / deepl translate if you must ...provided you're a genuine user, that is.
> 
> >Curious what you guys think about building with this kind of setup
> 
> Why Qwen2? Did you mean Qwen3?
> 
> What I would personally do:
> 
> * Didge ollama, llama.cpp will give much better performance, and allow you to select the GPUs to use. If llama.cpp is too intimidating, try koboldcpp.
> * Qwen3:30B-A3B: Will work at Q4\_K\_M on GPU, but I would personally run it on your ram instead.
> * Qwen2-VL-7B-Instruct: Run this on your GPU! You can run it there blazing fast on full precision. Load the clip encoder on there too.

> > **u/Mangostickyrice1999** · 0 points

> > These tools exist to be used, right? Precisely because they’re more efficient. What does that even have to do with “making an effort”?
> > You wouldn’t tell a farmer to harvest manually instead of using machines…
> > 
> > Anyway, why would I run Qwen3:30B-A3B in RAM?
> > I’m experimenting with a local AI agent, mainly to search through documents and do proper extraction.
> > Right now I’m mostly stuck on correctly extracting docs with tables, handwritten forms, that kind of stuff.
> > I’ve also set up a RAG to handle compliance.
> > 
> > I tried anything LLM ans LM studio but it doesnt seems to work properly. 
> > 
> > Next time I’ll write you a handwritten post. Promise. 😄

> > > **u/Kahvana** · 1 points

> > > >What does that even have to do with “making an effort”?
> > > 
> > > I don't mind you using a LLM for your post at all! The thing is, at least remove "Here’s an informal Reddit-style English post". That's what I meant about putting in effort.
> > > 
> > > Imagine walking up to a person on the street and say "Here is an informal question in English. Where is the supermarket?", that sounds weird. "Sorry, can you tell me where the supermarket is?" sounds natural.
> > > 
> > > >Why would I run Qwen3:30B-A3B in RAM?
> > > 
> > > My reasoning for it is precision. You can run both models at (near-)full precision (at Q8\_0 or BF16) that way, which yield higher quality results. A3B means 3B would be active during inference, which is a lot less than 7B of the other model you wanted to run.
> > > 
> > > Another thing you could try: use the iGPU with vulkan to run your embeddings model for vectorization. It's a tad fasted than running it off CPU.
> > > 
> > > In any case, good luck with your setup! You got this!

> > > > **u/Mangostickyrice1999** · 1 points

> > > > I think you’re smart enough to realize this was left there by mistake :-)
