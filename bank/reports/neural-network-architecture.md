# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: neural network.

## neural-network-architecture

83 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Convolutional neural network | 0 | 31963 | 24406 | 0.80 | npe | counts | off-by-one | — |
| Graph neural network | 0 | 14058 | 11737 | 0.80 | npe | counts | leak | — |
| Recurrent neural network | 0 | 9159 | 6875 | 0.78 | npe | counts | off-by-one | — |
| Transformer | 0 | 2322 | 13478 | 0.74 | npe | counts | off-by-one | — |
| Spiking neural network | 0 | 4901 | 2505 | 0.71 | npe | counts | leak | — |
| Long short-term memory | 0 | 751 | 2555 | 0.63 | npe | counts | off-by-one | — |
| Residual neural network | 0 | 439 | 2841 | 0.61 | npe | counts | npe | — |
| Autoencoder | 0 | 458 | 2551 | 0.60 | npe | counts | npe | — |
| Feedforward neural network | 0 | 1050 | 732 | 0.59 | npe | counts | npe | — |
| Perceptron | 0 | 410 | 1823 | 0.58 | npe | counts | off-by-one | — |
| U-Net | 0 | 183 | 1100 | 0.53 | leak | counts | npe | — |
| Vision transformer | 0 | 134 | 1485 | 0.53 | leak | counts | npe | — |
| Multilayer perceptron ⚠ counts said leak | 0 | 202 | 826 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| Generative adversarial network | 0 | 98 | 1430 | 0.51 | leak | counts | npe | — |
| Gated recurrent unit | 0 | 139 | 601 | 0.49 | leak | counts | leak | — |
| Siamese neural network | 0 | 358 | 192 | 0.48 | leak | counts | leak | — |
| Probabilistic neural network | 0 | 611 | 97 | 0.48 | leak | counts | race | — |
| Inception | 0 | 95 | 653 | 0.48 | leak | counts | npe | — |
| Random neural network ⚠ counts said leak | 0 | 329 | 160 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Variational autoencoder | 0 | 53 | 705 | 0.45 | leak | counts | leak | — |
| Modular neural network | 0 | 419 | 62 | 0.44 | leak | counts | race | — |
| Time delay neural network | 0 | 294 | 87 | 0.44 | leak | counts | race | — |
| Recursive neural network | 0 | 215 | 120 | 0.44 | leak | counts | race | — |
| Cellular neural network | 0 | 1099 | 18 | 0.43 | leak | counts | race | — |
| Extreme learning machine ⚠ counts said leak | 0 | 115 | 164 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| AlexNet ⚠ counts said leak | 0 | 32 | 520 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| Bidirectional recurrent neural network | 0 | 138 | 81 | 0.40 | leak | counts | leak | — |
| Region-based convolutional neural network | 0 | 110 | 82 | 0.40 | leak | counts | leak | — |
| Self-organizing map | 0 | 105 | 85 | 0.39 | leak | counts | leak | — |
| MobileNet | 0 | 22 | 400 | 0.39 | leak | counts | npe | — |
| DenseNet | 0 | 19 | 441 | 0.39 | leak | counts | npe | — |
| EfficientNet | 0 | 26 | 303 | 0.39 | leak | counts | npe | — |
| General regression neural network | 0 | 228 | 31 | 0.39 | leak | counts | race | — |
| Mamba | 0 | 21 | 318 | 0.38 | leak | counts | npe | — |
| Kolmogorov–Arnold network | 0 | 19 | 263 | 0.37 | leak | counts | leak | — |
| Boltzmann machine ⚠ counts said leak | 0 | 20 | 204 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Swin Transformer | 0 | 17 | 169 | 0.35 | leak | counts | leak | — |
| Capsule neural network | 0 | 97 | 25 | 0.34 | leak | counts | race | — |
| Restricted Boltzmann machine | 0 | 16 | 156 | 0.34 | leak | counts | race | — |
| MobileNetV2 | 0 | 7 | 309 | 0.34 | leak | counts | leak | — |
| Xception | 0 | 18 | 120 | 0.33 | leak | counts | leak | — |
| Oscillatory neural network ⚠ counts said leak | 0 | 90 | 23 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Deep belief network | 0 | 17 | 85 | 0.32 | race | counts | race | — |
| Echo state network | 0 | 9 | 152 | 0.32 | race | counts | heisenbug | — |
| WaveNet | 0 | 14 | 76 | 0.30 | race | counts | leak | — |
| SqueezeNet | 0 | 9 | 98 | 0.30 | race | counts | leak | — |
| Radial basis function network | 0 | 14 | 60 | 0.29 | race | counts | race | — |
| Adaptive neuro fuzzy inference system | 0 | 32 | 19 | 0.28 | race | counts | race | — |
| ConvNeXt | 0 | 4 | 121 | 0.28 | race | counts | leak | — |
| Hopfield network | 0 | 6 | 80 | 0.27 | womm | pin | leak | — |
| MobileNetV3 | 0 | 3 | 79 | 0.25 | race | counts | leak | — |
| Relation network | 0 | 3 | 63 | 0.24 | race | counts | race | — |
| VGGNet ⚠ counts said race | 0 | 2 | 81 | 0.24 | npe | judge (override) | npe | — |
| Liquid state machine | 0 | 5 | 23 | 0.21 | heisenbug | counts | heisenbug | — |
| Adaptive resonance theory | 0 | 26 | 4 | 0.21 | heisenbug | counts | race | — |
| RegNet ⚠ counts said heisenbug | 0 | 5 | 22 | 0.21 | leak | judge (override) | leak | — |
| Highway network | 0 | 2 | 38 | 0.20 | heisenbug | counts | race | — |
| Bidirectional associative memory | 0 | 103 | 0 | 0.20 | heisenbug | counts | race | — |
| Group method of data handling | 0 | 9 | 7 | 0.19 | heisenbug | judge | heisenbug | — |
| Inception-ResNet-v2 | 0 | 2 | 26 | 0.19 | heisenbug | counts | race | — |
| Neocognitron | 0 | 18 | 3 | 0.19 | heisenbug | counts | heisenbug | — |
| Neural Turing machine | 0 | 1 | 31 | 0.18 | heisenbug | counts | race | — |
| ADALINE | 0 | 18 | 2 | 0.18 | heisenbug | counts | race | — |
| Wasserstein GAN | 0 | 0 | 42 | 0.16 | heisenbug | counts | race | — |
| NASNet ⚠ counts said heisenbug | 0 | 0 | 29 | 0.15 | leak | judge (override) | leak | — |
| Neural gas | 0 | 3 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| ShuffleNetV2 ⚠ counts said heisenbug | 0 | 0 | 22 | 0.13 | leak | judge (override) | leak | — |
| MNASNet ⚠ counts said heisenbug | 0 | 0 | 16 | 0.12 | leak | judge (override) | leak | — |
| Hierarchical temporal memory | 0 | 1 | 7 | 0.12 | race | judge | race | — |
| Differentiable neural computer | 0 | 0 | 15 | 0.12 | heisenbug | counts | race | — |
| Modern Hopfield network | 0 | 0 | 12 | 0.11 | heisenbug | counts | race | — |
| MaxViT ⚠ counts said heisenbug | 0 | 0 | 12 | 0.11 | leak | judge (override) | leak | — |
| Early-exit network | 0 | 0 | 10 | 0.10 | heisenbug | counts | heisenbug | — |
| Compositional pattern-producing network | 0 | 2 | 2 | 0.10 | bitflip | pin | heisenbug | — |
| Cerebellar model articulation controller | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| Efficiently updatable neural network | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| Tensor product network | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| Convolutional deep belief network | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| Helmholtz machine | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Grossberg network | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Interactive activation and competition networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyper basis function network ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Receptron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): AlexNet (counts said leak, now off-by-one), Boltzmann machine (counts said leak, now heisenbug), Multilayer perceptron (counts said leak, now off-by-one), VGGNet (counts said race, now npe), Extreme learning machine (counts said leak, now heisenbug), Oscillatory neural network (counts said leak, now heisenbug), RegNet (counts said heisenbug, now leak), MaxViT (counts said heisenbug, now leak), MNASNet (counts said heisenbug, now leak), NASNet (counts said heisenbug, now leak), Random neural network (counts said leak, now heisenbug), ShuffleNetV2 (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## neural-network-architecture
_Name a neural network architecture_

Works on my machine:
- [ ] Hopfield network
- [ ] Helmholtz machine
- [ ] Liquid state machine
- [ ] Boltzmann machine
- [ ] Neural Turing machine
- [ ] other: 

Bit Flip:
- [ ] Neocognitron
- [ ] Compositional pattern-producing network
- [ ] Receptron
- [ ] Echo state network
- [ ] Liquid state machine
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 2 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 15 |
| aliases | done | 23 |
| recall | failed | 73 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## neural-network-architecture
_Name a neural network architecture_

Works on my machine:
- [ ] Hopfield network
- [ ] Helmholtz machine
- [ ] Liquid state machine
- [ ] Boltzmann machine
- [ ] Neural Turing machine
- [ ] other: 

Bit Flip:
- [ ] Neocognitron
- [ ] Compositional pattern-producing network
- [ ] Receptron
- [ ] Echo state network
- [ ] Liquid state machine
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 2 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 15 |
| aliases | done | 23 |
| recall | failed | 10 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): H3 (I know of no neural network architecture called H3. The only evidence is a disambiguation page for H3, which refers to other subjects (e.g. histone H3).))

