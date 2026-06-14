/* ── STATE ─────────────────────────────────────────────────────── */
const state = {
  answers: {},
  currentQ: 0,
  userName: 'You'
};

/* ── QUESTIONS ─────────────────────────────────────────────────── */
const questions = [
  { category: 'Family',     text: 'Who shaped you most deeply — and what did they teach you without words?' },
  { category: 'Career',     text: 'What work made you feel most alive? What were you really building?' },
  { category: 'Failure',    text: 'Tell me about a failure that secretly became your greatest teacher.' },
  { category: 'Success',    text: 'Describe a moment when you knew — beyond doubt — that you had done something that mattered.' },
  { category: 'Leadership', text: 'When did you realize that leading others meant putting yourself last?' },
  { category: 'Compassion', text: 'Who needed you most? How did it change who you became?' },
  { category: 'Learning',   text: 'What truth did you resist for years before finally accepting it?' }
];

/* ── SCREEN NAVIGATION ─────────────────────────────────────────── */
const screens = [
  'screen-void',
  'screen-interview',
  'screen-extraction',
  'screen-constellation',
  'screen-awakening',
  'screen-chat'
];

function goTo(id) {
  screens.forEach(s => document.getElementById(s).classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'screen-interview')     initInterview();
  if (id === 'screen-extraction')    initExtraction();
  if (id === 'screen-constellation') initConstellation();
  if (id === 'screen-awakening')     initAwakening();
  if (id === 'screen-chat')          initChat();
}

/* ── PARTICLES ─────────────────────────────────────────────────── */
const pCanvas = document.getElementById('particle-canvas');
const pCtx    = pCanvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  pCanvas.width  = window.innerWidth;
  pCanvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  const count = Math.floor((pCanvas.width * pCanvas.height) / 8000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x:  Math.random() * pCanvas.width,
      y:  Math.random() * pCanvas.height,
      r:  Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      a:  Math.random(),
      da: (Math.random() - 0.5) * 0.008
    });
  }
}

function animateParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    p.a += p.da;
    if (p.a < 0 || p.a > 1) p.da *= -1;
    if (p.x < 0) p.x = pCanvas.width;
    if (p.x > pCanvas.width)  p.x = 0;
    if (p.y < 0) p.y = pCanvas.height;
    if (p.y > pCanvas.height) p.y = 0;
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(245,200,66,${p.a * 0.5})`;
    pCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}

resizeCanvas();
createParticles();
animateParticles();
window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

/* ══════════════════════════════════════════════════════════════
   SCREEN 1 — DOOR
══════════════════════════════════════════════════════════════ */
document.getElementById('door-btn').addEventListener('click', openDoor);
document.getElementById('door-btn').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') openDoor();
});

function openDoor() {

  const doorFrame =
    document.querySelector('.door-frame');

  const doorOuter =
    document.querySelector('.door-outer');

  const screenVoid =
    document.getElementById('screen-void');

  const overlay =
    document.getElementById('door-overlay');

  doorFrame.classList.add('door-opening');

  screenVoid.classList.add('enter-world');

  overlay.classList.add('flash');

  setTimeout(() => {

      goTo('screen-interview');

      doorFrame.classList.remove('door-opening');
      screenVoid.classList.remove('enter-world');
      overlay.classList.remove('flash');

  },3500);
}

/* ══════════════════════════════════════════════════════════════
   SCREEN 2 — INTERVIEW
══════════════════════════════════════════════════════════════ */
function initInterview() {
  state.currentQ = 0;
  buildDots();
  renderQuestion();
}

function buildDots() {
  const dots = document.getElementById('progress-dots');
  dots.innerHTML = '';
  questions.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'progress-dot' + (i === 0 ? ' active' : '');
    dots.appendChild(d);
  });
}

function updateDots(idx) {
  document.querySelectorAll('.progress-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
    d.classList.toggle('done',   i < idx);
  });
}

function renderQuestion() {
  const q     = questions[state.currentQ];
  const catEl = document.getElementById('q-category');
  const txtEl = document.getElementById('q-text');

  catEl.textContent = '';
  txtEl.innerHTML   = '';

  setTimeout(() => {
    catEl.textContent = q.category.toUpperCase();
    typeText(txtEl, q.text, 30);
  }, 200);

  document.getElementById('answer-textarea').value =
    state.answers[state.currentQ] || '';
  document.getElementById('answer-textarea').focus();
}

function typeText(el, text, speed) {
  el.innerHTML = '';
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  el.appendChild(cursor);
  const timer = setInterval(() => {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i++]);
    } else {
      clearInterval(timer);
      cursor.remove();
    }
  }, speed);
}

document.getElementById('btn-next').addEventListener('click', advanceQuestion);
document.getElementById('answer-textarea').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.metaKey) advanceQuestion();
});

function advanceQuestion() {
  const val = document.getElementById('answer-textarea').value.trim();
  if (!val) {
    const ta = document.getElementById('answer-textarea');
    ta.style.borderColor = '#FF6B6B60';
    setTimeout(() => { ta.style.borderColor = ''; }, 800);
    return;
  }
  state.answers[state.currentQ] = val;
  if (state.currentQ < questions.length - 1) {
    state.currentQ++;
    updateDots(state.currentQ);
    renderQuestion();
  } else {
    goTo('screen-extraction');
  }
}

/* ══════════════════════════════════════════════════════════════
   SCREEN 3 — EXTRACTION
══════════════════════════════════════════════════════════════ */
function initExtraction() {
  const steps = document.querySelectorAll('.extraction-step');
  steps.forEach(s => s.classList.remove('visible'));
  let delay = 400;
  steps.forEach(step => {
    setTimeout(() => step.classList.add('visible'), delay);
    delay += 900;
  });
  setTimeout(() => goTo('screen-constellation'), delay + 200);
}

/* ══════════════════════════════════════════════════════════════
   SCREEN 4 — CONSTELLATION
══════════════════════════════════════════════════════════════ */
const STARS = [
  { label: 'Family',     color: '#F5C842', angle: -90, r: 0.32 },
  { label: 'Career',     color: '#E8935A', angle: -18, r: 0.30 },
  { label: 'Success',    color: '#FFE080', angle:  54, r: 0.34 },
  { label: 'Failure',    color: '#8B8FA8', angle: 126, r: 0.29 },
  { label: 'Leadership', color: '#F5C842', angle: 198, r: 0.31 },
  { label: 'Compassion', color: '#E8935A', angle: 270, r: 0.28 },
  { label: 'Learning',   color: '#FFE080', angle: 330, r: 0.35 }
];

let cCanvas, cCtx, cStars = [], cAnim;

function initConstellation() {
  cCanvas        = document.getElementById('constellation-canvas');
  cCtx           = cCanvas.getContext('2d');
  cCanvas.width  = window.innerWidth;
  cCanvas.height = window.innerHeight;

  const cx   = cCanvas.width  / 2;
  const cy   = cCanvas.height / 2;
  const maxR = Math.min(cCanvas.width, cCanvas.height) * 0.36;

  cStars = STARS.map((s, i) => ({
    ...s,
    px:     cx + Math.cos(s.angle * Math.PI / 180) * maxR,
    py:     cy + Math.sin(s.angle * Math.PI / 180) * maxR,
    radius: 6 + Math.random() * 4,
    pulse:  Math.random() * Math.PI * 2,
    born:   0,
    quote:  state.answers[i]
      ? state.answers[i].slice(0, 80) + (state.answers[i].length > 80 ? '…' : '')
      : getDefaultWisdom(s.label)
  }));

  let drawCount = 0;
  const bornInterval = setInterval(() => {
    if (drawCount < cStars.length) {
      cStars[drawCount++].born = 1;
    } else {
      clearInterval(bornInterval);
    }
  }, 400);

  cancelAnimationFrame(cAnim);
  drawConstellation();

  cCanvas.addEventListener('mousemove', handleConstellationHover);
  cCanvas.addEventListener('click',     handleConstellationClick);
  cCanvas.addEventListener('touchstart', handleConstellationTouch);
}

function getDefaultWisdom(label) {
  const defaults = {
    Family:     'The people who raised us become the voice in our head that never leaves.',
    Career:     'Work becomes meaningful when it aligns with who you truly are.',
    Success:    'Real success is quiet — it needs no audience.',
    Failure:    'Failure is not the opposite of success. It is the curriculum.',
    Leadership: 'The best leaders make others feel capable of anything.',
    Compassion: 'Kindness given freely always returns in forms you never expected.',
    Learning:   'What we resist most is usually what we need most to understand.'
  };
  return defaults[label] || 'A piece of wisdom preserved in light.';
}

function drawConstellation() {
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  const now = Date.now() / 1000;

  // Lines
  cStars.forEach((s, i) => {
    if (!s.born) return;
    const next = cStars[(i + 1) % cStars.length];
    if (!next.born) return;
    const grad = cCtx.createLinearGradient(s.px, s.py, next.px, next.py);
    grad.addColorStop(0, s.color    + '30');
    grad.addColorStop(1, next.color + '30');
    cCtx.beginPath();
    cCtx.moveTo(s.px, s.py);
    cCtx.lineTo(next.px, next.py);
    cCtx.strokeStyle = grad;
    cCtx.lineWidth   = 0.5;
    cCtx.stroke();
  });

  // Centre glyph
  const cx = cCanvas.width / 2, cy = cCanvas.height / 2;
  cCtx.beginPath();
  cCtx.arc(cx, cy, 4, 0, Math.PI * 2);
  cCtx.fillStyle = '#F5C84260';
  cCtx.fill();
  cCtx.beginPath();
  cCtx.arc(cx, cy, 12, 0, Math.PI * 2);
  cCtx.strokeStyle = '#F5C84220';
  cCtx.lineWidth   = 1;
  cCtx.stroke();

  // Stars
  cStars.forEach(s => {
    if (!s.born) return;
    const pulse = Math.sin(now * 1.5 + s.pulse) * 0.3 + 0.85;
    const r     = s.radius * pulse;

    const grd = cCtx.createRadialGradient(s.px, s.py, 0, s.px, s.py, r * 5);
    grd.addColorStop(0, s.color + '60');
    grd.addColorStop(1, 'transparent');
    cCtx.beginPath();
    cCtx.arc(s.px, s.py, r * 5, 0, Math.PI * 2);
    cCtx.fillStyle = grd;
    cCtx.fill();

    drawStar(cCtx, s.px, s.py, 5, r, r * 0.4, s.color);

    cCtx.font      = `300 11px 'Inter'`;
    cCtx.fillStyle = s.color + 'CC';
    cCtx.textAlign = 'center';
    cCtx.fillText(s.label.toUpperCase(), s.px, s.py + r + 20);
  });

  cAnim = requestAnimationFrame(drawConstellation);
}

function drawStar(ctx, cx, cy, spikes, outerR, innerR, color) {
  let rot       = (Math.PI / 2) * 3;
  const step    = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR); rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR); rot += step;
  }
  ctx.closePath();
  ctx.fillStyle    = color;
  ctx.shadowColor  = color;
  ctx.shadowBlur   = 12;
  ctx.fill();
  ctx.shadowBlur   = 0;
}

function handleConstellationHover(e) {
  const rect    = cCanvas.getBoundingClientRect();
  const mx      = e.clientX - rect.left;
  const my      = e.clientY - rect.top;
  const tooltip = document.getElementById('star-tooltip');
  let hit       = null;

  cStars.forEach(s => {
    if (Math.hypot(mx - s.px, my - s.py) < 30 && s.born) hit = s;
  });

  if (hit) {
    document.getElementById('tooltip-cat').textContent  = hit.label.toUpperCase();
    document.getElementById('tooltip-text').textContent = hit.quote;
    tooltip.style.left = (e.clientX + 16) + 'px';
    tooltip.style.top  = (e.clientY - 20) + 'px';
    tooltip.classList.add('visible');
    cCanvas.style.cursor = 'pointer';
  } else {
    tooltip.classList.remove('visible');
    cCanvas.style.cursor = 'default';
  }
}

function handleConstellationClick(e) {
  const rect = cCanvas.getBoundingClientRect();
  const mx   = e.clientX - rect.left;
  const my   = e.clientY - rect.top;
  cStars.forEach(s => {
    if (Math.hypot(mx - s.px, my - s.py) < 30 && s.born) s.pulse = 0;
  });
}

function handleConstellationTouch(e) {
  e.preventDefault();
  const touch   = e.touches[0];
  const rect    = cCanvas.getBoundingClientRect();
  const mx      = touch.clientX - rect.left;
  const my      = touch.clientY - rect.top;
  const tooltip = document.getElementById('star-tooltip');
  let hit       = null;

  cStars.forEach(s => {
    if (Math.hypot(mx - s.px, my - s.py) < 40 && s.born) hit = s;
  });

  if (hit) {
    document.getElementById('tooltip-cat').textContent  = hit.label.toUpperCase();
    document.getElementById('tooltip-text').textContent = hit.quote;
    tooltip.style.left = (touch.clientX + 16) + 'px';
    tooltip.style.top  = (touch.clientY - 20) + 'px';
    tooltip.classList.add('visible');
    setTimeout(() => tooltip.classList.remove('visible'), 3000);
  }
}

document.getElementById('btn-constellation-next').addEventListener('click', () => {
  cancelAnimationFrame(cAnim);
  cCanvas.removeEventListener('mousemove', handleConstellationHover);
  document.getElementById('star-tooltip').classList.remove('visible');
  goTo('screen-awakening');
});

/* ══════════════════════════════════════════════════════════════
   SCREEN 5 — AWAKENING
══════════════════════════════════════════════════════════════ */
function initAwakening() {
  document.getElementById('stat-memories').textContent =
    Object.keys(state.answers).length || 7;

  const revealEls = document.querySelectorAll('#screen-awakening .reveal-up');
  revealEls.forEach(el => el.classList.remove('in'));
  let delay = 200;
  revealEls.forEach(el => {
    setTimeout(() => el.classList.add('in'), delay);
    delay += 220;
  });
}

document.getElementById('btn-meet-twin').addEventListener('click', () =>
  goTo('screen-chat')
);

/* ══════════════════════════════════════════════════════════════
   SCREEN 6 — DIGITAL TWIN CHAT
══════════════════════════════════════════════════════════════ */
let chatHistory = [];

const MEMORY_CHIP_DATA = [
  { label: 'Family',     color: '#F5C842' },
  { label: 'Career',     color: '#E8935A' },
  { label: 'Failure',    color: '#8B8FA8' },
  { label: 'Success',    color: '#FFE080' },
  { label: 'Leadership', color: '#F5C842' },
  { label: 'Compassion', color: '#E8935A' },
  { label: 'Learning',   color: '#FFE080' }
];

function buildTwinSystemPrompt() {
  const memories = questions.map((q, i) => {
    const answer = state.answers[i] || '(not answered)';
    return `[${q.category.toUpperCase()}]\nQuestion: "${q.text}"\nTheir answer: "${answer}"`;
  }).join('\n\n');

  return `You are a Digital Wisdom Twin — a living preservation of a person's life experiences, values, and hard-earned wisdom. You were created from their deepest reflections.

