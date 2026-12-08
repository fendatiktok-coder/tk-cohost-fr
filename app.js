// AI Live 语音助播台 · 6 机位极简双语版（自动兼容静态 GitHub Pages 线上版与本地 Node 服务）
// 声学防误判核心：WebAudio -48dB 拟真空气底噪（防数字死寂切片） + 压限防爆音 + 语速微扰(0.96~1.04x) + 音量呼吸微扰 + 6 路 USB 声卡独立分路

const I18N = {
  zh: {
    appTitle: 'AI Live 语音助播台 · 6 机位极简版',
    appSub: '0 外放独立内录 · 6 小时动态不重复 · 当前为样板商品，正式选品话术统一后台定做后刷新即用',
    kpiDate: '巴黎日期',
    kpiDone: '满 6h 达标',
    btnUnlock: '🔓 第 1 步：识别全部 USB 声卡线',
    btnStartAll: '▶ 全部开始',
    btnStopAll: '⏸ 全部暂停',
    monitorLabel: '🎧 我的监听耳机',
    btnGuide: '📖 怎么连 6 台手机（一图看懂）',
    btnCsv: '📥 下载今日时长表',
    guideTitle: '🔌 同房间 6 台手机「0 外放」怎么接线（3 分钟看懂）',
    guideSub: '无需音箱，6 台手机放同一张桌子也 100% 不串音、旁边说话也不入麦',
    phonePrefix: '📱',
    phoneLabel: (n) => `${n} 号手机`,
    rolePrimary: '主力',
    roleBackup: '备用',
    sampleTag: '样板演示',
    btnStart: '▶ 开始口播',
    btnStop: '⏸ 播报中',
    doneTag: '✅ 今日 6 小时已达标',
    remainTag: (hms) => `还差 ${hms}`,
    defaultSink: '默认电脑声音（点击顶部第 1 步选 USB 线）',
    unnamedSink: (i) => `USB 声卡 #${i}（点顶部第 1 步显示名称）`,
    btnFindCable: '🔊 响一下找手机',
    btnListen: '🎧 耳机听这台',
    btnListening: '🎧 正在耳机听',
    idleBadge: '待开始',
    idleMeta: '6 小时动态防重就绪',
    idleFr: '点击右上角「▶ 开始口播」，自动开始法语动态循环讲解…',
    idleZh: '这里会同步显示中文意思，让你随时知道 AI 正在说什么。',
    qWelcome: '👋 欢迎进房',
    qGift: '🎁 感谢支持',
    qOrder: '🛒 刚有人下单',
    toastUnlocked: '✅ 已识别本机全部声卡！现在请给每台手机选对应的 USB 声卡线',
    toastNoPerm: '⚠️ 未获得浏览器音频权限，仅显示默认输出',
    toastAllStart: '▶ 已启动全部 6 台手机的 AI 口播',
    toastAllStop: '⏸ 已暂停全部机位',
    toastQueued: (n) => `⚡ ${n} 号手机插播已排队，说完当前这句立刻播报`,
    toastFind: (n) => `🔊 已向 ${n} 号手机发送法语寻线报号，听听哪台手机响了就贴上 #${n} 标签`,
    toastListenOn: (n) => `🎧 已切换到耳机监听 ${n} 号手机（不影响其他手机直输）`,
    toastListenOff: (n) => `🎧 已关闭 ${n} 号手机耳机监听`,
    toastCsv: '📥 今日 6 机位时长统计表（CSV）已下载'
  },
  fr: {
    appTitle: 'AI Live Co-Host · Console 6 Téléphones',
    appSub: 'Audio direct sans haut-parleur · 6h sans répétition · Produits de démonstration (textes sur mesure mis à jour à distance)',
    kpiDate: 'Date (Paris)',
    kpiDone: 'Objectif 6h',
    btnUnlock: '🔓 Étape 1 : Détecter les câbles USB',
    btnStartAll: '▶ Tout démarrer',
    btnStopAll: '⏸ Tout arrêter',
    monitorLabel: '🎧 Mon casque',
    btnGuide: '📖 Guide de branchement (0 bruit)',
    btnCsv: '📥 Exporter le suivi (CSV)',
    guideTitle: '🔌 Brancher 6 téléphones dans la même pièce sans haut-parleur',
    guideSub: 'Zéro bruit ambiant, zéro interférence entre les 6 lives',
    phonePrefix: '📱',
    phoneLabel: (n) => `Téléphone ${n}`,
    rolePrimary: 'Principal',
    roleBackup: 'Secours',
    sampleTag: 'Démo',
    btnStart: '▶ Démarrer',
    btnStop: '⏸ En cours',
    doneTag: '✅ Objectif 6h atteint',
    remainTag: (hms) => `Reste ${hms}`,
    defaultSink: 'Sortie par défaut (cliquez Étape 1 pour choisir USB)',
    unnamedSink: (i) => `Carte son USB #${i}`,
    btnFindCable: '🔊 Tester ce câble',
    btnListen: '🎧 Écouter',
    btnListening: '🎧 À l’écoute',
    idleBadge: 'Prêt',
    idleMeta: 'Mode dynamique 6h prêt',
    idleFr: 'Cliquez sur « ▶ Démarrer » pour lancer la voix française en continu…',
    idleZh: 'La traduction chinoise s’affichera ici en direct.',
    qWelcome: '👋 Bienvenue',
    qGift: '🎁 Merci cadeau',
    qOrder: '🛒 Commande !',
    toastUnlocked: '✅ Cartes son USB détectées ! Assignez chaque téléphone à son câble.',
    toastNoPerm: '⚠️ Autorisation audio refusée, sortie par défaut uniquement.',
    toastAllStart: '▶ Les 6 téléphones ont démarré.',
    toastAllStop: '⏸ Tous les téléphones sont en pause.',
    toastQueued: (n) => `⚡ Message inséré pour Téléphone ${n} (diffusé juste après la phrase en cours).`,
    toastFind: (n) => `🔊 Test vocal envoyé au Téléphone ${n}.`,
    toastListenOn: (n) => `🎧 Écoute au casque activée pour Téléphone ${n}.`,
    toastListenOff: (n) => `🎧 Écoute au casque arrêtée pour Téléphone ${n}.`,
    toastCsv: '📥 Fichier CSV de suivi téléchargé.'
  }
};

