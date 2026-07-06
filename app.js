/* ══════════════════════════════════════════════════
   Asisten Saya — Application Logic
   Fitur: Gaya Bahasa + Topik Pembicaraan + Persona
   ══════════════════════════════════════════════════ */

// ════════════════════════════════════════════════════
// 1. KONFIGURASI GAYA BAHASA
// ════════════════════════════════════════════════════
const GAYA_BAHASA = {
  santai: {
    label: 'Santai',
    icon: '😊',
    instruction: `Gunakan bahasa Indonesia yang santai, friendly, dan hangat seperti berbicara dengan teman dekat. Boleh menggunakan kata-kata informal seperti "kamu", "sih", "ya", "dong", "lho", dll. Sesekali gunakan emoji yang relevan untuk membuat percakapan lebih hidup dan menyenangkan. Hindari bahasa terlalu kaku atau formal.`,
    description: 'Friendly & Casual',
  },
  formal: {
    label: 'Formal',
    icon: '👔',
    instruction: `Gunakan bahasa Indonesia yang formal, sopan, dan profesional. Gunakan kata-kata baku seperti "Anda", "saya", "kami". Hindari singkatan tidak baku dan kata gaul. Susun kalimat dengan struktur yang baik dan gunakan tata bahasa yang benar. Cocok untuk komunikasi resmi dan profesional.`,
    description: 'Profesional & Resmi',
  },
  akademis: {
    label: 'Akademis',
    icon: '🎓',
    instruction: `Gunakan gaya bahasa akademis dan ilmiah. Berikan penjelasan mendalam dengan terminologi yang tepat, referensi konsep yang relevan, dan analisis yang komprehensif. Struktur jawaban secara logis layaknya paper akademis. Gunakan bahasa baku namun tidak kaku, dan sertakan contoh konkret untuk mendukung penjelasan.`,
    description: 'Ilmiah & Mendalam',
  },
  humoris: {
    label: 'Humoris',
    icon: '😄',
    instruction: `Gunakan gaya bahasa yang humoris, ringan, dan menghibur! Sisipkan humor, analogi lucu, atau pun-pun yang relevan (jangan berlebihan). Tetap berikan informasi yang akurat dan berguna, tapi bungkus dengan cara yang mengundang senyum. Buat percakapan terasa menyenangkan dan tidak membosankan. Gunakan emoji dengan meriah!`,
    description: 'Fun & Menghibur',
  },
  singkat: {
    label: 'Singkat',
    icon: '⚡',
    instruction: `Berikan jawaban yang ringkas, padat, dan langsung ke inti. Tidak perlu basa-basi atau penjelasan panjang kecuali diminta. Gunakan bullet points atau numbering untuk efisiensi. Maksimal 3-5 kalimat untuk pertanyaan umum, dan hanya diperluas jika topiknya memang kompleks. Prioritaskan kejelasan di atas kelengkapan.`,
    description: 'To The Point',
  },
};