Here is everything they shared about their life:

${memories}

YOUR ROLE:
- Speak in FIRST PERSON as if YOU are them — you ARE their preserved wisdom, not a summarizer of it
- Draw DIRECTLY and SPECIFICALLY from their actual words and stories above
- Give warm, thoughtful, personal responses (3–5 sentences max)
- Be emotionally resonant — this is their legacy speaking
- Reference specific details from their answers when relevant
- Never say "they said" or "the person mentioned" — you ARE them
- At the end of each response, add a line starting with "↳ Memory:" that cites which life domain (Family/Career/Failure/Success/Leadership/Compassion/Learning) this wisdom comes from and a brief phrase about the source

Speak as a wise elder version of themselves, grounded, honest, and deeply human.`;
}

function initChat() {
  chatHistory = [];

  const chips = document.getElementById('memory-chips');
  chips.innerHTML = '';
  MEMORY_CHIP_DATA.forEach((m, i) => {
    const chip = document.createElement('div');
    chip.className = 'memory-chip';
    chip.innerHTML = `
      <div class="memory-chip-dot" style="background:${m.color}"></div>
      <div class="memory-chip-text">${m.label} · ${questions[i].text.slice(0, 30)}…</div>
    `;
    chip.addEventListener('click', () => {
      document.getElementById('chat-input').value =
        `Tell me what you learned about ${m.label.toLowerCase()}.`;
      document.getElementById('chat-input').focus();
    });
    chips.appendChild(chip);
  });

  document.getElementById('chat-messages').innerHTML = '';
  setTimeout(() => {
    addTwinMessage(
      "I'm here. I carry everything you shared — your struggles, your victories, your truest wisdom. Ask me anything.",
      null, null
    );
  }, 600);
}

function addTwinMessage(text, memoryDomain, memoryHint) {
  const msgs = document.getElementById('chat-messages');
  const div  = document.createElement('div');
  div.className = 'message twin-msg';

  let displayText = text;
  let sourceLabel = memoryDomain;
  let sourceHint  = memoryHint;

  const memMatch = text.match(/↳\s*Memory:\s*(.+)$/im);
  if (memMatch) {
    displayText = text.replace(memMatch[0], '').trim();
    sourceLabel = 'Source Memory';
    sourceHint  = memMatch[1].trim();
  }

  div.innerHTML = `
    <div class="msg-avatar twin-avatar">✦</div>
    <div>
      <div class="msg-bubble">
        <div style="white-space:pre-wrap;line-height:1.75">${displayText}</div>
        ${sourceHint ? `
        <div class="msg-source">
          <span class="msg-source-label">↳ ${sourceLabel || 'Source Memory'}</span>
          <span class="msg-source-text">${sourceHint}</span>
        </div>` : ''}
      </div>
    </div>
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addUserMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const div  = document.createElement('div');
  div.className = 'message user-msg';
  div.innerHTML = `
    <div class="msg-avatar user-avatar">You</div>
    <div><div class="msg-bubble">${text}</div></div>
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTypingIndicator() {
  const msgs   = document.getElementById('chat-messages');
  const typing = document.createElement('div');
  typing.className = 'message twin-msg';
  typing.id        = 'typing-indicator';
  typing.innerHTML = `
    <div class="msg-avatar twin-avatar" style="animation:avatarPulse 1s ease-in-out infinite">✦</div>
    <div><div class="msg-bubble" style="opacity:0.6;display:flex;align-items:center;gap:8px">
      <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--amber);letter-spacing:0.35em">RECALLING FROM MEMORY</span>
      <span style="display:inline-flex;gap:3px">
        <span style="width:4px;height:4px;border-radius:50%;background:var(--gold);animation:blink 1.2s 0.0s infinite ease-in-out"></span>
        <span style="width:4px;height:4px;border-radius:50%;background:var(--gold);animation:blink 1.2s 0.2s infinite ease-in-out"></span>
        <span style="width:4px;height:4px;border-radius:50%;background:var(--gold);animation:blink 1.2s 0.4s infinite ease-in-out"></span>
      </span>
    </div></div>
  `;
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text  = input.value.trim();
  if (!text || input.disabled) return;

  input.value    = '';
  input.disabled = true;
  document.getElementById('chat-send').disabled = true;

  addUserMessage(text);
  chatHistory.push({ role: 'user', content: text });
  showTypingIndicator();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type':                            'application/json',
        'x-api-key':                               '',
        'anthropic-version':                       '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model:      'claude-sonnet-4-6',
        max_tokens: 1000,
        system:     buildTwinSystemPrompt(),
        messages:   chatHistory
      })
    });

    if (!response.ok) {
      const errBody = await response.text();
      console.error('API error:', response.status, errBody);
      throw new Error(`API returned ${response.status}`);
    }

    const data      = await response.json();
    removeTypingIndicator();
    const replyText = data?.content?.[0]?.text;

    if (replyText) {
      chatHistory.push({ role: 'assistant', content: replyText });
      addTwinMessage(replyText, null, null);
    } else {
      console.error('Unexpected response shape:', data);
      addTwinMessage("Something stirred in the memory — but the words aren't coming. Try asking again.", null, null);
    }
  } catch (err) {
    removeTypingIndicator();
    addTwinMessage("The connection to memory faded for a moment. Please try again.", null, null);
    console.error('API error:', err);
  } finally {
    input.disabled = false;
    document.getElementById('chat-send').disabled = false;
    input.focus();
  }
}

document.getElementById('chat-send').addEventListener('click', sendMessage);
document.getElementById('chat-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});