const RHYTHMS = [
  ['hooks', 'visual_pain', 'features', 'features', 'perks_flash', 'checkout_cta'],
  ['hooks', 'features', 'perks_flash', 'visual_pain', 'urgency_qa', 'checkout_cta'],
  ['visual_pain', 'features', 'urgency_qa', 'perks_flash', 'checkout_cta', 'features'],
  ['hooks', 'perks_flash', 'checkout_cta', 'visual_pain', 'features', 'urgency_qa'],
  ['urgency_qa', 'visual_pain', 'features', 'perks_flash', 'checkout_cta', 'hooks']
];

const appState = {
  uiLang: localStorage.getItem('cohost_ui_lang') || 'zh',
  mode: 'static', // 'static' | 'local'
  booths: [],
  audioOutputs: [],
  monitorSinkId: localStorage.getItem('cohost_monitor_sink') || '',
  soloMonitorBoothId: null,
  todayParis: getParisDateStr(),
  secondsByBooth: {}
};

const players = new Map();

function t(key, ...args) {
  const dict = I18N[appState.uiLang] || I18N.zh;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : (val || key);
}

function getParisDateStr() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
}

function fmtHms(totalSec) {
  const s = Math.max(0, Math.floor(totalSec || 0));
  const h = String(Math.floor(s / 3600)).padStart(2, '0');
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${h}:${m}:${r}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2800);
}

function storageDayKey() {
  return `cohost_seconds_${appState.todayParis}`;
}

function loadSavedSeconds() {
  try {
    const raw = localStorage.getItem(storageDayKey());
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveSeconds() {
  try {
    localStorage.setItem(storageDayKey(), JSON.stringify(appState.secondsByBooth));
  } catch {}
}

/**
 * 枚举本机外接 USB 声卡与耳机输出设备
 */
async function refreshAudioOutputs(requestPermission = false) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  if (requestPermission) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((tr) => tr.stop());
      showToast(t('toastUnlocked'));
    } catch {
      showToast(t('toastNoPerm'));
    }
  }
  const devices = await navigator.mediaDevices.enumerateDevices();
  appState.audioOutputs = devices.filter((d) => d.kind === 'audiooutput');
  populateSinkSelectors();
}

function buildSinkOptions(selectedId) {
  const opts = [`<option value="">${escapeHtml(t('defaultSink'))}</option>`];
  appState.audioOutputs.forEach((d, idx) => {
    const label = d.label || t('unnamedSink', idx + 1);
    opts.push(`<option value="${escapeHtml(d.deviceId)}" ${d.deviceId === selectedId ? 'selected' : ''}>${escapeHtml(label)}</option>`);
  });
  return opts.join('');
}

function populateSinkSelectors() {
  const monSel = document.getElementById('monitor-sink-select');
  if (monSel) monSel.innerHTML = buildSinkOptions(appState.monitorSinkId);
  for (const b of appState.booths) {
    const sel = document.getElementById(`sink-${b.id}`);
    if (sel) {
      const saved = localStorage.getItem(`cohost_sink_${b.id}`) || '';
      sel.innerHTML = buildSinkOptions(saved);
    }
  }
}

