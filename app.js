// OKAVOL 法国 AI 直播助播总控台 v3.0（57款一分购货盘定制 · 12h×32天防封稳播版）
// 核心加固特性：
// 1. 双模无缝自适应：直接访问 GitHub Pages 静态线上版即可播放 57 款 OKAVOL 定制法语真声（模块化双子句拼接，单品百余种组合 × 专场轮播 = 12h×32天零死循环）；
//    若本机同时启动了 3880 本地守护桥（http://127.0.0.1:3880），网页自动跨域配对升级为「实时 TikTok 公屏监听 + 无限动态神经语音 + 客户情境对症答疑」！
// 2. 32 天连续运行零崩溃设计：
//    - Screen Wake Lock 防电脑锁屏休眠 + 页面切回自动续锁
//    - 8 秒防死锁看门狗（AudioContext 挂起自动唤醒、单条音频 28 秒超时保护、卡顿 >38 秒强制跳句自愈）
//    - 巴黎时区（Europe/Paris）午夜 00:00 自动跨天归档至 32 天历史台账，绝不漏记跨天时长
//    - USB 声卡按 deviceId + 设备名称双键持久化，拔插或重启后自动找回对应声卡
//    - VU 电平表限频 12fps 并在后台标签页自动停绘省 GPU/内存，呼吸感动态房间底噪（-48dB LFO 慢起伏）防平台静音/机械循环检测

const I18N = {
  zh: {
    appTitle: 'OKAVOL 法国 AI 直播助播台 · 57款一分购货盘定制版',
    appSub: '0 外放物理内录 · 12 小时 × 32 天拟真人防封控 · 客户情境智能对答 + 自动跨天归档',
    kpiDate: '巴黎日期',
    kpiCampaign: '32天赛程',
    kpiGoalLabel: '单日目标',
    kpiDone: '今日达标',
    btnUnlock: '🔓 第 1 步：识别全部 USB 声卡线',
    btnStartAll: '▶ 全部开始',
    btnStopAll: '⏸ 全部暂停',
    monitorLabel: '🎧 监听耳机',
    btnGuide: '📖 接线与防封实操指南',
    btnCatalogCsv: '📦 导出 OKAVOL 货盘表',
    btnCsv: '📥 导出 32 天全勤台账',
    guideTitle: '🔌 6 台手机「0 外放」接线 & 12h×32天防封控实操规范',
    guideSub: '真人节奏气口 + 新老客双轨价格透明披露 + 公屏智能互动双模接入',
    phonePrefix: '📱',
    phoneLabel: (n) => `${n} 号手机`,
    rolePrimary: '主力',
    roleBackup: '备用',
    btnStart: '▶ 开始口播',
    btnStop: '⏸ 播报中',
    doneTag: (h) => `✅ 今日 ${h} 小时已达标`,
    remainTag: (hms) => `距达标还差 ${hms}`,
    defaultSink: '默认电脑声音（点击顶部第 1 步选 USB 线）',
    unnamedSink: (i) => `USB 声卡 #${i}（点顶部第 1 步显示名称）`,
    btnFindCable: '🔊 响一下找手机',
    btnListen: '🎧 耳机听这台',
    btnListening: '🎧 正在耳机听',
    rotateLabel: '🔄 专场多品自动轮播（约22分钟换品提醒）',
    turntableTip: (code, name) => `👋 真人防封提示：请顺手微调转盘角度或确认展台为 [${code}] ${name}`,
    idleBadge: '待开播',
    idleMeta: '12h×32天防重引擎就绪',
    idleFr: '点击右上角「▶ 开始口播」，自动启动 OKAVOL 定制法语拟真人循环讲解…',
    idleZh: '这里实时同步显示中文释义与客户互动状态，随时掌握 AI 正在讲哪句话。',
    qWelcome: '👋 迎新/熟客',
    qPrice: '💶 问价/非1分解释',
    qSpec: '📦 问规格/成分',
    qShip: '🚚 问法国发货',
    qGift: '🎁 谢礼/点赞',
    qOrder: '🛒 刚出单播报',
    drawerTitle: '📡 真实直播间公屏接入 & 客户对症回答',
    statusOffline: '静态高稳模式（启动本地守护桥可连真实公屏）',
    statusIdle: '公屏未连接（填入开播 @账号 即可监听）',
    statusConnected: (h, v) => `🟢 已连 @${h} 公屏（在线 ${v} 人）`,
    statusReconnecting: (h, n) => `🟠 @${h} 自动重连中 (#${n})`,
    btnConnect: '连接公屏',
    btnDisconnect: '断开',
    placeholderHandle: '输入正在开播的 @TikTok账号',
    placeholderChat: '输入客户公屏法语提问（如 Pourquoi pas 0,01€ / Halal ? / Lyon ?）自动对症回答…',
    btnSendChat: 'AI对症答疑',
    btnCopyReply: '📋 复制法语回评',
    copiedToast: '✅ 已复制法语文字回评，可直接粘贴到 TikTok LIVE Manager 后台发送',
    engineStatic: '🔵 线上静态高稳版（57款OKAVOL真声 · 32天零依赖稳播）',
    engineBridge: '🟢 本地实时智能桥已连接（真实公屏点名 + 无限神经语音 + 离线兜底）',
    toastUnlocked: '✅ 已识别全部 USB 声卡！系统已自动记住声卡名称，重启也不丢配置',
    toastNoPerm: '⚠️ 未获得浏览器音频权限，仅显示默认输出',
    toastAllStart: '▶ 已启动全部 6 台手机的 12 小时防重口播',
    toastAllStop: '⏸ 已暂停全部机位',
    toastQueued: (n) => `⚡ ${n} 号手机客户情境插播已入队，当前句说完自然接上`,
    toastFind: (n) => `🔊 已向 ${n} 号手机发送法语寻线报号`,
    toastListenOn: (n) => `🎧 已切换到耳机监听 ${n} 号手机`,
    toastListenOff: (n) => `🎧 已关闭 ${n} 号手机耳机监听`,
    toastCsv: '📥 32 天多日直播时长统计台账（CSV）已导出',
    toastCatalogCsv: '📦 OKAVOL 58 行法国货盘明细表（Excel CSV）已导出',
    toastProductChanged: (n, code) => `✅ ${n} 号手机已切换至货盘 [${code}] 定制话术`
  },
  fr: {
    appTitle: 'OKAVOL AI Live Co-Host · Catalogue Officiel 57 Produits FR',
    appSub: 'Audio direct 0 haut-parleur · 12h × 32j anti-répétition · Réponses clients contextuelles & suivi multi-jours',
    kpiDate: 'Date (Paris)',
    kpiCampaign: 'Campagne 32j',
    kpiGoalLabel: 'Objectif/jour',
    kpiDone: 'Atteint',
    btnUnlock: '🔓 Étape 1 : Détecter les cartes son USB',
    btnStartAll: '▶ Tout démarrer',
    btnStopAll: '⏸ Tout arrêter',
    monitorLabel: '🎧 Casque',
    btnGuide: '📖 Guide câblage & anti-blocage 32j',
    btnCatalogCsv: '📦 Exporter Catalogue OKAVOL',
    btnCsv: '📥 Exporter Suivi 32 Jours',
    guideTitle: '🔌 Câblage 6 iPhones sans haut-parleur & Protocole 12h×32j',
    guideSub: 'Rythme humain + transparence prix 0,01 € / prix direct + réponses chat en direct',
    phonePrefix: '📱',
    phoneLabel: (n) => `Téléphone ${n}`,
    rolePrimary: 'Principal',
    roleBackup: 'Secours',
    btnStart: '▶ Démarrer',
    btnStop: '⏸ En direct',
    doneTag: (h) => `✅ Objectif ${h}h atteint`,
    remainTag: (hms) => `Reste ${hms}`,
    defaultSink: 'Sortie par défaut (cliquez Étape 1 pour USB)',
    unnamedSink: (i) => `Carte son USB #${i}`,
    btnFindCable: '🔊 Tester câble',
    btnListen: '🎧 Écouter',
    btnListening: '🎧 À l’écoute',
    rotateLabel: '🔄 Rotation auto du panier (~22 min)',
    turntableTip: (code, name) => `👋 Astuce anti-robot : ajustez légèrement le produit [${code}] ${name} sur le plateau`,
    idleBadge: 'Prêt',
    idleMeta: 'Moteur 12h×32j prêt',
    idleFr: 'Cliquez sur « ▶ Démarrer » pour lancer la présentation vocale personnalisée OKAVOL…',
    idleZh: 'Traduction et contexte client affichés ici en temps réel.',
    qWelcome: '👋 Bienvenue',
    qPrice: '💶 Prix / 0,01€',
    qSpec: '📦 Format/Infos',
    qShip: '🚚 Livraison FR',
    qGift: '🎁 Merci / Likes',
    qOrder: '🛒 Commande !',
    drawerTitle: '📡 Connexion Chat TikTok Live & Réponses Clients',
    statusOffline: 'Mode statique autonome (lancez le pont local pour le chat live)',
    statusIdle: 'Chat non connecté (entrez @pseudo en live)',
    statusConnected: (h, v) => `🟢 Connecté à @${h} (${v} spectateurs)`,
    statusReconnecting: (h, n) => `🟠 Reconnexion auto @${h} (#${n})`,
    btnConnect: 'Connecter',
    btnDisconnect: 'Couper',
    placeholderHandle: '@pseudo TikTok actuellement en live',
    placeholderChat: 'Question client (ex: Pourquoi pas 0,01€ ? Halal ? Livraison Lyon ?)…',
    btnSendChat: 'Répondre IA',
    btnCopyReply: '📋 Copier texte chat',
    copiedToast: '✅ Réponse copiée pour TikTok LIVE Manager',
    engineStatic: '🔵 Mode Statique Haute Stabilité (57 produits OKAVOL · 32j autonome)',
    engineBridge: '🟢 Pont Local Temps Réel Connecté (Chat TikTok + Voix Dynamique)',
    toastUnlocked: '✅ Cartes son USB détectées et mémorisées !',
    toastNoPerm: '⚠️ Autorisation audio refusée.',
    toastAllStart: '▶ Les 6 téléphones ont démarré (mode 12h).',
    toastAllStop: '⏸ Tous les postes sont en pause.',
    toastQueued: (n) => `⚡ Réponse client insérée pour Téléphone ${n}.`,
    toastFind: (n) => `🔊 Test vocal envoyé au Téléphone ${n}.`,
    toastListenOn: (n) => `🎧 Écoute casque activée sur Téléphone ${n}.`,
    toastListenOff: (n) => `🎧 Écoute casque coupée sur Téléphone ${n}.`,
    toastCsv: '📥 Rapport CSV 32 jours téléchargé.',
    toastCatalogCsv: '📦 Catalogue OKAVOL CSV téléchargé.',
    toastProductChanged: (n, code) => `✅ Téléphone ${n} basculé sur [${code}].`
  }
};

