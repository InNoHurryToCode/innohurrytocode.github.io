# NVFP4 on llama.cpp?

**Community:** r/LocalLLaMA · **Posted by:** u/Kahvana · **Score:** 21 upvotes · **Date:** June 7, 2026

**Source:** https://www.reddit.com/r/LocalLLaMA/comments/1tzjahj/nvfp4_on_llamacpp/

---

Hey everyone,

Even through I check the subreddit daily, some things are a bit hard to grasp for me due to the speed at progress is made (really impressive!). I tried doing research using deepseek v4 but it left me even more puzzled.

Recently I saw NVFP4 support being merged into llama.cpp. Since I have dual RTX 5060 Ti's, I would love to make use of it but I didn't fully grasp how.

I also saw someone releasing NVFP4 quants of Gemma4 QAT, seen here:  
[https://huggingface.co/melcheikh/gemma-4-31B-it-qat-NVFP4-Blackwell](https://huggingface.co/melcheikh/gemma-4-31B-it-qat-NVFP4-Blackwell)  
[https://huggingface.co/melcheikh/gemma-4-31B-it-qat-assistant-NVFP4-Blackwell](https://huggingface.co/melcheikh/gemma-4-31B-it-qat-assistant-NVFP4-Blackwell)

Which seemed interesting to use, but they have no GGUFs available.

Judging from my reddit search results ( [https://www.reddit.com/r/LocalLLaMA/comments/1systb1/llamacpp\_nvfp4\_native\_support\_on\_blackwell\_from/](https://www.reddit.com/r/LocalLLaMA/comments/1systb1/llamacpp_nvfp4_native_support_on_blackwell_from/) ), I think I need to produce the GGUF file myself.

I guess my questions are:

* When converting NVFP4 safetensors to GGUF, is it the same process as with other quant types (like I did here [https://huggingface.co/nohurry/gemma-4-26B-A4B-it-heretic-GUFF/blob/main/REPRODUCE.md](https://huggingface.co/nohurry/gemma-4-26B-A4B-it-heretic-GUFF/blob/main/REPRODUCE.md), or are there specific layers I should pay attention to when quantizing NVFP4 safetensors?
* When converting NVFP4 safetensors to GGUF, should I generate and apply an imatrix dataset too?
* Any NVFP4 safetensors / NVFP4 GGUF providers you can recommend?

Sorry if my questions are a bit unclear, English isn't my native language.  
Please correct me if I make mistakes!  
And thank you for reading, your advice would be really appreciated.

---

## Comments (5 fetched)

---

**u/Kahvana** · 10 points · Jun 7, 2026

UPDATE: I managed to covert the model!

For how to do it:

You'll need the llama.cpp git repo cloned.

>install packages

    uv sync
    uv pip install --upgrade git+https://github.com/huggingface/transformers.git
    uv pip install --upgrade torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu130

>convert model to nvfp4

    python convert_hf_to_gguf.py ../gemma-4-31B-it-qat-NVFP4-Blackwell --outfile ../gemma-4-31B-it-qat-NVFP4-Blackwell-GGUF/gemma-4-31B-it-qat-nvfp4.gguf

>create mmproj

    python convert_hf_to_gguf.py ../gemma-4-31B-it-qat-NVFP4-Blackwell --mmproj --outtype bf16 --outfile ../gemma-4-31B-it-qat-NVFP4-Blackwell-GGUF/gemma-4-31B-it-qat-nvfp4-mmproj-bf16.gguf

I benchmarked the converted NVFP4 model linked above without the assistant drafter. The QAT model is google's qat gguf.

    NVFP4 PP
    
    **Tokens** | **Total sec.** | **T/S**
    ---------- | -------------- | -------
    31273      | 23s            | 1356.05
    31273      | 22s            | 1365.05
    31273      | 22s            | 1368.26
    
    NVFP4 TG
    
    **Tokens** | **Total sec.** | **T/S**
    ---------- | -------------- | -------
    422        | 20s            | 20.63
    353        | 17s            | 20.68
    421        | 20s            | 20.64
    
    QAT PP
    
    **Tokens** | **Total sec.** | **T/S**
    ---------- | -------------- | -------
    31273      | 26s            | 1181.49
    31273      | 26s            | 1187.00
    31273      | 26s            | 1183.16
    
    QAT TG
    
    **Tokens** | **Total sec.** | **T/S**
    ---------- | -------------- | -------
    440        | 19s            | 22.70
    420        | 18s            | 22.69
    400        | 17s            | 22.69

The following settings were used:

    .\bin\llama-b9536-bin-win-cuda-13.3-x64\llama-server ^
    --host 127.0.0.1 ^
    --port 5001 ^
    --webui-mcp-proxy ^
    --offline ^
    --jinja ^
    --no-mmap ^
    --no-direct-io ^
    --mmproj-offload ^
    --kv-unified ^
    --cache-ram 0 ^
    --ctx-checkpoints 1 ^
    --prio 2 ^
    --parallel 1 ^
    --models-max 1 ^
    --models-preset ./configs/llama-models.ini
    pause
    
    [*]
    device = cuda0,cuda1
    split-mode = tensor
    tensor-split = 16,16
    threads = 6
    batch-size = 8192
    ubatch-size = 2048
    flash-attn = on
    cache-type-k = bf16
    cache-type-v = bf16
    fit = off
    fit-ctx = 32768
    ctx-size = 32768
    predict = 4096
    temp = 1.0
    top-k = 64
    top-p = 0.95
    min-p = 0.0
    
    [gemma4-31b-nvfp4]
    model = ./models/gemma4-qat/gemma-4-31B-it-qat-nvfp4.gguf
    mmproj = ./models/gemma4-qat/gemma-4-31B-it-qat-nvfp4-mmproj-bf16.gguf
    
    [gemma4-31b-qat]
    model = ./models/gemma4-qat/gemma-4-31B_q4_0-it.gguf
    mmproj = ./models/gemma4-qat/gemma-4-31B-it-mmproj.gguf

My hardware is dual 5060 ti 16GB in x8x8 mode, model fully fitting in VRAM.  
OS is Windows 11 IoT Enterprise LTSC 24H2.

---

> **u/Kahvana** · 5 points

> As you can see, there is a \~200 t/s boost in processing at the cost of 2 t/s generation.
> 
> Worth noting (didn't fit in the post anymore):
> 
> QAT: 25,8 VRAM usage  
> NVFP4: 28,9 VRAM usage  
> For both, reasoning was off.
> 
> I didn't notice any immediate performance degradation between either.
> 
> So yeah, Google's QAT Q4\_0 quant seems overall to be better in this case.  
> Really hope llama.cpp will see more improvements for nvfp4 in the future, so at least tg is up-to-par.

> > **u/terorvlad** · 1 points

> > Wasn't nvfp4 supposed to be equal to a q5 Quant? I'm curious to see how it fares against QAT

> > > **u/Xp_12** · 4 points

> > > In theory, it should be hitting close to fp8. Assuming it was trained properly. However, we're getting nvfp4s that punch closer to q4 or below.
> > > 
> > > see: [https://www.reddit.com/r/LocalLLaMA/comments/1twz9ur/cyankiwi\_awq\_4bit\_2605\_update\_nvfp4\_fp8\_dynamic/](https://www.reddit.com/r/LocalLLaMA/comments/1twz9ur/cyankiwi_awq_4bit_2605_update_nvfp4_fp8_dynamic/)
> > > 
> > > \-and-
> > > 
> > > [https://www.reddit.com/r/LocalLLaMA/comments/1so5nrl/qwen36\_gguf\_benchmarks/](https://www.reddit.com/r/LocalLLaMA/comments/1so5nrl/qwen36_gguf_benchmarks/)
> > > 
> > > best to stick with gguf typical quants or int4 for now.

> > > **u/Dany0** · 1 points

> > > NVFP4 is like bpw 4.5 class with \~Q4.8 performance. It's better than int4 because of how the range it compresses into better represents the quasi-laplacian distribution of real weights
> > > 
> > >   
> > > It's actually kind of a complicated and fascinating topic...

**u/Flylink2** · 6 points · Jun 7, 2026

Sorry mate I don't have the answer but definitly interested to know more about it 

---

> **u/Kahvana** · 2 points

> Think I've found my answer for the conversion part, giving it a try!  
> [https://github.com/MerkyorLynn/llama.cpp/blob/8b618dc913b3a86e1f7ac9d8e8a9a06df2588088/docs/nvfp4.md](https://github.com/MerkyorLynn/llama.cpp/blob/8b618dc913b3a86e1f7ac9d8e8a9a06df2588088/docs/nvfp4.md)

**u/ggonavyy** · 4 points · Jun 8, 2026

It's a bit nuanced right now. I'm only talking about my understanding for source model = modelopt nvfp4 safetensors, and convert / quantize to gguf:

Assume you have a good ModelOpt NVFP4 safetensor quant (Nvidia's own tool to convert to NVFP4):

1. For nvfp4 safetensors, convert\_hf\_to\_gguf is best used to produce raw safetensor to gguf. It'll preserve the quantized NVFP4 weights and scale tensors from the original safetensors to gguf, so this step is actually lossless.

2. Then, use llama-quantize to convert the rest of the tensors that are in bf16 to Q quant for GGML. You can use --tensor-type to preserve NVFP4 tensors. But even then, it works best for Q8 really.

3. If you're dropping down from Q8, for let's say attention projection weights, gated delta net projection weights (ssm\_out.weight, attn\_qkv.weight), you SHOULD try to generate an imatrix using the original converted model, usually feedforward nets (ffn) in NVFP4, but rest in BF16 mostly. It's especially useful for lower-bit quants, but it still helps for Q6\_K. You can use CPU offload for imatrix. I tried to generate an imatrix on my single 5090 for Gemma4 31B qat BF16, and I only have 64GB ram 32GB vram, and it only took like less than an hour? So perfectly acceptable. This enables better accuracy when finding scales for Q6\_K and below. If you're new to this (I'm also new to this), just use an open source calibration text. I recommend Bartowski's [https://gist.github.com/bartowski1182/82ae9b520227f57d79ba04add13d0d0d](https://gist.github.com/bartowski1182/82ae9b520227f57d79ba04add13d0d0d) . If you've done enough research obviously you can craft your own calibration as well. 

4. Then you can use that imatrix to llama-quantize the nvfp4-bf16 gguf that's converted using the python script, to basically any quant you like. You can also use a keep list for tensors you wish to keep at higher precision, basically choose which layers / tensors to keep at which precision. This gives you precise control for literally each tensor.

Currently, llama.cpp's NVFP4 implementation is still an early one. Input\_scale (scale for activations. Think of hidden states) are NOT used right now, instead the current code searches dynamic activation subblock scales, not the stored ModelOpt input\_scale tensor. llama.cpp also lacks the proper method to calibrate and properly quantize a bf16 model to nvfp4 tensors (closest we have is actually this [https://github.com/michaelw9999/advanced-gguf-quantizer](https://github.com/michaelw9999/advanced-gguf-quantizer) ) In the "final" implementation, each nvfp4 tensor should have its own input scale for each activation before doing matmul or something for that step, and it would even further boost the prefill speed (as much as 10% \*depends on implementation\* ).

It's a bit nuance right now. NVFP4 worth it or not completely depends on you. For me it boosts prefill from 3500 ish to 5000+, so I'm not going back. But to look at PPL or KLD only? They "may" not even compare to similarly sized Q quants. 

---

**u/Bulky-Priority6824** · 2 points · Jun 7, 2026

Afaik as of this past week It's still not yet available native to llama.cpp but you can use gguf nvfp4 although It's a little slower when I tested it. About 30% slower (I only tried one nvfp4 file and wasn't interested in trying another as I decided to wait for further news.)


I have 3 5060ti and I tested in 2/3 config. I don't think nvfp4 is going to effect us too much if at all tho since we have low tier Blackwell but when it does land nvfp4 will probably see huge uplift on 5070ti and up

---

> **u/Iwaku_Real** · 2 points

> I thought the Blackwell support was merged already like 2 months ago? Or was that different

> **u/Kahvana** · 1 points

> Gave it a whirl, turns out I got better numbers. I posted my findings with my setup in the conversation!
> 
> Long story short is that I got +200 t/s PP, -2 t/s TG and +3,1 VRAM usage.
> 
> What's your setup like? Running sm tensor too? Do you have PCIE 5.0 x8 on all slots?

**u/fairydreaming** · 1 points · Jun 7, 2026

When I tested NVIDIA DeepSeek V3.2 NVFP4 I simply converted [it](https://huggingface.co/nvidia/DeepSeek-V3.2-NVFP4) with `--outtype auto`. The only problem I encountered was scale tensors (actually they are scalar values, but whatever) missing in the source model.safetensors.index.json, so I had to regenerate this first with a simple python script.

---