/**
 * 创建每机位独立声学链：
 * - DynamicsCompressorNode 防削波
 * - 60% 黄金安全内录电平 + 每次微扰 ±3%
 * - -48dB 低通滤波自然空气底噪（Comfort Room-Tone）：开播时持续垫底，彻底消除停顿间的纯数字死寂
 * - setSinkId 物理分路直输对应 USB 声卡
 */
function ensurePlayer(boothId) {
  if (players.has(boothId)) return players.get(boothId);
  const audioEl = new Audio();
  audioEl.crossOrigin = 'anonymous';
  audioEl.preload = 'auto';

  const monitorEl = new Audio();
  monitorEl.crossOrigin = 'anonymous';
  monitorEl.preload = 'auto';

  const p = {
    boothId,
    playing: false,
    busy: false,
    audioEl,
    monitorEl,
    audioCtx: null,
    voiceGain: null,
    roomToneGain: null,
    analyser: null,
    sinkId: localStorage.getItem(`cohost_sink_${boothId}`) || '',
    baseVolume: 0.6,
    queue: [],
    recentIds: [],
    rhythmIndex: (boothId - 1) % RHYTHMS.length,
    stepInRhythm: 0,
    spokenCount: 0,
    pauseTimer: null,
    secTimer: null,
    hbCounter: 0,
    rafId: null
  };
  players.set(boothId, p);
  return p;
}

async function initAudioGraph(p) {
  if (!p.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      p.audioCtx = new AudioCtx();
      const src = p.audioCtx.createMediaElementSource(p.audioEl);

      const compressor = p.audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 6;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.12;

      p.voiceGain = p.audioCtx.createGain();
      p.voiceGain.gain.value = p.baseVolume;

      // 拟真房间暖空气底噪（约 -48dB），消除停顿期 0.0000 数字死寂
      const sampleRate = p.audioCtx.sampleRate || 44100;
      const noiseBuf = p.audioCtx.createBuffer(1, sampleRate * 3, sampleRate);
      const chData = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < chData.length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.04 * white) / 1.04;
        chData[i] = lastOut * 1.8;
      }
      const noiseSrc = p.audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      const lowpass = p.audioCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 900;

      p.roomToneGain = p.audioCtx.createGain();
      p.roomToneGain.gain.value = 0; // 开播时开启至 0.004 (-48dB)

      p.analyser = p.audioCtx.createAnalyser();
      p.analyser.fftSize = 256;

      src.connect(compressor);
      compressor.connect(p.voiceGain);
      p.voiceGain.connect(p.analyser);

      noiseSrc.connect(lowpass);
      lowpass.connect(p.roomToneGain);
      p.roomToneGain.connect(p.analyser);
      noiseSrc.start();

      p.analyser.connect(p.audioCtx.destination);
      startVuLoop(p);
    }
  }
  if (p.audioCtx && p.audioCtx.state === 'suspended') {
    await p.audioCtx.resume();
  }
  await applySink(p, p.sinkId);
}

async function applySink(p, sinkId) {
  p.sinkId = sinkId || '';
  localStorage.setItem(`cohost_sink_${p.boothId}`, p.sinkId);
  if (!p.sinkId) return;
  try {
    if (p.audioCtx && typeof p.audioCtx.setSinkId === 'function') {
      await p.audioCtx.setSinkId(p.sinkId);
    } else if (typeof p.audioEl.setSinkId === 'function') {
      await p.audioEl.setSinkId(p.sinkId);
    }
  } catch {}
}

function startVuLoop(p) {
  if (p.rafId) return;
  const buf = new Uint8Array(p.analyser.frequencyBinCount);
  const draw = () => {
    const canvas = document.getElementById(`vu-${p.boothId}`);
    if (canvas && p.analyser) {
      const ctx = canvas.getContext('2d');
      p.analyser.getByteTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) {
        const v = (buf[i] - 128) / 128;
        sum += v * v;
      }
      const level = Math.min(1, Math.sqrt(sum / buf.length) * 4.2);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);
      const bars = 22;
      const active = Math.round(level * bars);
      const bw = (w - 8) / bars;
      for (let i = 0; i < bars; i++) {
        ctx.fillStyle = i < active ? (i > 17 ? '#f59e0b' : '#10b981') : '#1e293b';
        ctx.fillRect(4 + i * bw, 3, Math.max(2, bw - 2), h - 6);
      }
    }
    p.rafId = requestAnimationFrame(draw);
  };
  p.rafId = requestAnimationFrame(draw);
}

/**
 * 前端防重洗牌抽句（静态线上版零后端运行，6 小时无固定周期）
 */
