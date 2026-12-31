Hello everyone,

Time to run a local model and wire it up to sillytavern!

For this tutorial I'll be using Gemma 4 E2B IT QAT and embeddinggemma-2 since those are small enough to be runnable on most devices.

I'm also not going to "tune in" the setup for this specific model, in favour of keeping this guide more generalistic.

## Downloading koboldcpp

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

## Downloading models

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

## That's it for now! 

Next up: running koboldcpp.


## Comments

<!-- REDDIT_COMMENTS -->