- Accepted into their suggested tiers as (auto), no source names them (21): Neural ODE, Cascade-correlation network, Hypernetwork, Mixture density network, Counter-propagation network, PixelCNN, Spatial transformer network, Perceiver, Longformer, Transformer-XL, Reformer, Pointer network, S4, RWKV, Hyena, GraphSAGE, Message passing neural network, Graph isomorphism network, Stacked autoencoder, Memory network, Learning Vector Quantization.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Bidirectional RNN, Jordan network.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (24): BCPNN, Committee machine, Deep Lambertian Networks, Extension neural network, Generative topographic map, Growing self-organizing map, Holographic associative memory, Hybrid Kohonen self-organizing map, Instantaneously trained neural networks, LAMSTAR, Lernmatrix, Liquid neural network, McCulloch–Pitts neural network, Neuro-fuzzy, Outstar, Pulse-coupled neural network, Quantum neural network, Reservoir computing, Seq2seq, SNARC, Time-aware LSTM, Deep Stacking Network, Integral neural operator, Optical neural network.
- Folded into an existing answer as an alias (2): Generative pre-trained transformer -> Transformer, Convolutional Neural Network (CNN) -> convolutional neural network.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Dehaene–Changeux model, Leabra, Sparse Distributed Memory.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): ssRBMs -> restricted Boltzmann machine.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): T5 (The evidence describes T5 as a series of large language models, which are trained models rather than an architecture. The scope excludes individual trained models. The underlying design is an encoder-decoder Transformer.))