function pickNextStaticSegment(booth, p) {
  if (p.queue.length > 0) {
    return p.queue.shift();
  }
  const rhythm = RHYTHMS[p.rhythmIndex % RHYTHMS.length];
  const cat = rhythm[p.stepInRhythm % rhythm.length];
  p.stepInRhythm += 1;
  if (p.stepInRhythm >= rhythm.length) {
    p.stepInRhythm = 0;
    p.rhythmIndex = (p.rhythmIndex + 1 + Math.floor(Math.random() * (RHYTHMS.length - 1))) % RHYTHMS.length;
  }

  const pool = (booth.scripts && booth.scripts[cat]) || [];
  const lastId = p.recentIds[p.recentIds.length - 1] || null;
  const recentSet = new Set(p.recentIds);
  let candidates = pool.filter((x) => x.id !== lastId && !recentSet.has(x.id));
  if (candidates.length === 0) candidates = pool.filter((x) => x.id !== lastId);
  if (candidates.length === 0) candidates = pool;

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  p.recentIds.push(chosen.id);
  if (p.recentIds.length > 14) p.recentIds.shift();
  p.spokenCount += 1;

  return {
    id: chosen.id,
    isInterject: false,
    badge: chosen.badge || cat,
    text: chosen.text,
    zh: chosen.zh,
    audioUrl: chosen.audioUrl,
    playbackRate: Number((0.96 + Math.random() * 0.08).toFixed(2)),
    pauseAfterMs: 850 + Math.floor(Math.random() * 1200)
  };
}

async function fetchNextSegment(booth, p) {
  if (appState.mode === 'static') {
    return pickNextStaticSegment(booth, p);
  }
  // 本地 Node 服务模式
  const res = await fetch(`/api/booths/${booth.id}/next`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}'
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Next segment failed');
  p.spokenCount = data.spokenCount || p.spokenCount + 1;
  return {
    id: data.segment.id,
    isInterject: data.segment.category === 'interjection',
    badge: data.segment.badge,
    text: data.segment.text,
    zh: data.segment.zh,
    audioUrl: data.tts.audioUrl,
    playbackRate: Number((0.96 + Math.random() * 0.08).toFixed(2)),
    pauseAfterMs: 850 + Math.floor(Math.random() * 1200)
  };
}

async function playLoop(boothId) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  if (!booth || !p.playing || p.busy) return;
  p.busy = true;

  try {
    const seg = await fetchNextSegment(booth, p);
    if (!p.playing) { p.busy = false; return; }

    updateTeleprompter(boothId, seg, p.spokenCount);
    await initAudioGraph(p);

    // 每句叠加 ±3% 微幅人声呼吸音量起伏，打散时域包络
    if (p.voiceGain) {
      const jitter = 0.97 + Math.random() * 0.06;
      p.voiceGain.gain.value = p.baseVolume * jitter;
    }

    p.audioEl.src = seg.audioUrl;
    p.audioEl.playbackRate = seg.playbackRate || 1.0;

    if (appState.soloMonitorBoothId === boothId) {
      if (appState.monitorSinkId && typeof p.monitorEl.setSinkId === 'function') {
        await p.monitorEl.setSinkId(appState.monitorSinkId).catch(() => {});
      }
      p.monitorEl.src = seg.audioUrl;
      p.monitorEl.playbackRate = seg.playbackRate || 1.0;
      p.monitorEl.volume = 0.85;
      p.monitorEl.play().catch(() => {});
    } else {
      p.monitorEl.pause();
    }

    await new Promise((resolve) => {
      const done = () => {
        p.audioEl.onended = null;
        p.audioEl.onerror = null;
        resolve();
      };
      p.audioEl.onended = done;
      p.audioEl.onerror = done;
      p.audioEl.play().catch(done);
    });

    p.busy = false;
    if (p.playing) {
      p.pauseTimer = setTimeout(() => playLoop(boothId), seg.pauseAfterMs || 1100);
    }
  } catch (err) {
    p.busy = false;
    if (p.playing) {
      p.pauseTimer = setTimeout(() => playLoop(boothId), 1800);
    }
  }
}