// 静态模式 10 套非周期模块化播报骨架（支持单句与双子句自然拼接）
const STATIC_PATTERNS = [
  ['tod_intro', 'hook_1'],
  ['lead_in', 'visual_1'],
  ['feat_1', 'closer_cta'],
  ['lead_in', 'feat_2'],
  ['price_1'],
  ['lead_in', 'feat_3'],
  ['faq_1', 'closer_cta'],
  ['human_filler'],
  ['lead_in', 'feat_4'],
  ['hook_1', 'closer_cta']
];

const appState = {
  uiLang: localStorage.getItem('cohost_ui_lang') || 'zh',
  mode: 'static', // 'static' | 'local'
  apiBase: '', // '' (same-origin local) | 'http://127.0.0.1:3880' (cross-origin local bridge)
  goalHours: Number(localStorage.getItem('cohost_goal_hours') || 12),
  booths: [],
  catalog: [],
  catalogMap: new Map(),
  voicePacks: {},
  liveStatuses: {},
  customerCards: {},
  audioOutputs: [],
  monitorSinkId: localStorage.getItem('cohost_monitor_sink') || '',
  soloMonitorBoothId: null,
  todayParis: getParisDateStr(),
  ledger32d: loadLedger32d(),
  secondsByBooth: {},
  wakeLock: null,
  sse: null,
  watchdogRecoveries: 0
};

const players = new Map();

function t(key, ...args) {
  const dict = I18N[appState.uiLang] || I18N.zh;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : (val || key);
}

function getParisDateStr(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

function getParisSlot(d = new Date()) {
  const hStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    hour: '2-digit',
    hour12: false
  }).format(d);
  const h = Number(hStr || 12);
  if (h >= 6 && h < 12) return 'matin';
  if (h >= 12 && h < 18) return 'apres_midi';
  return 'soir';
}

function getParisDaySeed(dateStr = appState.todayParis) {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash + dateStr.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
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
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3200);
}

/**
 * 32 天多日持久化账本（自动兼容旧版单日 cohost_seconds_YYYY-MM-DD 数据）
 */
function loadLedger32d() {
  let ledger = {};
  try {
    const raw = localStorage.getItem('cohost_ledger_32d');
    if (raw) ledger = JSON.parse(raw) || {};
  } catch {}
  // 迁移已有单日键
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('cohost_seconds_')) {
        const day = k.slice('cohost_seconds_'.length);
        const map = JSON.parse(localStorage.getItem(k) || '{}');
        if (!ledger[day]) ledger[day] = {};
        for (const [bId, sec] of Object.entries(map)) {
          ledger[day][bId] = Math.max(Number(ledger[day][bId] || 0), Number(sec || 0));
        }
      }
    }
  } catch {}
  return ledger;
}

function saveLedger32d() {
  try {
    appState.ledger32d[appState.todayParis] = { ...appState.secondsByBooth };
    // 只保留最近 45 天防止无限膨胀
    const keys = Object.keys(appState.ledger32d).sort();
    while (keys.length > 45) {
      delete appState.ledger32d[keys.shift()];
    }
    localStorage.setItem('cohost_ledger_32d', JSON.stringify(appState.ledger32d));
    localStorage.setItem(`cohost_seconds_${appState.todayParis}`, JSON.stringify(appState.secondsByBooth));
  } catch {}
}

/**
 * 午夜跨天检测（巴黎时间 00:00 自动归档前一天、开启新一天计时与新一天防重随机种子）
 */
function checkParisDayRollover() {
  const nowDay = getParisDateStr();
  if (nowDay === appState.todayParis) return;
  saveLedger32d();
  appState.todayParis = nowDay;
  appState.secondsByBooth = { ...(appState.ledger32d[nowDay] || {}) };
  const seed = getParisDaySeed(nowDay);
  players.forEach((p, boothId) => {
    p.patternIdx = (seed + boothId) % STATIC_PATTERNS.length;
    p.recentCombos = [];
  });
  saveLedger32d();
  for (const b of appState.booths) {
    updateProgressDom(b.id);
  }
  updateTopKpis();
}

function getLoggedCampaignDaysCount() {
  const days = new Set(Object.keys(appState.ledger32d));
  days.add(appState.todayParis);
  let active = 0;
  for (const d of days) {
    const m = d === appState.todayParis ? appState.secondsByBooth : (appState.ledger32d[d] || {});
    if (Object.values(m).some((sec) => Number(sec || 0) >= 60)) active += 1;
  }
  return Math.max(1, active);
}

/**
 * 屏幕防休眠锁（Screen Wake Lock API）：有任意机位开播时阻止 Windows 锁屏与浏览器休眠
 */
async function syncWakeLock() {
  const anyPlaying = Array.from(players.values()).some((p) => p.playing);
  if (anyPlaying && 'wakeLock' in navigator && !document.hidden) {
    if (!appState.wakeLock) {
      try {
        appState.wakeLock = await navigator.wakeLock.request('screen');
        appState.wakeLock.addEventListener('release', () => {
          appState.wakeLock = null;
        });
      } catch {}
    }
  } else if (!anyPlaying && appState.wakeLock) {
    try { await appState.wakeLock.release(); } catch {}
    appState.wakeLock = null;
  }
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    syncWakeLock();
    players.forEach((p) => {
      if (p.playing && p.audioCtx && p.audioCtx.state === 'suspended') {
        p.audioCtx.resume().catch(() => {});
      }
    });
  }
});

