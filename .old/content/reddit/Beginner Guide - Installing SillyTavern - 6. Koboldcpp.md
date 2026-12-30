# Beginner Guide: Installing SillyTavern - 6. Koboldcpp

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 43 upvotes · **Date:** November 25, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1y5d49s/beginner_guide_installing_sillytavern_6_koboldcpp/

---

Hey everyone,

Time set up koboldcpp and hook it up to SillyTavern!

# Starting koboldcpp

When running koboldcpp for the first time, you're likely going to see this screen:

https://preview.redd.it/w59jvan2ls3i1.png?width=714&format=png&auto=webp&s=bbea39fc6131dd0398b0e600b550ebe8ddbc7ac0

Don't worry, Windows just doesn't like that you downloaded an exe file from the internet. It is completely safe to use.

Just click on **More info** (the underlined text) and click **Run anyways**.

Once you have clicked that, you'll see the following:

https://preview.redd.it/9yzqap35ls3i1.png?width=1206&format=png&auto=webp&s=f7715296cbad97b97b48431aecb29b0a01f07df3

It might take a while to load at first, as koboldcpp is setting itself up to run the first time.

Whatever you do, **KEEP BOTH WINDOWS OPEN!** Closing the terminal window will also close the interface.

# Configuring koboldcpp

The intitial window isn't too interesting, we're going for a few others!

# Configuring hardware

Let's head out to "Hardware".

https://preview.redd.it/5khsfyd7ls3i1.png?width=592&format=png&auto=webp&s=74245ac1d46eb6917effb3956e652b9ee64595a5

Looks like quite a bit right?

https://preview.redd.it/6tqcw6kals3i1.png?width=1000&format=png&auto=webp&s=a04c82d8a6b8913bea3bc5cd93fb61e20f1e6b89

...yeah, I get the feeling. It will get worse, but I'll teach you how to do the landing. You got this!

https://preview.redd.it/0ryhqx1dls3i1.png?width=1372&format=png&auto=webp&s=be47ce65443d73e5d9ad73db39ee3e3cdd9dbd81

**Backend**

Since I am using an AMD GPU, I will be selecting the Vulkan backend. For those using NVIDIA, select the CUDA backend. On windows GPUs, Vulkan or CPU might be your better pick.

**Threads**

To see how many threads we should use, open Task Manager. Then check "Cores" and "Clogical Processors".

* If your cores and logical processors are the same, use Cores - 1. (If you have 8 cores, set Threads to 7)
* If your cores and logical processors are different, use Cores. (If you have 8 cores, set Threads to 8)

**Batch size**

On Vulkan and CUDA, you can change the Batch Size and Physical Batch Size independently. These are used for how quickly the LLM is allowed to read the chat history.

A higher (physical) batch size isn't always ideal, sometimes your CPU or GPU can't keep up. You can tune this parameter later to get faster speeds.

For now, we want to use:

* Batch Size: 2048
* Physical Batch Size: 512

These are safe defaults. Maybe a bit slower for high-end cards, but that's fine for now. We want it to work first.

# Configuring context

Alright, let's head out to Context.

https://preview.redd.it/xtntfcsels3i1.png?width=592&format=png&auto=webp&s=22fe5dcf2e028e00a6f65963dcd40cb1f333b706

While this looks impressive, there is only a few we're interested in:

* Quantinize KV Cache: what our KV quant is. Leaving it at F16 is fine.
* Use Jinja: Off by default, but should've been ON by default in my opinion. Turn it on, so the Jinja Thinking setting appears.
* Jinja thinking: Off by default, but should've been ON by default. Without this enabled, Gemma 4 E2B won't think.

The rest is only relevant when you want to start making LLMs fit into (V)RAM that usually don't fit. To keep this guide simple, I'll leave this as-is.

"But what about context and Gen Amt?!" > SillyTavern will control these.

# Configuring Loaded Files

Alright, time to switch to Loaded Files! Here we set the models to use.

https://preview.redd.it/m6mapoggls3i1.png?width=592&format=png&auto=webp&s=1b528031d23debba3445225f44a0224d1c36ca53