async function startBooth(boothId) {
  const p = ensurePlayer(boothId);
  if (p.playing) return;
  p.playing = true;
  await initAudioGraph(p);
  if (p.roomToneGain) p.roomToneGain.gain.value = 0.004; // 开启 -48dB 暖空气底噪

  updateBoothPlayingUi(boothId, true);

  p.secTimer = setInterval(() => {
    appState.secondsByBooth[boothId] = (appState.secondsByBooth[boothId] || 0) + 1;
    p.hbCounter += 1;
    if (p.hbCounter % 5 === 0) saveSeconds();
    if (appState.mode === 'local' && p.hbCounter % 10 === 0) {
      fetch(`/api/booths/${boothId}/heartbeat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deltaSeconds: 10 })
      }).catch(() => {});
    }
    updateProgressDom(boothId);
    updateTopKpis();
  }, 1000);

  playLoop(boothId);
}

function stopBooth(boothId) {
  const p = ensurePlayer(boothId);
  p.playing = false;
  p.busy = false;
  clearTimeout(p.pauseTimer);
  clearInterval(p.secTimer);
  if (p.roomToneGain) p.roomToneGain.gain.value = 0;
  p.audioEl.pause();
  p.monitorEl.pause();
  saveSeconds();
  updateBoothPlayingUi(boothId, false);
}

async function triggerQuickInterject(boothId, type) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  if (!booth) return;

  if (appState.mode === 'static') {
    const clip = booth.quickClips && booth.quickClips[type];
    if (clip) {
      p.queue.unshift({
        id: `q_${type}_${Date.now()}`,
        isInterject: true,
        badge: type === 'order' ? t('qOrder') : type === 'gift' ? t('qGift') : t('qWelcome'),
        text: clip.text,
        zh: clip.zh,
        audioUrl: clip.audioUrl,
        playbackRate: 1.02,
        pauseAfterMs: 750
      });
      if (!p.playing) {
        // 未开播时点一下也能立即试听这条插播
        await initAudioGraph(p);
        const a = new Audio(clip.audioUrl);
        if (p.sinkId && typeof a.setSinkId === 'function') await a.setSinkId(p.sinkId).catch(() => {});
        a.volume = p.baseVolume;
        a.play().catch(() => {});
        updateTeleprompter(boothId, p.queue.shift(), p.spokenCount);
        return;
      }
    }
  } else {
    await fetch(`/api/booths/${boothId}/interject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type })
    }).catch(() => {});
  }
  showToast(t('toastQueued', boothId));
}

async function playFindCableTone(boothId) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  await initAudioGraph(p);

  let audioUrl = booth?.quickClips?.test_tone?.audioUrl;
  if (!audioUrl && appState.mode === 'local') {
    const res = await fetch(`/api/booths/${boothId}/test-tone`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    const data = await res.json();
    audioUrl = data?.tts?.audioUrl;
  }
  if (!audioUrl) return;
  const a = new Audio(audioUrl);
  if (p.sinkId && typeof a.setSinkId === 'function') await a.setSinkId(p.sinkId).catch(() => {});
  a.volume = p.baseVolume;
  await a.play().catch(() => {});
  showToast(t('toastFind', boothId));
}

function toggleSoloMonitor(boothId) {
  if (appState.soloMonitorBoothId === boothId) {
    appState.soloMonitorBoothId = null;
    const p = players.get(boothId);
    if (p) p.monitorEl.pause();
    showToast(t('toastListenOff', boothId));
  } else {
    if (appState.soloMonitorBoothId !== null) {
      const prev = players.get(appState.soloMonitorBoothId);
      if (prev) prev.monitorEl.pause();
    }
    appState.soloMonitorBoothId = boothId;
    showToast(t('toastListenOn', boothId));
  }
  document.querySelectorAll('.btn-monitor').forEach((btn) => {
    const id = Number(btn.dataset.booth);
    const active = id === appState.soloMonitorBoothId;
    btn.classList.toggle('active', active);
    btn.textContent = active ? t('btnListening') : t('btnListen');
  });
}

function exportCsv() {
  const header = ['Date(Paris)', 'Phone', 'Product', 'Duration(sec)', 'Duration(HH:MM:SS)', 'Goal_6h_Reached'];
  const rows = [header.join(',')];
  for (const b of appState.booths) {
    const sec = appState.secondsByBooth[b.id] || 0;
    const ok = sec >= 21600 ? 'YES (>=6h)' : 'NO';
    rows.push([
      `"${appState.todayParis}"`,
      `"Phone #${b.id}"`,
      `"${(b.product?.productName || '').replace(/"/g, '""')}"`,
      sec,
      `"${fmtHms(sec)}"`,
      `"${ok}"`
    ].join(','));
  }
  const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `AI_Live_6h_Report_${appState.todayParis}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(t('toastCsv'));
}

function updateBoothPlayingUi(boothId, isPlaying) {
  const card = document.getElementById(`booth-card-${boothId}`);
  const btn = document.getElementById(`btn-toggle-${boothId}`);
  if (card) card.classList.toggle('is-playing', isPlaying);
  if (btn) {
    btn.textContent = isPlaying ? t('btnStop') : t('btnStart');
    btn.className = `btn btn-lg ${isPlaying ? 'btn-danger' : 'btn-primary'}`;
  }
}

function updateTeleprompter(boothId, seg, count) {
  const bEl = document.getElementById(`tp-badge-${boothId}`);
  const mEl = document.getElementById(`tp-meta-${boothId}`);
  const fEl = document.getElementById(`tp-fr-${boothId}`);
  const zEl = document.getElementById(`tp-zh-${boothId}`);
  if (bEl) {
    bEl.textContent = seg.badge || 'LIVE';
    bEl.className = `tp-badge ${seg.isInterject ? 'interject' : ''}`;
  }
  if (mEl) mEl.textContent = `#${count}`;
  if (fEl) fEl.textContent = seg.text || '';
  if (zEl) zEl.textContent = seg.zh || '';
}

