Hey everyone,

It's been about a month ago since the last post ([link](https://www.reddit.com/r/SillyTavernAI/comments/1u06qml/chat_preset_prompt_opinions_and_discussion/)) of discussing prompt techniques. Seeing that prompt discussions are no longer as common as they used to be in 2025, I hope to revive the discussion by making a monthly post, and that other preset makers join in.

After the successful release of both [Voyage v2](https://www.reddit.com/r/SillyTavernAI/comments/1upgraz/gemma_4_preset_voyage_v2/) and[ Voyage v3](https://www.reddit.com/r/SillyTavernAI/comments/1uvp500/gemma_4_preset_voyage_v3/), reading a few new techniques and ideas, I hope to share them here to discuss what worked and what didn't.

Please correct me whenever I am wrong, and join in if you can!

Alright, let's dive right in.

**Interlinked casual chains using cause and effect**

This came from u/centipede's blogpost [here](https://likesumiink.substack.com/p/building-engines-and-making-hairballs). I highly recommend you give it a read, even if  it was a tough read as non-native speaker.

What it describes is essentially:

* Everything in the world has a reason to be there
* That reason is defined by cause-and-effect (what caused it, and how is it effecting the world?)
* Interlinked casual chains means that characters, objects, the world should be interlinked with other characters or objects

As an example: "A sailor who is afraid of the northern sea because his ship was taken by a monster, killing it's crew. He is the only survivor, wanting to give his mates a proper burial but afraid to face them."

For Voyage v3, I came up with a system prompt for the LLM to do this. In essence, it is asking the who/what/where/when/why question for both cause and effect. "Who caused it", "Who's effected by it", etc. You can find the full prompt [here](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v3.0.json#L164).

The end result worked really well. Characters really feel alive, become integrated into the world, comment on their environments and personal belongings more, etc.

**Unresolvable conflict and permanent passion**

Another one partial from u/centipede's blogpost.

Unlike LLMs from early 2025 that are trained for Question-Answer, LLMs today are extensively trained to solve problems. So when a character has a flaw or problem, it has to be solved, and quick.

In the blogpost a unresolvable conflict is introduced to keep characters flawed. And it worked! The only problem is on Gemma4, I noticed it leans too much into being flawed and thus turns gloomy by default. To counterbalance, I introduced a permanent passion to keep it even.

Turns out it's usually a silly thing, like a guard with a broken knee who REALLY likes to bake cakes and only has the job to sustain that hobby. Quite quirky, and quite fun to roleplay with. The way I set it up can be found here: [link](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v3.0.json#L178).

**Rolling mechanics**

One of the things that didn't work well for me was making the LLM roll for character and location creation, either through tool call or in chain-of-thought (CoT).

The problem with CoT rolling is that it will pick the safest option available. For tool-call based rolling, it consumed too many tokens without visibly increasing the quality.

For mechanics where users are required to roll explicitly (e.g. during combat), I don't see as much appetite in this community; my presets where this isn't a thing are upvoted more than with. The preference seems skewed more to creative writing than actual roleplay.

What did work was suggested in unfortunately a now deleted post; the idea is to roll for most things in order to make it unpredictable. While he rolls physically, I know koboldcpp has something like it.

I opted to do it a little bit different: At the end of User's prompt, a dice roll (`{{random}}`) is included. At the start of the Assistant's turn, the Assistant checks the outcome and writes based on that. It's never an outright fail or success; "Yes, and this...", "Yes, but this...", "No, but this...". That way the story always keeps moving forward and it gives the LLM the option to say no.

This worked remarkably well for Gemma4 which suffers from same-y swipes. By using random rolls, it is forced to respond differently. Implementation is [here](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v3.0.json#L206) and [here](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v3.0.json#L248).

**Chain-of-thought instructions and affirmations**

Reading the past months through this subreddit, a frequent complaint it the backtracking from chain-of-thought instructions in the larger presets ("Wait, did I include...?", "Stop, let's double check if...").

Modern LLMs are scared to death of making mistakes due to being heavily penalized for making mistakes during RLHF stage in training. This is great for programming where time taken by agents doesn't matter as much, but not for creative writing where it pulls you out of the moment.

I'm happy to say that my affirmation prompt ([link](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v3.0.json#L122)) is working well ([link](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1881r)) for Gemma4 and Kimi 2.5 (and maybe others!) to reduce the amount of looping and overthinking, and it has been successfully expanded upon ([link](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os1codk), [link](https://www.reddit.com/r/SillyTavernAI/comments/1u7llcj/comment/os2jmh7)).

Decoupling User from `{{user}}` and Assistant from `{{char}}`  and instead reframing it as controlling them has been especially helpful. You can see [here](https://huggingface.co/nohurry/sillytavern/blob/main/Presets/Voyage-Gemma4-v3.0.json#L32) how I did it with success.

Another thing that works well is writing in procedural tutorial style with markdown, like how you write plans for "Ask -> Plan -> Execute" vibecoding. A good example of this is Voyage v3's outcome checking mechanic shared earlier. By saying "Generate it this way, including:" instead of "The output should include:" you reframe a demand (gives stress and pressure to the model!) to a tutorial or plan format (associated with learning, structure) that they also train on.

**Preset length**

The models themselves are very capable for collaborative storywriting and they know a ton, but they simply don't know how to apply that knowledge. A system prompt's goal is to explain how to concisely, with emphasis on the least amount of words.

Think of it as tutorials how to do creative writing; who writes what and when? How do you write it, and how do you define a good story? I highly recommend you read Dungeon World through to get the idea, the standard rules document (Dungeon World SRD) is small, free and easy to read in bits or a single afternoon. It can be found [here](https://www.dwsrd.org/).

Since I work with "small" local models, I can't speak for Mimo v2.5 / GLM 5.2 / Claude Sonnet 5 / Gemini 3.5 / GPT 5.6, though I do occasionally use Voyage v3 with DeepSeek v4 Pro.

On Gemma4 31B I notice system prompt adherence decreasing after \~2500 tokens. DeepSeek has less issues with it, but does noticeably degrade the more instructions I throw at it.

Using any LLM output inside any of the prompts severely degrade the system prompt quality and substantially increases token usage due to filler words ("Real substance" doesn't mean anything). It's an art to be concise, but worth practicing. What you can do is let the LLM generate the broad concept, with you writing by hand the concise version of it.

I learned the hard way that sometimes it's worth to throw it all away and write from scratch, considering only "Does the model break if I don't include this?" to keep it as small as possible. For Voyage v3, this worked.

**That's it for now!**

I wish I could include more, but I'm approaching the limit of what I can write. Perhaps I too need to learn how to write more concise! I wished to include actual samples, but the post would become too big. Would it be preferrable if I made separate posts for each technique?

In any case, thank you for your time!

Please let me know what you tried for your presets or system prompts. What worked? What didn't? What do you want to try? What do you think of the above? Etc.


## Comments

<!-- REDDIT_COMMENTS -->