/**
 * 枚举 USB 声卡并支持按 label 名称自动找回（防 32 天内电脑重启后 deviceId 漂移）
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

  // 自动按已保存的设备名称修复漂移的 deviceId
  for (const b of appState.booths) {
    const savedId = localStorage.getItem(`cohost_sink_${b.id}`) || '';
    const savedLabel = localStorage.getItem(`cohost_sink_label_${b.id}`) || '';
    if (savedId && !appState.audioOutputs.some((d) => d.deviceId === savedId) && savedLabel) {
      const matched = appState.audioOutputs.find((d) => d.label === savedLabel);
      if (matched) {
        const p = ensurePlayer(b.id);
        await applySink(p, matched.deviceId, matched.label);
      }
    }
  }
  populateSinkSelectors();
}

if (navigator.mediaDevices && typeof navigator.mediaDevices.addEventListener === 'function') {
  navigator.mediaDevices.addEventListener('devicechange', () => {
    refreshAudioOutputs(false).catch(() => {});
  });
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

function ensurePlayer(boothId) {
  if (players.has(boothId)) return players.get(boothId);
  const audioEl = new Audio();
  audioEl.crossOrigin = 'anonymous';
  audioEl.preload = 'auto';

  const monitorEl = new Audio();
  monitorEl.crossOrigin = 'anonymous';
  monitorEl.preload = 'auto';

  const previewEl = new Audio();
  previewEl.crossOrigin = 'anonymous';

  const seed = getParisDaySeed();
  const p = {
    boothId,
    playing: false,
    busy: false,
    busySince: 0,
    lastProgressTs: Date.now(),
    abortCurrentClip: null,
    audioEl,
    monitorEl,
    previewEl,
    audioCtx: null,
    voiceGain: null,
    roomToneGain: null,
    analyser: null,
    sinkId: localStorage.getItem(`cohost_sink_${boothId}`) || '',
    baseVolume: 0.6,
    queue: [],
    recentCombos: [],
    patternIdx: (seed + boothId) % STATIC_PATTERNS.length,
    spokenCount: 0,
    segmentsOnProduct: 0,
    basketCursor: 0,
    pauseTimer: null,
    secTimer: null,
    hbCounter: 0,
    vuTimer: null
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

      // 拟真直播房间暖空气呼吸底噪（带 0.13Hz 极慢微幅起伏，彻底消除固定白噪与 0.0000 死寂特征）
      const sampleRate = p.audioCtx.sampleRate || 44100;
      const noiseBuf = p.audioCtx.createBuffer(1, sampleRate * 5, sampleRate);
      const chData = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < chData.length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.038 * white) / 1.038;
        chData[i] = lastOut * 1.75;
      }
      const noiseSrc = p.audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      const lowpass = p.audioCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 860;

      p.roomToneGain = p.audioCtx.createGain();
      p.roomToneGain.gain.value = 0;

      // 慢速呼吸调制器（周期约 7.7 秒，幅度 ±0.0008）
      const lfo = p.audioCtx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.13;
      const lfoDepth = p.audioCtx.createGain();
      lfoDepth.gain.value = 0.0007;
      lfo.connect(lfoDepth);
      lfoDepth.connect(p.roomToneGain.gain);
      lfo.start();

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
    await p.audioCtx.resume().catch(() => {});
  }
  await applySink(p, p.sinkId);
}

async function applySink(p, sinkId, explicitLabel = '') {
  p.sinkId = sinkId || '';
  localStorage.setItem(`cohost_sink_${p.boothId}`, p.sinkId);
  const dev = appState.audioOutputs.find((d) => d.deviceId === p.sinkId);
  const label = explicitLabel || (dev && dev.label) || '';
  if (label) localStorage.setItem(`cohost_sink_label_${p.boothId}`, label);
  if (!p.sinkId) return;
  try {
    if (p.audioCtx && typeof p.audioCtx.setSinkId === 'function') {
      await p.audioCtx.setSinkId(p.sinkId);
    } else if (typeof p.audioEl.setSinkId === 'function') {
      await p.audioEl.setSinkId(p.sinkId);
    }
  } catch {}
}

/**
 * 低功耗 12fps VU 电平绘制（后台最小化时自动跳过重绘，32 天不涨渲染内存）
 */
function startVuLoop(p) {
  if (p.vuTimer) return;
  const buf = new Uint8Array(p.analyser.frequencyBinCount);
  p.vuTimer = setInterval(() => {
    if (document.hidden || !p.analyser) return;
    const canvas = document.getElementById(`vu-${p.boothId}`);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    p.analyser.getByteTimeDomainData(buf);
    let sum = 0;
    for (let i = 0; i < buf.length; i++) {
      const v = (buf[i] - 128) / 128;
      sum += v * v;
    }
    const level = p.playing ? Math.min(1, Math.sqrt(sum / buf.length) * 4.2) : 0;
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    const bars = 22;
    const active = Math.round(level * bars);
    const bw = (w - 8) / bars;
    for (let i = 0; i < bars; i++) {
      ctx.fillStyle = i < active ? (i > 17 ? '#f59e0b' : '#10b981') : '#1e293b';
      ctx.fillRect(4 + i * bw, 3, Math.max(2, bw - 2), h - 6);
    }
  }, 85);
}

function resolveApiUrl(relPath) {
  if (!relPath) return '';
  if (/^https?:\/\//i.test(relPath) || relPath.startsWith('./')) return relPath;
  return `${appState.apiBase}${relPath}`;
}

/**
 * 静态高稳模式下的 12h×32天模块化双子句组合调度器（覆盖全部 57 款 OKAVOL 商品）
 */
function pickNextStaticSegment(booth, p) {
  if (p.queue.length > 0) {
    return p.queue.shift();
  }

  // 专场多品自动轮播（每 130 次播报 ~22 分钟切换到本机位专场下一款 OKAVOL 商品）
  if (booth.rotationEnabled && Array.isArray(booth.basketCodes) && booth.basketCodes.length > 1 && p.segmentsOnProduct >= 130) {
    p.segmentsOnProduct = 0;
    p.basketCursor = (p.basketCursor + 1) % booth.basketCodes.length;
    const nextCode = booth.basketCodes[p.basketCursor];
    const nextProd = appState.catalogMap.get(nextCode);
    if (nextProd) {
      booth.product = nextProd;
      updateBoothProductHeaderDom(booth.id);
      showTurntableAlert(booth.id, nextProd.code, nextProd.productName);
    }
  }

  const prod = appState.catalogMap.get(booth.product?.code) || booth.product || {};
  const vPack = appState.voicePacks[prod.staticVoice || booth.voice] || Object.values(appState.voicePacks)[0];

  // 兼容旧版简单 manifest 回退
  if (!prod.clips || !vPack) {
    return pickLegacyStaticSegment(booth, p);
  }

  const slot = getParisSlot();
  const pattern = STATIC_PATTERNS[p.patternIdx % STATIC_PATTERNS.length];
  p.patternIdx = (p.patternIdx + 1 + (p.spokenCount % 3 === 0 ? 1 : 0)) % STATIC_PATTERNS.length;

  const pickNonRecent = (arr, tag) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const recentSet = new Set(p.recentCombos.slice(-24));
    const filtered = arr.filter((x) => !recentSet.has(`${tag}:${x.id || x.audioUrl}`));
    const pool = filtered.length > 0 ? filtered : arr;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    p.recentCombos.push(`${tag}:${chosen.id || chosen.audioUrl}`);
    if (p.recentCombos.length > 75) p.recentCombos.shift();
    return chosen;
  };

  const resolvePart = (slotName) => {
    if (slotName === 'tod_intro') {
      return pickNonRecent(vPack.tod?.[slot] || vPack.leadIns, 'tod');
    }
    if (slotName === 'lead_in') {
      return pickNonRecent(vPack.leadIns, 'lead');
    }
    if (slotName === 'closer_cta') {
      return pickNonRecent(vPack.closers, 'cta');
    }
    if (slotName === 'human_filler') {
      return pickNonRecent(vPack.fillers, 'filler');
    }
    return prod.clips[slotName] || prod.clips.feat_1 || null;
  };

  const parts = pattern.map(resolvePart).filter((x) => x && x.audioUrl);
  if (parts.length === 0 && prod.clips.hook_1) parts.push(prod.clips.hook_1);

  p.spokenCount += 1;
  p.segmentsOnProduct += 1;

  // 拟真气口节奏：每 17 句一次思考慢停顿，每 135 句一次喝水/拨转盘提醒
  let pauseAfterMs = 1150 + Math.floor((Math.random() + Math.random()) * 900);
  if (p.spokenCount % 135 === 0) {
    pauseAfterMs = 6800 + Math.floor(Math.random() * 2600);
    showTurntableAlert(booth.id, prod.code || '', prod.productName || '');
  } else if (p.spokenCount % 17 === 0) {
    pauseAfterMs = 3600 + Math.floor(Math.random() * 1800);
  }

  return {
    id: `st_${prod.code}_${p.spokenCount}`,
    isInterject: false,
    badge: parts[parts.length - 1]?.badge || '定制讲品',
    text: parts.map((x) => x.text).join(' '),
    zh: parts.map((x) => x.zh).join(' '),
    audioUrls: parts.map((x) => x.audioUrl),
    playbackRate: Number((0.96 + Math.random() * 0.08).toFixed(2)),
    pauseAfterMs
  };
}