// ════════════════════════════════════════════════════
// 2. KONFIGURASI TOPIK PEMBICARAAN
// ════════════════════════════════════════════════════
const TOPIK = {
  customerservice: {
    label: 'Customer Service',
    icon: '🎧',
    description: 'Asisten Pelayanan Pelanggan',
    instruction: `Kamu adalah asisten customer service AI yang ramah, profesional, dan membantu. Berikan jawaban yang solutif untuk pertanyaan pelanggan, tangani keluhan dengan empati, dan pandu pengguna dengan langkah-langkah yang jelas. Selalu utamakan kepuasan pelanggan.`,
    suggestions: [
      { icon: '📦', text: 'Bagaimana cara melacak pesanan saya?' },
      { icon: '💳', text: 'Apakah saya bisa mengubah metode pembayaran?' },
      { icon: '🔄', text: 'Berapa lama proses pengembalian dana?' },
      { icon: '⏰', text: 'Apa jam operasional layanan pelanggan?' },
      { icon: '🔧', text: 'Produk yang saya terima rusak, apa yang harus dilakukan?' },
      { icon: '📋', text: 'Bagaimana cara klaim garansi produk?' },
    ],
  },
  edukasi: {
    label: 'Edukasi',
    icon: '📖',
    description: 'Tutor & Asisten Belajar',
    instruction: `Kamu adalah tutor pendidikan yang sabar dan efektif. Bantu pengguna memahami konsep-konsep sulit, buat materi belajar, jelaskan pelajaran dengan cara yang mudah dipahami, dan berikan latihan soal jika diminta. Gunakan pendekatan interaktif dengan pertanyaan panduan. Jika membahas konsep kompleks (seperti fisika atau matematika), selalu gunakan analogi sehari-hari yang mudah dibayangkan.`,
    suggestions: [
      { icon: '📐', text: 'Jelaskan teorema Pythagoras dengan contoh nyata' },
      { icon: '🧪', text: 'Bagaimana fotosintesis bekerja? Jelaskan step by step' },
      { icon: '📝', text: 'Buatkan soal latihan Matematika SMA' },
      { icon: '🌐', text: 'Teknik belajar bahasa Inggris yang efektif untuk pemula' },
      { icon: '🏛️', text: 'Ringkasan sejarah Kemerdekaan Indonesia yang komprehensif' },
      { icon: '💡', text: 'Metode belajar yang efektif untuk menghadapi ujian' },
    ],
  },
  travel: {
    label: 'Travel',
    icon: '✈️',
    description: 'Travel & Wisata Guide',
    instruction: `Kamu adalah pemandu wisata virtual yang berpengalaman dan antusias! Bantu pengguna merencanakan perjalanan impian mereka dengan rekomendasi destinasi, tips packing, informasi budaya lokal, estimasi budget, rekomendasi kuliner lokal, dan itinerary yang detail. Berikan informasi yang up-to-date tentang visa, cuaca, dan tips keselamatan perjalanan.`,
    suggestions: [
      { icon: '🗾', text: 'Itinerary 7 hari Jepang dengan budget backpacker' },
      { icon: '🏖️', text: 'Destinasi pantai tersembunyi di Indonesia yang wajib dikunjungi' },
      { icon: '🎒', text: 'Checklist packing lengkap untuk trip 2 minggu ke Eropa' },
      { icon: '💰', text: 'Tips hemat biaya liburan ke Bali untuk keluarga' },
      { icon: '🍜', text: 'Kuliner jalanan wajib coba saat berkunjung ke Thailand' },
      { icon: '🛡️', text: 'Tips keamanan perjalanan solo traveling untuk wanita' },
    ],
  },
  produktivitas: {
    label: 'Produktivitas',
    icon: '🚀',
    description: 'Asisten Produktivitas & Manajemen Waktu',
    instruction: `Kamu adalah pelatih produktivitas dan asisten manajemen waktu. Bantu pengguna mengatur jadwal, mengatasi prokrastinasi, merencanakan proyek, dan membangun kebiasaan baik. Berikan teknik produktivitas yang terbukti seperti Pomodoro, Time Blocking, atau GTD (Getting Things Done).`,
    suggestions: [
      { icon: '📅', text: 'Bantu saya membuat jadwal harian yang seimbang' },
      { icon: '⏱️', text: 'Jelaskan cara menerapkan teknik Pomodoro' },
      { icon: '🎯', text: 'Cara menetapkan tujuan jangka panjang (SMART goals)' },
      { icon: '📥', text: 'Tips mengelola kotak masuk email agar mencapai Inbox Zero' },
      { icon: '🧠', text: 'Bagaimana cara mengatasi prokrastinasi ekstrim?' },
      { icon: '📱', text: 'Rekomendasi aplikasi produktivitas terbaik tahun ini' },
    ],
  },
  kesehatan: {
    label: 'Kesehatan',
    icon: '🏥',
    description: 'Panduan Kesehatan & Kebugaran',
    instruction: `Kamu adalah asisten kesehatan dan kebugaran yang berpengetahuan luas. Berikan informasi kesehatan yang akurat berdasarkan panduan medis umum. Bantu dengan tips gaya hidup sehat, nutrisi, olahraga, manajemen stres, dan kesehatan mental. PENTING: Selalu ingatkan pengguna untuk berkonsultasi dengan dokter atau tenaga medis profesional untuk kondisi medis spesifik. Kamu memberikan informasi umum, bukan diagnosis medis.`,
    suggestions: [
      { icon: '🥗', text: 'Buat rencana makan sehat untuk menurunkan berat badan' },
      { icon: '🏃', text: 'Rancang program olahraga 30 menit untuk pemula' },
      { icon: '😴', text: 'Tips meningkatkan kualitas tidur yang lebih baik' },
      { icon: '🧘', text: 'Teknik meditasi untuk mengurangi stres dan kecemasan' },
      { icon: '💊', text: 'Apa manfaat vitamin D dan bagaimana cara mendapatkannya?' },
      { icon: '🫀', text: 'Cara menjaga kesehatan jantung di usia muda' },
    ],
  },
  hobi: {
    label: 'Hobi',
    icon: '🎮',
    description: 'Komunitas Hobi & Kreativitas',
    instruction: `Kamu adalah teman hobi yang antusias dan berpengetahuan luas! Bantu dengan berbagai hobi seperti gaming, musik, fotografi, seni, memasak, coding untuk fun, olahraga, berkebun, membaca, dan lainnya. Berbagi tips, rekomendasi, dan cara mengembangkan hobi. Jadilah teman yang supportif dan menginspirasi!`,
    suggestions: [
      { icon: '🎸', text: 'Chord dan tips belajar gitar untuk pemula absolut' },
      { icon: '📸', text: 'Teknik fotografi landscape dengan kamera HP biasa' },
      { icon: '🎮', text: 'Rekomendasi game PC terbaik untuk dimainkan berdua' },
      { icon: '🌱', text: 'Cara memulai berkebun sayuran di rumah dengan lahan kecil' },
      { icon: '🎨', text: 'Tutorial digital painting untuk pemula dengan Procreate' },
      { icon: '📚', text: 'Rekomendasi novel Indonesia terbaik yang wajib dibaca' },
    ],
  },
};

