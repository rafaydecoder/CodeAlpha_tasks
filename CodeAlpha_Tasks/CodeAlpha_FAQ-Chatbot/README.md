# 🤖 AI & Technology FAQ Chatbot

**CodeAlpha AI Internship — Task 2**

An NLP-powered FAQ Chatbot built with vanilla HTML, CSS, and JavaScript. Uses Cosine Similarity to match user questions with the most relevant FAQ answer.

---

## ✨ Features

- 🧠 **NLP Preprocessing** — tokenization, stop word removal, text cleaning
- 📐 **Cosine Similarity** — vector-based question matching
- 💬 **30+ AI/Technology FAQs** — curated question & answer database
- ⌨️ **Typing animation** — realistic chatbot feel
- 💡 **Suggestion chips** — quick question starters
- 📊 **Match score** shown for every answer
- 📈 **Live stats** — questions asked, average match score
- 📱 Fully **responsive** on all screen sizes
- 🎨 **Deep Navy dark theme**

---

## 🛠️ How It Works

```
User types question
       ↓
Preprocess (lowercase → remove punctuation → tokenize → remove stop words)
       ↓
Build Term Frequency vector
       ↓
Compare with all FAQ vectors using Cosine Similarity
       ↓
Return FAQ with highest similarity score
       ↓
Display answer in chat UI
```

---

## 📁 Project Structure

```
FAQChatbot/
├── index.html        ← Main HTML file
├── css/
│   └── style.css     ← All styles (Navy Blue dark theme)
├── js/
│   ├── faqs.js       ← 30+ FAQ database
│   ├── nlp.js        ← NLP engine (preprocessing + cosine similarity)
│   └── app.js        ← Chat UI logic
└── README.md         ← Project info
```

---

## 🚀 How to Run

1. Clone or download this repository
2. Open `index.html` in any browser
3. Type your question and press **Send** or hit **Enter**
4. Works completely **offline** — no internet needed!

---

## 🧠 NLP Techniques Used

| Technique | Description |
|---|---|
| **Tokenization** | Split text into individual words |
| **Lowercasing** | Convert all text to lowercase |
| **Stop Word Removal** | Remove common words (the, is, a, etc.) |
| **Term Frequency (TF)** | Count word occurrences to build vectors |
| **Cosine Similarity** | Measure angle between vectors to find best match |

---

## 💬 Sample Questions to Try

- What is artificial intelligence?
- How does machine learning work?
- What is deep learning?
- Tell me about NLP
- What is a neural network?
- Explain blockchain
- What is cloud computing?

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla — no libraries needed)

---

## 👤 Author

**Internship at CodeAlpha**
Task: Artificial Intelligence — Task 2

---

*Built with ❤️ for CodeAlpha AI Internship 2025*
