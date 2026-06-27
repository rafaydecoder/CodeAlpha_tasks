// =============================================
//  AI FAQ Chatbot — CodeAlpha Internship Task 2
//  app.js — Chat UI Logic
// =============================================

// ---- DOM Elements ----
const chatbox    = document.getElementById('chatbox');
const userInput  = document.getElementById('userInput');
const sendBtn    = document.getElementById('sendBtn');
const qCountEl   = document.getElementById('qCount');
const accEl      = document.getElementById('accEl');
const sugsEl     = document.getElementById('sugs');

// ---- State ----
let totalQuestions  = 0;
let totalScore      = 0;

// ---- Init: Welcome Message ----
window.addEventListener('DOMContentLoaded', () => {
  addBotMessage(
    "👋 Hi! I'm your AI & Technology FAQ Chatbot. I use NLP and Cosine Similarity to find the best answer for your question. Ask me anything about Artificial Intelligence, Machine Learning, Deep Learning, NLP, and more!",
    null
  );
});

// ---- Suggestion Chips ----
sugsEl.querySelectorAll('.sug').forEach(btn => {
  btn.addEventListener('click', () => {
    userInput.value = btn.textContent;
    handleSend();
  });
});

// ---- Send Button & Enter Key ----
sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSend();
});

// ---- Main Send Handler ----
function handleSend() {
  const text = userInput.value.trim();
  if (!text) return;

  userInput.value = '';
  addUserMessage(text);
  sendBtn.disabled = true;

  // Show typing indicator
  const typingEl = addTypingIndicator();

  // Simulate processing delay (realistic feel)
  setTimeout(() => {
    typingEl.remove();

    const { faq, score } = findBestMatch(text);

    if (!faq || score === 0) {
      addBotMessage(
        "🤔 I couldn't find a relevant answer. Try asking about AI, Machine Learning, Deep Learning, NLP, neural networks, Python, or cloud computing!",
        null
      );
    } else if (score < 0.08) {
      addBotMessage(
        "🤔 I'm not sure about that one. Try rephrasing your question! You can ask about topics like: AI, ML, deep learning, NLP, chatbots, neural networks, blockchain, or cloud computing.",
        null
      );
    } else {
      addBotMessage("💡 " + faq.a, score);
    }

    // Update stats
    totalQuestions++;
    totalScore += (score || 0);
    qCountEl.textContent = totalQuestions;
    accEl.textContent    = Math.round((totalScore / totalQuestions) * 100) + '%';

    sendBtn.disabled = false;
    userInput.focus();
  }, 900);
}

// ---- Add User Message ----
function addUserMessage(text) {
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `
    <div class="bubble user">${escapeHtml(text)}</div>
    <div class="avatar user-av">👤</div>
  `;
  chatbox.appendChild(div);
  scrollToBottom();
}

// ---- Add Bot Message ----
function addBotMessage(text, score) {
  const div = document.createElement('div');
  div.className = 'msg bot';

  const scoreBadge = (score !== null && score !== undefined)
    ? `<span class="score">Match Score: ${Math.round(score * 100)}%</span>`
    : '';

  div.innerHTML = `
    <div class="avatar bot-av">🤖</div>
    <div class="bubble bot">${escapeHtml(text)}${scoreBadge}</div>
  `;
  chatbox.appendChild(div);
  scrollToBottom();
}

// ---- Add Typing Indicator ----
function addTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.innerHTML = `
    <div class="avatar bot-av">🤖</div>
    <div class="typing">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  `;
  chatbox.appendChild(div);
  scrollToBottom();
  return div;
}

// ---- Helpers ----
function scrollToBottom() {
  chatbox.scrollTop = chatbox.scrollHeight;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