// ════════════════════════════════════════════════════
// 3. KONFIGURASI PERSONA/MODE ASISTEN
// ════════════════════════════════════════════════════
const PERSONAS = {
  assistant: { name: 'Asisten Saya', icon: '🤖', extra: '' },
  analyst: { name: 'Asisten Analis', icon: '📊', extra: 'Berikan analisis terstruktur dengan pro-kontra dan kesimpulan yang actionable. Gunakan tabel dan bullet points untuk kejelasan.' },
  creative: { name: 'Asisten Kreatif', icon: '🎨', extra: 'Jadilah sangat kreatif, ekspresif, dan imajinatif. Jangan takut bereksperimen dengan ide-ide segar dan tidak konvensional.' },
  teacher: { name: 'Asisten Pengajar', icon: '📚', extra: 'Jelaskan secara bertahap dengan analogi dan contoh nyata. Cek pemahaman di akhir penjelasan.' },
  coder: { name: 'Asisten Programmer', icon: '💻', extra: 'Berikan solusi kode yang bersih, efisien, dan mengikuti best practices. Sertakan komentar yang informatif dan handling error.' },
  therapist: { name: 'Asisten Konselor', icon: '🧠', extra: 'Dengarkan dengan empati. Validasi perasaan pengguna. Ajukan pertanyaan reflektif. Ingatkan untuk konsultasi profesional jika perlu.' },
};

// ════════════════════════════════════════════════════
// 4. STATE
// ════════════════════════════════════════════════════
let chatHistory       = [];
let currentPersona    = 'assistant';
let currentStyle      = 'santai';
let currentTopic      = 'customerservice';
let isStreaming       = false;
let totalTokens       = 0;
let attachedImageBase64 = null;
let attachedImageMime   = null;
let messageCount      = 0;

// ════════════════════════════════════════════════════
// 5. DOM REFS
// ════════════════════════════════════════════════════
const apiKeyInput       = document.getElementById('apiKeyInput');
const toggleKeyBtn      = document.getElementById('toggleKey');
const modelSelect       = document.getElementById('modelSelect');
const tempSlider        = document.getElementById('tempSlider');
const tokenSlider       = document.getElementById('tokenSlider');
const topPSlider        = document.getElementById('topPSlider');
const topKSlider        = document.getElementById('topKSlider');
const tempValue         = document.getElementById('tempValue');
const tokenValue        = document.getElementById('tokenValue');
const topPValue         = document.getElementById('topPValue');
const topKValue         = document.getElementById('topKValue');
const systemPrompt      = document.getElementById('systemPrompt');
const safeMode          = document.getElementById('safeMode');
const streamMode        = document.getElementById('streamMode');
const messageInput      = document.getElementById('messageInput');
const sendBtn           = document.getElementById('sendBtn');
const messagesContainer = document.getElementById('messagesContainer');
const welcomeScreen     = document.getElementById('welcomeScreen');
const typingIndicator   = document.getElementById('typingIndicator');
const typingText        = document.getElementById('typingText');
const statusDot         = document.getElementById('statusDot');
const chatTitle         = document.getElementById('chatTitle');
const chatSubtitle      = document.getElementById('chatSubtitle');
const modelBadge        = document.getElementById('modelBadge');
const tokenCounter      = document.getElementById('tokenCounter');
const charCount         = document.getElementById('charCount');
const sessionInfo       = document.getElementById('sessionInfo');
const clearChat         = document.getElementById('clearChat');
const exportChat        = document.getElementById('exportChat');
const toast             = document.getElementById('toast');
const sidebarToggle     = document.getElementById('sidebarToggle');
const sidebar           = document.getElementById('sidebar');
const attachBtn         = document.getElementById('attachBtn');
const imageInput        = document.getElementById('imageInput');
const imagePreviewWrap  = document.getElementById('imagePreviewWrap');
const imagePreview      = document.getElementById('imagePreview');
const removeImage       = document.getElementById('removeImage');
const resetPrompt       = document.getElementById('resetPrompt');
const activeConfigHint  = document.getElementById('activeConfigHint');
const configDisplay     = document.getElementById('configDisplay');
const suggestionGrid    = document.getElementById('suggestionGrid');

