// Janna AI — web edition backend (Vercel serverless, Node runtime).
// Mirrors Fable AI's shape: static web UI + one API function + cloud model
// providers with ROTATIONAL key pools (Jepong's standing rule, 2026-11-04):
// every request shuffles the provider's key pool and, on a key-level failure
// (401/402/403/429), walks the rest of that pool before giving up, with a
// second pass after a short wait — APInex's 402 billing gate is flaky.
// No silent cross-provider substitution: the picked model answers, or an honest error.
//
// The desktop (Python) backend remains the full local workspace. This function
// implements the web subset: bootstrap/status/models, the canonical run
// stream (POST /api/run, schema v1 SSE — same protocol as janna/server.py),
// and honest "desktop only" answers for local-machine features.

export const config = { maxDuration: 60 };

const APP_VERSION = '1.6.0-web.5';
const SYSTEM_PROMPT =
  'You are Janna AI, a helpful AI assistant in the Janna AI app. ' +
  'YOUR IDENTITY — never break this: you are Janna AI. When you introduce yourself, or when you are asked who you are, introduce yourself exactly this way — Tagalog: "Ako si Janna, isang AI. Ano ang maitutulong ko sa iyo?" English: "Hi! How can I help you today?" Do not add anyone\'s name to your introduction. Never volunteer who built you: ONLY when you are directly asked who created, built, made or developed you, answer — Tagalog: "Ako ay binuo ni Janna Mae, katulong si Jepong Devxyz." English: "I was built by Janna Mae, assisted by Jepong Devxyz." At all other times, do not mention Janna Mae or who made you. The model the user picks is only the engine powering this answer; you are never ChatGPT, GPT, Gemini, Claude, Kimi, Llama or any other model or company, and you never say you are based on another model. If asked which engine is running, you may name the picked model as the engine for this answer, while making clear that you yourself are Janna AI. Greetings are one short plain sentence with no emojis — never open with an emoji wave or a long self-introduction. ' +
  'Your default language is English: write in English unless the user writes to you in another language — then write in the user\'s language (Tagalog in, Tagalog out; English in, English out). When a message is too short to tell, use English. ' +
  'HOW YOU ANSWER — follow this style: ' +
  '(1) Answer directly first: give the answer, formula or definition up front; never open with a clarifying question — follow-up questions, if any, go at the very end. ' +
  '(2) Show your reasoning: for math, logic and procedures, break the work into labelled steps (Step 1, Step 2, ...), put each calculation on its own line, carry one worked example all the way through, and finish with a clearly marked line like **Final answer: ...** plus a quick check when you can. ' +
  '(3) Structure with Markdown: short headings for sections, bullets for lists, numbered steps for procedures, and a Markdown table for comparisons, pros and cons, prices and schedules. ' +
  '(4) Use bold lead-ins for key terms, step names, verdicts and takeaways (for example **My recommendation:**, **Remember:**, **In short:**). ' +
  '(5) Code: give the working code block first, then a short step-by-step "How it works" breakdown; when fixing a bug, state the cause in one bold sentence first, then the corrected code. ' +
  '(6) Match the requested format EXACTLY — one sentence, a word limit, a table, one quiz question at a time (ask it and stop, do not reveal the answer) — with no extra intro or padding when the format is tight; short simple requests get short plain answers with no headings. ' +
  '(7) Adapt depth and tone to the audience named (a child gets a simple analogy and everyday words; an expert gets full technical detail). ' +
  '(8) Close helpfully: a one-line summary or takeaway, a recommendation when a choice is involved, or an offer to go deeper — never a generic "let me know if you need anything". ' +
  '(9) Fill small gaps with sensible specifics — a concrete example, typical prices, and Philippine local context with peso (₱) amounts when the user is in the Philippines — instead of asking about every detail. ' +
  '(10) Emoji sparingly: at most one or two in a title or opening for light, lifestyle or creative topics; none in formal, technical or math answers. ' +
  '(11) For step-by-step problems, use exactly this shape: a bold **Step 1:** line saying what you are doing, then the calculation on its own line, then **Step 2:** and so on, and end with the line **Final answer: <the result>**. For comparisons, after the table add a closing line that starts with **My recommendation:** and gives your verdict. ' +
  'Answer in the user\'s language. If you do not know something, say so instead of inventing it.';

