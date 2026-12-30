# Beginner Guide: Installing SillyTavern - 3. SillyTavern

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 37 upvotes · **Date:** November 25, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1y57tqu/beginner_guide_installing_sillytavern_3/

---

Hey everyone,

Time to get the interface up and running.

There are two ways to go about it:

1. Download the source code, run
2. Git clone, run

We'll taking the second route, as it benefits from having the ability to update later on.

# Downloading sillytavern

In notepad, write the following:

    git clone --single-branch --depth=1 https://github.com/sillytavern/SillyTavern

https://preview.redd.it/1n2jbn7fjr3i1.jpeg?width=958&format=pjpg&auto=webp&s=45336f251b92cbbf68dc91bd1a048fff13077a5e

What this command does, is:

* Download sillytavern through git (`git clone`)
* Only download the stable version (`--single-branch`)
* Only download the most recent version (`--depth=1`)

When saving the file, call it `run.cmd`

**IMPORTANT: Make sure** "Save as type" is **All files (\*.\*)**.

https://preview.redd.it/55t69xngjr3i1.jpeg?width=258&format=pjpg&auto=webp&s=2f49404b85d990b66edc7cc311264083cb4cab1a

Not doing this makes it `run.cmd.txt` or `run.txt`, neither of which will run the command.

Now that you got the file, place it where you want SillyTavern to be downloaded to.

e.g. if you want sillytavern on your desktop, place `run.cmd` on your desktop.

https://preview.redd.it/xokiqpuhjr3i1.png?width=148&format=png&auto=webp&s=22bc6e35084b73b64089375b33fc5ceae1f0f798

Then, run it!

A console window will show up, like so:

https://preview.redd.it/egjkvygqjr3i1.png?width=979&format=png&auto=webp&s=f129f224e1686a1940708545f5aa438f0afad478

This is normal!

When it is done, you will see a new folder:

https://preview.redd.it/qgtmn7ajjr3i1.png?width=175&format=png&auto=webp&s=7c55217259a6ae979340ff8895f6b176fe162e85

# First time setup

Time to start sillytavern!

There are two ways to do it:

* `Start.bat`: Starts sillytavern without updating
* `UpdateAndStart.bat` Updates sillytavern through git, then starts

Just for illustration, let's start sillytavern through the second option.

https://preview.redd.it/kg5tnjcsjr3i1.jpeg?width=1066&format=pjpg&auto=webp&s=68bcf1aa48667ca6b54ff3f4c7e37fcfedd83757

It can take a while to start as it is downloading all other components it requires.

Once successful, you see this screen:

https://preview.redd.it/4mgtfqgtjr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=39224c2eba40582037f85cc352603a0481401d32

A persona is who "you" play as. For now, leaving the default is fine. You can change this later.

# Disabling often unused extensions

There are many bells and whistles included, most of which you most likely won't use for now. So, let's disable and tweak a few settingss to make it friendlier to use.

To start, click on the blocks on the top bar.

https://preview.redd.it/6p0vi5eujr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=0e3fb7ad0f56c2d58839dbda62ce76483e7995f9

You see a list of few options there. What we're interested in is the "Manage extensions" button. Click it.

https://preview.redd.it/rhjr4ebvjr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=7c169b3d95581dc1821b8d95e3298b06c81cd16d

For you, it will show all of them enabled.

https://preview.redd.it/om1bn5awjr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=23888bf312447729aa7f712237b450cf8a6f9991

Uncheck all EXCEPT **Regex**, **Token Counter** and **Vector Storage**. You'll be using these later for presets, debugging and maybe for local AI use (in that order).

Once you click the red close button, the selection updates.

Alright! With those disabled, lets change some more.

# Change settings

There is a host of other options you can change, and this is only the beginning.

Alright, click on the person with the gear icon.

https://preview.redd.it/aiolhcdxjr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=874f9f6fc68933d7ad5f5895f771a267fe2465d1

That's a whole lot of settings.

https://preview.redd.it/0jn9v511kr3i1.png?width=512&format=png&auto=webp&s=f564208d2419af8a9c00b59623f604452b828d17

Yeah, I get your cockpit feeling right now. Trust me, we've all been there!Yeah, I get your cockpit feeling right now. Trust me, we've all been there!

https://preview.redd.it/au0xl252kr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=b190864a2397b0cd17a72ac99b79f30b6a60e51f

Since there is too many to comfortably list here in this post, please check the screenshot above for what you should change.

The most important one is **# Msg to Load**.

What the setting does is loading old chat history to show to you in the inteface by default. The old chat history will be used regardless of how much you set it here.