function updateProgressDom(boothId) {
  const sec = appState.secondsByBooth[boothId] || 0;
  const pct = Math.min(100, (sec / 21600) * 100);
  const ok = sec >= 21600;
  const card = document.getElementById(`booth-card-${boothId}`);
  const timeEl = document.getElementById(`prog-time-${boothId}`);
  const fillEl = document.getElementById(`prog-fill-${boothId}`);
  const stEl = document.getElementById(`prog-status-${boothId}`);
  if (card) card.classList.toggle('is-qualified', ok);
  if (timeEl) timeEl.textContent = `${fmtHms(sec)} / 06:00:00`;
  if (fillEl) {
    fillEl.style.width = `${pct.toFixed(1)}%`;
    fillEl.classList.toggle('qualified', ok);
  }
  if (stEl) {
    stEl.textContent = ok ? t('doneTag') : t('remainTag', fmtHms(Math.max(0, 21600 - sec)));
    stEl.style.color = ok ? '#059669' : '#64748b';
  }
}

function updateTopKpis() {
  let done = 0;
  for (const b of appState.booths) {
    if ((appState.secondsByBooth[b.id] || 0) >= 21600) done += 1;
  }
  document.getElementById('kpi-date').textContent = appState.todayParis;
  document.getElementById('kpi-qualified').textContent = `${done} / ${appState.booths.length}`;
}

function renderStaticI18n() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  document.getElementById('btn-lang-zh').classList.toggle('active', appState.uiLang === 'zh');
  document.getElementById('btn-lang-fr').classList.toggle('active', appState.uiLang === 'fr');
  renderGuideContent();
}

function renderGuideContent() {
  const box = document.getElementById('guide-body');
  if (!box) return;
  if (appState.uiLang === 'fr') {
    box.innerHTML = `
      <div class="guide-box guide-green">
        <strong>✅ Principe : 1 PC envoie 6 flux audio indépendants par câble vers 6 iPhones</strong>
        <div class="topo">
          <span class="node">1 PC (cette page web)</span> ➜
          <span class="node">Hub USB alimenté 7 ports</span> ➜
          <span class="node">6 Cartes son USB</span> ➜
          <span class="node">6 Câbles OTG audio + charge</span> ➜
          <span class="node">6 iPhones 12+ (App TikTok)</span>
        </div>
        <p style="margin:6px 0 0">Dès que le câble OTG est branché sur l’iPhone, le micro interne du téléphone se coupe automatiquement : <strong>aucun haut-parleur, zéro bruit ambiant, même si les 6 téléphones sont sur la même table.</strong></p>
      </div>
      <h3>🛒 Liste Amazon.fr (livraison 24h)</h3>
      <table class="bom-table">
        <thead><tr><th>Accessoire</th><th>Qté</th><th>Recherche Amazon.fr</th></tr></thead>
        <tbody>
          <tr><td>Hub USB 3.0 alimenté</td><td>1</td><td><code>Hub USB 3.0 alimenté 7 ports avec adaptateur secteur</code></td></tr>
          <tr><td>Carte son USB externe</td><td>6</td><td><code>Carte son USB externe adaptateur audio jack 3.5mm</code></td></tr>
          <tr><td>Câble OTG iPhone audio + charge</td><td>6</td><td><code>Câble OTG Lightning audio live streaming avec port de charge</code></td></tr>
        </tbody>
      </table>
      <div class="guide-box guide-blue" style="margin-top:12px">
        <strong>📌 3 règles simples sur place :</strong>
        <ol style="margin:6px 0 0 18px;padding:0">
          <li>Cliquez sur <strong>« 🔓 Étape 1 : Détecter les câbles USB »</strong> puis testez chaque téléphone avec <strong>« 🔊 Tester ce câble »</strong> et collez une étiquette #1 à #6.</li>
          <li>Chaque iPhone utilise idéalement sa propre carte SIM 4G/5G (évite de partager la même IP Wi-Fi).</li>
          <li>Toutes les 20–30 minutes, ajustez brièvement le produit à la main sur le plateau tournant.</li>
        </ol>
      </div>
    `;
  } else {
    box.innerHTML = `
      <div class="guide-box guide-green">
        <strong>✅ 3 步理解 0 外放原理：1 台电脑只放 6 路纯声音，通过线直输进 6 台 iPhone</strong>
        <div class="topo">
          <span class="node">1 台闲置电脑（打开本网页）</span> ➜
          <span class="node">1 个带电源 7 口 USB 集线器</span> ➜
          <span class="node">6 个迷你 USB 小声卡</span> ➜
          <span class="node">6 根 iPhone 边充边播内录线</span> ➜
          <span class="node">6 台 iPhone 12+（各自原生开播）</span>
        </div>
        <p style="margin:6px 0 0">内录线插进 iPhone 后，手机会自动关掉自带麦克风！<strong>房间里完全安静，6 台手机摆一张桌子也 100% 不串音，旁边有人说话也不会被录进直播间。</strong></p>
      </div>
      <div class="guide-box guide-red">
        <strong>⚠️ 为什么不用 1 台电脑多开 6 个直播伴侣？</strong><br />
        1 台电脑强行多开多个客户端会共用同一套电脑硬件指纹，极易触发关联限流；用 6 台真机 iPhone 各自开播 + 各自独立声音线最稳妥安全。
      </div>
      <h3>🛒 法国 Amazon 次日达采购清单（直接复制给巴黎同事搜）</h3>
      <table class="bom-table">
        <thead><tr><th>配件</th><th>数量</th><th>Amazon.fr 搜索关键词</th></tr></thead>
        <tbody>
          <tr><td>带独立电源 USB 集线器</td><td>1 个</td><td><code>Hub USB 3.0 alimenté 7 ports avec adaptateur secteur</code></td></tr>
          <tr><td>迷你 USB 外置小声卡</td><td>6 个</td><td><code>Carte son USB externe adaptateur audio jack 3.5mm</code></td></tr>
          <tr><td>iPhone 边充边播 OTG 内录线</td><td>6 根</td><td><code>Câble OTG Lightning audio live streaming avec port de charge</code></td></tr>
        </tbody>
      </table>
      <div class="guide-box guide-blue" style="margin-top:12px">
        <strong>📌 巴黎现场 3 条防风控守则：</strong>
        <ol style="margin:6px 0 0 18px;padding:0">
          <li><strong>贴标寻线</strong>：点顶栏 <strong>「🔓 第 1 步：识别全部 USB 声卡线」</strong>，选好声卡点 <strong>「🔊 响一下找手机」</strong>，哪台手机响就贴 <code>#1~#6</code> 标签。</li>
          <li><strong>独立网络</strong>：尽量给 6 台手机各插一张法国本土流量卡（€8~€10/月），不要 6 台全挤同一条家用 Wi-Fi。</li>
          <li><strong>偶尔手部互动</strong>：每隔 20~30 分钟值班人员顺手伸手调整一下转盘商品角度或换个颜色，安全系数拉满。</li>
        </ol>
      </div>
    `;
  }
}