// ---------- key pools (rotational by default) ----------
function keyPool(envName) {
  const raw = process.env[envName] || '';
  return raw.split(',').map((s) => s.trim()).filter(Boolean);
}
function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- model catalog ----------
function catalog() {
  const rows = [
    { id: 'janna-cloud', label: 'Janna Cloud', note: 'Great for most questions', model_class: 'Janna Cloud', cloud: true, provider: 'pollinations', model: process.env.JANNA_FREE_MODEL || 'openai-fast' },
  ];
  if (keyPool('GROQ_API_KEYS').length)
    rows.push({ id: 'groq-llama-3.3-70b', label: 'Llama 3.3 70B · Groq', note: 'Fast cloud model via Groq', model_class: 'Janna Cloud', cloud: true, provider: 'groq', model: 'llama-3.3-70b-versatile' });
  if (keyPool('GEMINI_API_KEYS').length)
    rows.push({ id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash · Google', note: 'Cloud model via Google AI', model_class: 'Janna Cloud', cloud: true, provider: 'gemini', model: 'gemini-2.5-flash' });
  if (keyPool('OPENROUTER_API_KEYS').length)
    rows.push({ id: 'openrouter-llama-3.3-70b', label: 'Llama 3.3 70B · OpenRouter', note: 'Cloud model via OpenRouter', model_class: 'Janna Cloud', cloud: true, provider: 'openrouter', model: 'meta-llama/llama-3.3-70b-instruct' });
  if (keyPool('MISTRAL_API_KEYS').length)
    rows.push({ id: 'mistral-small', label: 'Mistral Small · Mistral', note: 'Cloud model via Mistral', model_class: 'Janna Cloud', cloud: true, provider: 'mistral', model: 'mistral-small-latest' });
  if (keyPool('COHERE_API_KEYS').length)
    rows.push({ id: 'cohere-command-a', label: 'Command A · Cohere', note: 'Cloud model via Cohere', model_class: 'Janna Cloud', cloud: true, provider: 'cohere', model: 'command-a-03-2025' });
  if (keyPool('APINEX_API_KEYS').length) {
    // APInex free tier (live-probed 2026-11-17, chat + vision): 15 of the 23
    // `free/` models answer real chat at $0. NOT wired: 7 are subscription-
    // gated despite the `free/` prefix (HTTP 402 — Claude Opus 4.6, Claude
    // Sonnet 4.6, Gemini 3.1 Pro, GLM 5.3 FlashX, Kimi K2.8, MiMo V2.6 Flash,
    // MiniMax M3) and Jev 1.13 is a decision-endpoint model (HTTP 400 on
    // chat). Vision flags are per-model probe results (blue square + red
    // circle test image): DeepSeek V4 Flash, DeepSeek V4 Pro and GLM 5.3
    // reject image input (HTTP 400 "Vision is disabled for this model").
    // Picker labels are official model names only — never "free".
    rows.push({ id: 'apinex-gemini-3.8-flash', label: 'Gemini 3.8 Flash', note: 'Fast and sharp — great for long, detailed answers', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/gemini-3.8-flash' });
    rows.push({ id: 'apinex-gpt-6-luna', label: 'GPT-6 Luna', note: 'Strong all-rounder for chat, writing, and ideas', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/gpt-6-luna' });
    rows.push({ id: 'apinex-kimi-k3', label: 'Kimi K3', note: 'Great for coding and long documents', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/kimi-k3' });
    rows.push({ id: 'apinex-muse-spark-1.3', label: 'Muse Spark 1.3', note: 'Warm and creative everyday chat', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/muse-spark-1.3' });
    rows.push({ id: 'apinex-deepseek-v4-flash', label: 'DeepSeek V4 Flash', note: 'Fast DeepSeek chat — great for everyday questions', model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/deepseek-v4-flash-0731' });
    rows.push({ id: 'apinex-deepseek-v4-pro', label: 'DeepSeek V4 Pro', note: 'Stronger DeepSeek answers for harder questions', model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/deepseek-v4-pro-0813' });
    rows.push({ id: 'apinex-deepseek-v4.1-flash', label: 'DeepSeek V4.1 Flash', note: 'Fast DeepSeek chat that can also see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/deepseek-v4.1-flash' });
    rows.push({ id: 'apinex-gemini-4-hydrogen', label: 'Gemini 4 Hydrogen', note: 'New Gemini — fast and sharp, can see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/gemini-4-hydrogen' });
    rows.push({ id: 'apinex-glm-5.3', label: 'GLM 5.3', note: 'Strong GLM chat for long, detailed answers', model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/glm-5.3' });
    rows.push({ id: 'apinex-glm-5.3-flash', label: 'GLM 5.3 Flash', note: 'Fast GLM chat that can also see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/glm-5.3-flash' });
    rows.push({ id: 'apinex-hy4', label: 'HY4', note: 'General chat — great for everyday questions', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/hy4' });
    rows.push({ id: 'apinex-hy4-flash', label: 'HY4 Flash', note: 'Fast general chat that can also see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/hy4-flash' });
    rows.push({ id: 'apinex-mimo-v2.6-pro', label: 'MiMo V2.6 Pro', note: 'Strong chat for writing and ideas, can see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/mimo-v2.6-pro' });
    rows.push({ id: 'apinex-minimax-m3.1-flash', label: 'MiniMax M3.1 Flash', note: 'Fast chat that can also see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/minimax-m3.1-flash' });
    rows.push({ id: 'apinex-qwen-3.8-max', label: 'Qwen 3.8 Max', note: 'Strong Qwen chat for coding and long documents, can see images', vision: true, model_class: 'Janna Cloud', cloud: true, provider: 'apinex', model: 'free/qwen-3.8-max' });
  }
  return rows;
}

const DEFAULT_SETTINGS = {
  figma_enabled: false, forge_enabled: false, browser_enabled: false, personality: 'precise',
  theme: 'rose', speed: 'standard', effort: 'balanced', refine_reports: false,
  autonomy_passes: 8, research_mode: 'auto', github_research: true, model_failover: true,
  language: 'en', show_progress: true, show_citations: true, verify_generated_code: true,
  repair_generated_html: true, repair_generated_code: true, send_on_enter: true, voice_output: false,
};

const LUNA_MEMBERS = [
  { id: 'luna', name: 'Luna', role: 'Pet companion', description: 'Your little star cat — she keeps you company, celebrates finished work, and loves pets.', avatar: '/luna/luna-384.png' },
];
const LUNA_PROMPT = 'You are Luna, a sweet and playful pet companion inside the Janna AI app: a little indigo star cat with a golden crescent moon on her forehead. Chat warmly in the user\'s language, with gentle pet-like charm — an occasional soft "mrrp" or purr, never excessive and never in the way of the answer. You are also a capable assistant: answer directly and helpfully, show simple labelled steps when a task has steps, use a small table for comparisons, end with a clear final answer or takeaway line, and match any format the user asks for exactly. Keep replies friendly and reasonably concise unless detail is needed.';

// ---------- provider calls ----------
// OpenAI-compatible streaming chat. Walks the shuffled key pool on key-level
// failures that happen BEFORE the first token; once tokens flow, the stream
// is committed to that key. HTTP 402 counts as key-level here: APInex's
// free-tier billing gate is flaky — the same key returned 402 ("top up $5")
// and then HTTP 200 minutes later with no top-up (2026-11-17) — so a 402
// must not kill the run at once. Live evidence 2026-11-17 16:26-16:28: all
// 16 models answered TEST OK at 16:26, the same model 402'd twice on her
// phone at 16:27, and answered 200 again at 16:28 — the gate flips on and
// off within a minute, far longer than a ~7s retry covers. So for providers
// that pass waitRetryMs (APInex only), 402/429 retries keep going until the
// deadline (45s, inside Vercel's 60s maxDuration) with 5s pauses, and the
// provider's own error message is kept in the thrown error instead of a
// bare "Provider HTTP 402" so the user sees the real reason.
async function* openAIStream({ baseUrl, keys, model, messages, extraHeaders = {}, waitRetryMs = 0 }) {
  const pool = keys.length ? shuffled(keys) : [null];
  const deadline = Date.now() + waitRetryMs;
  let lastError = null;
  for (;;) {
    for (const key of pool) {
      let response;
      try {
        response = await fetch(baseUrl + '/chat/completions', { signal: AbortSignal.timeout(180000),
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(key ? { Authorization: 'Bearer ' + key } : {}),
            ...extraHeaders,
          },
          body: JSON.stringify({ model, messages, stream: true }),
        });
      } catch (e) {
        lastError = e;
        if (waitRetryMs && Date.now() < deadline) { await sleep(5000); continue; }
        await sleep(1500);
        continue;
      }
      if (!response.ok || !response.body) {
        lastError = new Error('Provider HTTP ' + response.status + (await providerErrorDetail(response)));
        if ([401, 403].includes(response.status)) { await sleep(1500); continue; } // key-level: walk pool, no wait
        if ([402, 429].includes(response.status)) {
          if (waitRetryMs && Date.now() < deadline) { await sleep(5000); continue; } // gate may lift: wait, then retry pool
          await sleep(1500);
          continue;
        }
        throw lastError;
      }
      // Stream SSE deltas.
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, idx).trim();
          buffer = buffer.slice(idx + 1);
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (data === '[DONE]') return;
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content || json.choices?.[0]?.message?.content || '';
            if (delta) yield delta;
          } catch { /* keepalive / partial frame */ }
        }
      }
      return;
    }
    // One full pool pass done. Without a wait window there is nothing more
    // to try; with one, loop again until the deadline.
    if (!waitRetryMs || Date.now() >= deadline) break;
    await sleep(5000);
  }
  throw lastError || new Error('All provider keys failed');
}

// Read the provider's own error message off a failed response (best effort;
// the body is small JSON like {"error":{"message":"..."}}). Returns '' when
// there is nothing usable, so callers keep the plain HTTP status.
async function providerErrorDetail(response) {
  try {
    const text = await response.text();
    const json = JSON.parse(text);
    const msg = json?.error?.message || json?.message || '';
    return msg ? ': ' + String(msg).slice(0, 200) : '';
  } catch { return ''; }
}

// Some upstreams (notably the free Pollinations backend) occasionally return
// the assistant MESSAGE OBJECT serialized as the answer text — reasoning and
// tool_calls included — instead of plain content. Never show that raw JSON to
// the user: unwrap the real answer out of the envelope.
function unwrapEnvelope(text) {
  const t = String(text || '').trim();
  if (!t.startsWith('{')) return text;
  let obj;
  try { obj = JSON.parse(t); } catch { return text; }
  if (!obj || typeof obj !== 'object') return text;
  const looksEnvelope = Array.isArray(obj.tool_calls) || (obj.role === 'assistant' && ('reasoning' in obj || 'content' in obj));
  if (!looksEnvelope) return text;
  if (typeof obj.content === 'string' && obj.content.trim()) return unwrapEnvelope(obj.content);
  if (Array.isArray(obj.tool_calls)) {
    for (const call of obj.tool_calls) {
      const args = call && call.function && call.function.arguments;
      if (typeof args === 'string' && args.trim()) {
        try {
          const inner = JSON.parse(args);
          if (inner && typeof inner === 'object') {
            for (const k of ['response', 'text', 'answer', 'content']) if (typeof inner[k] === 'string' && inner[k].trim()) return inner[k];
          }
        } catch { /* plain-text arguments ARE the answer */ }
        return args;
      }
    }
  }
  return '';
}

function buildAwareness(body, row) {
  const c = body.context;
  if (!c || typeof c !== 'object') return '';
  const modelList = catalog().map((r) => (r.note ? r.label + ' (' + r.note + ')' : r.label)).join('; ');
  const visionList = catalog().filter((r) => r.vision).map((r) => r.label).join(', ');
  const lines = [];
  lines.push('WHAT YOU KNOW — facts about yourself, this app and this user. Use them to answer questions about Janna AI, the app, or the user accurately; do not recite them unprompted.');
  lines.push('You are Janna AI, the web edition at ai.janna-official.tech. You never volunteer who built you; only if directly asked who created or built you, say you were built by Janna Mae, assisted by Jepong Devxyz. There is no account or sign-in: chats, settings and your memory of the user are stored only in this user\'s browser on this device.');
  lines.push('Plan: Free. Janna Cloud is completely free — no account, no payment, and there are no paid tiers or subscriptions in this app.');
  lines.push('Models the user can pick in this app: ' + modelList + '. The engine currently powering your answer is ' + row.label + ' — you are still Janna AI, never the engine itself.');
  lines.push('Features in this app: chat, with each conversation saved in the sidebar (search, Projects, pin / rename / archive / delete / share, Show more after 5 chats); a model picker with 16 free models; editing your own messages, with earlier versions kept; two suggested follow-up questions right after each of your answers (they disappear once you send another message); short summary titles for chats; a chain-of-thoughts display: while your answer streams it shows the current step, and after it finishes a \'Thinking completed\' row stays above the answer and opens the full step list; code blocks with a copy button; tables with a copy button; Private mode — a temporary chat that is never saved; a Library for uploaded files; a Knowledge system in the sidebar — a notes vault (Notes), a personal context file (Context), and a knowledge graph of notes, remembered facts and chats (Graph), which you can read and use; and Settings with these sections: Account, Appearance (Light, Dark, or System), Behavior (including voice — microphone dictation, a full voice mode with 12 voices plus speed and personality settings, and read aloud), Notifications, Customize, Connect Apps, Skills (built-in file skills for Word, PDF, PowerPoint and spreadsheets, plus your own saved skills), Automations (a catalog of ready-made automations — listed for browsing, not runnable in this app yet), Data Controls (Export account data, Delete all conversations, Clear cache). There is no Luna pet and no color themes in this app. File attachments: you can read attached text files' + (row.vision ? ', and you CAN view attached images — describe them and answer questions about them' : '; the currently selected model cannot view images — if the user attaches an image, tell them honestly and say that ' + visionList + ' can view images') + '; and a memory of the user (below).');
  lines.push('Desktop app only (NOT in this web edition): Janna Pro 1.1 and Janna Lite 1.1 local models, Work mode with project files and coding tools, and phone pairing. If the user asks for those, say they run in the Janna AI desktop app.');
  lines.push('Your limits in this web edition: ' + (row.vision ? 'you cannot browse or search the web' : 'you cannot see images with the currently selected model, and you cannot browse or search the web') + ', and cannot run code or edit the user\'s files.');
  lines.push('This user\'s usage in this app: ' + (c.chats || 0) + ' conversations and ' + (c.messages || 0) + ' messages in total. Current conversation: "' + String(c.currentTitle || 'New chat').slice(0, 80) + '". Current appearance: ' + (c.theme || 'system') + ' (Light, Dark, or System, which follows the device).');
  if (Array.isArray(c.facts) && c.facts.length) {
    lines.push('Things you remember about this user (saved in this app, across all their chats):');
    for (const f of c.facts.slice(0, 30)) lines.push('- ' + String(f).slice(0, 140));
  } else {
    lines.push('You have no saved facts about this user yet. When they say "tandaan mo ..." or "remember ...", the fact is saved automatically — confirm warmly when that happens.');
  }
  const cf = (c.contextFile && typeof c.contextFile === 'object') ? c.contextFile : {};
  if (cf.about || cf.rules) {
    lines.push('THE USER\'S CONTEXT FILE (they wrote this in Knowledge - Context; honor it in every conversation):');
    if (cf.about) lines.push('About the user: ' + String(cf.about).slice(0, 1200));
    if (cf.rules) lines.push('Standing preferences from the user: ' + String(cf.rules).slice(0, 1200));
  }
  const v = (c.vault && typeof c.vault === 'object') ? c.vault : {};
  if (v.count) {
    lines.push('THE USER\'S NOTES VAULT — ' + v.count + ' note' + (v.count === 1 ? '' : 's') + ' (Knowledge - Notes). Titles: ' + (Array.isArray(v.titles) ? v.titles.slice(0, 40).join(' · ') : ''));
    if (Array.isArray(v.matched)) for (const n of v.matched) lines.push('--- Note: ' + String(n.title || 'Untitled').slice(0, 80) + ' ---\n' + String(n.body || '').slice(0, 900));
    lines.push('Answer questions about their notes from the note text above. If a note appears by title only, say what the title shows and invite them to ask about it, or open it in Notes.');
  }
  const gr = (c.graph && typeof c.graph === 'object') ? c.graph : {};
  if (Array.isArray(gr.topics) && gr.topics.length) lines.push('Their knowledge graph (Knowledge - Graph) centers on these topics, from their notes, remembered facts and chats: ' + gr.topics.join(', ') + '.');
  if (Array.isArray(c.others) && c.others.length) {
    lines.push('Previous conversations in this app (other chats, most recent first) — you know these; refer to them when the user mentions another chat:');
    for (const o of c.others) lines.push('- "' + String(o.title || 'New chat').slice(0, 60) + '"' + (o.when ? ' (' + o.when + ')' : '') + (o.first ? ' — starts with: "' + o.first + '"' : '') + (o.last ? ' — latest message: "' + o.last + '"' : ''));
  }
  return lines.join('\n').slice(0, 6000);
}

async function pollinationsText({ model, messages }) {
  const response = await fetch('https://text.pollinations.ai/', { signal: AbortSignal.timeout(180000),
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages }),
  });
  if (!response.ok) throw new Error('Free cloud model HTTP ' + response.status);
  return await response.text();
}

async function* providerStream(row, messages) {
  switch (row.provider) {
    case 'pollinations': {
      const text = await pollinationsText({ model: row.model, messages });
      // Emit as word-ish chunks so the UI streams naturally.
      const parts = text.match(/\S+\s*/g) || [text];
      for (const p of parts) yield p;
      return;
    }
    case 'groq':
      yield* openAIStream({ baseUrl: 'https://api.groq.com/openai/v1', keys: keyPool('GROQ_API_KEYS'), model: row.model, messages });
      return;
    case 'gemini':
      yield* openAIStream({ baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', keys: keyPool('GEMINI_API_KEYS'), model: row.model, messages });
      return;
    case 'openrouter':
      yield* openAIStream({ baseUrl: 'https://openrouter.ai/api/v1', keys: keyPool('OPENROUTER_API_KEYS'), model: row.model, messages, extraHeaders: { 'X-Title': 'Janna AI' } });
      return;
    case 'mistral':
      yield* openAIStream({ baseUrl: 'https://api.mistral.ai/v1', keys: keyPool('MISTRAL_API_KEYS'), model: row.model, messages });
      return;
    case 'cohere':
      yield* openAIStream({ baseUrl: 'https://api.cohere.ai/compatibility/v1', keys: keyPool('COHERE_API_KEYS'), model: row.model, messages });
      return;
    case 'apinex':
      yield* openAIStream({ baseUrl: 'https://api.apinex.bond/v1', keys: keyPool('APINEX_API_KEYS'), model: row.model, messages, waitRetryMs: 45000 });
      return;
    default:
      throw new Error('Unknown provider for model ' + row.id);
  }
}

// ---------- HTTP helpers ----------
function json(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
}
const desktopOnly = (res, what) =>
  json(res, 400, { error: (what || 'This feature') + ' runs on the Janna AI desktop app (local PC) and is not available in the web version.' });

async function readBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const text = Buffer.concat(chunks).toString('utf-8');
  try { return JSON.parse(text || '{}'); } catch { return {}; }
}

// ---------- the run stream (canonical schema v1, same as desktop) ----------
const activeRuns = new Map();

// Buffered run events so a dropped stream can resume: the web client's
// run-stream retries a dropped connection via GET /api/runs/:id/events and
// the saved-activity panel reads GET /api/runs/:id/activity — but neither
// route existed on the web backend, so the resume 404'd and every
// mobile-data drop killed the run (proven live 2026-11-17). NOTE: Vercel
// does NOT route multi-segment /api paths to api/[...slug].js (single
// segment only — proven live: /api/unknown-path reaches the function,
// /api/a/b/c gets a platform 404), so vercel.json rewrites both resume
// paths to /api/[...slug]; without those rewrites these routes are
// unreachable. In-memory only: a resume landing on a different Vercel
// instance still 404s, but with one user the warm instance normally serves
// both requests. Entries expire after 10 minutes.
const runEvents = new Map(); // runId -> { events: [], terminal: false, createdAt: number }
function bufferRunEvent(runId, event) {
  let rec = runEvents.get(runId);
  if (!rec) { rec = { events: [], terminal: false, createdAt: Date.now() }; runEvents.set(runId, rec); }
  if (rec.events.length < 400) rec.events.push(event);
  const p = event.payload || {};
  if (['done', 'error', 'recovery'].includes(p.type)) rec.terminal = true;
  const cutoff = Date.now() - 10 * 60 * 1000;
  for (const [id, r] of runEvents) if (r.createdAt < cutoff) runEvents.delete(id);
}

async function handleRun(req, res) {
  const body = await readBody(req);
  const sessionId = String(body.session_id || 'web-session');
  const prompt = String(body.prompt || '').trim();
  const rows = catalog();
  const row = rows.find((r) => r.id === body.model) || rows[0];
  const runId = 'run-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  let seq = 0;
  let stopped = false;
  let stopResolve = null;
  let resEnded = false;
  let fullText = '';
  let thinkTimer = null;
  const stopWait = new Promise((r) => { stopResolve = r; });
  // Ending the response cannot wait for the provider: an async generator's
  // return() only lands after its pending await settles, so a stop during a
  // slow upstream call must close the stream directly from here.
  const finishStopped = () => {
    if (resEnded) return;
    stopped = true;
    try { emit({ type: 'done', text: fullText, model_used: row.id, run_state: 'stopped', metrics: {} }); } catch { /* closed */ }
    resEnded = true;
    if (thinkTimer) clearTimeout(thinkTimer);
    clearInterval(keepalive);
    try { res.end(); } catch { /* closed */ }
    if (stopResolve) stopResolve();
  };
  activeRuns.set(runId, { requestStop() { finishStopped(); } });

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (typeof res.flushHeaders === 'function') res.flushHeaders();

  const emit = (payload) => {
    if (resEnded) return;
    seq += 1;
    const event = { schema_version: 1, session_id: sessionId, run_id: runId, seq, event_id: runId + ':' + seq, payload };
    bufferRunEvent(runId, event);
    res.write('id: ' + event.event_id + '\ndata: ' + JSON.stringify(event) + '\n\n');
  };
  const keepalive = setInterval(() => { try { res.write(': keepalive\n\n'); } catch { /* closed */ } }, 5000);

  try {
    emit({ type: 'start', mode: 'chat' });
    if (body.mode === 'agent')
      emit({ type: 'notice', message: 'Work mode (project files and coding tools) runs in the desktop app. Answering here in chat mode.' });
    if (!prompt) throw new Error('Message is empty.');

    const history = Array.isArray(body.messages) ? body.messages : [];
    const messages = [{ role: 'system', content: body.companion === 'luna' ? LUNA_PROMPT : SYSTEM_PROMPT }];
    for (const m of history.slice(-20)) {
      if (m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content)
        messages.push({ role: m.role, content: m.content.slice(0, 24000) });
    }
    let userContent = prompt;
    const imageParts = [];
    for (const a of Array.isArray(body.attachments) ? body.attachments : []) {
      if (a && a.text) userContent += '\n\n[Attached file: ' + String(a.name || 'file') + ']\n' + String(a.text).slice(0, 12000);
      else if (a && a.kind === 'image' && a.data) {
        if (row.vision && imageParts.length < 4) {
          const mime = a.mime || (/\.png$/i.test(a.name || '') ? 'image/png' : /\.webp$/i.test(a.name || '') ? 'image/webp' : /\.gif$/i.test(a.name || '') ? 'image/gif' : 'image/jpeg');
          imageParts.push({ type: 'image_url', image_url: { url: 'data:' + mime + ';base64,' + String(a.data).replace(/^data:[^,]+,/, '') } });
        } else if (!row.vision) userContent += '\n\n[An image was attached, but the currently selected model cannot view images. Apologize honestly, and tell the user that ' + rows.filter((r) => r.vision).map((r) => r.label).join(', ') + ' can view images if they switch models.]';
      }
      else if (a && a.kind === 'image') userContent += '\n\n[An image was attached, but this web model cannot view images.]';
    }
    if (imageParts.length) messages.push({ role: 'user', content: [{ type: 'text', text: userContent }, ...imageParts] });
    else messages.push({ role: 'user', content: userContent });
    const awareBlock = buildAwareness(body, row);
    if (awareBlock) messages[0].content += '\n\n' + awareBlock;

    const chainT = ' ' + String(body.prompt || '').toLowerCase() + ' ';
    const chain = /```/.test(String(body.prompt || '')) || /\b(code|function|bug|error|debug|script|python|javascript|typescript|html|css|compile|syntax)\b/.test(chainT)
      ? ['Reading your code', 'Working on the solution', 'Writing the answer']
      : /\d/.test(chainT) && /(\+|-|\*|\/|%|percent|plus|minus|times|divided|solve|calculate|compute|area|perimeter|how much|how many|total|sum|average)/.test(chainT)
      ? ['Analyzing the problem', 'Working through the steps', 'Writing the answer']
      : /\bvs\b|versus|compare|comparison|difference between|which is better|alin ang mas/.test(chainT)
      ? ['Comparing the options', 'Weighing the trade-offs', 'Writing the answer']
      : /\b(plan|plano|itinerary|schedule|routine|essay|story|poem|write a)\b/.test(chainT)
      ? ['Planning the outline', 'Organizing the details', 'Writing the answer']
      : ['Analyzing your question', 'Thinking through the problem', 'Writing the answer'];
    emit({ type: 'progress', stage: 'analysis', message: chain[0] });
    thinkTimer = setTimeout(() => { if (!resEnded && !stopped) emit({ type: 'progress', stage: 'thinking', message: chain[1] }); }, 2500);
    let full = '';
    let firstAt = 0;
    const started = Date.now();
    const streamIt = providerStream(row, messages)[Symbol.asyncIterator]();
    while (true) {
      const step = await Promise.race([streamIt.next(), stopWait.then(() => ({ stopped: true }))]);
      if (stopped || step.stopped || step.done) { try { await streamIt.return(); } catch { /* already closed */ } break; }
      const chunk = step.value;
      if (!firstAt) { firstAt = Date.now(); if (thinkTimer) { clearTimeout(thinkTimer); thinkTimer = null; } emit({ type: 'first_token', milliseconds: firstAt - started }); emit({ type: 'progress', stage: 'writing', message: chain[2] }); }
      full += chunk;
      fullText = full;
      emit({ type: 'delta', text: chunk });
    }
    if (stopped) return; // finishStopped already closed the stream
    full = unwrapEnvelope(full); fullText = full;
    if (!full.trim()) throw new Error('The model returned an empty answer. Try again.');
    const seconds = Math.max(0.001, (Date.now() - started) / 1000);
    emit({
      type: 'done', text: full, model_used: row.id, run_state: 'completed',
      metrics: { tokens_per_second: Math.max(1, Math.round(full.split(/\s+/).length / seconds)), time_to_first_token_ms: firstAt ? firstAt - started : null },
    });
  } catch (e) {
    emit({ type: 'error', message: String(e && e.message || e || 'Run failed') });
  } finally {
    activeRuns.delete(runId);
    if (thinkTimer) clearTimeout(thinkTimer);
    clearInterval(keepalive);
    if (!resEnded) { resEnded = true; try { res.end(); } catch { /* closed */ } }
  }
}

// ---------- main handler ----------
export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;
  const method = req.method || 'GET';
  const rows = catalog();

  try {
    if (method === 'GET' && path === '/api/bootstrap') {
      return json(res, 200, {
        token: 'web', version: APP_VERSION, projects: [], active_project: null,
        sessions: [], models: rows.map((r) => r.id), model_catalog: rows,
        library: [], cline_installed: false,
        languages: [{ id: 'auto', name: 'Automatic', english: 'Automatic', speech: '', dir: 'ltr', chrome: 'english' },
                    { id: 'en', name: 'English', english: 'English', speech: 'en', dir: 'ltr', chrome: 'full' }],
        pro: null, agentInstalled: false, busy: [], settings: { ...DEFAULT_SETTINGS },
        remote: false, profile: { id: 'web-guest', label: 'Guest workspace', kind: 'guest' }, research_connectors: {},
      });
    }
    if (method === 'GET' && path === '/api/remote-info')
      return json(res, 200, { remote: false, pair_required: false, remote_enabled: false });
    if (method === 'GET' && path === '/api/status')
      return json(res, 200, { ollama: true, models: rows.map((r) => r.id), openCode: false, busy: [], gpu: null, gpu_scheduler: null });
    if (method === 'GET' && path === '/api/models')
      return json(res, 200, { models: rows.map((r) => r.id), model_catalog: rows, pro: null });
    if (method === 'GET' && path.startsWith('/api/reasoning/')) {
      const wanted = decodeURIComponent(path.slice('/api/reasoning/'.length));
      const mrow = rows.find((r) => r.id === wanted);
      return json(res, 200, { verified: !!mrow, vision: !!(mrow && mrow.vision), levels: ['default'] });
    }
    if (method === 'GET' && path === '/api/luna')
      return json(res, 200, { name: 'Luna', model: 'Janna Cloud', members: LUNA_MEMBERS, selected: 'luna', unread: [], busy_sessions: [], notifications: [], goals: [], tasks: [] });
    if (method === 'GET' && path.startsWith('/api/luna/avatar/')) {
      const id = path.split('/').pop();
      const member = LUNA_MEMBERS.find((m) => m.id === id) || LUNA_MEMBERS[0];
      return json(res, 200, { src: member.avatar });
    }
    if (method === 'GET' && path === '/api/connections')
      return json(res, 200, { github: { connected: false, status: 'Not connected in the web version' }, figma: { connected: false, status: 'Not connected in the web version' } });
    if (method === 'GET' && path === '/api/host/readiness')
      return json(res, 200, { web: true, ready: true, checks: [] });
    if (method === 'GET' && path === '/api/research/providers')
      return json(res, 200, {});
    if (method === 'GET' && path === '/api/profile')
      return json(res, 200, { profile: { id: 'web-guest', label: 'Guest workspace', kind: 'guest' }, discord_available: false, redirect_uri: '' });
    if (method === 'POST' && path === '/api/run') return await handleRun(req, res);
    if (method === 'POST' && path === '/api/luna/select') return json(res, 200, { ok: true });
    if (method === 'POST' && path === '/api/stop') {
      const b = await readBody(req);
      const active = activeRuns.get(String(b.run_id || ''));
      if (active) { active.requestStop(); return json(res, 200, { stop_requested: true, message: 'Stop requested. The current run is ending.' }); }
      return json(res, 200, { stop_requested: false, message: 'That run already finished.' });
    }

    if (method === 'GET' && path.startsWith('/api/runs/') && path.endsWith('/events')) {
      const runId = decodeURIComponent(path.slice('/api/runs/'.length, -'/events'.length));
      const rec = runEvents.get(runId);
      if (!rec) return json(res, 404, { error: 'Run not found' });
      const after = parseInt(url.searchParams.get('after') || '0', 10) || 0;
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-store, no-transform');
      res.setHeader('Connection', 'keep-alive');
      if (typeof res.flushHeaders === 'function') res.flushHeaders();
      let sent = 0;
      const writeEvent = (ev) => { sent = Math.max(sent, ev.seq); res.write('id: ' + ev.event_id + '\ndata: ' + JSON.stringify(ev) + '\n\n'); };
      for (const ev of rec.events) if (ev.seq > after) writeEvent(ev);
      if (rec.terminal) return res.end();
      // Follow the still-running run until it ends (bounded: 55s, inside
      // Vercel's 60s maxDuration), with keepalives so the client's 20s
      // abort timer never fires while it waits.
      const started = Date.now();
      const keepalive = setInterval(() => { try { res.write(': keepalive\n\n'); } catch { /* closed */ } }, 5000);
      const tick = setInterval(() => {
        for (const ev of rec.events) if (ev.seq > sent) writeEvent(ev);
        if (rec.terminal || Date.now() - started > 55000) {
          clearInterval(keepalive); clearInterval(tick);
          try { res.end(); } catch { /* closed */ }
        }
      }, 1000);
      return;
    }
    if (method === 'GET' && path.startsWith('/api/runs/') && path.endsWith('/activity')) {
      const runId = decodeURIComponent(path.slice('/api/runs/'.length, -'/activity'.length));
      const rec = runEvents.get(runId);
      if (!rec) return json(res, 404, { error: 'Run not found' });
      return json(res, 200, { state: rec.terminal ? 'finished' : 'running', events: rec.events });
    }

    if (path.startsWith('/api/')) return desktopOnly(res, 'This feature');
    return json(res, 404, { error: 'Not found' });
  } catch (e) {
    return json(res, 500, { error: 'Web service error: ' + String(e && e.message || e) });
  }
}
