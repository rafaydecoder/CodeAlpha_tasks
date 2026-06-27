// =============================================
//  Language Translator — CodeAlpha Internship
//  app.js — All logic here
// =============================================

// Language name map
const LANG_NAMES = {
  'en': 'English',
  'ur': 'Urdu',
  'ar': 'Arabic',
  'hi': 'Hindi',
  'fr': 'French',
  'de': 'German',
  'es': 'Spanish',
  'zh-CN': 'Chinese',
  'tr': 'Turkish',
  'ru': 'Russian',
  'ja': 'Japanese',
  'ko': 'Korean',
  'pt': 'Portuguese',
  'it': 'Italian'
};

// DOM Elements
const srcLang      = document.getElementById('S');
const tgtLang      = document.getElementById('T');
const inputText    = document.getElementById('I');
const translateBtn = document.getElementById('GB');
const loader       = document.getElementById('LD');
const resultCard   = document.getElementById('RB');
const resultText   = document.getElementById('RT');
const resultLang   = document.getElementById('RL');
const errorBox     = document.getElementById('EB');
const copyBtn      = document.getElementById('CP');
const speakBtn     = document.getElementById('SP');
const clearBtn     = document.getElementById('CL');
const swapBtn      = document.getElementById('SW');
const charCount    = document.getElementById('CC');
const translateCount = document.getElementById('SC');

let totalTranslations = 0;

// ---- Character Counter ----
inputText.addEventListener('input', () => {
  charCount.textContent = inputText.value.length + ' characters';
});

// ---- Clear Button ----
clearBtn.addEventListener('click', () => {
  inputText.value = '';
  charCount.textContent = '0 characters';
  resultCard.style.display = 'none';
  errorBox.style.display = 'none';
});

// ---- Swap Languages ----
swapBtn.addEventListener('click', () => {
  const temp = srcLang.value;
  srcLang.value = tgtLang.value;
  tgtLang.value = temp;

  // Also swap textarea and result text if result exists
  if (resultText.textContent) {
    inputText.value = resultText.textContent;
    charCount.textContent = inputText.value.length + ' characters';
    resultCard.style.display = 'none';
  }
});

// ---- Translate Function ----
translateBtn.addEventListener('click', async () => {
  const text = inputText.value.trim();

  // Validation
  if (!text) {
    showError('Please enter some text to translate.');
    return;
  }
  if (srcLang.value === tgtLang.value) {
    showError('Source and target languages must be different.');
    return;
  }

  // Reset UI
  errorBox.style.display = 'none';
  resultCard.style.display = 'none';
  loader.style.display = 'block';
  translateBtn.disabled = true;

  try {
    // Google Translate free endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${srcLang.value}&tl=${tgtLang.value}&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    const data = await response.json();

    // Build translated string
    let translated = '';
    data[0].forEach(item => {
      if (item[0]) translated += item[0];
    });

    // Show result
    resultText.textContent = translated;
    resultLang.textContent = LANG_NAMES[srcLang.value] + ' → ' + LANG_NAMES[tgtLang.value];
    resultCard.style.display = 'block';

    // Update counter
    totalTranslations++;
    translateCount.textContent = totalTranslations;

  } catch (err) {
    showError('Translation failed. Please check your internet connection and try again.');
  } finally {
    loader.style.display = 'none';
    translateBtn.disabled = false;
  }
});

// ---- Copy Button ----
copyBtn.addEventListener('click', () => {
  if (!resultText.textContent) return;

  navigator.clipboard.writeText(resultText.textContent).then(() => {
    copyBtn.textContent = '✅ Copied!';
    setTimeout(() => {
      copyBtn.textContent = '📋 Copy';
    }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const el = document.createElement('textarea');
    el.value = resultText.textContent;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    copyBtn.textContent = '✅ Copied!';
    setTimeout(() => { copyBtn.textContent = '📋 Copy'; }, 2000);
  });
});

// ---- Listen / TTS Button ----
speakBtn.addEventListener('click', () => {
  if (!resultText.textContent) return;

  const utterance = new SpeechSynthesisUtterance(resultText.textContent);
  utterance.lang = tgtLang.value;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
});

// ---- Show Error Helper ----
function showError(message) {
  errorBox.textContent = '⚠ ' + message;
  errorBox.style.display = 'block';
}