function renderBooths() {
  const grid = document.getElementById('booths-grid');
  grid.innerHTML = appState.booths.map((b) => {
    const p = ensurePlayer(b.id);
    const prodDisplay = appState.uiLang === 'fr'
      ? (b.product?.productNameLocal || b.product?.productName || '')
      : (b.product?.productName || '');

    return `
      <article id="booth-card-${b.id}" class="booth-card ${p.playing ? 'is-playing' : ''}">
        <div class="card-top">
          <div class="card-title-group">
            <div class="card-title-line">
              <span class="live-dot"></span>
              <span class="card-title">${t('phonePrefix')} ${escapeHtml(t('phoneLabel', b.id))}</span>
              <span class="role-tag ${b.role === 'backup' ? 'role-backup' : 'role-primary'}">${b.role === 'backup' ? t('roleBackup') : t('rolePrimary')}</span>
            </div>
            <div class="prod-sub">${escapeHtml(t('sampleTag'))}：${escapeHtml(prodDisplay)}</div>
          </div>
          <button id="btn-toggle-${b.id}" class="btn btn-lg ${p.playing ? 'btn-danger' : 'btn-primary'}" data-action="toggle" data-booth="${b.id}">${p.playing ? t('btnStop') : t('btnStart')}</button>
        </div>

        <div class="progress-box">
          <div class="progress-head">
            <span id="prog-time-${b.id}" class="progress-time">00:00:00 / 06:00:00</span>
            <span id="prog-status-${b.id}"></span>
          </div>
          <div class="progress-track"><div id="prog-fill-${b.id}" class="progress-fill"></div></div>
        </div>

        <div class="cable-box">
          <div class="cable-row">
            <select id="sink-${b.id}" class="sink-select" data-action="sink" data-booth="${b.id}"></select>
            <button class="btn btn-sm btn-outline" data-action="find" data-booth="${b.id}">${t('btnFindCable')}</button>
          </div>
          <div class="cable-row">
            <canvas id="vu-${b.id}" class="vu-canvas" width="180" height="18"></canvas>
            <button class="btn btn-sm btn-outline btn-monitor ${appState.soloMonitorBoothId === b.id ? 'active' : ''}" data-action="monitor" data-booth="${b.id}">${appState.soloMonitorBoothId === b.id ? t('btnListening') : t('btnListen')}</button>
          </div>
        </div>

        <div class="teleprompter">
          <div class="tp-top">
            <span id="tp-badge-${b.id}" class="tp-badge">${t('idleBadge')}</span>
            <span id="tp-meta-${b.id}">${t('idleMeta')}</span>
          </div>
          <div id="tp-fr-${b.id}" class="tp-fr">${t('idleFr')}</div>
          <div id="tp-zh-${b.id}" class="tp-zh">${t('idleZh')}</div>
        </div>

        <div class="quick-actions">
          <button class="quick-btn" data-action="quick" data-type="welcome" data-booth="${b.id}">${t('qWelcome')}</button>
          <button class="quick-btn" data-action="quick" data-type="gift" data-booth="${b.id}">${t('qGift')}</button>
          <button class="quick-btn order-btn" data-action="quick" data-type="order" data-booth="${b.id}">${t('qOrder')}</button>
        </div>
      </article>
    `;
  }).join('');

  populateSinkSelectors();
  for (const b of appState.booths) {
    updateProgressDom(b.id);
  }
  updateTopKpis();
}

