---
slug: llm-architecture-from-scratch
title: LLM Architecture From Scratch
category: Artificial Intelligence · LLM Engineering
description: Learn transformer-based LLM architecture from scratch through annotated diagrams, tokenization, attention, training, and sampling notes.
updated: Updated Dec 30, 2026 · 25 min read
author: Tushar Keshari
order: 3
---

# LLM Architecture From Scratch: Annotated Learning Notes

> Based on Tushar Keshari's 55-page handwritten notes. Explanations have been expanded and technical corrections marked. Original handwritten diagrams are reproduced as screenshots from the supplied PDF.

**Code repository:** [Tushar-Keshari/LLM-architecture](https://github.com/Tushar-Keshari/LLM-architecture)

**Repository verification status:** GitHub contents could not be accessed in this environment. All included code is illustrative and **must not** be presented as copied from or tested against that repository. Replace or augment these snippets after inspecting the repository files.

## Contents

- [01. Introduction, pretraining and fine-tuning](#01.-introduction-pretraining-and-fine-tuning) (notes pages 1-4)
- [02. Transformer families and historical context](#02.-transformer-families-and-historical-context) (notes pages 5-12)
- [03. Tokenization and byte-pair encoding](#03.-tokenization-and-byte-pair-encoding) (notes pages 13-16)
- [04. Sliding-window input-target pairs](#04.-sliding-window-input-target-pairs) (notes pages 16-17)
- [05. Token embeddings and positional information](#05.-token-embeddings-and-positional-information) (notes pages 18-22)
- [06. Attention: scores, Q/K/V and scaling](#06.-attention-scores-q/k/v-and-scaling) (notes pages 23-29)
- [07. Causal attention, dropout and multi-head attention](#07.-causal-attention-dropout-and-multi-head-attention) (notes pages 30-35)
- [08. GPT decoder block: normalization, GELU and residuals](#08.-gpt-decoder-block-normalization-gelu-and-residuals) (notes pages 36-45)
- [09. Autoregressive generation](#09.-autoregressive-generation) (notes pages 46-48)
- [10. Cross-entropy, perplexity and training](#10.-cross-entropy-perplexity-and-training) (notes pages 48-53)
- [11. Sampling: temperature, top-k and checkpoints](#11.-sampling-temperature-top-k-and-checkpoints) (notes pages 54-55)
- [12. Classification fine-tuning resources](#12.-classification-fine-tuning-resources)
- [13. Model training, evaluation and deployment](#13.-model-training-evaluation-and-deployment)
- [14. Retrieval, alignment and production LLM systems](#14.-retrieval-alignment-and-production-llm-systems)
- [15. Suggested learning project sequence](#15.-suggested-learning-project-sequence)

---

## How to read this guide

Follow the topics in order if you are learning LLMs for the first time:

1. **What is the model doing?** — Tokenize text and turn tokens into vectors.
2. **How does one token see another?** — Learn embeddings, attention, masking and multi-head attention.
3. **How are complete responses generated?** — Stack Transformer blocks and repeatedly predict the next token.
4. **How is the model trained?** — Use input-target pairs, cross-entropy, validation, sampling and checkpoints.
5. **How is a pretrained model adapted?** — Fine-tune it for instruction following or classification.
6. **How is it used safely in applications?** — Retrieve context, evaluate outputs, control tools and deploy reliably.

> **Simple mental model:** text is split into tokens; tokens become vectors; attention lets vectors exchange context; stacked blocks update those vectors; the final vector predicts the next token.

---

## 01. Introduction, pretraining and fine-tuning

*Source: handwritten notes, pages 1-4.*

A **large language model (LLM)** learns a probability distribution over token sequences. An autoregressive LLM estimates the probability of each next token from every preceding token:

$$
p(x_t \mid x_{<t})
$$

Read this as: “probability of token $x_t$, given all earlier tokens $x_{<t}$.” The model generates text one token at a time. Transformer architectures make parallel training possible, but not every Transformer is an LLM and not every language model uses a Transformer.

**Pretraining** usually learns from large text corpora using a self-supervised objective. For causal language modeling, the next token supplies the target without manual labeling. **Fine-tuning** adapts a pretrained model using task-specific examples. Instruction tuning is one form of supervised fine-tuning, while classification fine-tuning typically adds or trains a classification objective. Prompting with examples is **not** fine-tuning: model weights remain unchanged.

![Handwritten pretraining and fine-tuning flow](/images/llm-from-scratch/notes_p03_pretraining.png)

**Clarification:** “Large” does not imply that *every* LLM has billions of parameters; parameter count, dataset scale, and compute are distinct concepts.

---

## 02. Transformer families and historical context

*Source: handwritten notes, pages 5-12.*

The original Transformer (Vaswani et al., 2017) has an **encoder** and an autoregressive **decoder**, originally evaluated on translation. Encoder self-attention can be bidirectional; decoder self-attention is causally masked and the original decoder also uses cross-attention over encoder outputs.

- **BERT** uses a bidirectional encoder and masked-language-model pretraining (the original BERT also uses next-sentence prediction).
- **GPT-style** models use decoder-only causal attention for autoregressive next-token modeling.
- **Zero-shot**: instructions without worked examples. **Few-shot prompting**: demonstrations inside the prompt, without gradient updates.

**Correction to page 11:** The 175-billion-parameter, 96-layer configuration refers to GPT-3, not GPT-2. The original Transformer base model had six encoder and six decoder layers; those are not GPT-3 layers. GPT-2's largest published variant had approximately 1.5 billion parameters.

![Original handwritten simplified Transformer architecture](/images/llm-from-scratch/notes_p06_transformer_overview.png)

![Handwritten learning roadmap](/images/llm-from-scratch/notes_p12_learning_roadmap.png)

**Paper figure:** See Figure 1 of [Attention Is All You Need](https://arxiv.org/pdf/1706.03762) for the original encoder-decoder diagram. Figure is linked rather than redistributed here.

---

## 03. Tokenization and byte-pair encoding

*Source: handwritten notes, pages 13-16.*

A tokenizer maps text into **token IDs**, often using subword units. Word-level tokenizers suffer from out-of-vocabulary tokens; character tokenizers produce long sequences; subword tokenization balances vocabulary size and sequence length.

**Byte-pair encoding (BPE)** repeatedly merges frequent adjacent symbol pairs during tokenizer training. At inference, the learned merge rules are applied to text. GPT-2 uses byte-level BPE, which can represent arbitrary UTF-8 text without a conventional unknown-word token. The 1994 compression algorithm and modern subword BPE are related but not identical procedures.

![Handwritten BPE example](/images/llm-from-scratch/notes_p15_bpe.png)

**Correction:** Subword boundaries do not guarantee linguistically meaningful morphemes. Token IDs are categorical indices, not semantic magnitudes.

**Hands-on notebooks**

- [Tokenization notebook](/downloads/llm-from-scratch/Tokenization.ipynb)
- [Byte-pair encoding notebook](/downloads/llm-from-scratch/BytePairEncoding.ipynb)
- [Stage-one implementation notebook](/downloads/llm-from-scratch/CompliedStageOne.ipynb)

---

## 04. Sliding-window input-target pairs

*Source: handwritten notes, pages 16-17.*

For a token sequence $[t_0,t_1,\ldots,t_n]$ and context length $L$, a training example is $X=[t_i,\ldots,t_{i+L-1}]$ and $Y=[t_{i+1},\ldots,t_{i+L}]$. Each target is shifted one position. **Stride** controls how far the start index advances between windows; it does not shift targets by the stride.

![Handwritten sliding-window example](/images/llm-from-scratch/notes_p17_sliding_window.png)

```python
import torch
ids = torch.tensor([10, 11, 12, 13, 14, 15, 16, 17, 18])
context_length, stride = 4, 2
pairs = [(ids[i:i+context_length], ids[i+1:i+context_length+1])
         for i in range(0, len(ids)-context_length, stride)]
for x, y in pairs:
    print(x.tolist(), '->', y.tolist())
```

*Illustrative code, not verified against the linked GitHub repository.*

**Learning implementation:** [inputTargetPairs.ipynb](/downloads/llm-from-scratch/inputTargetPairs.ipynb)

---

## 05. Token embeddings and positional information

*Source: handwritten notes, pages 18-22.*

An embedding table $E\in\mathbb{R}^{V\times d}$ maps each integer token ID to a trainable $d$-dimensional vector. `nn.Embedding` is a row lookup. With one-hot input $O$, $OE$ gives the same result mathematically, but avoids the sparse matrix multiplication in practice. Initial embeddings are typically learned jointly with the model, not hand-assigned semantic labels.

For **learned absolute positions**, the model adds token and position vectors: $H_0=E_{token}(X)+E_{pos}(0,\ldots,T-1)$. For batch $B$, sequence length $T$, and embedding width $d$, the result has shape $(B,T,d)$.

Other methods include **sinusoidal absolute encodings**, **relative position biases**, and **rotary positional embeddings (RoPE)**, which apply rotations to query/key components rather than simply adding a positional vector. The choice is architecture-specific.

![Handwritten embedding lookup](/images/llm-from-scratch/notes_p19_embedding_lookup.png)

![Handwritten positional embedding comparison](/images/llm-from-scratch/notes_p20_positions.png)

![Handwritten embedding tensor shapes](/images/llm-from-scratch/notes_p22_embedding_shapes.png)

```python
import torch
from torch import nn
B, T, V, d = 8, 4, 50257, 256
ids = torch.randint(0, V, (B, T))
tok = nn.Embedding(V, d)(ids)
pos = nn.Embedding(1024, d)(torch.arange(T))
x = tok + pos  # [8, 4, 256]
assert x.shape == (B, T, d)
```

*Illustrative code, not verified against the linked GitHub repository.*

**Hands-on notebooks**

- [Vector embeddings and positional encoding](/downloads/llm-from-scratch/VectorEmbedingAndPositionalEncoding.ipynb)
- [Positional encoding](/downloads/llm-from-scratch/PositionalEncoding.ipynb)
- [Stage-one implementation](/downloads/llm-from-scratch/CompliedStageOne.ipynb)

---

## 06. Attention: scores, Q/K/V and scaling

*Source: handwritten notes, pages 23-29.*

For input $X\in\mathbb{R}^{T\times d_{model}}$, learned projections form $Q=XW_Q$, $K=XW_K$, $V=XW_V$. Each query compares against keys, and the resulting weights mix value vectors.

$$\operatorname{Attention}(Q,K,V)=\operatorname{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V$$

The scaling factor $1/\sqrt{d_k}$ helps prevent dot products from becoming excessively large as key dimension increases, which can saturate softmax and weaken gradients. Softmax is applied across **key positions** for each query.

![Handwritten attention overview](/images/llm-from-scratch/notes_p23_attention_types.png)

![Handwritten dot-product and softmax notes](/images/llm-from-scratch/notes_p26_attention_scores.png)

![Handwritten QKV projection notes](/images/llm-from-scratch/notes_p28_qkv.png)

**Paper figure:** See Figure 2 of [Attention Is All You Need](https://arxiv.org/pdf/1706.03762) for scaled dot-product and multi-head attention.

**Hands-on notebook:** [Trainable Self Attention.ipynb](/downloads/llm-from-scratch/Trainable%20Self%20Attention.ipynb)

**Related plot:** [Square-root scaling of attention dimensions](/downloads/llm-from-scratch/sqrt_D.png)

---

## 07. Causal attention, dropout and multi-head attention

*Source: handwritten notes, pages 30-35.*

In causal self-attention, a query at index $i$ cannot use keys at positions $j>i$. Mask **logits before softmax** with negative infinity, so future positions receive zero probability. Masking normalized weights afterward without renormalization is not equivalent. Dropout may be applied to attention probabilities during training.

Multi-head attention learns several distinct Q/K/V projections and concatenates their head outputs, followed by an output projection. Usually $d_{head}=d_{model}/n_{heads}$ when dimensions are evenly divided.

![Handwritten causal attention masking](/images/llm-from-scratch/notes_p30_causal_mask.png)

![Handwritten multi-head attention](/images/llm-from-scratch/notes_p33_multihead.png)

```python
import torch
import torch.nn.functional as F
B, H, T, Dh = 2, 4, 6, 8
q = torch.randn(B, H, T, Dh)
k = torch.randn(B, H, T, Dh)
v = torch.randn(B, H, T, Dh)
scores = q @ k.transpose(-2, -1) / (Dh ** 0.5)
mask = torch.ones(T, T, dtype=torch.bool).triu(1)
scores = scores.masked_fill(mask, float('-inf'))
weights = F.softmax(scores, dim=-1)
context = weights @ v
assert context.shape == (B, H, T, Dh)
```

*Illustrative code, not verified against the linked GitHub repository.*

**Hands-on notebooks**

- [Trainable Self Attention.ipynb](/downloads/llm-from-scratch/Trainable%20Self%20Attention.ipynb)
- [Full LLM architecture notebook](/downloads/llm-from-scratch/LLM_Arch.ipynb)

---

## 08. GPT decoder block: normalization, GELU and residuals

*Source: handwritten notes, pages 36-45.*

A common GPT-2-style **pre-normalization** block is

$$U=X+\operatorname{MHA}(\operatorname{LN}(X))$$
$$Y=U+\operatorname{FFN}(\operatorname{LN}(U))$$

The feed-forward network independently transforms each token's features, often with an expansion followed by contraction: $d_{model}\to4d_{model}\to d_{model}$. **GELU** is a smooth nonlinear activation. **LayerNorm** normalizes over feature dimensions for each token, with learned scale and bias; it is not a guarantee that gradients never vanish. Residual connections provide additive paths that improve optimization.

![Handwritten GPT block](/images/llm-from-scratch/notes_p36_gpt_block.png)

![Handwritten LayerNorm](/images/llm-from-scratch/notes_p38_layer_norm.png)

![Handwritten shortcut connections](/images/llm-from-scratch/notes_p42_residual.png)

![Handwritten GPT embedding flow](/images/llm-from-scratch/notes_p44_gpt_embeddings.png)

**Correction:** GPT-2 uses pre-LayerNorm within its blocks and a final normalization, not a universal rule that every module is normalized both before and after.

```python
import torch.nn as nn
class FeedForward(nn.Module):
    def __init__(self, d):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(d, 4*d), nn.GELU(), nn.Linear(4*d, d))
    def forward(self, x):
        return self.net(x)
```

*Illustrative code, not verified against the linked GitHub repository.*

**Hands-on notebooks**

- [Layer normalization](/downloads/llm-from-scratch/Layer_Normalization.ipynb)
- [Full GPT architecture and training](/downloads/llm-from-scratch/LLM_Arch.ipynb)
- [Stage-one implementation](/downloads/llm-from-scratch/CompliedStageOne.ipynb)

---

## 09. Autoregressive generation

*Source: handwritten notes, pages 46-48.*

The language-model head converts each final hidden state to **vocabulary logits**, usually shaped $(B,T,V)$. For next-token generation, use the last position's logits, choose or sample a token, append it, and repeat. Greedy decoding uses `argmax`; sampling draws from a probability distribution. The model's context window bounds the number of tokens used in one forward pass; it is not a literal memory of all earlier conversation.

![Handwritten next-token generation](/images/llm-from-scratch/notes_p46_generation.png)

**Note:** GPT-2's standard context length is 1,024 tokens; other models can differ.

**Hands-on implementation:** [Full GPT architecture and generation notebook](/downloads/llm-from-scratch/LLM_Arch.ipynb)

---

## 10. Cross-entropy, perplexity and training

*Source: handwritten notes, pages 48-53.*

For target token $y_t$ and predicted distribution $p_t$, the token negative log likelihood is $-\log p_t(y_t)$. Mean cross-entropy averages over valid target positions. **Perplexity** is $\exp(\text{mean cross-entropy})$ when using natural logarithms. Lower perplexity on the **same tokenization and evaluation set** indicates better next-token probability assignment, but perplexities from different tokenizers are not directly comparable.

A standard training loop: set model to train mode, clear gradients, forward pass, compute shifted-target cross-entropy, backpropagate, and call the optimizer step. Use held-out validation data to monitor generalization. Avoid leaking adjacent overlapping windows across train/validation boundaries.

![Handwritten cross-entropy loss](/images/llm-from-scratch/notes_p49_cross_entropy.png)

![Handwritten parameter-count calculation](/images/llm-from-scratch/notes_p53_parameter_count.png)

**Parameter-count correction:** A 124M-class GPT-2-style model with a tied token embedding/output head is much smaller than the ~162M total that results from counting both matrices independently. The actual total depends on tying, biases, and configuration.

```python
import torch.nn.functional as F
# logits: [batch, time, vocabulary]; targets: [batch, time]
loss = F.cross_entropy(logits.reshape(-1, logits.size(-1)), targets.reshape(-1))
optimizer.zero_grad(set_to_none=True)
loss.backward()
optimizer.step()
```

*Training-loop fragment: `logits`, `targets`, and `optimizer` must already exist; not verified against repository.*

**Training resources**

- [Full training, plotting and generation notebook](/downloads/llm-from-scratch/LLM_Arch.ipynb)
- [Training loss plot](/downloads/llm-from-scratch/loss-plot.pdf)
- [Training accuracy plot](/downloads/llm-from-scratch/accuracy-plot.pdf)
- [The complete training text](/downloads/llm-from-scratch/the-verdict.txt)

---

## 11. Sampling: temperature, top-k and checkpoints

*Source: handwritten notes, pages 54-55.*

**Temperature** rescales logits: $p_i=\operatorname{softmax}(z_i/\tau)$ for $\tau>0$. Smaller temperature sharpens probabilities; larger temperature flattens them. Temperature is not itself multinomial sampling. **Top-k** keeps only the $k$ highest-scoring tokens before normalizing and sampling. Greedy decoding can be used instead of sampling.

![Handwritten temperature sampling](/images/llm-from-scratch/notes_p54_temperature.png)

![Handwritten top-k and checkpoint notes](/images/llm-from-scratch/notes_p55_top_k.png)

```python
import torch
logits = torch.tensor([1.0, 2.0, 3.0, 0.0])
temperature, k = 0.8, 2
scaled = logits / temperature
top_values, top_ids = torch.topk(scaled, k)
probs = torch.softmax(top_values, dim=-1)
next_id = top_ids[torch.multinomial(probs, num_samples=1)]
print(next_id.item())

# Save only trusted model state dictionaries:
# torch.save(model.state_dict(), 'model.pth')
# model.load_state_dict(torch.load('model.pth', map_location='cpu', weights_only=True))
```

*Illustrative code, not verified against the linked GitHub repository.*

**Hands-on implementation:** [Temperature, top-k and sampling notebook](/downloads/llm-from-scratch/LLM_Arch.ipynb)

**GPT-2 weight loader:** [gpt_download3.py](/downloads/llm-from-scratch/gpt_download3.py)

---

## 12. Classification fine-tuning resources

The implementation notebook includes an SMS spam-classification fine-tuning stage with balanced data, train/validation/test splits, a PyTorch dataset, and training plots.

- [Complete classification and architecture notebook](/downloads/llm-from-scratch/CompliedStageOne.ipynb)
- [SMS spam dataset archive](/downloads/llm-from-scratch/sms_spam_collection.zip)
- [Training split](/downloads/llm-from-scratch/train.csv)
- [Validation split](/downloads/llm-from-scratch/validation.csv)
- [Test split](/downloads/llm-from-scratch/test.csv)

---

## 13. Model training, evaluation and deployment

A useful LLM curriculum should cover what happens after the basic GPT block.

### Training techniques

- **AdamW and learning-rate schedules:** why weight decay, warmup and cosine/linear decay matter.
- **Mixed-precision training:** FP16/BF16 trade-offs, loss scaling and numerical stability.
- **Gradient accumulation and clipping:** effective batch size and unstable-gradient control.
- **Distributed training:** data parallelism, tensor parallelism and pipeline parallelism.
- **Scaling laws:** how model size, dataset size and compute affect expected loss.
- **Training stability:** loss spikes, initialization, residual scaling and gradient norms.

### Evaluation

- **Held-out perplexity:** measures next-token probability on a fixed dataset and tokenizer.
- **Benchmark suites:** MMLU, HellaSwag, ARC and HumanEval test different capabilities.
- **Instruction-following evaluation:** compare helpfulness, correctness, formatting and safety.
- **Data contamination:** detect whether test examples appeared during training.
- **Bias and robustness:** test different languages, paraphrases, prompt formats and groups.

### Deployment

- **KV caching:** stores earlier attention keys and values to avoid repeated computation.
- **Quantization:** INT8 or lower-precision weights reduce memory and may reduce latency.
- **Batching and continuous batching:** serve multiple requests efficiently.
- **Speculative decoding:** a small draft model proposes tokens that a larger model verifies.
- **Inference frameworks:** study vLLM, TensorRT-LLM or ONNX Runtime after implementing a basic generator.

---

## 14. Retrieval, alignment and production LLM systems

The next stage is not just a larger model. It is a complete system that combines a model with tools and controls.

### Fine-tuning

- **Instruction tuning:** train on prompts paired with desired responses.
- **Preference optimization:** DPO or RLHF teaches the model which responses humans prefer.
- **Parameter-efficient fine-tuning:** LoRA, QLoRA and adapters reduce trainable parameters.
- **Continual learning:** add abilities without overwriting older behavior.

### Retrieval-augmented generation

A RAG pipeline:

1. Split source documents into chunks.
2. Embed chunks and store them in a vector database.
3. Embed a user query.
4. Retrieve relevant chunks.
5. Add the retrieved evidence to the prompt.
6. Generate a cited answer and evaluate hallucinations.

This is useful when factual knowledge changes or must come from private documents.

### Agents and tool use

- **Tool schemas:** describe each tool's arguments and allowed results.
- **Function calling:** let the model request a tool rather than inventing its output.
- **Planning and execution:** separate a plan, tool call, observation and final answer.
- **Guardrails:** validate inputs, restrict tool permissions and require confirmation for risky actions.

### Safety and alignment

- Prompt injection and indirect prompt injection
- Data privacy and secret handling
- Toxic, harmful or hallucinated output
- Human feedback and red-teaming
- System prompt and tool boundary design
- Uncertainty, abstention and citation policies

---

## 15. Suggested learning project sequence

To turn these notebooks into a complete learning path:

| Project | Skill practiced |
|---|---|
| Build a regex and BPE tokenizer | Tokenization and vocabulary limits |
| Implement self-attention in NumPy | Dot products, softmax and scaling |
| Implement GPT blocks in PyTorch | Residuals, normalization and feed-forward networks |
| Pretrain on a small text file | Cross-entropy, validation and sampling |
| Fine-tune for spam detection | Classification heads and balanced datasets |
| Fine-tune with instructions | Prompt format, chat templates and preference data |
| Add retrieval to an application | Chunking, embeddings and vector search |
| Add tools and guardrails | Function calling and safe execution |
| Quantize and benchmark a model | Memory, latency and quality trade-offs |

---

## Research papers and figure references

1. Vaswani et al. (2017), **Attention Is All You Need**. [arXiv](https://arxiv.org/abs/1706.03762). Original Transformer architecture: Figure 1; scaled dot-product and multi-head attention: Figure 2.
2. Devlin et al. (2018), **BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding**. [arXiv](https://arxiv.org/abs/1810.04805). Model architecture and masked language modeling.
3. Radford et al. (2019), **Language Models are Unsupervised Multitask Learners**. [OpenAI paper](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf). GPT-2, byte-level BPE, and zero-shot evaluation.
4. Brown et al. (2020), **Language Models are Few-Shot Learners**. [arXiv](https://arxiv.org/abs/2005.14165). GPT-3 and few-shot prompting.
5. Sennrich, Haddow, Birch (2016), **Neural Machine Translation of Rare Words with Subword Units**. [arXiv](https://arxiv.org/abs/1508.07909). Subword BPE for NLP.
6. Ba, Kiros, Hinton (2016), **Layer Normalization**. [arXiv](https://arxiv.org/abs/1607.06450).
7. Hendrycks and Gimpel (2016), **Gaussian Error Linear Units (GELUs)**. [arXiv](https://arxiv.org/abs/1606.08415).
8. Su et al. (2021), **RoFormer: Enhanced Transformer with Rotary Position Embedding**. [arXiv](https://arxiv.org/abs/2104.09864).

**Research figures:** The original research-paper diagrams are referenced by figure number and linked to their primary papers, rather than copied into this package. All bundled PNGs come from the user's handwritten notes.

## Source and quality notes

- The handwriting has ambiguous symbols and occasional numerical errors. This guide prioritizes corrected explanations over verbatim transcription.
- Paper references are linked for verification; numerical statements should be checked against the cited model configurations before reuse in production.
- The code examples are independently authored illustrations, not extracts from the linked repository.
- Visuals in this package are original handwritten note screenshots, not AI-generated images.