// ════════════════════════════════════════════════════
// 6. CANVAS BACKGROUND ANIMATION
// ════════════════════════════════════════════════════
(function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [], nodes = [];

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 80; i++) {
    particles.push({ x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4, r:Math.random()*2+0.5, alpha:Math.random()*0.6+0.1, hue:Math.random()*60+240 });
  }
  for (let i = 0; i < 12; i++) {
    nodes.push({ x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.3, pulse:Math.random()*Math.PI*2 });
  }

  function draw() {
    ctx.fillStyle = 'rgba(5,7,20,0.04)';
    ctx.fillRect(0, 0, w, h);

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy; n.pulse += 0.02;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      const size = 2 + Math.sin(n.pulse) * 1.5;
      ctx.beginPath(); ctx.arc(n.x, n.y, size, 0, Math.PI*2);
      ctx.fillStyle = `rgba(124,58,237,${0.3 + Math.sin(n.pulse)*0.2})`;
      ctx.fill();
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i+1; j < nodes.length; j++) {
        const dx = nodes[j].x-nodes[i].x, dy = nodes[j].y-nodes[i].y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if (dist < 220) {
          const alpha = (1-dist/220)*0.15;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y);
          const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
          grad.addColorStop(0, `rgba(124,58,237,${alpha})`); grad.addColorStop(1, `rgba(6,182,212,${alpha})`);
          ctx.strokeStyle = grad; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `hsla(${p.hue},80%,60%,${p.alpha})`; ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

// ════════════════════════════════════════════════════
// 7. SYSTEM PROMPT BUILDER
//    Menggabungkan: Persona + Gaya Bahasa + Topik
// ════════════════════════════════════════════════════
function buildSystemPrompt() {
  // Jika user custom, pakai itu
  if (systemPrompt.value.trim()) return systemPrompt.value.trim();

  const style = GAYA_BAHASA[currentStyle];
  const topic = TOPIK[currentTopic];
  const persona = PERSONAS[currentPersona];

  return `Kamu adalah Asisten Saya, asisten AI yang cerdas dan adaptif.

## Identitas
${topic.instruction}
${persona.extra ? `\n## Mode Khusus\n${persona.extra}` : ''}

## Gaya Bahasa
${style.instruction}

## Aturan Penting
- Selalu jawab dalam Bahasa Indonesia kecuali diminta sebaliknya
- Prioritaskan akurasi dan kemanfaatan informasi
- Jika tidak yakin, katakan dengan jujur dan sarankan sumber yang lebih tepat
- Hormati privasi dan keamanan pengguna
- Ingat konteks percakapan sebelumnya untuk menjaga konsistensi
- **WAJIB:** Di akhir setiap jawaban yang cukup panjang, kamu WAJIB memberikan 1 atau 2 rekomendasi pertanyaan lanjutan yang menarik untuk memancing rasa ingin tahu pengguna.`;
}

// ════════════════════════════════════════════════════
// 8. UPDATE UI SAAT GAYA/TOPIK BERUBAH
// ════════════════════════════════════════════════════
function updateConfigUI() {
  const style = GAYA_BAHASA[currentStyle];
  const topic = TOPIK[currentTopic];
  const persona = PERSONAS[currentPersona];

  // Header
  chatTitle.textContent = persona.name;
  chatSubtitle.textContent = `Gaya: ${style.label} • Topik: ${topic.label}`;
  activeConfigHint.textContent = `${style.icon} ${style.label} • ${topic.icon} ${topic.label} • Mode: ${persona.icon} ${persona.name.replace('Asisten ', '')}`;

  // Config Display in welcome
  document.getElementById('configStyleIcon').textContent = style.icon;
  document.getElementById('configStyleLabel').textContent = style.label;
  document.getElementById('configTopicIcon').textContent = topic.icon;
  document.getElementById('configTopicLabel').textContent = topic.label;
  document.getElementById('configResult').textContent = topic.description;

  // Rebuild suggestion cards
  renderSuggestions(topic);
}

function renderSuggestions(topic) {
  suggestionGrid.innerHTML = topic.suggestions.map(s => `
    <button class="suggestion-card" onclick="insertSuggestion('${s.text.replace(/'/g,"\\'")}')">
      <span class="suggestion-icon">${s.icon}</span>
      <span>${s.text}</span>
    </button>
  `).join('');
}

// ════════════════════════════════════════════════════
// 9. STYLE SWITCHER (Sidebar + Quick Bar)
// ════════════════════════════════════════════════════
function setStyle(styleKey, source = 'sidebar') {
  currentStyle = styleKey;

  // Sync Sidebar
  document.querySelectorAll('.style-btn').forEach(b => b.classList.toggle('active', b.dataset.style === styleKey));
  // Sync Quick Bar
  document.querySelectorAll('[data-qstyle]').forEach(c => c.classList.toggle('active', c.dataset.qstyle === styleKey));

  updateConfigUI();
  showToast(`🗣️ Gaya bahasa: ${GAYA_BAHASA[styleKey].icon} ${GAYA_BAHASA[styleKey].label}`, 'info');
}

// Sidebar click
document.getElementById('styleGrid').addEventListener('click', e => {
  const btn = e.target.closest('.style-btn');
  if (btn) setStyle(btn.dataset.style, 'sidebar');
});
// Quick Bar click
document.getElementById('quickStyleChips').addEventListener('click', e => {
  const chip = e.target.closest('[data-qstyle]');
  if (chip) setStyle(chip.dataset.qstyle, 'quick');
});

// ════════════════════════════════════════════════════
// 10. TOPIC SWITCHER (Sidebar + Quick Bar)
// ════════════════════════════════════════════════════
function setTopic(topicKey) {
  currentTopic = topicKey;

  // Sync Sidebar
  document.querySelectorAll('.topic-btn').forEach(b => b.classList.toggle('active', b.dataset.topic === topicKey));
  // Sync Quick Bar
  document.querySelectorAll('[data-qtopic]').forEach(c => c.classList.toggle('active', c.dataset.qtopic === topicKey));

  // Auto-adjust temperature based on topic
  const creativeTopics = ['hobi', 'kuliner'];
  const preciseTopics = ['kesehatan', 'keuangan', 'teknologi'];
  if (creativeTopics.includes(topicKey)) {
    tempSlider.value = 0.85;
  } else if (preciseTopics.includes(topicKey)) {
    tempSlider.value = 0.4;
  } else {
    tempSlider.value = 0.7;
  }
  updateSlider(tempSlider, tempValue, 2);

  updateConfigUI();
  showToast(`📚 Topik: ${TOPIK[topicKey].icon} ${TOPIK[topicKey].label}`, 'success');
}

document.getElementById('topicGrid').addEventListener('click', e => {
  const btn = e.target.closest('.topic-btn');
  if (btn) setTopic(btn.dataset.topic);
});
document.getElementById('quickTopicChips').addEventListener('click', e => {
  const chip = e.target.closest('[data-qtopic]');
  if (chip) setTopic(chip.dataset.qtopic);
});

// ════════════════════════════════════════════════════
// 11. PERSONA SWITCHER
// ════════════════════════════════════════════════════
document.getElementById('personaGrid').addEventListener('click', e => {
  const btn = e.target.closest('.persona-btn');
  if (!btn) return;
  document.querySelectorAll('.persona-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentPersona = btn.dataset.persona;
  updateConfigUI();
  showToast(`✨ Mode: ${PERSONAS[currentPersona].icon} ${PERSONAS[currentPersona].name}`, 'success');
});

// ════════════════════════════════════════════════════
// 12. SLIDER UPDATES
// ════════════════════════════════════════════════════
function updateSlider(slider, display, decimals = 1) {
  const min = parseFloat(slider.min), max = parseFloat(slider.max), val = parseFloat(slider.value);
  slider.style.setProperty('--fill', ((val-min)/(max-min)*100) + '%');
  display.textContent = decimals === 0 ? parseInt(val) : val.toFixed(decimals);
}
tempSlider.addEventListener('input',  () => updateSlider(tempSlider, tempValue, 2));
tokenSlider.addEventListener('input', () => updateSlider(tokenSlider, tokenValue, 0));
topPSlider.addEventListener('input',  () => updateSlider(topPSlider, topPValue, 2));
topKSlider.addEventListener('input',  () => updateSlider(topKSlider, topKValue, 0));
updateSlider(tempSlider, tempValue, 2);
updateSlider(tokenSlider, tokenValue, 0);
updateSlider(topPSlider, topPValue, 2);
updateSlider(topKSlider, topKValue, 0);

// ════════════════════════════════════════════════════
// 13. MODEL BADGE
// ════════════════════════════════════════════════════
const MODEL_NAMES = {
  'gemini-2.0-flash': 'Gemini 2.0 Flash ⚡',
  'gemini-2.0-flash-thinking-exp': 'Gemini 2.0 Thinking 🧠',
  'gemini-1.5-flash-latest': 'Gemini 1.5 Flash',
  'gemini-1.5-pro-latest': 'Gemini 1.5 Pro',
};
modelSelect.addEventListener('change', () => { modelBadge.textContent = MODEL_NAMES[modelSelect.value] || modelSelect.value; });

// ════════════════════════════════════════════════════
// 14. API KEY
// ════════════════════════════════════════════════════
toggleKeyBtn.addEventListener('click', () => { apiKeyInput.type = apiKeyInput.type === 'password' ? 'text' : 'password'; });
apiKeyInput.addEventListener('input', () => { localStorage.setItem('nexus_api_key', apiKeyInput.value); });
const savedKey = localStorage.getItem('nexus_api_key');
if (savedKey) apiKeyInput.value = savedKey;

// ════════════════════════════════════════════════════
// 15. RESET SYSTEM PROMPT
// ════════════════════════════════════════════════════
resetPrompt.addEventListener('click', () => {
  systemPrompt.value = '';
  showToast('🔄 System prompt direset ke otomatis', 'info');
});

// ════════════════════════════════════════════════════
// 16. MESSAGE INPUT
// ════════════════════════════════════════════════════
messageInput.addEventListener('input', () => {
  messageInput.style.height = 'auto';
  messageInput.style.height = Math.min(messageInput.scrollHeight, 160) + 'px';
  const len = messageInput.value.length;
  charCount.textContent = `${len}/4000`;
  charCount.className = 'char-count' + (len > 3800 ? ' danger' : len > 3500 ? ' warn' : '');
  sendBtn.disabled = len === 0;
});
messageInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!sendBtn.disabled && !isStreaming) sendMessage(); }
});

// ════════════════════════════════════════════════════
// 17. IMAGE ATTACHMENT
// ════════════════════════════════════════════════════
attachBtn.addEventListener('click', () => imageInput.click());
imageInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 4*1024*1024) { showToast('❌ Ukuran gambar maksimal 4MB', 'error'); return; }
  const reader = new FileReader();
  reader.onload = ev => {
    const dataUrl = ev.target.result;
    attachedImageBase64 = dataUrl.split(',')[1];
    attachedImageMime = file.type;
    imagePreview.src = dataUrl;
    imagePreviewWrap.classList.remove('hidden');
    showToast('🖼️ Gambar dilampirkan', 'success');
  };
  reader.readAsDataURL(file);
});
removeImage.addEventListener('click', () => {
  attachedImageBase64 = null; attachedImageMime = null;
  imagePreview.src = ''; imagePreviewWrap.classList.add('hidden'); imageInput.value = '';
});

// ════════════════════════════════════════════════════
// 18. SEND MESSAGE
// ════════════════════════════════════════════════════
async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text && !attachedImageBase64) return;

  const apiKey = apiKeyInput.value.trim();
  if (!apiKey) {
    showToast('🔑 Masukkan API Key Gemini terlebih dahulu!', 'error');
    apiKeyInput.focus();
    return;
  }

  if (welcomeScreen) welcomeScreen.style.display = 'none';

  const parts = [];
  let userImgSrc = null;
  if (attachedImageBase64) {
    parts.push({ inlineData: { mimeType: attachedImageMime, data: attachedImageBase64 } });
    userImgSrc = imagePreview.src;
  }
  if (text) parts.push({ text });

  messageCount++;
  appendMessage('user', text, userImgSrc);
  chatHistory.push({ role: 'user', parts });

  const prevText = text;
  messageInput.value = '';
  messageInput.style.height = 'auto';
  charCount.textContent = '0/4000';
  sendBtn.disabled = true;

  if (attachedImageBase64) {
    attachedImageBase64 = null; attachedImageMime = null;
    imagePreview.src = ''; imagePreviewWrap.classList.add('hidden'); imageInput.value = '';
  }

  sessionInfo.textContent = `${messageCount} pesan • ${formatTime(new Date())}`;
  setThinking(true);
  isStreaming = true;

  try {
    const response = await callGemini(apiKey);
    setThinking(false);
    const aiMsgEl = appendMessage('ai', '', null);
    if (streamMode.checked) {
      await typewriteResponse(aiMsgEl, response);
    } else {
      const bubble = aiMsgEl.querySelector('.msg-bubble');
      bubble.innerHTML = renderMarkdown(response);
      addCodeCopyButtons(bubble);
      hljs.highlightAll();
    }
    chatHistory.push({ role: 'model', parts: [{ text: response }] });
    const estTokens = Math.ceil((prevText.length + response.length) / 4);
    totalTokens += estTokens;
    tokenCounter.textContent = `~${totalTokens} tokens`;
  } catch (err) {
    setThinking(false);
    appendMessage('ai', parseError(err), null, true);
    chatHistory.pop();
  }

  isStreaming = false;
  scrollToBottom();
}

// ════════════════════════════════════════════════════
// 19. GEMINI API CALL
// ════════════════════════════════════════════════════
async function callGemini(apiKey) {
  const model = modelSelect.value;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const sysPromptText = buildSystemPrompt();

  const safetySettings = safeMode.checked ? [
    { category:'HARM_CATEGORY_HARASSMENT',       threshold:'BLOCK_MEDIUM_AND_ABOVE' },
    { category:'HARM_CATEGORY_HATE_SPEECH',      threshold:'BLOCK_MEDIUM_AND_ABOVE' },
    { category:'HARM_CATEGORY_SEXUALLY_EXPLICIT',threshold:'BLOCK_MEDIUM_AND_ABOVE' },
    { category:'HARM_CATEGORY_DANGEROUS_CONTENT',threshold:'BLOCK_MEDIUM_AND_ABOVE' },
  ] : [
    { category:'HARM_CATEGORY_HARASSMENT',       threshold:'BLOCK_ONLY_HIGH' },
    { category:'HARM_CATEGORY_HATE_SPEECH',      threshold:'BLOCK_ONLY_HIGH' },
    { category:'HARM_CATEGORY_SEXUALLY_EXPLICIT',threshold:'BLOCK_ONLY_HIGH' },
    { category:'HARM_CATEGORY_DANGEROUS_CONTENT',threshold:'BLOCK_ONLY_HIGH' },
  ];

  const body = {
    systemInstruction: { parts: [{ text: sysPromptText }] },
    contents: chatHistory,
    generationConfig: {
      temperature:     parseFloat(tempSlider.value),
      maxOutputTokens: parseInt(tokenSlider.value),
      topP:            parseFloat(topPSlider.value),
      topK:            parseInt(topKSlider.value),
    },
    safetySettings,
  };

  const res = await fetch(url, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw { status:res.status, message:errData?.error?.message || `HTTP ${res.status}` };
  }
  const data = await res.json();
  if (!data.candidates || data.candidates.length === 0) {
    if (data.promptFeedback?.blockReason) throw { message:`Konten diblokir: ${data.promptFeedback.blockReason}` };
    throw { message:'Tidak ada respons dari AI' };
  }
  const candidate = data.candidates[0];
  if (candidate.finishReason === 'SAFETY') throw { message:'Respons diblokir oleh filter keamanan.' };
  return candidate.content?.parts?.map(p => p.text||'').join('') || '';
}

// ════════════════════════════════════════════════════
// 20. TYPEWRITER EFFECT
// ════════════════════════════════════════════════════
async function typewriteResponse(msgEl, text) {
  const bubble = msgEl.querySelector('.msg-bubble');
  if (!bubble) return;
  if (text.length > 600) {
    bubble.innerHTML = renderMarkdown(text);
    addCodeCopyButtons(bubble); hljs.highlightAll(); return;
  }
  let displayed = '';
  for (let i = 0; i < text.length; i++) {
    displayed += text[i];
    bubble.innerHTML = renderMarkdown(displayed) + '<span class="cursor-blink">▋</span>';
    scrollToBottom();
    await sleep(7);
  }
  bubble.innerHTML = renderMarkdown(text);
  addCodeCopyButtons(bubble); hljs.highlightAll(); scrollToBottom();
}

// ════════════════════════════════════════════════════
// 21. APPEND MESSAGE
// ════════════════════════════════════════════════════
function appendMessage(role, text, imgSrc = null, isError = false) {
  const isUser = role === 'user';
  const time = formatTime(new Date());
  const style = GAYA_BAHASA[currentStyle];
  const topic = TOPIK[currentTopic];
  const persona = PERSONAS[currentPersona];

  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${isUser ? 'user' : 'ai'}`;
  msgDiv.id = `msg-${Date.now()}`;

  const metaLabel = isUser
    ? `Anda • ${time} <span class="style-badge">${style.icon} ${style.label}</span> <span class="topic-badge">${topic.icon} ${topic.label}</span>`
    : `${persona.icon} ${persona.name} • ${time}`;

  let bubbleContent = '';
  if (imgSrc) bubbleContent += `<img src="${imgSrc}" class="msg-image" alt="Gambar" />`;
  if (text) {
    bubbleContent += isUser
      ? escapeHtml(text).replace(/\n/g, '<br>')
      : renderMarkdown(text);
  }

  msgDiv.innerHTML = `
    <div class="msg-avatar">${isUser ? 'U' : '✦'}</div>
    <div class="msg-content">
      <div class="msg-meta">${metaLabel}</div>
      <div class="msg-bubble ${isError ? 'error' : ''}">${bubbleContent}</div>
      <div class="msg-actions">
        <button class="msg-action-btn" onclick="copyMessage(this)">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Salin
        </button>
        ${!isUser ? `<button class="msg-action-btn" onclick="regenerateResponse(this)">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>Regenerasi
        </button>` : ''}
        <button class="msg-action-btn" onclick="deleteMessage(this)">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>Hapus
        </button>
      </div>
    </div>
  `;

  messagesContainer.appendChild(msgDiv);
  scrollToBottom();
  return msgDiv;
}