A couple of things worth noting:

* Text Model: The main model. In our case, Gemma 4 E2B's GGUF file.
* Mmproj file: The MultiModal Projector, aka the thing that enables the model to see or hear. This is where we set the mmproj for Gemma 4 E2B.
* Vision MaxRes / Min-Max tokens: is defined by the model's readme on huggingface. In our case, 240 is what we need.
* Draft model: This helps speed up generation on GPU by generating multiple tokens at once, then it picks a winner and uses it. This is the mtp GGUF file we downloaded.
* Use MTP: Since we use an MTP model, we want this enabled.
* Embeds model: For running embeddings, which enabled lorebook activations through meaning opposed to keywords (You'll understand this later when you use sillytavern more). This is the embeddinggemma-2 model we downloaded earlier.
* Embeds model GPU: whenever to run it on GPU or CPU. In our case, using GPU is fine.

Alright! With those set, let's go for the last part to configure!

# Configure network

https://preview.redd.it/1mpmer6ils3i1.png?width=592&format=png&auto=webp&s=3339f3bf9df89e0522e0826d32dcfb8d1b84b4b3

The only two noteworthy things here for most cases is:

* Host: whenever we expose it to just our computer (leave blank, or use 127.0.0.1), or to our network (use 0.0.0.0). Only do the latter if you know what you're doing.
* Port: The port to use on the network. 5001 is fine.
* Password: This will be our API key in sillytavern. I set it to Password123 to illustrate the idea.

# Saving the config

Now that we're done configuring, click the **Save Config** button, and save it into the configs folder.

https://preview.redd.it/rti3eevjls3i1.png?width=363&format=png&auto=webp&s=22ebaadbb33360b3f5be54a9e6c44194ff97eddd

It'll look like this when it's done!

Next time you start koboldcpp, use **Load Config** to open the config.

# Running koboldcpp

Now that Koboldcpp is installed, let's run it!

Click the big green **Launch** button.

https://preview.redd.it/2s72bynlls3i1.png?width=979&format=png&auto=webp&s=579aa0e6a23778fbe41e95aca00189f3596099b1

Yes, the interface disappears. This is normal!

https://preview.redd.it/yns2qrcols3i1.png?width=453&format=png&auto=webp&s=6f420ddbc29a350f8b2143585c3e8732a5a73f0c

When asked, allow the connection.

# Hooking it up

In sillytavern under API connections, set the following:

https://preview.redd.it/v4im502qls3i1.png?width=1920&format=png&auto=webp&s=1f983c1939ca706f3bd2e8a4ac02154206cbf712

When you connect, it will show the model:

https://preview.redd.it/y1c2nifsls3i1.png?width=1920&format=png&auto=webp&s=11dbd5c1a1a5fbe7dbfdfeeb029db44276a024d0

You can now start chatting!

https://preview.redd.it/ii0q1wxtls3i1.png?width=1920&format=png&auto=webp&s=e3e7e8db59b3010f2f926bac068c82622a309e75

One more thing, you can also hook up the embedding model under the Vector Storage extension:

(Yes, the interface is the old theme, I forgot to toggle it on, oops!)

# That's it for now!

Congratz, you just ran a local model on SillyTavern!

Next up, using other people's presets.

---

## Comments (2 fetched)

---

**u/Kahvana** · 3 points · Nov 25, 2026

>(Yes, the interface is the old theme, I forgot to toggle it on, oops!)

...I knew I forgot something! Can't edit the post because "Images not permitted" error on reddit. Grrrr...

In any case: under vector storage, change "Transformers" in the dropdown to "Koboldcpp". Then, enable "WorldInfo" for matching.

>On windows GPUs, 

Should've been "On Intel GPUs", but I can't edit the post due to a reddit bug ("Post can't contain images.").

---

**u/xenn__11** · -4 points · Nov 26, 2026

karma farming

---

> **u/Kahvana** · 6 points

> I dare you to write a better guide than I do and publish it here.
