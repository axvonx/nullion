# Scope: Name a neural network architecture
id: neural-network-architecture · by: claude (draft: the owner may veto any line)

A named design or family of artificial neural network, as papers, textbooks, framework docs and codebases name it: the overall wiring, layer structure and learning setup that define a type of network. Full names and acronyms both count, and so do the inventors' names for their designs. The category covers the whole history of the field, from early single-layer models to current sequence and graph networks.

## Sub-kinds
- feedforward networks: perceptron, multilayer perceptron, radial basis function network, extreme learning machine
- convolutional networks: LeNet, AlexNet, ResNet, U-Net, Neocognitron
- recurrent networks: Elman network, LSTM, GRU, echo state network
- attention and transformer networks: Transformer, BERT, Vision Transformer, Perceiver
- state-space sequence models: S4, Mamba, RWKV
- graph neural networks: GCN, GraphSAGE, GAT
- generative and energy-based models: autoencoder, variational autoencoder, GAN, deep belief network, Boltzmann machine, Hopfield network
- memory-augmented networks: neural Turing machine, differentiable neural computer

## In
- Named architectures and families from papers, textbooks, framework docs or codebases, by full name or acronym (CNN, LSTM, Transformer).
- Named variants of a family that the field treats as its own design (Vision Transformer, restricted Boltzmann machine).
- Historical and current designs alike, including ones only used in research.

## Out
- Optimizers and training methods: SGD, Adam, AdamW, backpropagation, dropout, batch normalization.
- Activation functions, losses and layer or block parts: ReLU, softmax, cross-entropy, attention head, residual block, positional encoding.
- Individual trained models and checkpoints: GPT-4, Llama 3 70B, a fine-tuned BERT.
- Datasets, benchmarks and tasks: ImageNet, MNIST, object detection.
- Frameworks, libraries and hardware: PyTorch, TensorFlow, TPU, GPU.
- Non-neural methods such as decision trees, support vector machines and k-means.

## Examples
- off-by-one: perceptron, LSTM, CNN, Transformer
- npe: autoencoder, GAN, U-Net, Mamba
- leak: Hopfield network, GRU, variational autoencoder, GCN
- race: neural Turing machine, capsule network, radial basis function network, deep belief network
- heisenbug: Neocognitron, echo state network, extreme learning machine, Boltzmann machine
