// =============================================
//  AI FAQ Chatbot — CodeAlpha Internship Task 2
//  nlp.js — NLP Engine
//  Includes: Preprocessing, Tokenization,
//            Stop Word Removal, Cosine Similarity
// =============================================

// ---- Stop Words List ----
const STOPWORDS = new Set([
  'i','me','my','myself','we','our','ours','ourselves','you','your','yours',
  'yourself','he','him','his','himself','she','her','hers','herself','it',
  'its','itself','they','them','their','theirs','themselves','what','which',
  'who','whom','this','that','these','those','am','is','are','was','were',
  'be','been','being','have','has','had','having','do','does','did','doing',
  'a','an','the','and','but','if','or','because','as','until','while','of',
  'at','by','for','with','about','against','between','into','through',
  'during','before','after','above','below','to','from','up','down','in',
  'out','on','off','over','under','again','further','then','once','here',
  'there','when','where','why','how','all','both','each','few','more','most',
  'other','some','such','no','nor','not','only','own','same','so','than',
  'too','very','s','t','can','will','just','don','should','now','d','ll',
  'm','o','re','ve','y','ain','aren','couldn','didn','doesn','hadn','hasn',
  'haven','isn','ma','mightn','mustn','needn','shan','shouldn','wasn',
  'weren','won','wouldn','tell','explain','define','give','please','could',
  'would','like','know','understand','mean'
]);

/**
 * Preprocess text:
 * 1. Lowercase
 * 2. Remove punctuation/special chars
 * 3. Tokenize (split into words)
 * 4. Remove stop words
 * 5. Remove very short tokens
 */
function preprocess(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 1 && !STOPWORDS.has(word));
}

/**
 * Build Term Frequency vector from token array
 * Returns: { word: count, ... }
 */
function termFrequency(tokens) {
  const tf = {};
  tokens.forEach(token => {
    tf[token] = (tf[token] || 0) + 1;
  });
  return tf;
}

/**
 * Cosine Similarity between two TF vectors
 * Formula: dot(A,B) / (|A| * |B|)
 * Returns: float between 0 and 1
 */
function cosineSimilarity(vec1, vec2) {
  const allKeys = new Set([...Object.keys(vec1), ...Object.keys(vec2)]);
  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  allKeys.forEach(key => {
    const v1 = vec1[key] || 0;
    const v2 = vec2[key] || 0;
    dotProduct  += v1 * v2;
    magnitude1  += v1 * v1;
    magnitude2  += v2 * v2;
  });

  if (magnitude1 === 0 || magnitude2 === 0) return 0;
  return dotProduct / (Math.sqrt(magnitude1) * Math.sqrt(magnitude2));
}

/**
 * Find the best matching FAQ for user query
 * Uses cosine similarity on TF vectors
 * Returns: { faq, score }
 */
function findBestMatch(userQuery) {
  const userTokens = preprocess(userQuery);
  const userVec    = termFrequency(userTokens);

  let bestScore = 0;
  let bestFAQ   = null;

  FAQS.forEach(faq => {
    const faqTokens = preprocess(faq.q);
    const faqVec    = termFrequency(faqTokens);
    const score     = cosineSimilarity(userVec, faqVec);

    if (score > bestScore) {
      bestScore = score;
      bestFAQ   = faq;
    }
  });

  return { faq: bestFAQ, score: bestScore };
}
