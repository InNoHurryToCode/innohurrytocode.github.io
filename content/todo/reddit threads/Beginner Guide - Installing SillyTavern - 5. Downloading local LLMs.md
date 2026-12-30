# Beginner Guide: Installing SillyTavern - 5. Downloading local LLMs

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 63 upvotes · **Date:** November 25, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1y58jp2/beginner_guide_installing_sillytavern_5/

---

Hello everyone,

Time to run a local model and wire it up to sillytavern!

For this tutorial I'll be using Gemma 4 E2B IT QAT and embeddinggemma-2 since those are small enough to be runnable on most devices.

I'm also not going to "tune in" the setup for this specific model, in favour of keeping this guide more generalistic.

# Downloading koboldcpp

Two ways of getting koboldcpp:

* Their official website ( [https://koboldcpp.net/](https://koboldcpp.net/) )
* Their github page ( [https://github.com/lostruins/koboldcpp](https://github.com/lostruins/koboldcpp) )

We'll opt for the github page.

https://preview.redd.it/w2pg1ecvmr3i1.png?width=1920&format=png&auto=webp&s=d4306d00a795716aca7cc30d29edc012dc2cb645

On this page, we want to navigate to **Releases**

https://preview.redd.it/7ffeogrxmr3i1.png?width=1920&format=png&auto=webp&s=9d146d742cd05158ce4d4b7953b70a29c643c51b

Very nice! Here you can see the versions released, and also download older versions if desired. For now, let's scroll down the patch notes.

https://preview.redd.it/k732h7c3nr3i1.png?width=404&format=png&auto=webp&s=290a87962a03ec82365074de59af05515eef25d6

Under **Assets**, you can find various builds. To give a quick overview:

* `koboldcpp.exe`: What most users want to download
* `koboldcpp-nocuda.exe`: If you're downloading from your mobile data, and don't have an NVIDIA GPU
* `koboldcpp-oldpc.exe`: In case you want to run LLMs on a potato, e.g. a netbook

In almost all instances, downloading `koboldcpp.exe` is your best option. Download that one now.

Alright! Once downloaded, make a nice folder with the following subfolders:

https://preview.redd.it/n8uyhj2knr3i1.jpeg?width=434&format=pjpg&auto=webp&s=2d2846b78875f582125f9dcf636341e746de6e90

* models is where ggufs will live
* configs is where koboldcpp's configs will live

# Downloading models

You can find models to run on [https://huggingface.co](https://huggingface.co)

https://preview.redd.it/je1c04ssnr3i1.png?width=1920&format=png&auto=webp&s=99797e708270c849977bce926db0724666424f66

In our case, we want find a few models. We'll start with Gemma 4 E2B IT QAT. Specifically, we want the unsloth's GGUF version:

https://preview.redd.it/l07oihvwnr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=03369de66d9c9f608b3d2c43f0d2d9138bd52a20

Once we've opened it, you'll see this screen:

https://preview.redd.it/wknum3rynr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=42bdb285b12ff89786ff5917dce636ddb67a673c

The quick download sidebar is a little deceiving, since it doesn't show everything and sometimes hides useful downloads. Let's head to the **Files and Versions** tab.

https://preview.redd.it/oe0en2n3or3i1.jpeg?width=1920&format=pjpg&auto=webp&s=2ce4a1182f49d73b329113ed6a0a70c5df80527a

...much better!

The files we're interested in are

* gemma-4-E2B-it-qat-UD-Q4\_K\_XL.gguf
* mmproj-F16.gguf
* mtp-gemma-4-E2B-it.gguf

Download all of these.

Next up, we do the same for embeddinggemma-2 GGUFs.

Search it, find the unsloth version, and head to files.

https://preview.redd.it/qsau8jfmor3i1.png?width=1920&format=png&auto=webp&s=0ab725703affc73131596cf916e81fb925087726

However, here we are only interested in one file:

* embeddinggemma-2-F16.gguf

Download that one too.

Alright! Now that everything is downloaded, let's make the models folder a bit fancier:

First, make two subfolders. One for gemma-4-e2b, another for embeddinggemma-2, like so:

https://preview.redd.it/p899e4cyor3i1.png?width=511&format=png&auto=webp&s=c137b68fedbeea75a338b4e04aecef82e35fdd33

  
This will keep the files nicely separated.

In gemma-4-e2b, you want the following files:

https://preview.redd.it/y40tqcr1pr3i1.png?width=658&format=png&auto=webp&s=e3a9cb56689ff718283e09e4585697eb1287390f

In embeddinggemma-2, it is a bit simpler:

https://preview.redd.it/7rq2p1c4pr3i1.png?width=651&format=png&auto=webp&s=9c0958917c5ea7e27b6b287862db1c3ac4a18ab4

# That's it for now! 

Next up: running koboldcpp.

---

## Comments (1 fetched)

---

**u/SprightlyCapybara** · 5 points · Nov 25, 2026

Good guide! A suggestion,

>`koboldcpp.exe`: What most users want to download

>`koboldcpp-nocuda.exe`: If you're downloading from your mobile data, and don't have an NVIDIA GPU

I would rewrite that as "koboldcpp.exe: What Nvidia users want to download"  
and "koboldcpp-nocuda.exe: For people with non-Nvidia graphics like AMD or Intel, or people who want a smaller download (e.g. downloading with mobile data)."

The kind of AMD user that would need this guide will look at your instructions and say, well, I'm most people, and while I have a non-Nvidia gpu, I'm not using mobile data. It's the "and" specifically that will trip people up as well as the friendly but vague 'most users' in the previous line.

I switched workflows over a year ago (from Nvidia to AMD) and only remember vaguely the analytical process, but do remember concluding at the time that anything other than nocuda and Vulkan (not Rocm) was the optimal path. 



---

> **u/Kahvana** · 1 points

> >"koboldcpp-nocuda.exe: For people with non-Nvidia graphics like AMD or Intel, or people who want a smaller download (e.g. downloading with mobile data)."
> 
> The "or" part implies NVIDIA users could download it for a smaller download, which isn't true.
> 
> Downloading koboldcpp.exe as AMD or NVIDA or Intel user doesn't matter, all use-cases are supported there. So I rather recommend the complete package than potentially confusing them between versions.
> 
> I really wish I could edit the guide to make it a little clearer, but I can't since reddit does not permit me to do so ("Cannot contain images" error, because both the post body and post cover are images. Reddit bug).

> > **u/xMaybeIamALion** · 3 points

> > I'm sorry, but, why didn't you host the guide literally anywhere else lol. Instead of splitting it between 6 individual posts that might get lost in the feed, even a google docs link would've been better, so the mods might have been able to pin it as well!

> > > **u/Kahvana** · 3 points

> > > Appriciate the question!
> > > 
> > > Considering what I've seen the past 2 years being active here, I doubt the mods will ever pin it. They don't even ban the many bots here.
> > > 
> > > As for hosting it elsewhere, I'm considering it! I do want to finish the guides first, then see what I can do.
> > > 
> > > I'll at least pin it to my profile's main post!

> > **u/SprightlyCapybara** · 0 points

> > 'The "or" part implies NVIDIA users could download it for a smaller download, which isn't true.'  
> > Uh... no. It's a suboptimal choice, just like AMD users bizarrely downloading the baseline cuda version is a bizarre choice, but it should work on Vulkan. (no ROCm in kcpp; and ROCm is finally getting decent in some backends). It's as true as the utility of AMD users downloading the huge CUDA/Vulkan version that lacks ROCm. Both will work, but aren't ideal choices.  
> >   
> > NVidia supports Vulkan so if the most pressing issue in your life was minimizing download size, the nocuda version would work. I wouldn't choose it, ever, but again, your guide seems to think download size is important because of mobile \[internet\] users. You highlight it as the major first argument, for nocuda, which I again think will confuse AMD users.
> > 
> > I get that you still find the issue very confusing (I assume you're an NVidia-only user, which is fine; so was I until last summer, and started running into these issues), given your own original wording and your response to mine, so perhaps:
> > 
> > >kcpp.exe: What Nividia users will want to download, likely best performance for them.  
> > koboldcpp-nocuda.exe: If you don't have an Nvidia GPU, download this. You could also choose this if you are very eager to minimize download size, but Nvidia gpus will likely run on a suboptimal path.
> > 
> > Hope that helps you. If you're still unsure of which koboldcpp builds contain what, and which cards support what (and why downloading the baseline koboldcpp.exe is not a great long-term choice for most AMD users), a good LLM should be able to help you.
> > 
> > Again, if you want a suboptimal guide for AMD users, that's cool; it's certainly your guide.

> > > **u/Kahvana** · 1 points

> > > No, I use the CUDA, Vulkan and CPU backends for different devices. Yes, I've used AMD GPUs before. Feel free to check my post history on that one.
> > > 
> > > Here is the thing: If an NVIDIA user downloads the Vulkan only enabled build, they can experience heavily degraded performance (I measured 10-20% depending on the models and configurations. That's massive).
> > > 
> > > Downloading the CUDA-enabled binary as an AMD user is only wasting 400MB, but no performance at all. On a modern drive and most modern apps (read: chromium wrappers like discord and spotify), even 500MB is nothing. It only matters if you are severely constrained in mobile data MBs.
> > > 
> > > Besides that, according to the steam hardware survey from October 2026, NVIDIA dominates the device landscape with above 70% whereas AMD is below 20%, and that's also counting the weak iGPUs for AMD.
> > > 
> > > I love AMD GPUs and buy them whenever they make sense. But with the user most likely owning an NVIDIA GPU and with the fact Vulkan harms performance on NVIDIA GPUs, whereas a CUDA enabled build only cost less than half a gig extra, I think the decision I made for the guide there makes sense.
> > > 
> > > Now, also consider this: the more I split things into a choice (for NVIDIA, pick X. For AMD, pick Y), the more difficult things become for a new-time user. By making a single recommendation to download one thing that can't be screwed up, instead of splitting it into a branch that can be screwed up (e.g. the user misreading and accidentally downloading the nocuda build), the former makes more sense.
> > > 
> > > The user can always discover later that the nocuda version is better for them, and that's fine. The only thing they lost is 400MB all that time, instead of a significant chunk in performance an NVIDIA user might lose that can make or break an experience.

> > > > **u/SprightlyCapybara** · 1 points

> > > > >Now, also consider this: the more I split things into a choice (for NVIDIA, pick X. For AMD, pick Y), the more difficult things become for a new-time user. By making a single recommendation to download one thing that can't be screwed up
> > > > 
> > > > This is your strongest point and it's a decent one. But why then make a guide with choices at all? And why subject AMD users to a significant potential performance degrade when you don't want that for Nvidia users?   
> > > >   
> > > > My experience (during switching Nvidia to AMD) massively improved once I stopped downloading the kcpp cuda baseline, especially when it was frequently changing. I strongly suspect I'm not alone.  
> > > >   
> > > > The other variant is much faster to run for me, and, yes, is faster to download, bloats less, and takes up less memory. Even with 111 GB of (unified) VRAM, I find myself sometimes needing a few hundred meg more for a particular combination of models or a particular use case. If you don't, or if you've 512 GB, great.  
> > > >   
> > > > Downvote me? Sheesh. I won't do that to you. 
> > > > 
> > > > Your advice for AMD users to eschew ROCm and download a huge CUDA variant is odd. 
> > > > 
> > > > Yes, it (Nvidia downloading nocuda) is a performance degradation. I stated that very directly ("It's a suboptimal choice"). I'm not sure why you felt the need to agree with me in such argumentative terms.  
> > > >   
> > > > I'm surprised it's only 10-20%. However, newer ROCm optimized builds (e.g. ROCm plus the Halogen backend tweaks are improving prefill on the Halo series by 50-400%.) Now, the high end of that likely will not ever be available with Kobold for it's not just ROCm optimizations. But none of those AMD-specific optimizations are likely to ever show up in the CUDA variant. This means there's at least similar degradation (now or in the future) for AMD users on some architectures that follow your advice as you wrote it.  
> > > >   
> > > > Driver improvements on some AMD chips are significant and, if you view 10-20% improvement as significant for Nvidia, surely the same logic holds for AMD. Needlessly eschewing ROCm for a bloated download makes no sense. An opinionated guide is better than no guide, I suppose, and if your goal is to just get things working for people even if it's inferior performance, fair enough. I still think if you're doing a guide of many pages, like this, noting a better option for AMD users is valid, but I get that you very clearly disagree.

> > > > > **u/Kahvana** · 1 points

> > > > > >My experience (during switching Nvidia to AMD) massively improved once I stopped downloading the kcpp cuda baseline, especially when it was frequently changing. I strongly suspect I'm not alone.
> > > > > 
> > > > > I downvoted you for being incorrect, because there is no performance inpact of using the CUDA build on AMD devices, nor even intel iGPUs besides the size, I double-checked for writing that response.
> > > > > 
> > > > > Koboldcpp does not offer a ROCm build in mainline, and ROCm support can be iffy depending on the device. Trying to get ROCm to work on older cards (e.g. RX 7800 XT) requires third party files on github to make it work (at least for ROCm 6.2.4, which is what I had to deal with). While the architectures are supported when also used by enterprise cards, the costumer cards are not by default. If I recall correctly, this changed only with the 9000 series and onwards. For ROCm support I'd have to recommend the ROCm build made by a third party of koboldcpp, which again is another branching path with many possible pitfalls (as listed above).
> > > > > 
> > > > > Also, ROCm's performance isn't always better than Vulkan either; ROCm has faster processing but slower generation, whereas it is the reverse with Vulkan on the AMD cards I have tried it on (3 of them). The only case were ROCm was truly better was on specialized forks of llama.cpp (e.g. Radiance).
> > > > > 
> > > > > As for the supposedly performance being worse with the CUDA enabeld build, it makes no sense. CUDA is only active on AMD for inference when you select the backend and start with it, which normally would result in a crash unless you got ZLUDA installed (again, past a normal user experience). I really recommend you go through the source code and give it a read, it's a lot of fun!
> > > > > 
> > > > > In any case, hope that clears up enough for you. I've better things to do after this comment.