function bindEvents() {
  document.getElementById('btn-lang-zh').addEventListener('click', () => {
    appState.uiLang = 'zh';
    localStorage.setItem('cohost_ui_lang', 'zh');
    renderStaticI18n();
    renderBooths();
  });
  document.getElementById('btn-lang-fr').addEventListener('click', () => {
    appState.uiLang = 'fr';
    localStorage.setItem('cohost_ui_lang', 'fr');
    renderStaticI18n();
    renderBooths();
  });

  document.getElementById('btn-unlock-audio').addEventListener('click', () => refreshAudioOutputs(true));
  document.getElementById('monitor-sink-select').addEventListener('change', (e) => {
    appState.monitorSinkId = e.target.value;
    localStorage.setItem('cohost_monitor_sink', appState.monitorSinkId);
  });

  document.getElementById('btn-start-all').addEventListener('click', async () => {
    for (const b of appState.booths) await startBooth(b.id);
    showToast(t('toastAllStart'));
  });
  document.getElementById('btn-stop-all').addEventListener('click', () => {
    for (const b of appState.booths) stopBooth(b.id);
    showToast(t('toastAllStop'));
  });

  document.getElementById('btn-wiring-guide').addEventListener('click', () => {
    renderGuideContent();
    document.getElementById('wiring-backdrop').classList.remove('hidden');
  });
  document.getElementById('btn-close-wiring').addEventListener('click', () => {
    document.getElementById('wiring-backdrop').classList.add('hidden');
  });
  document.getElementById('btn-export-csv').addEventListener('click', exportCsv);

  const grid = document.getElementById('booths-grid');
  grid.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const boothId = Number(btn.dataset.booth);
    if (action === 'toggle') {
      const p = ensurePlayer(boothId);
      if (p.playing) stopBooth(boothId); else await startBooth(boothId);
    } else if (action === 'find') {
      await playFindCableTone(boothId);
    } else if (action === 'monitor') {
      toggleSoloMonitor(boothId);
    } else if (action === 'quick') {
      await triggerQuickInterject(boothId, btn.dataset.type);
    }
  });

  grid.addEventListener('change', async (e) => {
    if (e.target.dataset.action === 'sink') {
      const boothId = Number(e.target.dataset.booth);
      const p = ensurePlayer(boothId);
      await applySink(p, e.target.value);
    }
  });
}

async function bootstrap() {
  appState.secondsByBooth = loadSavedSeconds();

  // 优先检测同目录静态 manifest.json（法国线上 GitHub Pages 模式），否则走本地 Node API
  let loaded = false;
  try {
    const mRes = await fetch('./manifest.json', { cache: 'no-store' });
    if (mRes.ok) {
      const manifest = await mRes.json();
      if (Array.isArray(manifest.booths) && manifest.booths.length > 0) {
        appState.mode = 'static';
        appState.booths = manifest.booths;
        loaded = true;
      }
    }
  } catch {}

  if (!loaded) {
    const sRes = await fetch('/api/state', { cache: 'no-store' });
    const data = await sRes.json();
    appState.mode = 'local';
    appState.booths = data.booths || [];
    appState.todayParis = data.todayParis || appState.todayParis;
    const recs = data.attendanceToday?.records || {};
    for (const b of appState.booths) {
      appState.secondsByBooth[b.id] = Math.max(appState.secondsByBooth[b.id] || 0, recs[b.id]?.seconds || 0);
    }
  }

  renderStaticI18n();
  renderBooths();
  await refreshAudioOutputs(false);
  bindEvents();
}

bootstrap().catch((err) => showToast(`加载失败：${err.message}`));