- Accepted into their suggested tiers as (auto), no source names them (14): Spatial neural network, Detection Transformer (DETR), Diffusion model, Flow-based generative model, Latent diffusion model, Mixture of experts, Neural field, Neural operators, RAMnets, State space model, StyleGAN, Unorganised machine, XLNet, YOLO.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 0.
- Left for you in the Inbox: 14 (13 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 3/4; flagged (stayed in the Inbox): T5 (T5 is a named Transformer encoder-decoder model family from Google, but the listed evidence describes a series of large language models, i.e. trained models/checkpoints, which are out of scope; it is a specific model line rather than a distinct architecture beyond Transformer.))

- Accepted into their suggested tiers as (auto), no source names them (3): CoDi, Neural modeling fields, Word2Vec.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 9.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:42 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): T5, Linformer, Performer, RetNet, S5, Sparse autoencoder.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:12 UTC (Sonnet; its 31 unsure to Opus, which answered 31; precision check 9/10; flagged (stayed in the Inbox): FiLM (In Time-Series-Library, FiLM is the Frequency improved Legendre Memory model, which is real, but the name more commonly means Feature-wise Linear Modulation, a layer/conditioning component. Ambiguous and leaning toward a layer part, so not accepted.))

- Accepted into their suggested tiers as (auto), no source names them (211): ACGAN, ALBERT, APPNP, AutoInt, Autoformer, BART, BEGAN, BigBird, BigGAN, Brain-State-in-a-Box, Branchformer, CSPNet, CaiT, CenterNet, ChebNet, Cognitron, Conditional GAN, Conformer, ContextNet, CycleGAN, DCGAN, DGCNN, DeBERTa, DeepFM, DeepLab, DeiT, DimeNet, DiscoGAN, Dual Path Network, E-Branchformer, ELECTRA, ESRGAN, FCOS, FEDformer, FFJORD, FastSpeech, Faster R-CNN, Fully convolutional network, Funnel Transformer, Fuzzy ARTMAP, Gated Graph Neural Network, GhostNet, Glow, Glow-TTS, Graph U-Net, Griffin, HRNet, Heterogeneous Graph Transformer, HiFi-GAN, InfoGAN, Informer, Inverse autoregressive flow, Jasper, LeViT, LightGCN, MADALINE, MLP-Mixer, Mask R-CNN, Masked autoregressive flow, MelGAN, NICE, PSPNet, PatchTST, Pix2pix, Point Transformer, PointCNN, PointNet, PointNet++, Principal Neighbourhood Aggregation, QuartzNet, RealNVP, Relational Graph Convolutional Network, Res2Net, RetinaNet, SRGAN, SSD, SchNet, SegFormer, Squeezeformer, StarGAN, Tacotron, Tacotron 2, TimesNet, VoVNet, VoxNet, WaveGrad, WaveRNN, Wide & Deep, iTransformer, xDeepFM, xLSTM, Crossformer, DLinear, ETSformer, Flow-based deep generative models, FreTS, KANAD, Koopa, LightTS, MICN, MSGNet, MultiPatchFormer, Nonstationary Transformer, PAttn, Physics-informed neural networks, Pyraformer, SCINet, SegRNN, TSMixer, Temporal Fusion Transformer, TiDE, TimeFilter, TimeMixer, TimeXer, WPMixer, ANN, APCNet, BEiT, BiSeNetV1, BiSeNetV2, CCNet, CGNet, CoaT, ConViT, ConvMixer, CPUBone, CrossViT, CSATv2, CSPNeXt, DANet, DaViT, DDRNet, DeepLabv3+, DLA, DMNet, DNLNet, DPN, DPT, EdgeNeXt, EfficientFormer, efficientvim, EfficientViT, EMANet, emo, EncNet, ERFNet, FasterNet, FastFCN, Fast-SCNN, FastViT, FCN, FocalNet, GCNet, GCViT, HardCoRe-NAS, HGNet, Hiera, ICNet, iFormer, InceptionNeXt, ISANet, K-Net, PP-LCNetV2, LowFormer, MAE, MambaOut, Mask2Former, MaskFormer, MetaFormer, MobileViT, NaFlexViT, NesT, Next-ViT, NFNet, NonLocalNet, OCRNet, PIDNet, PiT, PNASNet, PoolFormer, PSANet, PVTv2, RDNet, RepGhost, RepViT, ResNeSt, ReXNet, SAN, Segmenter, SegNeXt, SelecSLS, Semantic FPN, SENet, Sequencer, SETR, SHViT, SKNet, StarNet, STDC, SwiftFormer, TinyViT, TinyNeXt, TNT, TResNet, Twins, UPerNet, Visformer, ViTamin, VOLO, VPD, XCiT.
- Folded into an existing answer as an alias (12): Mamba-2 -> Mamba, Restricted -> restricted Boltzmann machine, Inception v3 -> Inception, Inception v4 -> Inception, MobileNetV5 -> MobileNet, ResNetV2 -> residual neural network, Swin Transformer V2 -> Swin Transformer, Swin Transformer V2 CR -> Swin Transformer, Vision Transformer Hybrid -> vision transformer, Vision Transformer RelPos -> vision transformer, ViT-SAM -> vision transformer, Aligned Xception -> Xception.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 23.
- Left for you in the Inbox: 6 (4 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): MViTv2.
- Folded into an existing answer as an alias (2): DeepLabv3 -> DeepLab, EfficientFormerV2 -> EfficientFormer.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/neural-network-architecture.md: 1.
- Left for you in the Inbox: 2 (0 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## neural-network-architecture
_Name a neural network architecture_

Works on my machine:
- [ ] Hopfield network
- [ ] Helmholtz machine
- [ ] Liquid state machine
- [ ] Boltzmann machine
- [ ] Neural Turing machine
- [ ] other: 

Bit Flip:
- [ ] Neocognitron
- [ ] Compositional pattern-producing network
- [ ] Receptron
- [ ] Echo state network
- [ ] Liquid state machine
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 2 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 15 |
| aliases | done | 16 |
| recall | failed | 10 |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## neural-network-architecture
_Name a neural network architecture_

Works on my machine:
- [ ] Hopfield network
- [ ] Helmholtz machine
- [ ] Liquid state machine
- [ ] Boltzmann machine
- [ ] Neural Turing machine
- [ ] other: 

Bit Flip:
- [ ] Neocognitron
- [ ] Compositional pattern-producing network
- [ ] Receptron
- [ ] Echo state network
- [ ] Liquid state machine
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 2 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 15 |
| aliases | done | 16 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 32 |
| search | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 14/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/neural-network-architecture.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Compositional pattern-producing network; Hopfield network): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 78, pass B kept 62 of 339 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted; skipped: Hopfield network (its names match 2 different answers) |
| head recall | PASS | head 44/44 common and mid probe answers playable (100%); all depths 68/69 (99%); 1 Inbox-only, 0 added to the Inbox; misses: H3 (design/recall/neural-network-architecture-probe.md) |
| link coverage | PASS | 65/111 answers have an article (0 found now) (59%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 14/20 with acceptable tier |
| answer count | PASS | 111 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 36 | 36 |
| Race condition | 31 | 31 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/neural-network-architecture.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Compositional pattern-producing network**: Kenneth Stanley's 2007 CPPN is a real, verifiable design used in NEAT-evolved art, and almost nobody would type it unprompted.
- **Works on my machine: Hopfield network**: Its roots in spin-glass physics and John Hopfield's 2024 Nobel Prize in Physics give it a famous story that show-offs like to retell.

Contenders:

- Bit Flip: Neocognitron: Fukushima's 1980 ancestor of the CNN is real but still recognizable to most ML people, so it is less exotic.
- Bit Flip: Echo state network: A real reservoir-computing design, but its name is mildly obscure rather than truly exotic.
- Bit Flip: Liquid state machine: A real spiking reservoir model with a whimsical name, but it is still a known reservoir-computing term.
- Works on my machine: Boltzmann machine: Famous and physics-named, but mainstream enough that it reads as textbook rather than a clever pick.
- Works on my machine: Neural Turing machine: The Turing-machine name sounds clever, but it is a well-known memory architecture, not an oddity.
- Works on my machine: Helmholtz machine: A quirky physics-named design with a wake-sleep story, but too obscure for most players to recognize as clever.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## neural-network-architecture
_Name a neural network architecture_

Works on my machine:
- [ ] Hopfield network
- [ ] Helmholtz machine
- [ ] Liquid state machine
- [ ] Boltzmann machine
- [ ] Neural Turing machine
- [ ] other: 

Bit Flip:
- [ ] Neocognitron
- [ ] Compositional pattern-producing network
- [ ] Receptron
- [ ] Echo state network
- [ ] Liquid state machine
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 2 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 15 |
| aliases | done | 16 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |
