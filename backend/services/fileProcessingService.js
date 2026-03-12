const fs = require('fs');
const path = require('path');
const Job = require('../models/Job');
const Result = require('../models/Result');

/**
 * File Processing Service
 * Encapsulates all text extraction and analysis business logic.
 * Used by the background worker to process uploaded files.
 */

// Stop words to filter from keyword extraction
const STOP_WORDS = new Set([
  'a','an','the','and','or','but','in','on','at','to','for','of','with',
  'by','from','up','about','into','through','during','is','are','was','were',
  'be','been','being','have','has','had','do','does','did','will','would',
  'could','should','may','might','must','shall','can','this','that','these',
  'those','i','you','he','she','it','we','they','what','which','who','whom',
  'how','when','where','why','all','both','each','few','more','most','other',
  'some','such','no','not','only','same','so','than','too','very','just',
  'as','if','while','although','because','since','unless','until','after',
  'before','even','still','yet','also','then','thus','hence','therefore',
]);

/**
 * Extract raw text from a file (PDF or TXT).
 * @param {string} filePath
 * @param {string} originalName
 * @returns {Promise<string>}
 */
async function extractText(filePath, originalName) {
  const ext = path.extname(originalName).toLowerCase();
  if (ext === '.txt') {
    return fs.readFileSync(filePath, 'utf-8');
  }
  if (ext === '.pdf') {
    const pdfParse = require('pdf-parse');
    const buffer = fs.readFileSync(filePath);
    const data = await pdfParse(buffer);
    return data.text;
  }
  throw new Error(`Unsupported file type: ${ext}`);
}

/**
 * Count total words in a text string.
 * @param {string} text
 * @returns {number}
 */
function countWords(text) {
  return text.match(/\b\w+\b/g)?.length || 0;
}

/**
 * Count non-empty paragraphs in a text string.
 * @param {string} text
 * @returns {number}
 */
function countParagraphs(text) {
  return text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length || 1;
}

/**
 * Extract the most frequent non-stop-word keywords from text.
 * @param {string} text
 * @param {number} topN
 * @returns {string[]}
 */
function extractKeywords(text, topN = 10) {
  const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const freq = {};
  for (const word of words) {
    if (!STOP_WORDS.has(word)) {
      freq[word] = (freq[word] || 0) + 1;
    }
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word]) => word);
}

/**
 * Main processing pipeline: extract → analyse → persist.
 * Reports progress back to the DB at each stage via the Job model.
 *
 * @param {string} jobId
 * @param {string} fileId
 * @param {string} filePath
 * @param {string} originalName
 * @returns {Promise<{ wordCount: number, paragraphCount: number, keywords: string[] }>}
 */
async function processFile(jobId, fileId, filePath, originalName) {
  Job.updateStatus(jobId, 'processing', 10);

  // Stage 1 — Text extraction
  const text = await extractText(filePath, originalName);
  Job.updateStatus(jobId, 'processing', 40);

  // Stage 2 — Word count
  const wordCount = countWords(text);
  Job.updateStatus(jobId, 'processing', 60);

  // Stage 3 — Paragraph count
  const paragraphCount = countParagraphs(text);
  Job.updateStatus(jobId, 'processing', 80);

  // Stage 4 — Keyword extraction
  const keywords = extractKeywords(text);
  Job.updateStatus(jobId, 'processing', 90);

  // Stage 5 — Persist results
  Result.create(jobId, wordCount, paragraphCount, keywords);
  Job.updateStatus(jobId, 'completed', 100);

  console.log(`✅ Job ${jobId} completed: ${wordCount} words, ${paragraphCount} paragraphs`);
  return { wordCount, paragraphCount, keywords };
}

module.exports = { processFile, extractText, countWords, countParagraphs, extractKeywords };
