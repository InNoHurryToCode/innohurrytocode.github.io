# Beginner Guide: Installing SillyTavern - 2. Prerequisites

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 51 upvotes · **Date:** November 25, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1y56y9w/beginner_guide_installing_sillytavern_2/

---

Hey everyone,

Before we can install SillyTavern, we need a few tools.

# Installing NodeJS

This is used by SillyTavern to run.

First, head to https://nodejs.org/en/download. You'll be greeted with this page:

https://preview.redd.it/hffx8ipa9r3i1.jpeg?width=1920&format=pjpg&auto=webp&s=8c7dc507ee75dc46ca6475664653b77e0b05a7b5

Download the **Windows Installer (.msi)**.

Once downloaded, open it.

When you get to the selection menu, use the following configuration:

https://preview.redd.it/fdo9d09b9r3i1.jpeg?width=495&format=pjpg&auto=webp&s=681c25cae517a2a995146a6bf1e5dafed8b48433

On the next page, do NOT tick the box. Just continue.

https://preview.redd.it/1npvzeqb9r3i1.jpeg?width=495&format=pjpg&auto=webp&s=e9903e389e560131f06526787d8bc463ccd69afe

  
...and et voilla! Nodejs is installed!

# Installing git

This is used by sillytavern to update to newer versions. It's a pain in the bum to install, but worth the effort to go through. You'll thank yourself later!

First, head to [https://git-scm.com/install/windows](https://git-scm.com/install/windows)

https://preview.redd.it/6id1hsp3ar3i1.jpeg?width=1920&format=pjpg&auto=webp&s=d7f12bc4b2b5e93565e6f1e0e253db9bcf2b3e44

You want to download **Git for Windows/x64 Setup**.

Once downloaded, run the installer.

https://preview.redd.it/95x0ubvaar3i1.jpeg?width=598&format=pjpg&auto=webp&s=ad55577f80f04be622b3376e132c3b2962bd60a5



This list a whole load of components to install that you do not need. The only one to keep is the .git association.

https://preview.redd.it/ebhnj41gar3i1.jpeg?width=598&format=pjpg&auto=webp&s=bc1eb300eaba39eaac4d5acd99bf36df79eae606

By default it shows "Vim", which is an archaic editor not suited for normal people. Make sure to select "Notepad" or "Visual Studio Code" (if you have it installed) instead.

https://preview.redd.it/b2aw5vbmar3i1.jpeg?width=598&format=pjpg&auto=webp&s=a7a30c94f0ee40270bc2bcd128f06a176076fff6

Doesn't matter which one is selected for branch name, simply click "Next".

https://preview.redd.it/oo6i5p9qar3i1.jpeg?width=598&format=pjpg&auto=webp&s=e1942a43a62fe90b2ef2314a202f5ca020f84a7d

Make sure the middle option (**also from 3rd-party software**) is selected for PATH.

https://preview.redd.it/4cs8bh5var3i1.jpeg?width=598&format=pjpg&auto=webp&s=1e1a9be097ca90beafba9f329693be4e5d43802c

For HTTPS, we want it to go through Windows's own systems, so select "**Windows Secure Channel library**".

https://preview.redd.it/7xszqnn6br3i1.jpeg?width=598&format=pjpg&auto=webp&s=6796cbace8cdaab85e6bf08de9eddcf5f6029f18

Keeping the default is fine for line endings. Next!

https://preview.redd.it/efcg0z79br3i1.jpeg?width=598&format=pjpg&auto=webp&s=acc38ab562fe3552b3990ffac293880fa1cb9855

  
**IMPORTANT!** Make sure **Use Windows\` default console window** is **SELECTED**!!!

Afterwards, next.

https://preview.redd.it/44ot0o4fbr3i1.jpeg?width=598&format=pjpg&auto=webp&s=f06372dbbb8abf8b27da70118147a7898445e0ed

The default for git pull is fine here. Next!

https://preview.redd.it/dusin2qhbr3i1.jpeg?width=598&format=pjpg&auto=webp&s=0d4825c01e572ec4c7248d9f3f3cb216157ba5f1

The git credential manager is only important if you plan on publishing presets to github, or contribute to external projects. In most cases, selecting "None" is fine.

https://preview.redd.it/iou48tambr3i1.jpeg?width=598&format=pjpg&auto=webp&s=dafe202d844b0f86877f461edc9594b53aa859ae

The defaults are fine here. Ready to install!

# That's it for now!

Next up: Installing SillyTavern itself.

---

## Comments (3 fetched)

---

**u/CalmAnal** · 5 points · Nov 25, 2026

> By default it shows "Vim", which is an archaic editor not suited for normal people.

Found the windows user.

>!I use nano lol!<

---

> **u/Kahvana** · 3 points

> Ha! No, I use Ubuntu 26.04.1 LTS myself at home. Micro is also quite nice! But personally I prefer VSCode more.

> > **u/CalmAnal** · 3 points

> > I was just joking. ;) I had to use vi for out of band console access to edit stuff back in the day. I just don't like it and always used nano personally lol

**u/troutdog99** · 2 points · Nov 25, 2026

Well, this is one way. I run mine in a [docker] container on my headless raspberry pi. Install took minutes. I use openrouter for AI. 

---

> **u/Kahvana** · 2 points

> I'm assuming that most users are not knowledgable enough to run docker, nor to check if virtualization is enabled, and how to enable it on their motherboard if they don't have it. Same for installing and updating WSL (since most users here will be using Windows).
> 
> Installers is what most users know, so it's the easiest to walk them through it. Or at least, that's my line of reasoning, but I could be wrong!
> 
> However, I do agree, docker is much nicer if you know how to use it!

> > **u/troutdog99** · 2 points

> > Oh. I didn't realize you were doing a series. NVM.

**u/IndependentMorning78** · 2 points · Dec 8, 2026

Idk if this is new but what do we put for this?

https://preview.redd.it/dm8ed4f9x76i1.png?width=595&format=png&auto=webp&s=085efda32063b6d0f82fc6ef811ebcdc1d1b0d44



---

> **u/Kahvana** · 1 points

> That is new! Use internal there

> > **u/IndependentMorning78** · 1 points

> > Thanks!