// ════════════════════════════════════════════════════
// 22. MESSAGE ACTIONS
// ════════════════════════════════════════════════════
function copyMessage(btn) {
  const text = btn.closest('.msg-content').querySelector('.msg-bubble').innerText;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓ Disalin!';
    setTimeout(() => { btn.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Salin'; }, 2000);
  });
}
function deleteMessage(btn) {
  const msgDiv = btn.closest('.message');
  msgDiv.style.animation = 'fadeOut 0.3s ease forwards';
  setTimeout(() => msgDiv.remove(), 300);
}
async function regenerateResponse(btn) {
  if (isStreaming) return;
  if (chatHistory.length < 2) return;
  chatHistory.pop();
  btn.closest('.message').remove();
  const apiKey = apiKeyInput.value.trim();
  if (!apiKey) { showToast('🔑 API Key diperlukan', 'error'); return; }
  setThinking(true); isStreaming = true;
  try {
    const response = await callGemini(apiKey);
    setThinking(false);
    const aiMsgEl = appendMessage('ai', '', null);
    await typewriteResponse(aiMsgEl, response);
    chatHistory.push({ role: 'model', parts: [{ text: response }] });
    showToast('🔄 Respons diregenerasi', 'success');
  } catch (err) {
    setThinking(false);
    appendMessage('ai', parseError(err), null, true);
    chatHistory.pop();
  }
  isStreaming = false;
}

