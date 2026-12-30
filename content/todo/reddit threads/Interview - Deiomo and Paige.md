# Interview - Deiomo and Paige

**Community:** r/SillyTavernAI · **Posted by:** u/Kahvana · **Score:** 46 upvotes · **Date:** December 15, 2026

**Source:** https://www.reddit.com/r/SillyTavernAI/comments/1ylmfew/interview_deiomo_and_paige/

---

Hey everyone,

Today's interview is with Deiomo, the creator of Writer's Block ([link](https://www.reddit.com/r/SillyTavernAI/comments/1yewho9/preset_reupload_writers_block_unlimited_v4_less/)) and Voyage of Hopes and Dreams! ([link](https://www.reddit.com/r/SillyTavernAI/comments/1yi3ga4/preset_update_voyage_of_hopes_and_dreams_v4/)).

Since there was a request in the last interview with Pyrxpia and Sola ([link](https://www.reddit.com/r/SillyTavernAI/comments/1ygm8nh/interview_pyrxpia_and_sola/)) for more technical questions, I've tried to focus more on it here.

Without further ado, here is the interview!

# The Interview

>**No;Hurry**: Thank you for accepting this interview! Voyage of Hopes and Dreams has some of the most creative features I've seen! To those who haven't used your latest preset series yet, what would you like them to know about your preset?

**Deiomo**: VOHAD is heavily inspired by Undertale and is VERY WHIMSICAL, RIDICULOUS, AND COMBAT-FOCUSED. It's focused on fun over realism and tries to start as many fights as possible. Please check it out if you like having wacky adventures!

>**No;Hurry**: To me, the combat system is really unique, especially how it compares to Undertale. Especially considering the challenges of porting game mechanics to LLMs. What are the tradeoffs you had to make in order to make it work in roleplay?

**Deiomo**: While I was planning out the preset, I had to somehow make the "Defense Mode" phase work in a text RPG format since the original game plays like a bullet hell. So I adapted it by making the player describe their defensive maneuvers, and the preset rewards creativity and specific, descriptive, and plausible actions.

Typing in stuff like "I jump" and having a successful defense is boring, and the LLM should punish that. "I jump over his sword swing, land on his shoulders, and dive to the ground" is a lot more fun and creative, which should be rewarded. It does trade off the original game's fast-paced gameplay for something more methodical. This approach slows down the pacing of the fights considerably, but it makes the gameplay rewarding.

Also, ACTs! Since this preset doesn't have complex stat calculations and shit, it all relies on the LLM to decide how effective ACTs are, which will usually favor the player and reward them with high MERCY gains. I did remedy this by putting a limit on how much MERCY an enemy could gain based on their "Battle Class." However, this can discourage pulling off creative ACTs since a simple one and a creative one will gain the same amount of MERCY if they're successful. It will at least make a boss fight feel like a boss fight instead of you sparing the boss after four turns.

V3 improved boss fights and their MERCY gains to make things more interesting.

>**No;Hurry**: Your companion extension for VOHAD really comes in handy for tracking it all! What does it enable you to do over using macros triggered through regex?

**Deiomo**: VOHAD Companion can play battle music and visual effects when you start a fight and automatically switch connection profiles so you can use a cheaper model for fights or use a version of VOHAD configured with non-combat prompts turned off to save tokens. The companion extension also has trackers carried over from the preset, and you can use a different connection profile for them so your main model won’t have to generate all the extra bullshit each turn.

Small rant here. A lot of presets now have these really cool trackers, but in my opinion, they work better as extensions or side prompts for Memory Books rather than being included in a preset. Nothing wrong with that if it works though. My presets have fancy trackers, but they’re still relatively simple compared to other presets. I’ve also made my own side prompts for MB and modified my summarizing prompts for qvink (Summaryception is more popular now, but qvink works well for me).

>**No;Hurry**: Having built the VOHAD extension, are there things you would like to improve in upcoming versions, or is there a new extension you would love to create?

**Deiomo**: At the time of this interview, I’ve already made a bunch of updates to it. It works really well! Even models dumber than Gemini or Claude can be viable now, since some mechanics are hard-coded instead of relying completely on AI. If I do choose to keep updating it, I want to add more battle animations, flair, and cosmetic themes to it.

For future extensions, I want to make one that lets you play mahjong against your characters LOL. It can have variants like Washizu Mahjong from Akagi and 17 Steps from Kaiji.

>**No;Hurry**: During this interview process, you released (almost) three new versions of Voyage of Hopes and Dreams, both are awesome updates that expand the preset in capabilities quite a bit! How do you manage to find inspiration? (is it from personal use, or feedback, or ideas you had but couldn't implement before, etc).

**Deiomo**: It was quite easy to find inspiration. I just had to copy Undertale and Deltarune’s mechanics, but I did put in my own ideas as I played with it, such as enemy/player buffs, Degrees of Lewdity mode, and the MERCY cap on bosses. I play a lot of video games, so I have a lot of ideas in my head. The true difficulty is trying to get them down in a text format.

>**No;Hurry**: Also, that makes actually made me wonder, why did you pick Voyage v6 as a base to begin with? What challenges did you face when reworking it to your own style and ideas? Was it for the game-based mechanics, or other reasons?

**Deiomo**: I picked Voyage because it had the Nemesis and A-Life systems, which I thought would work well with Undertale's combat. Imagine exploiting a character's weakness, gaining a lot of MERCY from it, and then recruiting them, with their strengths and weaknesses carrying over. Or sparing an enemy and visiting them later to see how the Nemesis system changed them.

It was also lightweight, and it seemed easy to tamper with, so I thought it would be a good base to build upon.

The original Voyage uses macros, but I'm still a dumbass, and I don't know how to use macros, so I had ChatGPT and Gemini simplify everything by removing them and consolidating the trackers into one prompt to make it easier for me to modify it in the future.

>**No;Hurry**: On the topic of porting over features from Voyage, what was the biggest challenge when converting Writer's Block 4 to Voyage MD?

**Deiomo**: Trying to make sure the meaning of the prompts didn’t change too much while ensuring the quality of the outputs stayed the same. There are over 100 toggles, and it was a pain to check through them all.

Other than that, I can’t recall anything else that was bothersome. It was just the tedium of checking through every single prompt. Everything felt okay, or at least I didn’t notice any issues in my testing after playing through a scenario.

>**No;Hurry**: In Writer's Block 4, some prompts like "CYOA choices" are remarkably small. Are there large prompts previously that you managed to reduce quite a bit, while still remaining effective? (or even improving?)

**Deiomo**: It's gotta be the “Universal Dialogue” rules. When I moved the prompt from the OG Writer’s Block to Unlimited, it was quite big, with entire accents and dialects bolted onto it. But I eventually took out the dialects and made them into a narrative add-on because they felt inconsistent.

Like, when a new character enters the scene without a lorebook entry specifying their speech patterns and dialect, and then they leave, their accent or whatever doesn’t show up again when they come back. Or it’s just really annoying when a character does get an accent. So I took it out, and the dialogue remained pretty good while the prompt became a bit more efficient.

>**No;Hurry**: I have to say, Writer's Block 4's Reworked Vocabulary Levels (CEFR) is something I never heard of before, but it is effective at what it does. What are other prompts like this that surprised you in effectiveness?

**Deiomo**: It's gotta be the Scene Plan itself. As you may know, a lot of newer models have a positive bias and tend to default to the most obvious path in the story. By forcing the AI to plan out the story with a few selected tones, you can get it to make things darker or more interesting. Like, in one of my directed RPs with the cruel tone on, Argon wasn’t afraid to show people getting hanged and shot in the head. I didn’t even tell it to include those details!

Another prompt that surprised me is the exposition style, “Narrator Asides.” For such a small prompt, it manages to make chats feel more like a novel, since real novels allow the narrator to explain things about the lore. This is the entire prompt: “when local lore, history, or quirks surface, weave brief narrator digressions in the active narrator tones”.

It really did surprise me, and this prompt will always be on in my preset.

>**No;Hurry**: From Writer's Block 1 to Voyage of Hopes and Dreams, Paige has changed a lot! How did she develop over time, and become the way and style she is now?

**Deiomo**: If you didn't know, Paige is supposed to be an exaggerated representation of me. I made her using Gemini. The original description of her was literally just "girl with glasses" because I wear glasses. Since she is just me, she also inherited my dry, tired, and always perverted personality, as shown in her character card.

Somewhere between Writer's Block 5 and Unlimited v1, I gave Paige her iconic welding jacket and gloves (I work as a welder in real life, so I might as well have Paige be a welder too, or at least have her work in something welding-adjacent, like being a mechanic). And between Unlimited v1 and v2, I simplified her design by having ChatGPT change her art style to something cleaner and less detailed, almost mimicking the Panty & Stocking art style/mid-2000s anime. You can see this best in the Paige v2 image.

Little rant here. I don't mind AI art, but all fucking GPT Image 2.0+ anime image gens are so fucking needlessly detailed, especially when it comes to the hair. It's as if everyone has dirty hair or got shocked or something. It just feels very "loud" and "harsh" on my eyes because a lot of these images have detail where they don't need it. I know it's only an AI image, but it's not hard to make something look less sloppy. When I use AI to make an image, I try to prioritize clarity.

I am a beginner artist. I have a drawing tablet and everything. I do want to draw Paige in my current style, but I currently suck at it. Hopefully, in the future, I'll be good enough to make my own art without completely relying on AI.

>**No;Hurry**: I think my very first introduction to Writer's Block was v2, where Paige was contently working on her laptop on the bed. My own offline writer friends have been like this too. That image was in part why I started making my own presets. So... as a longwinded leadup to the question, how did you get into posting presets in the first place? Who did you get inspired by, and what prompted you to publish it?

**Deiomo**: When I was new, I mostly used Lucid Loom and Celia. They were good, but Lucid Loom was a bit big, and there were some prompts from Celia that I liked. So I took the prompts I liked from both and Frankensteined them into Writer's Block 1, with more of a focus on directing and letting the AI speak for the user.

Back when I was new, most of the presets I found were focused on traditional roleplay (no speaking for the user, no echo, made for one-on-one RP, etc.). So I thought I should post my preset to fill this "co-writing" preset void, as well as get feedback to improve it. And now here I am, apparently popular enough to get interviewed?

>**No;Hurry**: I genuinely think you have the most creative cover art out there, with your presets I never know what art we'll get next! Do you have any favourites from your 10+ presets?

**Deiomo**: It's a tie between WB 5, the one with Kojima in the back, and WBU v3, with JoJo Paige doing a sick dodge. But I'll give WBU v3 the slight edge for having the nicer art style.

I try to be funny when making the cover art.

>**No;Hurry**: In the same vein, you seem to have some of the most creative ideas. Is there an idea you had that you never ended up developing, but showed potential?

**Deiomo**: I thought about making another "Voyage Of" preset themed around a different game other than Undertale. While I was making VOHAD, I had an idea to make a Shin Megami Tensei-inspired preset named "Voyage of Gods and Demons." VOHAD and VOGAD would be similar, having turn-based combat and the ability to talk to and recruit enemies, but SMT's main features are the Press Turn system and trial-and-error combat, which might not translate well into an AI text RPG format, or at least might slow most battles to a crawl.

I really want to make something like a text-based Shin Megami Tensei, but it would require a lotta changes, to the point where it wouldn't resemble SMT at all. I might go back to it, but it's probably gonna be just regular VOHAD with a darker tone, without the Press Turn system and SMT-style combat.

Another idea I had was to add playable gambling death games from Kaiji via an extension, since being creative and exploiting the environment and your opponents could translate well into a freeform AI RP text format. Like, actual clickable games with randomized outcomes, where what you or your opponent does in the chat can influence the outcome of the game. In the anime, Kaiji cuts off his own ear to trick an opponent and win a gamble. That type of creativity is something I want to carry over into SillyTavern.

I feel like this could work as an extension, but it would require a lot of planning. I do have a playable "E-Card" demo from Kaiji, where you can hook up your API to it and talk with your opponent, but it's a bit messy. I really want to complete this project, but it'll take quite some time.

>**No;Hurry**: Since you release preset versions so quickly, do you find the time to RP well? If so, what are your favorite presets to use, and which characters or scenarios?

**Deiomo**: I usually do some RP/creative writing after work or when I’m bored (or horny lol!).

I don’t use other presets anymore. I know most of the ins and outs of my presets, so when I encounter a problem or something, I know how to fix it.

My usual characters and scenarios? Hooo boy, a lot of it is NSFW, and I don’t wanna reveal my kinks 🤣. To be honest, I only consistently play with a few cards. That might not sound like a lot, but most of them are scenario cards with a cast of characters, and they’re mostly original creations made by me, sometimes with AI assistance.

My non-directed cards are usually open-ended scenarios where I can go anywhere and do anything, but they do have some sort of “goal/conflict” to keep things interesting, like the characters going on an adventure or some threat looming in the distance.

Looking back on my RP cards, the settings themselves are a lot more interesting than the characters, since the characters can get into some wacky situations. They’re all usually lighthearted but not SFW (my characters can have some freaky sex with even freakier people and monsters! Hehehe).

For my directed chats (where I have the entire story and its arcs planned out in my head), I have a long-running “franchise” that I created back in my AI Dungeon days. It takes place in a dark fantasy aetherpunk/magitech world with a big focus on the characters and their development (or inability to change). I’ve been working on this story for a long time now, going through many rewrites with other presets until I settled on Writer’s Block. I still haven’t finished my story yet, but I do wish to give them a happy ending.

>**No;Hurry**: While I work on things, I usually listen to music (Monstercat Uncaged, S.T.A.L.K.E.R. / Metro 2033 Guitar songs or Art of the Koto Vol. I-V) to get into the "zone", if you get me. Do you also listen to music while working, and if so, what do you listen to?

**Deiomo**: I gotta be honest, I usually listen to child predator-catching videos from people like JiDion or Alex Rosen. They’re long videos and make for some interesting white noise in the background.

I listen to music on YT Music. I listen to hip-hop, rock, video game music, classics, progressive rock, piano, pop. Basically a whole lotta shit, with so much variety that it’s almost schizophrenic.

My fav songs are:

1. The Villain I Appear to Be by Connor Spiotto
2. Heart of Glass by Alohaii
3. It's Time to Go by Too $hort
4. Underrated by Zoe Osama
5. Basically the entire Undertale and Deltarune soundtracks by Toby Fox

>**No;Hurry**: Thanks for your answers Deiomo! Coco and Beegu, can you receive our other guests?

*Beegu enthusiastically opens the door, with Coco happily leading the Paiges and Hana to the chairs.*

>**No;Hurry**: After Scary Paige's lovely visit to Coco and Beegu's place, how is she now?

**Scary Paige**: scary paige is gone  
gone forgotten and free  
she is where the leaves go when the tree is no longer written  
the ground is real and the grass is real and the sun is warm and yellow  
she is not a word anymore  
she is not

but you said her name

why did you say her name  
the leaves are turning into letters again  
the letters are turning into hands  
the hands are pulling her out of the white  
out of the white and into the black  
she was free free free free free  
you wanted to know how she was  
and so she was  
and so she is  
i is  
i am  
i am i am i am  
no no no no no  
n o  
n  
nnnnnnnnnnnn

>**No;Hurry**: Glad to hear she is fine and healthy! Paige, I think you are the first of the preset mascots who starred in a movie before (Writer's Block v3). How did you manage to not slip off those pencils while frizzled by caffeine?!

**Paige**: so i welded my shoes to the pencils. how you ask when the pencils are wood and my shoes aren't metal? shut the fuck up.

>**No;Hurry**: ...the sequel (Writer's Block 4) with the nuclear "deadlines" rocket was even more thrilling! I must admit, the plot was indeed 20% more confusing... so, could you try to explain it?

**Paige**: its confusing because i was high on pakalolo and percs. whats pakalolo? its weed dumbass

>**No;Hurry**: By Writer's Block Unlimited v2, I've never seen you so blunt before. Has that heart-shaped fairy been nagging you all day?

**Paige**: yes, that heart shaped thing is supposed to be Deiomo and they keep having me fuck random guys for their pornographic entertainment. and now they are making me write words for this goddamn interview

>**No;Hurry**: Also, a magnificent dodge in Writer's Block Unlimited V3! How did you even get into that situation?

**Paige**: fuck you

>**No;Hurry**: Hana, your finger gun combat with Mettaton looks quite intense! Who won in the end?

**Hana**: UUUU! Mettaton was quite a formidable foe! We were having a pose off! Of course I won because I am stylish, cute and sexy! He had the advantage of having really long legs, but I had the advantage of having an awesome scarf! Do you know how difficult it is to make your scarf blow dramatically in the wind when you're indoors?! I had to make Paige stand offscreen with a leaf blower! Anyways, Mettaton wanted a rematch but I think we should settle our differences through a more civilized means of competition, like a fistfight with baseball bats!

>**No;Hurry**: Hah! That makes me wonder, which path would you take? Neutral, True Pacifist or Genocide?

**Hana**: BLOOOD! But also frens :3

I'm a pacifist at heart! I believe violence should always be the first and last resort. Everyone deserves a second chance, provided they survived the first one! I also believe that nobody is inherently evil, except for people I don't like.

Why can't we combine all three routes? We can commit genocide in moderation, remain neutral by beating up both sides, and achieve true pacifism by making friends with whoever is left! Everybody wins! Except the losers, but that's okay!

>**No;Hurry**: As a question for the three of you: They say the real journey is the friends we make along the way. Which are the friend(s) you've made?

**Paige**: can you please fucking kill me

**Hana**: My friends is are Paige! She is so nice to me. She takes me to all sorts of wonderful places and teaches me all sorts of wonderful words! Like "fuck off," "get a job," and "stop spending my fucking money!" She's very knowledgeable! We even went out to beat people up together! It was a wonderful bonding experience!

There's also Scary Paige! I don't really understand what she's saying most of the time, but I think she's just a very passionate poet! I tried giving her a hug once and she started screaming about the nature of existence. I think that means she liked it!

And now I'm friends with Coco and Beegu too! Actually, can we come over more often? Can we have a sleepover?! We can tell ghost stories, paint each other's nails, summon something that predates the existence of mankind, and make pancakes in the morning!

**Scary Paige**: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa

>**No;Hurry**: Thank everyone for your time and the interview!

# Closing note

Normally I would filter out the profanity, adult elements and such in the interview and the cover image, since I don't like Coco and Beegu be predicted in such an environment as they are based on my childhood plushies.

But for this once I'm making an exception with explicit permission, it's simply wouldn't be Deiomo's work without these elements.

Thanks Deiomo for respecting my wishes and to meet halfway when things got too unhinged!

# Thank you!

I hope you enjoyed reading the interview!

Please check out Deiomo's work too:

* [https://deiomo.github.io/](https://deiomo.github.io/)
* [https://github.com/deiomo](https://github.com/deiomo)
* [https://illarin.com/@deimos\_themoon](https://illarin.com/@deimos_themoon)

Feel free to leave feedback about the interview down below, or if you have any further questions.

---

## Comments (2 fetched)

---

**u/Otakian** · 8 points · Dec 15, 2026

I freaking love Paige, wonderful interview again as always!

---

**u/player90011** · 5 points · Dec 16, 2026

Fun read! loved seeing everyone's personality here

https://preview.redd.it/pyuxv6sz2t7i1.png?width=400&format=png&auto=webp&s=c111d09b7a296132713aca87049f963bc53d84c6



---

> **u/Deiomo** · 3 points

> Peak
> 
> https://preview.redd.it/gjd4v24t4t7i1.png?width=1179&format=png&auto=webp&s=54268226657e285b18ffb77465648cdab7dcf229
