// =============================================
//  AI FAQ Chatbot — CodeAlpha Internship Task 2
//  faqs.js — FAQ Database (30+ Q&A pairs)
// =============================================

const FAQS = [
  {
    q: "What is artificial intelligence?",
    a: "Artificial Intelligence (AI) is the simulation of human intelligence in machines. It enables computers to perform tasks like learning, reasoning, problem-solving, understanding language, and recognizing patterns."
  },
  {
    q: "What is machine learning?",
    a: "Machine Learning (ML) is a subset of AI where systems learn from data and improve their performance over time without being explicitly programmed. It uses algorithms to find patterns in data."
  },
  {
    q: "What is deep learning?",
    a: "Deep Learning is a subset of machine learning that uses artificial neural networks with many layers (hence 'deep') to learn from large amounts of data. It powers image recognition, voice assistants, and more."
  },
  {
    q: "What is a neural network?",
    a: "A Neural Network is a computing system inspired by the human brain. It consists of layers of interconnected nodes (neurons) that process information and learn to recognize patterns from data."
  },
  {
    q: "What is NLP?",
    a: "Natural Language Processing (NLP) is a branch of AI that enables computers to understand, interpret, and generate human language. It powers chatbots, translators, and voice assistants like Siri."
  },
  {
    q: "What is computer vision?",
    a: "Computer Vision is an AI field that enables machines to interpret and understand visual information from the world, like images and videos. It's used in facial recognition, self-driving cars, and medical imaging."
  },
  {
    q: "What is the difference between AI and machine learning?",
    a: "AI is the broader concept of machines simulating human intelligence. Machine Learning is a specific subset of AI that focuses on algorithms that learn from data. All ML is AI, but not all AI is ML."
  },
  {
    q: "What is a large language model?",
    a: "A Large Language Model (LLM) is a type of AI trained on massive amounts of text data. It can generate human-like text, answer questions, write code, and more. Examples include GPT-4 and Claude."
  },
  {
    q: "What is ChatGPT?",
    a: "ChatGPT is an AI chatbot developed by OpenAI based on the GPT (Generative Pre-trained Transformer) architecture. It can hold conversations, answer questions, write content, and assist with coding."
  },
  {
    q: "What is Python?",
    a: "Python is a high-level, easy-to-read programming language widely used in AI, machine learning, data science, and web development. It has a rich ecosystem of libraries like TensorFlow, PyTorch, and NumPy."
  },
  {
    q: "What is TensorFlow?",
    a: "TensorFlow is an open-source machine learning framework developed by Google. It is widely used for building and training deep learning models and neural networks."
  },
  {
    q: "What is PyTorch?",
    a: "PyTorch is an open-source deep learning framework developed by Meta (Facebook). It is known for its dynamic computation graphs and ease of use, making it popular in research and production."
  },
  {
    q: "What is data science?",
    a: "Data Science is an interdisciplinary field that combines statistics, programming, and domain knowledge to extract insights from data. It involves data collection, cleaning, analysis, visualization, and modeling."
  },
  {
    q: "What is big data?",
    a: "Big Data refers to extremely large datasets that are too complex for traditional software to process. It is characterized by Volume, Velocity, and Variety. Technologies like Hadoop and Spark are used to handle it."
  },
  {
    q: "What is cloud computing?",
    a: "Cloud Computing is the delivery of computing services — servers, storage, databases, networking, software — over the internet. Major providers include AWS, Google Cloud, and Microsoft Azure."
  },
  {
    q: "What is cybersecurity?",
    a: "Cybersecurity is the practice of protecting computer systems, networks, and data from digital attacks, theft, and damage. It includes measures like firewalls, encryption, and multi-factor authentication."
  },
  {
    q: "What is blockchain?",
    a: "Blockchain is a distributed, decentralized digital ledger that records transactions across many computers. It ensures data cannot be altered retroactively, making it the foundation of cryptocurrencies like Bitcoin."
  },
  {
    q: "What is the Internet of Things?",
    a: "The Internet of Things (IoT) refers to the network of physical devices — from smartwatches to home appliances — connected to the internet, collecting and exchanging data with each other."
  },
  {
    q: "What is a chatbot?",
    a: "A chatbot is an AI-powered software application designed to simulate human conversation. It can answer questions, assist customers, and automate tasks using NLP and machine learning techniques."
  },
  {
    q: "What is reinforcement learning?",
    a: "Reinforcement Learning is a type of machine learning where an agent learns to make decisions by interacting with an environment, receiving rewards for good actions and penalties for bad ones. It powers game-playing AIs."
  },
  {
    q: "What is supervised learning?",
    a: "Supervised Learning is a type of ML where the model is trained on labeled data — meaning each training example has an input and a correct output. The model learns to map inputs to outputs."
  },
  {
    q: "What is unsupervised learning?",
    a: "Unsupervised Learning is a type of ML where the model finds hidden patterns in data without labeled examples. Clustering and dimensionality reduction are common unsupervised learning tasks."
  },
  {
    q: "What is transfer learning?",
    a: "Transfer Learning is a technique where a model trained on one task is reused as the starting point for a model on a different task. It saves time and data, and is widely used in NLP and image recognition."
  },
  {
    q: "What is overfitting in machine learning?",
    a: "Overfitting occurs when a machine learning model performs very well on training data but poorly on new, unseen data. It happens when the model memorizes training data instead of learning general patterns."
  },
  {
    q: "What is an algorithm?",
    a: "An algorithm is a step-by-step set of instructions designed to solve a specific problem or perform a task. In programming and AI, algorithms define how data is processed and decisions are made."
  },
  {
    q: "What is API?",
    a: "An API (Application Programming Interface) is a set of rules that allows different software applications to communicate with each other. It defines how requests and responses should be formatted."
  },
  {
    q: "What is a GPU?",
    a: "A GPU (Graphics Processing Unit) is a specialized processor originally designed for rendering graphics. Due to its ability to handle many parallel computations, it is now heavily used for training deep learning models."
  },
  {
    q: "What is automation?",
    a: "Automation is the use of technology to perform tasks with minimal human intervention. In IT and AI, automation can handle repetitive tasks, data processing, testing, and deployment pipelines."
  },
  {
    q: "What is a recommendation system?",
    a: "A Recommendation System is an AI algorithm that suggests relevant items to users based on their behavior, preferences, or similarities with other users. Netflix, YouTube, and Amazon use recommendation systems."
  },
  {
    q: "What is generative AI?",
    a: "Generative AI refers to AI models that can create new content — text, images, music, code — based on patterns learned from training data. Examples include ChatGPT, DALL-E, and Stable Diffusion."
  }
];