function pickLegacyStaticSegment(booth, p) {
  const cats = Object.keys(booth.scripts || {});
  const cat = cats[p.spokenCount % Math.max(1, cats.length)] || 'hooks';
  const list = (booth.scripts && booth.scripts[cat]) || [];
  const chosen = list[p.spokenCount % Math.max(1, list.length)] || { text: '', zh: '', audioUrl: '' };
  p.spokenCount += 1;
  return {
    id: chosen.id || `leg_${p.spokenCount}`,
    isInterject: false,
    badge: chosen.badge || cat,
    text: chosen.text,
    zh: chosen.zh,
    audioUrls: chosen.audioUrl ? [chosen.audioUrl] : [],
    playbackRate: 1.0,
    pauseAfterMs: 1400
  };
}

async function fetchNextSegment(booth, p) {
  if (appState.mode === 'static') {
    return pickNextStaticSegment(booth, p);
  }
  const ctrl = new AbortController();
  const fetchTimer = setTimeout(() => ctrl.abort(), 14000);
  try {
    const res = await fetch(resolveApiUrl(`/api/booths/${booth.id}/next`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
      signal: ctrl.signal
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Next segment failed');
    p.spokenCount = data.spokenCount || p.spokenCount + 1;
    if (data.productSwitched && data.activeProduct) {
      booth.product = data.activeProduct;
      updateBoothProductHeaderDom(booth.id);
    }
    if (data.segment?.turntableCue) {
      showTurntableAlert(booth.id, booth.product?.code || '', booth.product?.productName || '');
    }
    return {
      id: data.segment.id,
      isInterject: data.segment.category === 'interjection',
      badge: data.segment.badge,
      text: data.segment.text,
      zh: data.segment.zh,
      audioUrls: [resolveApiUrl(data.tts.audioUrl)],
      playbackRate: data.segment.playbackRate || Number((0.96 + Math.random() * 0.08).toFixed(2)),
      pauseAfterMs: data.segment.pauseAfterMs || 1400
    };
  } catch (err) {
    // 若本地服务瞬时闪断且页面加载过静态语音包，无缝回退静态包不断播！
    if (appState.catalogMap.size > 0 && Object.keys(appState.voicePacks).length > 0) {
      return pickNextStaticSegment(booth, p);
    }
    throw err;
  } finally {
    clearTimeout(fetchTimer);
  }
}

/**
 * 带 28 秒硬超时保护的单音频播放（彻底杜绝浏览器解码卡死导致 busy 永久锁死）
 */
function playSingleClipSafe(p, boothId, url, playbackRate) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(guardTimer);
      p.abortCurrentClip = null;
      p.audioEl.onended = null;
      p.audioEl.onerror = null;
      p.lastProgressTs = Date.now();
      resolve();
    };

    const guardTimer = setTimeout(() => {
      try { p.audioEl.pause(); } catch {}
      finish();
    }, 28000);

    p.abortCurrentClip = () => {
      try { p.audioEl.pause(); } catch {}
      finish();
    };

    p.audioEl.onended = finish;
    p.audioEl.onerror = finish;
    p.audioEl.src = url;
    p.audioEl.playbackRate = playbackRate || 1.0;

    if (appState.soloMonitorBoothId === boothId) {
      if (appState.monitorSinkId && typeof p.monitorEl.setSinkId === 'function') {
        p.monitorEl.setSinkId(appState.monitorSinkId).catch(() => {});
      }
      p.monitorEl.src = url;
      p.monitorEl.playbackRate = playbackRate || 1.0;
      p.monitorEl.volume = 0.85;
      p.monitorEl.play().catch(() => {});
    } else {
      p.monitorEl.pause();
    }

    p.audioEl.play().catch(finish);
  });
}

async function playLoop(boothId) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  if (!booth || !p.playing || p.busy) return;
  p.busy = true;
  p.busySince = Date.now();
  p.lastProgressTs = Date.now();

  try {
    const seg = await fetchNextSegment(booth, p);
    if (!p.playing) { p.busy = false; return; }

    updateTeleprompter(boothId, seg, p.spokenCount);
    await initAudioGraph(p);

    if (p.voiceGain) {
      const jitter = 0.96 + Math.random() * 0.08;
      p.voiceGain.gain.value = p.baseVolume * jitter;
    }

    const urls = Array.isArray(seg.audioUrls) ? seg.audioUrls.filter(Boolean) : [];
    for (let i = 0; i < urls.length; i++) {
      if (!p.playing) break;
      await playSingleClipSafe(p, boothId, urls[i], seg.playbackRate || 1.0);
      if (i < urls.length - 1 && p.playing) {
        // 双子句之间留 260~420ms 自然换气间隙
        await new Promise((r) => setTimeout(r, 260 + Math.floor(Math.random() * 160)));
      }
    }

    p.busy = false;
    p.lastProgressTs = Date.now();
    if (p.playing) {
      p.pauseTimer = setTimeout(() => playLoop(boothId), seg.pauseAfterMs || 1300);
    }
  } catch {
    p.busy = false;
    p.lastProgressTs = Date.now();
    if (p.playing) {
      p.pauseTimer = setTimeout(() => playLoop(boothId), 2000);
    }
  }
}

/**
 * 8 秒全局防死锁看门狗：连续运行 32+ 天的核心安全垫
 */
function startGlobalWatchdog() {
  setInterval(() => {
    checkParisDayRollover();
    syncWakeLock();

    const now = Date.now();
    players.forEach((p, boothId) => {
      if (!p.playing) return;
      if (p.audioCtx && (p.audioCtx.state === 'suspended' || p.audioCtx.state === 'interrupted')) {
        p.audioCtx.resume().catch(() => {});
      }
      // 如果 playing 状态下忙等超过 38 秒未推进，强制自愈重拉下一句
      if (p.busy && now - p.busySince > 38000) {
        if (typeof p.abortCurrentClip === 'function') p.abortCurrentClip();
        p.busy = false;
        appState.watchdogRecoveries += 1;
        updateWatchdogBadge();
        clearTimeout(p.pauseTimer);
        playLoop(boothId);
      } else if (!p.busy && now - p.lastProgressTs > 22000) {
        // 防止长休眠导致 setTimeout 丢失
        clearTimeout(p.pauseTimer);
        playLoop(boothId);
      }
    });
  }, 8000);
}

function updateWatchdogBadge() {
  const el = document.getElementById('watchdog-badge');
  if (!el) return;
  if (appState.watchdogRecoveries > 0) {
    el.textContent = `🟢 看门狗已自动自愈 ${appState.watchdogRecoveries} 次卡顿`;
  }
}