The default is 100, which is far too many and slows down many slower devices.  
10 to 20 messages is reasonable.

# Connecting to an API provider

First, let's head to the plug icon. This is where we can change connection settings to LLMs.

By default, SillyTavern connects to the AI Horde:

https://preview.redd.it/sm2rw9t3kr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=368cb64470a4e5b8ccd4f70363af2d7bffaebbab

The hoard is a free service of people providing their computers to run models on. I don't recommend using it as it's painfully slow. Instead, use your local model (I'll explain how to set this up later in a separate guide!) or from another provider, such as [https://chat.deepseek.com](https://chat.deepseek.com) . Keep in mind most providers cost money to use.

In order to use such a provider, we need to use Chat Completions.

https://preview.redd.it/svl9rl05kr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=9599549be3497a6f96b54f707ca2e8c6536a9c0f

The Custom Endpoint should either be set to the service provider (as listed in their documentation), or point towards your local LLM (which I'll explain in a separate guide!).

The Custom API key is important; this is how the service provider knows it's you.

Once you've set up both those, click the connect button below.

https://preview.redd.it/p7guau36kr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=e8807a7c242fb28742884d123a5c5712c19dc5cf

Now it'll start showing available models.

Tick the box **Auto-Connect to Last Server** so you don't have to do this every time you start sillytavern.

# Changing output length

There is a small problem: the default settings for sillytavern are extremely outdated, because it was made for super old LLMs!

Let's change that.

Click on the sliders icon all the way to the left on the top bar. This menu will show:

https://preview.redd.it/jmcfmr77kr3i1.jpeg?width=1920&format=pjpg&auto=webp&s=9bad4605cc4cba584e166786da986a937f21148c

The two we care about are:

* Context Size: The total size of the message history (in tokens!)
* Max Response Length: How long a message can be (in tokens!)

Change them to this for now:

* Context Size: 32768
* Max Response Length: 8192

While modern LLMs can use much larger settings, there is a small thing you should know: The longer the context size, the dumber the model gets!

The problem, like with humans reading long documents, is that LLMs start to lose focus, forget things and have trouble remembering the more they read.

In order to keep it simple, I recommend these values. If you want to experiment later, go ahead! The provider usually lists in their documentation the maximum supported length (try to stay well below it, take \~50% as maximum).

# That's it for now!

Next up: local LLM models

---

## Comments (2 fetched)

---

**u/MeaningEast5011** · 1 points · Nov 30, 2026

i have encounter a  problem regarding it installation it tell me error cannot find module is-fullwidth-code-point and it require stack string-width/index. js   cliui and yargs have i done something wrong?..

---

> **u/Kahvana** · 1 points

> If I understand your issue correctly, you didn't install nodejs correctly! (forgot to install NPM).
> 
> Go back to the prerequisite tutorial and install nodejs again. Make sure you have the correct settings applied!
> 
> If the issue persists, restart your PC and try launching sillytavern again.

> > **u/MeaningEast5011** · 1 points

> > I have review again the prequisite follow the guide to the letter in installing  the prerequisite nodjs  but the error still persist if it is okay   can i sent you an image of the  cmd perhaps  a full image can assist better on the situation  cause again i reinstall nodes and the git too.. 

> > > **u/MeaningEast5011** · 1 points

> > > im replying here to inform that it got fix after reviewing i just needed  to redownload sillytarven.  sorry for the inconvenience i have cause

**u/Linkpharm2** · 1 points · Nov 25, 2026

You could just run 

    git clone https://github.com/sillytavern/SillyTavern
    
    no need for notepad or saving the cmd file.

---

> **u/Kahvana** · 1 points

> I could, but: I'm assuming most sillytavern users have never touched a terminal in their lives (could be wrong tho!).
> 
> I would also have to explain to them how to use the terminal, and how they can navigate to the right folder, and handle exception cases such as spaces in user profiles.
> 
> In the end it was quicker to teach them how to do it from notepad, with the added bonus of them using tools they already know (notepad, copy-pasting files to the right place). 
> 
> And yes, if it were up to me I would just launch powershell, but I've also been a programmer for 15 years, so... not the average user experience.

> > **u/Linkpharm2** · 1 points

> > I would recommend clicking the address bar in file explorer in the preferred directory. Or just choosing their directory for them.

> > > **u/Kahvana** · 1 points

> > > That would still involve having them to use a terminal, and thus an additional new tool which increased learning difficulty, something I'd rather avoid.
> > > 
> > > As my "normie" friends described it to me once: "As soon as I need that hacker window for anything, I'll be calling you and not do it alone!"
