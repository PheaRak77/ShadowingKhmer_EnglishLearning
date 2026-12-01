import dns from 'dns';
import { execFile } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { buildGeminiConfig, getConfiguredGeminiModels } from './geminiService.js';

dns.setDefaultResultOrder('ipv4first');
dotenv.config();

const execFileAsync = promisify(execFile);

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

// Maximum supported video duration: 4 minutes (240 seconds)
export const MAX_VIDEO_DURATION_SECONDS = 240;

function safeParseJson(rawText) {
  const cleaned = String(rawText || '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const startObj = cleaned.indexOf('{');
    const endObj = cleaned.lastIndexOf('}');
    if (startObj !== -1 && endObj > startObj) {
      return JSON.parse(cleaned.slice(startObj, endObj + 1));
    }
    const startArr = cleaned.indexOf('[');
    const endArr = cleaned.lastIndexOf(']');
    if (startArr !== -1 && endArr > startArr) {
      return JSON.parse(cleaned.slice(startArr, endArr + 1));
    }
    throw new Error('AI returned malformed JSON.');
  }
}

export async function parseManualTranscript(rawText, videoId) {
  const trimmed = String(rawText || '').trim();
  const videoTitle = await fetchVideoTitleOembed(videoId);

  // If user pasted VTT/SRT timestamps, use our VTT parser
  if (trimmed.includes('-->')) {
    const parsed = parseVttAndMergeSentences(trimmed);
    if (parsed.length > 0) {
      parsed.videoTitle = videoTitle;
      return parsed;
    }
  }

  // Otherwise split plain English transcript into clean sentences with evenly paced timestamps
  const rawSentences = trimmed
    .replace(/\r\n/g, ' ')
    .replace(/\n+/g, ' ')
    .match(/[^.?!]+[.?!]+["']?|[^.?!]+$/g) || [];

  const sentences = rawSentences
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 100)
    .map((text, idx) => {
      const start = Number((idx * 4.5).toFixed(2));
      const end = Number(((idx + 1) * 4.5).toFixed(2));
      const formatted = text.charAt(0).toUpperCase() + text.slice(1);
      return {
        start_time: start,
        end_time: end,
        english_text: /[.?!]["']?$/.test(formatted) ? formatted : `${formatted}.`,
      };
    });

  sentences.videoTitle = videoTitle;
  return sentences;
}

export function extractYouTubeId(url) {
  if (!url) return null;
  const regex =
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i;
  const match = url.trim().match(regex);
  if (match && match[1]) return match[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(url.trim())) return url.trim();
  return null;
}

function parseTimestampToSeconds(timestampStr) {
  if (typeof timestampStr === 'number') return Number(timestampStr.toFixed(2));
  const str = String(timestampStr || '0').trim();
  if (/^\d+(\.\d+)?$/.test(str)) return Number(parseFloat(str).toFixed(2));

  const parts = str.split(':');
  let hours = 0;
  let minutes = 0;
  let seconds = 0;

  if (parts.length === 3) {
    hours = parseFloat(parts[0]) || 0;
    minutes = parseFloat(parts[1]) || 0;
    seconds = parseFloat(parts[2].replace(',', '.')) || 0;
  } else if (parts.length === 2) {
    minutes = parseFloat(parts[0]) || 0;
    seconds = parseFloat(parts[1].replace(',', '.')) || 0;
  }
  return Number((hours * 3600 + minutes * 60 + seconds).toFixed(2));
}

export function parseVttAndMergeSentences(vttContent) {
  const lines = vttContent.replace(/\r\n/g, '\n').split('\n');
  const rawCues = [];
  const timeRegex =
    /((?:\d{2}:)?\d{2}:\d{2}[.,]\d{3})\s*-->\s*((?:\d{2}:)?\d{2}:\d{2}[.,]\d{3})/;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    const match = line.match(timeRegex);
    if (match) {
      const start = parseTimestampToSeconds(match[1]);
      const end = parseTimestampToSeconds(match[2]);
      i++;
      const textLines = [];
      while (i < lines.length && lines[i].trim() !== '' && !lines[i].includes('-->')) {
        const cleanedLine = lines[i]
          .replace(/<\d{2}:\d{2}:\d{2}\.\d{3}>/g, '')
          .replace(/<\/?c[^>]*>/g, '')
          .replace(/<\/?[^>]+(>|$)/g, '')
          .replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/\[.*?\]/g, '')
          .trim();
        if (cleanedLine) {
          textLines.push(cleanedLine);
        }
        i++;
      }

      if (textLines.length > 0 && end > start && start <= MAX_VIDEO_DURATION_SECONDS) {
        const combinedCueText = textLines.join(' ').replace(/\s+/g, ' ').trim();
        if (combinedCueText) {
          rawCues.push({
            start,
            end: Math.min(end, MAX_VIDEO_DURATION_SECONDS + 5),
            text: combinedCueText,
          });
        }
      }
    } else {
      i++;
    }
  }

  // Deduplicate rolling YouTube auto-generated captions
  const deduplicatedCues = [];
  for (const cue of rawCues) {
    if (deduplicatedCues.length === 0) {
      deduplicatedCues.push({ ...cue });
      continue;
    }
    const prev = deduplicatedCues[deduplicatedCues.length - 1];
    if (cue.text === prev.text) {
      prev.end = Math.max(prev.end, cue.end);
    } else if (cue.text.startsWith(prev.text) && cue.start - prev.start < 4) {
      prev.text = cue.text;
      prev.end = Math.max(prev.end, cue.end);
    } else if (prev.text.endsWith(cue.text)) {
      prev.end = Math.max(prev.end, cue.end);
    } else {
      deduplicatedCues.push({ ...cue });
    }
  }

  // Merge cues and split cleanly on sentence boundaries (., ?, !) or natural 14-word / pause breaks
  const mergedSentences = [];
  let bufferText = '';
  let bufferStart = null;
  let bufferEnd = null;
  let prevCueEnd = null;

  const flushBufferSegment = (text, startTime, endTime) => {
    let formatted = text.replace(/\s+/g, ' ').trim();
    if (!formatted) return;
    if (!/[.?!]["']?$/.test(formatted)) {
      formatted += '.';
    }
    formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    mergedSentences.push({
      start_time: Number(startTime.toFixed(2)),
      end_time: Number(Math.max(startTime + 0.8, endTime).toFixed(2)),
      english_text: formatted,
    });
  };

  for (const cue of deduplicatedCues) {
    // Split on noticeable speech pauses when unpunctuated buffer already has enough words
    if (
      bufferText &&
      prevCueEnd !== null &&
      cue.start - prevCueEnd >= 1.2 &&
      bufferText.trim().split(/\s+/).filter(Boolean).length >= 5
    ) {
      flushBufferSegment(bufferText, bufferStart ?? prevCueEnd, bufferEnd ?? prevCueEnd);
      bufferText = '';
      bufferStart = null;
      bufferEnd = null;
    }
    prevCueEnd = cue.end;

    if (bufferStart === null) {
      bufferStart = cue.start;
    }
    bufferEnd = cue.end;

    let textToAppend = cue.text;
    if (bufferText) {
      const currentWords = bufferText.split(' ');
      const cueWords = textToAppend.split(' ');
      const maxOverlap = Math.min(currentWords.length, cueWords.length, 20);
      for (let overlap = maxOverlap; overlap >= 1; overlap--) {
        const suffix = currentWords.slice(-overlap).join(' ').toLowerCase();
        const prefix = cueWords.slice(0, overlap).join(' ').toLowerCase();
        if (suffix === prefix) {
          textToAppend = cueWords.slice(overlap).join(' ');
          break;
        }
      }
    }

    if (textToAppend) {
      bufferText = bufferText ? `${bufferText} ${textToAppend}` : textToAppend;
    }

    const parts = bufferText.match(/[^.?!]+[.?!]+["']?|[^.?!]+$/g) || [bufferText];
    const bufferWords = bufferText.trim().split(/\s+/).filter(Boolean).length;

    if (parts.length > 1 || /[.?!]["']?$/.test(bufferText.trim()) || bufferWords >= 14) {
      const totalChars = Math.max(1, bufferText.length);
      const totalDuration = Math.max(0.5, bufferEnd - bufferStart);
      let runningStart = bufferStart;
      let leftover = '';

      for (let pIdx = 0; pIdx < parts.length; pIdx++) {
        const part = parts[pIdx].trim();
        if (!part) continue;

        const isComplete = /[.?!]["']?$/.test(part);
        const wordCount = part.split(/\s+/).filter(Boolean).length;

        if (isComplete || wordCount >= 14) {
          const share = part.length / totalChars;
          const segEnd = Number(
            Math.min(bufferEnd, runningStart + Math.max(0.8, totalDuration * share)).toFixed(2)
          );
          flushBufferSegment(part, runningStart, segEnd);
          runningStart = segEnd;
        } else {
          leftover = part;
        }
      }

      if (leftover) {
        bufferText = leftover;
        bufferStart = runningStart;
      } else {
        bufferText = '';
        bufferStart = null;
        bufferEnd = null;
      }
    }
  }

  if (bufferText.trim()) {
    flushBufferSegment(bufferText, bufferStart ?? 0, bufferEnd ?? (bufferStart ?? 0) + 3);
  }

  // Clamp overlapping sentence end_times cleanly against the next sentence's start_time for instant subtitle sync
  for (let idx = 0; idx < mergedSentences.length - 1; idx++) {
    const cur = mergedSentences[idx];
    const next = mergedSentences[idx + 1];
    if (next.start_time > cur.start_time + 0.3 && cur.end_time > next.start_time) {
      cur.end_time = Number(next.start_time.toFixed(2));
    }
  }

  return mergedSentences.filter((s) => s.start_time <= MAX_VIDEO_DURATION_SECONDS).slice(0, 100);
}

// Fetch video title via YouTube oEmbed (noembed.com) - never blocked on cloud servers
async function fetchVideoTitleOembed(videoId) {
  try {
    const res = await fetch(
      `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`,
      { signal: AbortSignal.timeout(4000) }
    );
    if (!res.ok) return '';
    const data = await res.json();
    return (data.title || '').trim();
  } catch {
    return '';
  }
}

// Strict English-only transcript validator (rejects Hindi/Devanagari, Thai, Chinese, Arabic, etc.)
export function isValidEnglishTranscript(sentences) {
  if (!Array.isArray(sentences) || sentences.length === 0) return false;
  const combined = sentences.map((s) => String(s?.english_text || '')).join(' ');
  const allLetters = combined.match(/\p{L}/gu) || [];
  if (allLetters.length < 12) return false;
  const latinLetters = combined.match(/[A-Za-z]/g) || [];
  const latinRatio = latinLetters.length / allLetters.length;
  return latinRatio >= 0.75;
}

export async function parsePrefetchedVtt(vttContent, videoId, prefetchedTitle = '') {
  if (!vttContent || typeof vttContent !== 'string' || !vttContent.trim()) {
    return null;
  }
  const sentences = parseVttAndMergeSentences(vttContent.slice(0, 500000));
  if (!sentences || sentences.length === 0 || !isValidEnglishTranscript(sentences)) {
    return null;
  }
  sentences.videoTitle =
    (prefetchedTitle || '').trim() || (await fetchVideoTitleOembed(videoId));
  return sentences;
}

const INNERTUBE_CLIENTS = [
  {
    name: 'IOS',
    userAgent: 'com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)',
    context: {
      clientName: 'IOS',
      clientVersion: '20.10.4',
      deviceMake: 'Apple',
      deviceModel: 'iPhone16,2',
      hl: 'en',
      gl: 'US',
    },
  },
  {
    name: 'ANDROID',
    userAgent: 'com.google.android.youtube/20.10.38 (Linux; U; Android 15) gzip',
    context: {
      clientName: 'ANDROID',
      clientVersion: '20.10.38',
      androidSdkVersion: 35,
      hl: 'en',
      gl: 'US',
    },
  },
];

// Tier 1 (Fastest ~0.3s): Direct YouTube InnerTube IOS + ANDROID API caption extraction
async function fetchCaptionsViaInnerTubeIOS(videoId) {
  let lastError = 'No English captions returned by InnerTube';

  for (const client of INNERTUBE_CLIENTS) {
    try {
      const playerRes = await fetch('https://www.youtube.com/youtubei/v1/player', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': client.userAgent,
        },
        body: JSON.stringify({
          videoId,
          context: { client: client.context },
        }),
        signal: AbortSignal.timeout(4500),
      });

      if (!playerRes.ok) {
        lastError = `${client.name} HTTP ${playerRes.status}`;
        continue;
      }

      const playerData = await playerRes.json();
      const tracks = playerData?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
      if (tracks.length === 0) {
        lastError = `${client.name} returned 0 tracks (${playerData?.playabilityStatus?.status || 'UNKNOWN'})`;
        continue;
      }

      // Prefer human English captions first, then auto-generated ('asr'), then any en*
      const englishTrack =
        tracks.find((t) => /^en(-|$)/i.test(t.languageCode) && t.kind !== 'asr') ||
        tracks.find((t) => /^en(-|$)/i.test(t.languageCode)) ||
        tracks.find((t) => (t.languageCode || '').toLowerCase().startsWith('en'));

      if (!englishTrack?.baseUrl) {
        lastError = `${client.name}: no English caption track`;
        continue;
      }

      const vttUrl = englishTrack.baseUrl.includes('fmt=')
        ? englishTrack.baseUrl
        : `${englishTrack.baseUrl}&fmt=vtt`;

      const vttRes = await fetch(vttUrl, {
        headers: { 'User-Agent': client.userAgent },
        signal: AbortSignal.timeout(4500),
      });
      if (!vttRes.ok) {
        lastError = `${client.name} VTT HTTP ${vttRes.status}`;
        continue;
      }

      const vttContent = await vttRes.text();
      if (!vttContent || !vttContent.trim()) {
        lastError = `${client.name} returned empty VTT`;
        continue;
      }

      const sentences = parseVttAndMergeSentences(vttContent);
      if (!sentences || sentences.length === 0) {
        lastError = `${client.name} parsed 0 spoken sentences`;
        continue;
      }

      sentences.videoTitle =
        (playerData?.videoDetails?.title || '').trim() || (await fetchVideoTitleOembed(videoId));
      return sentences;
    } catch (err) {
      lastError = `${client.name}: ${err.message}`;
    }
  }

  throw new Error(lastError);
}

// Cloud Fallback Extraction via Gemini native YouTube ingestion (fast LOW_RES English-only extraction; translation runs in parallel afterwards)
async function extractTranscriptViaGeminiCloud(videoId) {
  if (!ai) {
    throw new Error('GEMINI_API_KEY is required for cloud YouTube caption extraction.');
  }

  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const titlePromise = fetchVideoTitleOembed(videoId);

  const prompt = `Listen to the spoken English audio (0s to 240s) of this YouTube video and transcribe it into strict JSON:
{"sentences":[{"start_time":0.0,"end_time":4.0,"english_text":"..."}]}
CRITICAL RULES:
- Output ONLY standard English using ASCII Latin letters (A-Z).
- NEVER output Hindi, Devanagari, or any non-English script even if the video has an Indian accent.
- Split cleanly by sentence and keep timestamps accurate.`;

  const callSingleModel = async (modelName, timeoutMs) => {
    const config = buildGeminiConfig(modelName, {
      mediaResolution: 'MEDIA_RESOLUTION_LOW',
    });

    const res = await Promise.race([
      ai.models.generateContent({
        model: modelName,
        contents: [
          {
            fileData: { fileUri: canonicalUrl },
            videoMetadata: { fps: 0.2, startOffset: '0s', endOffset: '240s' },
          },
          { text: prompt },
        ],
        config,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error(`${modelName} timeout`)), timeoutMs)
      ),
    ]);

    const rawText = typeof res.text === 'function' ? res.text() : res.text;
    const parsed = safeParseJson(rawText);
    const list = Array.isArray(parsed) ? parsed : parsed.sentences || [];

    const normalized = list
      .map((item, idx) => {
        const start = parseTimestampToSeconds(item.start_time ?? item.s ?? idx * 4);
        const end = Math.max(
          start + 1.5,
          parseTimestampToSeconds(item.end_time ?? item.e ?? start + 4)
        );
        const text = String(item.english_text || item.t || item.text || '').trim();
        return { start_time: start, end_time: end, english_text: text };
      })
      .filter((s) => s.english_text && s.start_time <= MAX_VIDEO_DURATION_SECONDS)
      .slice(0, 100);

    if (normalized.length === 0 || !isValidEnglishTranscript(normalized)) {
      throw new Error(`${modelName} did not return valid English sentences`);
    }
    return { normalized, modelName };
  };

  // Cap cloud fallback tightly at 22s so the UI never hangs forever if Gemini is overloaded
  const modelsToTry = getConfiguredGeminiModels().chains.videoFallback;
  const cloudDeadline = Date.now() + 22000;
  let winner = null;
  let lastErr = null;
  for (const modelName of modelsToTry) {
    const remainingMs = cloudDeadline - Date.now();
    if (remainingMs <= 1500) break;
    try {
      winner = await callSingleModel(modelName, Math.min(12000, remainingMs));
      if (winner) break;
    } catch (err) {
      lastErr = err;
      console.warn(`Gemini extraction (${modelName}) warning:`, err.message?.slice(0, 140));
    }
  }

  if (!winner) {
    throw new Error(
      process.env.SUPADATA_API_KEY
        ? `Could not extract captions automatically (${
            lastErr?.status || lastErr?.message?.slice(0, 50) || 'Gemini busy'
          }). Please ensure the YouTube video is public and has spoken English.`
        : `YouTube blocked cloud extraction and Google Gemini is busy (${
            lastErr?.status || lastErr?.message?.slice(0, 50) || '503'
          }). Add SUPADATA_API_KEY on Render for reliable 1-second link-only extraction.`
    );
  }

  const videoTitle = await titlePromise;
  const { normalized, modelName } = winner;
  console.log(`⚡ Fastest AI winner: ${modelName} (${normalized.length} sentences)`);
  normalized.videoTitle = videoTitle;
  return normalized;
}

// Tier 0 (Recommended Cloud Production ~0.6s, never blocked by YouTube): Supadata Transcript API
// Automatically rejects non-English auto-captions (e.g., Hindi Devanagari on Indian English channels)
// and falls back to AI English speech-to-text (mode=generate) when needed.
async function fetchSupadataSegments(apiKey, videoUrl, mode = 'auto') {
  const endpoint = `https://api.supadata.ai/v1/transcript?url=${encodeURIComponent(
    videoUrl
  )}&lang=en&mode=${mode}`;

  const res = await fetch(endpoint, {
    headers: { 'x-api-key': apiKey },
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok && res.status !== 202) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Supadata (${mode}) HTTP ${res.status}: ${errText.slice(0, 120)}`);
  }

  let data = await res.json();

  // If Supadata returns 202 Accepted (AI speech-to-text job), poll until completed (up to 22s)
  if (res.status === 202 && data?.jobId) {
    const pollDeadline = Date.now() + 22000;
    while (Date.now() < pollDeadline) {
      await new Promise((r) => setTimeout(r, 1500));
      const jobRes = await fetch(
        `https://api.supadata.ai/v1/transcript/${encodeURIComponent(data.jobId)}`,
        {
          headers: { 'x-api-key': apiKey },
          signal: AbortSignal.timeout(6000),
        }
      );
      if (!jobRes.ok) continue;
      const jobData = await jobRes.json();
      if (jobData?.status === 'completed' && Array.isArray(jobData.content)) {
        data = jobData;
        break;
      }
      if (jobData?.status === 'failed') {
        throw new Error(jobData.error || 'Supadata transcription job failed');
      }
    }
  }

  const rawSegments = Array.isArray(data?.content) ? data.content : [];
  if (rawSegments.length === 0) {
    throw new Error(`Supadata (${mode}) returned 0 transcript segments`);
  }

  const formatVttTime = (sec) => {
    const clamped = Math.max(0, sec);
    const hrs = String(Math.floor(clamped / 3600)).padStart(2, '0');
    const mins = String(Math.floor((clamped % 3600) / 60)).padStart(2, '0');
    const secs = (clamped % 60).toFixed(3).padStart(6, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  const syntheticVtt = [
    'WEBVTT',
    '',
    ...rawSegments
      .filter((seg) => seg && seg.text && Number(seg.offset || 0) / 1000 <= MAX_VIDEO_DURATION_SECONDS)
      .map((seg) => {
        const startSec = Number(seg.offset || 0) / 1000;
        const durSec = Math.max(0.8, Number(seg.duration || 2500) / 1000);
        const cleanText = String(seg.text)
          .replace(/^(?:>>|&gt;&gt;)+\s*/gi, '')
          .replace(/\s*>>+\s*/g, ' ')
          .replace(/\r?\n/g, ' ')
          .trim();
        return `${formatVttTime(startSec)} --> ${formatVttTime(startSec + durSec)}\n${cleanText}\n`;
      }),
  ].join('\n');

  const sentences = parseVttAndMergeSentences(syntheticVtt);
  const detectedLang = String(data?.lang || '').toLowerCase();
  return { sentences, detectedLang };
}

async function fetchTranscriptViaSupadata(videoId) {
  const apiKey = (process.env.SUPADATA_API_KEY || '').trim();
  if (!apiKey) return null;

  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const titlePromise = fetchVideoTitleOembed(videoId);

  // Step 1: Fast native/auto mode
  const autoResult = await fetchSupadataSegments(apiKey, videoUrl, 'auto');
  const autoLangOk = !autoResult.detectedLang || autoResult.detectedLang.startsWith('en');

  if (
    autoLangOk &&
    autoResult.sentences &&
    autoResult.sentences.length > 0 &&
    isValidEnglishTranscript(autoResult.sentences)
  ) {
    autoResult.sentences.videoTitle = (await titlePromise) || `English Lesson (${videoId})`;
    return autoResult.sentences;
  }

  // Step 2: Native YouTube caption was non-English (e.g., Hindi auto-captions on an English story).
  // Force AI English speech-to-text transcription directly from the video's audio!
  console.warn(
    `⚠️ Supadata auto returned non-English transcript (lang="${
      autoResult.detectedLang || 'unknown'
    }") for ${videoId}; retrying with AI English transcription (mode=generate)...`
  );
  const genResult = await fetchSupadataSegments(apiKey, videoUrl, 'generate');
  if (
    genResult.sentences &&
    genResult.sentences.length > 0 &&
    isValidEnglishTranscript(genResult.sentences)
  ) {
    genResult.sentences.videoTitle = (await titlePromise) || `English Lesson (${videoId})`;
    return genResult.sentences;
  }

  throw new Error(
    `Supadata returned non-English captions (${autoResult.detectedLang || 'non-Latin script'})`
  );
}

export async function fetchYoutubeCaptionsWithYtDlp(videoUrl, videoId) {
  // Tier 0 (Recommended Cloud Production ~0.6s): Supadata Transcript API when SUPADATA_API_KEY is configured
  if (process.env.SUPADATA_API_KEY) {
    try {
      const supaStart = Date.now();
      const supaSentences = await fetchTranscriptViaSupadata(videoId);
      if (supaSentences && supaSentences.length > 0) {
        console.log(
          `⚡ Supadata extracted ${supaSentences.length} sentences for ${videoId} in ${
            Date.now() - supaStart
          }ms`
        );
        return supaSentences;
      }
    } catch (supaErr) {
      console.warn(`Supadata skipped for ${videoId}:`, supaErr.message);
    }
  }

  // Tier 1 (0.3s on non-blocked/local IPs): Direct YouTube InnerTube IOS/ANDROID API
  try {
    const fastStart = Date.now();
    const fastSentences = await fetchCaptionsViaInnerTubeIOS(videoId);
    if (isValidEnglishTranscript(fastSentences)) {
      console.log(
        `⚡ InnerTube IOS extracted ${fastSentences.length} sentences for ${videoId} in ${
          Date.now() - fastStart
        }ms`
      );
      return fastSentences;
    }
    console.warn(`InnerTube IOS returned non-English script for ${videoId}; skipping.`);
  } catch (innerTubeErr) {
    console.warn(`InnerTube IOS skipped for ${videoId}:`, innerTubeErr.message);
  }

  // On Render cloud servers, yt-dlp hits YouTube bot checks; jump straight to Gemini video fallback
  if (process.env.RENDER === 'true') {
    console.log(`☁️ Render fallback: using Gemini native YouTube extraction for ${videoId}...`);
    return await extractTranscriptViaGeminiCloud(videoId);
  }

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), `ytdlp-${videoId}-`));
  const outputTemplate = path.join(tempDir, '%(id)s.%(ext)s');
  const titleFile = path.join(tempDir, 'title.txt');
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;

  try {
    // Attempt 1: Fast yt-dlp with android client (wrapped in try/catch so cloud bot-blocks don't crash)
    try {
      await execFileAsync(
        'yt-dlp',
        [
          '-4',
          '--js-runtimes',
          'node',
          '--extractor-args',
          'youtube:player_client=android;player_skip=webpage,configs',
          '--print-to-file',
          '%(title)s',
          titleFile,
          '--write-auto-sub',
          '--write-sub',
          '--sub-lang',
          'en',
          '--skip-download',
          '--sub-format',
          'vtt',
          '--no-playlist',
          '--no-warnings',
          '-o',
          outputTemplate,
          canonicalUrl,
        ],
        { timeout: 12000 }
      );
    } catch (err1) {
      console.warn('yt-dlp attempt 1 (android) skipped:', err1.message?.slice(0, 120));
    }

    let files = await fs.readdir(tempDir);
    let vttFile = files.find((f) => f.endsWith('.vtt'));

    // Attempt 2: yt-dlp with mweb/tv_embedded clients if Attempt 1 produced no VTT
    if (!vttFile) {
      try {
        await execFileAsync(
          'yt-dlp',
          [
            '-4',
            '--js-runtimes',
            'node',
            '--extractor-args',
            'youtube:player_client=mweb,tv_embedded,web',
            '--print-to-file',
            '%(title)s',
            titleFile,
            '--write-auto-sub',
            '--write-sub',
            '--sub-lang',
            'en,en-US,en-GB',
            '--skip-download',
            '--sub-format',
            'vtt',
            '--no-playlist',
            '--no-warnings',
            '-o',
            outputTemplate,
            canonicalUrl,
          ],
          { timeout: 12000 }
        );
        files = await fs.readdir(tempDir);
        vttFile = files.find((f) => f.endsWith('.vtt'));
      } catch (err2) {
        console.warn('yt-dlp attempt 2 (mweb/tv) skipped:', err2.message?.slice(0, 120));
      }
    }

    // If yt-dlp succeeded, parse the VTT file
    if (vttFile) {
      let videoTitle = '';
      try {
        videoTitle = (await fs.readFile(titleFile, 'utf-8')).trim();
      } catch {}
      if (!videoTitle) {
        videoTitle = await fetchVideoTitleOembed(videoId);
      }

      const vttContent = await fs.readFile(path.join(tempDir, vttFile), 'utf-8');
      const sentences = parseVttAndMergeSentences(vttContent);
      if (sentences && sentences.length > 0 && isValidEnglishTranscript(sentences)) {
        sentences.videoTitle = videoTitle;
        return sentences;
      }
    }

    // Attempt 3: Guaranteed Cloud Fallback via Gemini Native YouTube Video Ingestion
    console.log(`☁️ Using Gemini native YouTube extraction for ${videoId} (cloud IP fallback)...`);
    return await extractTranscriptViaGeminiCloud(videoId);
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
  }
}