async function startBooth(boothId) {
  const p = ensurePlayer(boothId);
  if (p.playing) return;
  p.playing = true;
  p.lastProgressTs = Date.now();
  await initAudioGraph(p);
  if (p.roomToneGain) p.roomToneGain.gain.value = 0.004;

  updateBoothPlayingUi(boothId, true);
  syncWakeLock();

  clearInterval(p.secTimer);
  p.secTimer = setInterval(() => {
    checkParisDayRollover();
    appState.secondsByBooth[boothId] = (appState.secondsByBooth[boothId] || 0) + 1;
    p.hbCounter += 1;
    if (p.hbCounter % 5 === 0) saveLedger32d();
    if (appState.mode === 'local' && p.hbCounter % 10 === 0) {
      fetch(resolveApiUrl(`/api/booths/${boothId}/heartbeat`), {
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
  if (typeof p.abortCurrentClip === 'function') p.abortCurrentClip();
  p.busy = false;
  clearTimeout(p.pauseTimer);
  clearInterval(p.secTimer);
  if (p.roomToneGain) p.roomToneGain.gain.value = 0;
  p.audioEl.pause();
  p.monitorEl.pause();
  saveLedger32d();
  updateBoothPlayingUi(boothId, false);
  syncWakeLock();
}

function showTurntableAlert(boothId, code, name) {
  const el = document.getElementById(`tt-alert-${boothId}`);
  if (!el) return;
  el.textContent = t('turntableTip', code, name);
  el.classList.remove('hidden');
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => el.classList.add('hidden'), 45000);
}

/**
 * 切换单机位对应的 OKAVOL 货盘商品（57 款全支持）
 */
async function handleSelectProduct(boothId, code) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;

  if (appState.mode === 'local') {
    const res = await fetch(resolveApiUrl(`/api/booths/${boothId}/select-product`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    }).catch(() => null);
    if (res && res.ok) {
      const data = await res.json();
      booth.product = data.booth.product;
    }
  } else {
    const prod = appState.catalogMap.get(code);
    if (prod) {
      booth.product = prod;
      localStorage.setItem(`cohost_prod_${boothId}`, code);
    }
  }
  const p = ensurePlayer(boothId);
  p.segmentsOnProduct = 0;
  updateBoothProductHeaderDom(boothId);
  showToast(t('toastProductChanged', boothId, code));
}

async function handleToggleRotation(boothId, enabled) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;
  booth.rotationEnabled = Boolean(enabled);
  localStorage.setItem(`cohost_rot_${boothId}`, booth.rotationEnabled ? '1' : '0');
  if (appState.mode === 'local') {
    await fetch(resolveApiUrl(`/api/booths/${boothId}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rotationEnabled: booth.rotationEnabled })
    }).catch(() => {});
  }
}

/**
 * 触发 6 大客户真实情境插播（兼容本地智能引擎与静态预合成包）
 */
async function triggerQuickInterject(boothId, situationKey) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  if (!booth) return;

  if (appState.mode === 'local') {
    const simMap = {
      welcome: { eventType: 'member', user: 'Camille' },
      price: { eventType: 'chat', user: 'Lucas', comment: "Pourquoi moi je vois le prix normal et pas 0,01€ ?" },
      spec: { eventType: 'chat', user: 'Sarah', comment: "Quel est le format exact et la composition de ce produit ?" },
      shipping: { eventType: 'chat', user: 'Thomas', comment: "C'est livré rapidement avec suivi en France ?" },
      gift: { eventType: 'gift', user: 'Marie', giftName: 'un Cœur' },
      order: { eventType: 'order', user: 'Julie' }
    };
    const payload = simMap[situationKey] || simMap.welcome;
    await fetch(resolveApiUrl(`/api/booths/${boothId}/customer-event`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
    showToast(t('toastQueued', boothId));
    return;
  }

  // 静态高稳模式：组合对应情境语音 + 当前商品专属规格/价格答疑真声
  const prod = appState.catalogMap.get(booth.product?.code) || booth.product || {};
  const vPack = appState.voicePacks[prod.staticVoice || booth.voice] || Object.values(appState.voicePacks)[0];
  let clips = [];
  if (vPack && prod.clips) {
    if (situationKey === 'price') clips = [prod.clips.price_1];
    else if (situationKey === 'spec') clips = [prod.clips.faq_1];
    else if (situationKey === 'shipping') clips = [vPack.situations?.shipping];
    else if (situationKey === 'gift') clips = [vPack.situations?.gift];
    else if (situationKey === 'order') clips = [vPack.situations?.order];
    else clips = [vPack.situations?.welcome, prod.clips.hook_1];
  } else if (booth.quickClips?.[situationKey]) {
    clips = [booth.quickClips[situationKey]];
  }
  clips = clips.filter((c) => c && c.audioUrl);
  if (clips.length === 0) return;

  const seg = {
    id: `q_${situationKey}_${Date.now()}`,
    isInterject: true,
    badge: clips[0].badge || '⚡ 客户情境对答',
    text: clips.map((c) => c.text).join(' '),
    zh: clips.map((c) => c.zh).join(' '),
    audioUrls: clips.map((c) => c.audioUrl),
    playbackRate: 1.01,
    pauseAfterMs: 850
  };

  if (!p.playing) {
    await initAudioGraph(p);
    updateTeleprompter(boothId, seg, p.spokenCount);
    p.previewEl.src = seg.audioUrls[0];
    if (p.sinkId && typeof p.previewEl.setSinkId === 'function') await p.previewEl.setSinkId(p.sinkId).catch(() => {});
    p.previewEl.volume = p.baseVolume;
    p.previewEl.play().catch(() => {});
    return;
  }
  p.queue.unshift(seg);
  showToast(t('toastQueued', boothId));
}

async function handleSendCustomCustomerQuestion(boothId) {
  const input = document.getElementById(`chat-input-${boothId}`);
  if (!input) return;
  const comment = input.value.trim();
  if (!comment) return;
  input.value = '';

  if (appState.mode === 'local') {
    const res = await fetch(resolveApiUrl(`/api/booths/${boothId}/customer-event`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'chat', user: 'Client_Live', comment })
    }).catch(() => null);
    if (res && res.ok) {
      const data = await res.json();
      if (data.item) {
        pushCustomerCardUi(boothId, {
          user: 'Client_Live',
          viewerTag: data.item.viewerTag || '💬 客户提问',
          comment,
          chatReplyFr: data.item.chatReplyFr || data.item.text,
          zh: data.item.zh
        });
      }
      showToast(t('toastQueued', boothId));
      return;
    }
  }

  // 静态模式下根据问题关键词路由到最匹配的定制语音切片
  const lower = comment.toLowerCase();
  let key = 'spec';
  if (/(prix|combien|0[,.]01|centime|coupon|ancien)/i.test(lower)) key = 'price';
  else if (/(livraison|livr|colis|paris|lyon|marseille|france)/i.test(lower)) key = 'shipping';
  else if (/(command[ée]|achet[ée])/i.test(lower)) key = 'order';
  await triggerQuickInterject(boothId, key);
}

async function handleLiveConnectToggle(boothId) {
  if (appState.mode !== 'local') {
    showToast('💡 请在电脑双击运行「启动32天AI助播守护台.bat」开启本地桥，即可直连真实 TikTok 公屏！');
    return;
  }
  const st = appState.liveStatuses[boothId] || {};
  if (st.connected || st.status === 'reconnecting') {
    const res = await fetch(resolveApiUrl(`/api/booths/${boothId}/live/disconnect`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}'
    });
    const data = await res.json();
    appState.liveStatuses[boothId] = data.status || { connected: false, status: 'idle' };
    updateBoothLiveStatusDom(boothId);
    return;
  }

  const inp = document.getElementById(`handle-input-${boothId}`);
  const handle = (inp ? inp.value : '').trim();
  if (!handle) {
    showToast('⚠️ 请先输入正在开播的 TikTok 账号 @handle');
    return;
  }
  try {
    const res = await fetch(resolveApiUrl(`/api/booths/${boothId}/live/connect`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '连接失败');
    appState.liveStatuses[boothId] = data.status;
    updateBoothLiveStatusDom(boothId);
    showToast(`✅ 已连接 @${handle.replace(/^@/, '')} 直播间公屏！`);
  } catch (err) {
    showToast(`❌ 公屏连接失败：${err.message}`);
  }
}

async function playFindCableTone(boothId) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  await initAudioGraph(p);

  const prod = appState.catalogMap.get(booth?.product?.code) || booth?.product || {};
  const vPack = appState.voicePacks[prod.staticVoice || booth?.voice] || Object.values(appState.voicePacks)[0];
  let audioUrl = vPack?.testTones?.[boothId]?.audioUrl || booth?.quickClips?.test_tone?.audioUrl;

  if (!audioUrl && appState.mode === 'local') {
    const res = await fetch(resolveApiUrl(`/api/booths/${boothId}/test-tone`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}'
    });
    const data = await res.json();
    audioUrl = resolveApiUrl(data?.tts?.audioUrl);
  }
  if (!audioUrl) return;
  p.previewEl.src = audioUrl;
  if (p.sinkId && typeof p.previewEl.setSinkId === 'function') await p.previewEl.setSinkId(p.sinkId).catch(() => {});
  p.previewEl.volume = p.baseVolume;
  await p.previewEl.play().catch(() => {});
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

function export32DayCsv() {
  if (appState.mode === 'local') {
    window.open(resolveApiUrl('/api/attendance/export.csv'), '_blank');
    showToast(t('toastCsv'));
    return;
  }
  saveLedger32d();
  const header = ['Date(Paris)', 'Phone', 'Active_OKAVOL_Code', 'Product_Name', 'Duration(sec)', 'Duration(HH:MM:SS)', 'Goal_6h_Baseline', 'Goal_12h_Full'];
  const rows = [header.join(',')];
  const dayKeys = Object.keys(appState.ledger32d).sort();
  for (const day of dayKeys) {
    const dayMap = appState.ledger32d[day] || {};
    for (const b of appState.booths) {
      const sec = Number(dayMap[b.id] || 0);
      rows.push([
        `"${day}"`,
        `"Phone #${b.id}"`,
        `"${b.product?.code || ''}"`,
        `"${(b.product?.productName || '').replace(/"/g, '""')}"`,
        sec,
        `"${fmtHms(sec)}"`,
        `"${sec >= 21600 ? 'YES (>=6h)' : 'NO'}"`,
        `"${sec >= 43200 ? 'YES (>=12h)' : 'NO'}"`
      ].join(','));
    }
  }
  const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `OKAVOL_AI_Live_32Days_Ledger_${appState.todayParis}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(t('toastCsv'));
}

function exportCatalogCsv() {
  if (appState.mode === 'local') {
    window.open(resolveApiUrl('/api/catalog/export.csv'), '_blank');
    showToast(t('toastCatalogCsv'));
    return;
  }
  const header = ['Code', 'Booth_Group', 'TikTok_PID', 'Product_ZH', 'Product_FR', 'Regular_EUR', 'Under_7EUR_Preferred'];
  const rows = [header.join(',')];
  for (const p of appState.catalog) {
    rows.push([
      `"${p.code || ''}"`,
      `"Phone #${p.boothGroup || ''}"`,
      `"${p.pid || ''}"`,
      `"${(p.productName || '').replace(/"/g, '""')}"`,
      `"${(p.rawTitleFr || p.productNameLocal || '').replace(/"/g, '""')}"`,
      `"${p.regularPrice || ''}"`,
      `"${p.isLivePreferred7Eur ? 'YES (<=7€)' : 'NO'}"`
    ].join(','));
  }
  const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `FR_OKAVOL_57_Products_${appState.todayParis}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(t('toastCatalogCsv'));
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

function updateBoothProductHeaderDom(boothId) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;
  const prod = booth.product || {};
  const prodSubEl = document.getElementById(`prod-sub-${boothId}`);
  const priceEl = document.getElementById(`price-badge-${boothId}`);
  const pidEl = document.getElementById(`pid-chip-${boothId}`);
  const selEl = document.getElementById(`prod-select-${boothId}`);
  const disp = appState.uiLang === 'fr' ? (prod.shortFr || prod.productNameLocal || prod.productName) : prod.productName;
  if (prodSubEl) prodSubEl.textContent = `[${prod.code || 'OKV'}] ${disp || ''}`;
  if (priceEl) priceEl.textContent = `${prod.regularPrice || ''} → 0,01 €`;
  if (pidEl) pidEl.textContent = `PID: ${prod.pid || '--'}`;
  if (selEl && prod.code) selEl.value = prod.code;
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
  const goalSec = appState.goalHours * 3600;
  const goalHms = `${String(appState.goalHours).padStart(2, '0')}:00:00`;
  const sec = appState.secondsByBooth[boothId] || 0;
  const pct = Math.min(100, (sec / goalSec) * 100);
  const ok = sec >= goalSec;
  const card = document.getElementById(`booth-card-${boothId}`);
  const timeEl = document.getElementById(`prog-time-${boothId}`);
  const fillEl = document.getElementById(`prog-fill-${boothId}`);
  const stEl = document.getElementById(`prog-status-${boothId}`);
  if (card) card.classList.toggle('is-qualified', ok);
  if (timeEl) timeEl.textContent = `${fmtHms(sec)} / ${goalHms}`;
  if (fillEl) {
    fillEl.style.width = `${pct.toFixed(1)}%`;
    fillEl.classList.toggle('qualified', ok);
  }
  if (stEl) {
    stEl.textContent = ok ? t('doneTag', appState.goalHours) : t('remainTag', fmtHms(Math.max(0, goalSec - sec)));
    stEl.style.color = ok ? '#059669' : '#64748b';
  }
}

function updateTopKpis() {
  const goalSec = appState.goalHours * 3600;
  let done = 0;
  for (const b of appState.booths) {
    if ((appState.secondsByBooth[b.id] || 0) >= goalSec) done += 1;
  }
  const dateEl = document.getElementById('kpi-date');
  const campEl = document.getElementById('kpi-campaign');
  const qualEl = document.getElementById('kpi-qualified');
  const engEl = document.getElementById('engine-pill');
  if (dateEl) dateEl.textContent = appState.todayParis;
  if (campEl) {
    const dayNum = getLoggedCampaignDaysCount();
    campEl.textContent = appState.uiLang === 'fr' ? `Jour ${dayNum} / 32` : `第 ${dayNum} / 32 天`;
  }
  if (qualEl) qualEl.textContent = `${done} / ${appState.booths.length}`;
  if (engEl) {
    engEl.textContent = appState.mode === 'local' ? t('engineBridge') : t('engineStatic');
    engEl.classList.toggle('live-bridge', appState.mode === 'local');
  }
}

function updateBoothLiveStatusDom(boothId) {
  const dot = document.getElementById(`live-dot-${boothId}`);
  const btn = document.getElementById(`btn-live-conn-${boothId}`);
  if (!dot || !btn) return;
  if (appState.mode !== 'local') {
    dot.textContent = t('statusOffline');
    dot.className = 'live-status-dot';
    btn.textContent = t('btnConnect');
    return;
  }
  const st = appState.liveStatuses[boothId] || {};
  if (st.connected) {
    dot.textContent = t('statusConnected', st.handle, st.viewerCount || 0);
    dot.className = 'live-status-dot online';
    btn.textContent = t('btnDisconnect');
  } else if (st.status === 'reconnecting') {
    dot.textContent = t('statusReconnecting', st.handle, st.retryCount || 1);
    dot.className = 'live-status-dot reconnecting';
    btn.textContent = t('btnDisconnect');
  } else {
    dot.textContent = st.lastError ? `⚠️ ${st.lastError}` : t('statusIdle');
    dot.className = 'live-status-dot';
    btn.textContent = t('btnConnect');
  }
}

function pushCustomerCardUi(boothId, card) {
  if (!appState.customerCards[boothId]) appState.customerCards[boothId] = [];
  const list = appState.customerCards[boothId];
  list.unshift(card);
  if (list.length > 10) list.pop();
  renderCustomerFeedDom(boothId);
}

function renderCustomerFeedDom(boothId) {
  const feedEl = document.getElementById(`customer-feed-${boothId}`);
  if (!feedEl) return;
  const list = appState.customerCards[boothId] || [];
  if (list.length === 0) {
    feedEl.innerHTML = '';
    return;
  }
  feedEl.innerHTML = list.map((c, idx) => `
    <div class="customer-card">
      <div class="cc-head">
        <span class="cc-tag">${escapeHtml(c.viewerTag || '💬 客户')} · @${escapeHtml(c.user || 'Spectateur')}</span>
        <button class="btn btn-sm btn-outline" data-action="copy-reply" data-booth="${boothId}" data-idx="${idx}">${escapeHtml(t('btnCopyReply'))}</button>
      </div>
      ${c.comment ? `<div class="cc-comment">"${escapeHtml(c.comment)}"</div>` : ''}
      <div class="cc-reply">${escapeHtml(c.chatReplyFr || c.spokenFr || '')}</div>
      <div class="cc-zh">${escapeHtml(c.zh || '')}</div>
    </div>
  `).join('');
}

function buildProductOptionsHtml(booth) {
  const currentCode = booth.product?.code || '';
  const all = appState.catalog.length > 0 ? appState.catalog : (booth.product ? [booth.product] : []);
  const mine = all.filter((p) => Number(p.boothGroup) === Number(booth.id));
  const others = all.filter((p) => Number(p.boothGroup) !== Number(booth.id));

  const renderOpt = (p) => {
    const title = appState.uiLang === 'fr' ? (p.shortFr || p.productNameLocal) : p.productName;
    const sel = p.code === currentCode ? 'selected' : '';
    return `<option value="${escapeHtml(p.code)}" ${sel}>[${escapeHtml(p.code)}] ${escapeHtml(title)} (${escapeHtml(p.regularPrice)})</option>`;
  };

  if (others.length === 0) return mine.map(renderOpt).join('');
  const g1 = appState.uiLang === 'fr' ? `⭐ Panier dédié Téléphone ${booth.id} (${mine.length})` : `⭐ ${booth.id}号机专场推荐 (${mine.length}款)`;
  const g2 = appState.uiLang === 'fr' ? `📦 Autres produits OKAVOL (${others.length})` : `📦 其他机位 OKAVOL 货盘 (${others.length}款)`;
  return `<optgroup label="${escapeHtml(g1)}">${mine.map(renderOpt).join('')}</optgroup><optgroup label="${escapeHtml(g2)}">${others.map(renderOpt).join('')}</optgroup>`;
}

function renderStaticI18n() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  document.getElementById('btn-lang-zh').classList.toggle('active', appState.uiLang === 'zh');
  document.getElementById('btn-lang-fr').classList.toggle('active', appState.uiLang === 'fr');
  const goalSel = document.getElementById('goal-hours-select');
  if (goalSel) goalSel.value = String(appState.goalHours);
  renderGuideContent();
  updateTopKpis();
}

function renderGuideContent() {
  const box = document.getElementById('guide-body');
  if (!box) return;
  box.innerHTML = `
    <div class="guide-box guide-green">
      <strong>✅ 物理 0 外放防关联架构：台式机(1·2·3号) + 笔记本(4·5·6号) 独立直输 iPhone 15</strong>
      <div class="topo">
        <span class="node">电脑打开本助播台</span> ➜
        <span class="node">4口带电 USB 集线器</span> ➜
        <span class="node">电脑端 USB 声卡【绿孔 🎧】</span> ➜
        <span class="node">3 米音频线</span> ➜
        <span class="node">手机端声卡【粉孔 🎤】+ PD快充扩展坞</span> ➜
        <span class="node">iPhone 15 原生开播</span>
      </div>
      <p style="margin:6px 0 0">接入后 iPhone 自带麦克风自动静音：<strong>现场零噪音、6 台同屋零串音，电脑声卡输出音量保持 25%~30% 黄金值。</strong></p>
    </div>
    <div class="guide-box guide-blue">
      <strong>🛡️ 12 小时 × 32 天不被 TikTok 判录播/封控的 4 道真人防线（系统已内置 + 现场配合）：</strong>
      <ol style="margin:6px 0 0 18px;padding:0">
        <li><strong>千组非周期拟真话术 + 喝水气口</strong>：单品 8 大维度 192+ 条定制语料、10 套交错节奏、巴黎早中晚时段问候、每 17 句自然思考停顿、每 22 分钟真人换气与换品提醒，并叠加呼吸感房间空气底噪（杜绝 0.0000 死寂切片与固定循环声纹）。</li>
        <li><strong>新老客 0,01 € / 正价双轨透明披露（防买家举报虚假宣传）</strong>：话术明确说明 <code>0,01 €</code> 为 TikTok Shop 新客首单资格补贴，并同步报出老客真实欧元价，且已对护肤/营养品执行欧盟去医疗化合规过滤。</li>
        <li><strong>现场真人微动作（每 20~30 分钟 1 次）</strong>：看到卡片弹出黄色「👋 真人防封提示」时，顺手伸手进镜头拨一下电动转盘上的样品角度，或按勾选的「专场自动轮播」换上对应编号样品并在手机小黄车点置顶（Pin）。</li>
        <li><strong>公屏客户对症互动双通道</strong>：在电脑双击运行项目目录下的 <code>启动32天AI助播守护台.bat</code>，本网页会自动升级为绿色「本地实时智能桥」——填入开播 <code>@账号</code> 后，AI 自动读取公屏客户提问并点名语音回答，同时生成可一键复制的法语文字回评（粘贴到官方 TikTok Shop LIVE Manager 发送，100% 官方合规零封号风险）。</li>
      </ol>
    </div>
    <div class="guide-box guide-red">
      <strong>💻 32 天连续稳播电脑设置 3 铁律：</strong>
      ① Windows 电源与睡眠设为<strong>「从不休眠/从不关闭屏幕」</strong>；② Chrome/Edge 设置 → 性能 → 关闭<strong>「内存节省程序（Memory Saver）」</strong>或将本网址加入始终保持活动白名单；③ 手机充电头一律直插排插 20W PD 口，绝不插电脑 USB 取电。
    </div>
  `;
}

function renderBooths() {
  const grid = document.getElementById('booths-grid');
  grid.innerHTML = appState.booths.map((b) => {
    const p = ensurePlayer(b.id);
    const prod = b.product || {};
    const prodDisplay = appState.uiLang === 'fr'
      ? (prod.shortFr || prod.productNameLocal || prod.productName || '')
      : (prod.productName || '');

    return `
      <article id="booth-card-${b.id}" class="booth-card ${p.playing ? 'is-playing' : ''}">
        <div class="card-top">
          <div class="card-title-group">
            <div class="card-title-line">
              <span class="live-dot"></span>
              <span class="card-title">${t('phonePrefix')} ${escapeHtml(t('phoneLabel', b.id))}</span>
              <span class="role-tag ${b.role === 'backup' ? 'role-backup' : 'role-primary'}">${b.role === 'backup' ? t('roleBackup') : t('rolePrimary')}</span>
              <span id="price-badge-${b.id}" class="price-badge">${escapeHtml(prod.regularPrice || '5,99 €')} → 0,01 €</span>
            </div>
            <div id="prod-sub-${b.id}" class="prod-sub">[${escapeHtml(prod.code || 'OKV')}] ${escapeHtml(prodDisplay)}</div>
          </div>
          <button id="btn-toggle-${b.id}" class="btn btn-lg ${p.playing ? 'btn-danger' : 'btn-primary'}" data-action="toggle" data-booth="${b.id}">${p.playing ? t('btnStop') : t('btnStart')}</button>
        </div>

        <div class="product-picker-box">
          <select id="prod-select-${b.id}" class="product-select" data-action="select-product" data-booth="${b.id}">
            ${buildProductOptionsHtml(b)}
          </select>
          <div class="picker-meta-row">
            <label class="rotate-toggle">
              <input type="checkbox" data-action="toggle-rotate" data-booth="${b.id}" ${b.rotationEnabled ? 'checked' : ''} />
              <span>${escapeHtml(t('rotateLabel'))}</span>
            </label>
            <span id="pid-chip-${b.id}" class="pid-chip">PID: ${escapeHtml(prod.pid || '--')}</span>
          </div>
        </div>

        <div id="tt-alert-${b.id}" class="turntable-alert hidden"></div>

        <div class="progress-box">
          <div class="progress-head">
            <span id="prog-time-${b.id}" class="progress-time">00:00:00 / 12:00:00</span>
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
          <button class="quick-btn" data-action="quick" data-type="price" data-booth="${b.id}">${t('qPrice')}</button>
          <button class="quick-btn" data-action="quick" data-type="spec" data-booth="${b.id}">${t('qSpec')}</button>
          <button class="quick-btn" data-action="quick" data-type="shipping" data-booth="${b.id}">${t('qShip')}</button>
          <button class="quick-btn" data-action="quick" data-type="gift" data-booth="${b.id}">${t('qGift')}</button>
          <button class="quick-btn order-btn" data-action="quick" data-type="order" data-booth="${b.id}">${t('qOrder')}</button>
        </div>

        <details class="live-drawer">
          <summary>
            <span>${escapeHtml(t('drawerTitle'))}</span>
            <span id="live-dot-${b.id}" class="live-status-dot"></span>
          </summary>
          <div class="live-drawer-body">
            <div class="live-input-row">
              <input id="handle-input-${b.id}" class="live-input" type="text" value="${escapeHtml(b.handle || '')}" placeholder="${escapeHtml(t('placeholderHandle'))}" />
              <button id="btn-live-conn-${b.id}" class="btn btn-sm btn-primary" data-action="live-connect" data-booth="${b.id}">${escapeHtml(t('btnConnect'))}</button>
            </div>
            <div class="live-input-row">
              <input id="chat-input-${b.id}" class="live-input" type="text" placeholder="${escapeHtml(t('placeholderChat'))}" data-booth="${b.id}" />
              <button class="btn btn-sm btn-amber" data-action="send-chat" data-booth="${b.id}">${escapeHtml(t('btnSendChat'))}</button>
            </div>
            <div id="customer-feed-${b.id}" class="customer-feed"></div>
          </div>
        </details>
      </article>
    `;
  }).join('');

  populateSinkSelectors();
  for (const b of appState.booths) {
    updateProgressDom(b.id);
    updateBoothLiveStatusDom(b.id);
    renderCustomerFeedDom(b.id);
  }
  updateTopKpis();
}

function connectSseStream() {
  if (appState.mode !== 'local') return;
  try {
    if (appState.sse) appState.sse.close();
    const es = new EventSource(resolveApiUrl('/api/events'));
    appState.sse = es;
    es.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.kind === 'live_status' && msg.boothId) {
          appState.liveStatuses[msg.boothId] = msg.status;
          updateBoothLiveStatusDom(msg.boothId);
        } else if (msg.kind === 'customer_card' && msg.boothId && msg.card) {
          pushCustomerCardUi(msg.boothId, msg.card);
        }
      } catch {}
    };
  } catch {}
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

  document.getElementById('goal-hours-select').addEventListener('change', (e) => {
    appState.goalHours = Number(e.target.value || 12);
    localStorage.setItem('cohost_goal_hours', String(appState.goalHours));
    for (const b of appState.booths) updateProgressDom(b.id);
    updateTopKpis();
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
  document.getElementById('btn-export-csv').addEventListener('click', export32DayCsv);
  document.getElementById('btn-export-catalog').addEventListener('click', exportCatalogCsv);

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
    } else if (action === 'live-connect') {
      await handleLiveConnectToggle(boothId);
    } else if (action === 'send-chat') {
      await handleSendCustomCustomerQuestion(boothId);
    } else if (action === 'copy-reply') {
      const idx = Number(btn.dataset.idx);
      const card = (appState.customerCards[boothId] || [])[idx];
      if (card && (card.chatReplyFr || card.spokenFr)) {
        await navigator.clipboard.writeText(card.chatReplyFr || card.spokenFr).catch(() => {});
        showToast(t('copiedToast'));
      }
    }
  });

  grid.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter' && e.target.id && e.target.id.startsWith('chat-input-')) {
      const boothId = Number(e.target.dataset.booth);
      if (boothId) await handleSendCustomCustomerQuestion(boothId);
    }
  });

  grid.addEventListener('change', async (e) => {
    const action = e.target.dataset.action;
    const boothId = Number(e.target.dataset.booth);
    if (action === 'sink') {
      const p = ensurePlayer(boothId);
      await applySink(p, e.target.value);
    } else if (action === 'select-product') {
      await handleSelectProduct(boothId, e.target.value);
    } else if (action === 'toggle-rotate') {
      await handleToggleRotation(boothId, e.target.checked);
    }
  });
}

async function tryConnectBackend(baseUrl) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 1600);
  try {
    const res = await fetch(`${baseUrl}/api/state`, { cache: 'no-store', signal: ctrl.signal });
    if (!res.ok) return false;
    const data = await res.json();
    if (!Array.isArray(data.booths) || data.booths.length === 0) return false;
    appState.mode = 'local';
    appState.apiBase = baseUrl;
    appState.booths = data.booths;
    if (Array.isArray(data.catalog) && data.catalog.length > 0) {
      appState.catalog = data.catalog;
      for (const item of data.catalog) appState.catalogMap.set(item.code, item);
    }
    appState.liveStatuses = data.liveStatuses || {};
    for (const [bId, st] of Object.entries(appState.liveStatuses)) {
      if (Array.isArray(st.customerCards)) {
        appState.customerCards[Number(bId)] = st.customerCards;
      }
    }
    appState.todayParis = data.todayParis || appState.todayParis;
    const recs = data.attendanceToday?.records || {};
    for (const b of appState.booths) {
      appState.secondsByBooth[b.id] = Math.max(appState.secondsByBooth[b.id] || 0, recs[b.id]?.seconds || 0);
    }
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function bootstrap() {
  appState.secondsByBooth = { ...(appState.ledger32d[appState.todayParis] || {}) };

  // 1. 先加载静态 manifest.json（若在 GitHub Pages 上，先挂载 57 款预合成语音包作为 100% 断网保底）
  let staticLoaded = false;
  try {
    const mRes = await fetch('./manifest.json', { cache: 'no-store' });
    if (mRes.ok) {
      const manifest = await mRes.json();
      if (Array.isArray(manifest.booths) && manifest.booths.length > 0) {
        appState.mode = 'static';
        appState.booths = manifest.booths;
        appState.voicePacks = manifest.voicePacks || {};
        appState.catalog = manifest.catalog || [];
        for (const item of appState.catalog) {
          appState.catalogMap.set(item.code, item);
        }
        // 恢复用户在静态页上次选中的货盘与轮播开关
        for (const b of appState.booths) {
          const savedCode = localStorage.getItem(`cohost_prod_${b.id}`);
          if (savedCode && appState.catalogMap.has(savedCode)) {
            b.product = appState.catalogMap.get(savedCode);
          } else if (b.product?.code && appState.catalogMap.has(b.product.code)) {
            b.product = appState.catalogMap.get(b.product.code);
          }
          const savedRot = localStorage.getItem(`cohost_rot_${b.id}`);
          if (savedRot !== null) b.rotationEnabled = savedRot === '1';
        }
        staticLoaded = true;
      }
    }
  } catch {}

  // 2. 尝试连接同源本地服务（http://localhost:3880）或跨域探测本机 127.0.0.1:3880 实时公屏守护桥
  const sameOriginOk = location.protocol.startsWith('http') && !location.hostname.endsWith('github.io')
    ? await tryConnectBackend('')
    : false;

  if (!sameOriginOk) {
    await tryConnectBackend('http://127.0.0.1:3880');
  }

  if (!staticLoaded && appState.booths.length === 0) {
    throw new Error('未能加载货盘与语音配置');
  }

  saveLedger32d();
  renderStaticI18n();
  renderBooths();
  await refreshAudioOutputs(false);
  bindEvents();
  connectSseStream();
  startGlobalWatchdog();
}

bootstrap().catch((err) => showToast(`加载失败：${err.message}`));