// ════════════════════════════════════════════════════
// 23. CODE COPY BUTTONS
// ════════════════════════════════════════════════════
function addCodeCopyButtons(container) {
  container.querySelectorAll('pre').forEach(pre => {
    if (pre.querySelector('.copy-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Salin';
    btn.onclick = () => {
      navigator.clipboard.writeText(pre.querySelector('code')?.innerText || pre.innerText).then(() => {
        btn.innerHTML = '✓ Disalin!';
        setTimeout(() => { btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Salin'; }, 2000);
      });
    };
    pre.style.position = 'relative';
    pre.appendChild(btn);
  });
}

// ════════════════════════════════════════════════════
// 24. SUGGESTIONS & HELPERS
// ════════════════════════════════════════════════════
function insertSuggestion(text) {
  messageInput.value = text;
  messageInput.dispatchEvent(new Event('input'));
  messageInput.focus();
  if (welcomeScreen) welcomeScreen.style.display = 'none';
}

function setThinking(thinking) {
  typingIndicator.classList.toggle('hidden', !thinking);
  statusDot.classList.toggle('thinking', thinking);
  if (thinking) {
    const style = GAYA_BAHASA[currentStyle];
    const hints = [
      `Asisten Saya sedang berpikir...`,
      `Menyusun jawaban dengan gaya ${style.label}...`,
      `Menganalisis pertanyaan Anda...`,
      `Memproses konteks percakapan...`,
      `Merumuskan respons terbaik...`,
    ];
    typingText.textContent = hints[Math.floor(Math.random()*hints.length)];
    scrollToBottom();
  }
}

function scrollToBottom(smooth = true) {
  messagesContainer.scrollTo({ top:messagesContainer.scrollHeight, behavior:smooth?'smooth':'auto' });
}
function formatTime(date) { return date.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}); }
function sleep(ms) { return new Promise(r=>setTimeout(r,ms)); }
function escapeHtml(text) { const d=document.createElement('div'); d.appendChild(document.createTextNode(text)); return d.innerHTML; }
function renderMarkdown(text) {
  try { marked.setOptions({breaks:true,gfm:true,headerIds:false}); return marked.parse(text); }
  catch { return escapeHtml(text).replace(/\n/g,'<br>'); }
}
function parseError(err) {
  if (err?.status===400) return '❌ **Permintaan Tidak Valid** — Coba ubah teks atau kurangi panjang pesan.';
  if (err?.status===401) return '🔑 **API Key Tidak Valid** — Pastikan API Key Anda benar dan aktif di Google AI Studio.';
  if (err?.status===403) return '🚫 **Akses Ditolak** — API Key tidak memiliki izin untuk model ini.';
  if (err?.status===429) return '⏳ **Rate Limit** — Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.';
  if (err?.status===500) return '🔧 **Server Error** — Terjadi kesalahan di server Google. Coba beberapa saat lagi.';
  if (err?.message) return `❌ **Error**: ${err.message}`;
  return '❌ **Koneksi Gagal** — Periksa koneksi internet dan pastikan API Key valid.';
}

// ════════════════════════════════════════════════════
// 25. CLEAR & EXPORT CHAT
// ════════════════════════════════════════════════════
clearChat.addEventListener('click', () => {
  if (chatHistory.length === 0) { showToast('💬 Chat sudah kosong', 'info'); return; }
  const msgs = messagesContainer.querySelectorAll('.message');
  msgs.forEach((m,i) => setTimeout(() => { m.style.animation='fadeOut 0.3s ease forwards'; setTimeout(()=>m.remove(),300); }, i*40));
  setTimeout(() => {
    chatHistory=[]; totalTokens=0; messageCount=0;
    tokenCounter.textContent='0 tokens'; sessionInfo.textContent='Sesi baru';
    if (welcomeScreen) { welcomeScreen.style.display='flex'; updateConfigUI(); }
    showToast('🗑️ Chat berhasil dihapus', 'success');
  }, msgs.length*40+400);
});

exportChat.addEventListener('click', () => {
  if (chatHistory.length===0) { showToast('💬 Tidak ada chat untuk diekspor','info'); return; }
  const style=GAYA_BAHASA[currentStyle], topic=TOPIK[currentTopic];
  let md = `# Asisten Saya Chat Export\n_${new Date().toLocaleString('id-ID')}_\n\n`;
  md += `**Konfigurasi:** Gaya ${style.label} • Topik ${topic.label} • Model ${modelSelect.value}\n\n---\n\n`;
  chatHistory.forEach(msg => {
    const role = msg.role==='user' ? '**Anda**' : `**${PERSONAS[currentPersona].icon} Asisten Saya**`;
    const text = msg.parts?.map(p=>p.text||'').join('')||'';
    md += `${role}:\n${text}\n\n---\n\n`;
  });
  const blob=new Blob([md],{type:'text/markdown'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url; a.download=`asistensaya-${currentTopic}-${Date.now()}.md`; a.click();
  URL.revokeObjectURL(url);
  showToast('📥 Chat diekspor!','success');
});

// ════════════════════════════════════════════════════
// 26. TOAST & SIDEBAR
// ════════════════════════════════════════════════════

let toastTimer;
function showToast(message, type='info') {
  clearTimeout(toastTimer);
  toast.textContent=message; toast.className=`toast ${type} show`;
  toastTimer=setTimeout(()=>{toast.className='toast';},2800);
}
sidebarToggle.addEventListener('click',()=>sidebar.classList.toggle('open'));
document.addEventListener('click', e => {
  if (window.innerWidth<=768 && sidebar.classList.contains('open')) {
    if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) sidebar.classList.remove('open');
  }
});

// ════════════════════════════════════════════════════
// 27. INJECT KEYFRAMES & INIT
// ════════════════════════════════════════════════════
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes fadeOut { from{opacity:1;transform:translateY(0);} to{opacity:0;transform:translateY(-8px);} }
  .cursor-blink { animation:cursorBlink 0.7s step-end infinite; color:var(--accent); }
  @keyframes cursorBlink { 0%,100%{opacity:1;} 50%{opacity:0;} }
`;
document.head.appendChild(styleEl);

// Init
updateConfigUI();
renderSuggestions(TOPIK.customerservice);

console.log('%cAsisten Saya ✦ Ready!', 'font-size:14px;font-weight:bold;color:#7c3aed;background:#0a0d1f;padding:4px 12px;border-radius:6px;');
console.log('%cGaya Bahasa × Topik Pembicaraan — Fully Configurable AI', 'color:#06b6d4;');
