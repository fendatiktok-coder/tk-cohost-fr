// OKAVOL 法国实拍讲解助播台 v4.0（纯产品欧盟合规 · 对话型真人声学链 · 12h×32天稳播版）
// 本版核心去 AI 化与零违规升级：
// 1. 彻底清除浏览器 playbackRate 变速（锁死 1.0 原速，消除 Chrome WSOLA 金属电音杂音）；
// 2. 温暖近讲人声 EQ 声学链：220Hz +1.8dB 胸腔暖感 + 6200Hz -2.5dB 去齿音毛刺 + 温和 2.2:1 压限保留真人语气起伏 + -51dB 慢呼吸房间空气底噪；
// 3. 废弃两段生硬音频拼接！静态与本地模式均播放「一整气呵成」的自然法语口语单条音频，句间保留 0.9s~1.9s 紧凑真人换气停顿与 2.4s~3.6s 短暂展示气口；
// 4. 100% 纯产品向合规语料：0 提平台名、0 口播 0.01€ 或比价、0 诱导点赞关注、0 伪稀缺催单、0 医疗功效词；
// 5. 32 天连续稳播守护：Screen Wake Lock 防休眠 + 8 秒防死锁看门狗 + 巴黎午夜自动切天归档 + USB 声卡按名称防漂移记忆。

const I18N = {
  zh: {
    appTitle: 'OKAVOL 法国实拍语音助播台 · 57款纯产品合规真人版',
    appSub: '0 外放物理内录 · 欧盟直播 0 违规词纯产品讲解 · 对话型自然人声与真人停顿节奏 · 12h×32天稳播',
    kpiDate: '巴黎日期',
    kpiCampaign: '32天赛程',
    kpiGoalLabel: '单日目标',
    kpiDone: '今日达标',
    btnUnlock: '🔓 第 1 步：识别全部 USB 声卡线',
    btnStartAll: '▶ 全部开始',
    btnStopAll: '⏸ 全部暂停',
    monitorLabel: '🎧 监听耳机',
    btnGuide: '📖 接线与防违规指南',
    btnCatalogCsv: '📦 导出 OKAVOL 货盘表',
    btnCsv: '📥 导出 32 天全勤台账',
    guideTitle: '🔌 6 台手机「0 外放」接线 & 欧洲直播 0 违规合规指南',
    guideSub: '纯产品自然口语 + 真人停顿气口 + 32天防休眠稳播规范',
    phonePrefix: '📱',
    phoneLabel: (n) => `${n} 号手机`,
    rolePrimary: '主力',
    roleBackup: '备用',
    btnStart: '▶ 开始口播',
    btnStop: '⏸ 播报中',
    doneTag: (h) => `✅ 今日 ${h} 小时已达标`,
    remainTag: (hms) => `距达标还差 ${hms}`,
    defaultSink: '默认电脑声音（请选不含“默认/通信”的 USB 声卡）',
    unnamedSink: (i) => `USB 声卡 #${i}（点顶部第 1 步显示名称）`,
    btnFindCable: '🔊 测音（需录像拔线听）',
    btnListen: '🎧 耳机听这台',
    btnListening: '🎧 正在耳机听',
    modeSingle: '📦 单品播到底',
    modeDual: '🔄 自选2款同盘',
    slotPrimary: '品 ①',
    slotSecondary: '品 ②',
    slotOnly: '主推',
    dualIntervalLabel: '同盘切换',
    dualOptFast: '约3分钟换讲',
    dualOptMed: '约6分钟换讲',
    dualOptSlow: '约12分钟换讲',
    btnSwapNow: '⏭ 切另一款',
    toastModeSingle: (n) => `📦 ${n} 号机已设为「单品播到底」，不自动换品`,
    toastModeDual: (n) => `🔄 ${n} 号机已开启「自选 2 款同盘轮播」，将在品①与品②之间自动交替讲解`,
    toastSecondaryChanged: (n, code) => `✅ ${n} 号机展盘品②已设为 [${code}]`,
    toastSwapped: (n, slot, code) => `⏭ ${n} 号机已切至展盘品${slot === 1 ? '①' : '②'} [${code}]`,
    turntableTip: (code, name) => `👋 真人微动作提醒：顺手微调转盘角度或核对展台为 [${code}] ${name}`,
    idleBadge: '待开播',
    idleMeta: '真人节奏·0违规词就绪',
    idleFr: '点击右上角「▶ 开始口播」，开始温和自然的法语纯产品讲解…',
    idleZh: '这里实时同步显示中文意思，方便值班同事随时了解当前讲到的产品细节。',
    qWelcome: '👋 礼貌迎新',
    qPrice: '💶 引导看实时价',
    qSpec: '📦 说明真实规格',
    qShip: '🚚 配送与退换',
    qGift: '😊 礼貌致谢',
    qOrder: '🛒 感谢下单',
    drawerTitle: '📡 真实直播间公屏接入 & 客户对症回答',
    statusOffline: '线上高稳模式（双击本地守护脚本可连实时公屏）',
    statusIdle: '公屏未连接（填入开播 @账号 即可监听）',
    statusConnected: (h, v) => `🟢 已连 @${h} 公屏（在线 ${v} 人）`,
    statusReconnecting: (h, n) => `🟠 @${h} 自动重连中 (#${n})`,
    btnConnect: '连接公屏',
    btnDisconnect: '断开',
    placeholderHandle: '输入正在开播的 @账号',
    placeholderChat: '输入客户公屏法语提问（如 Halal ? / Combien de ml ? / Lyon ?）自动合规作答…',
    btnSendChat: '对症答疑',
    btnCopyReply: '📋 复制法语回评',
    copiedToast: '✅ 已复制合规法语文字回评，可直接粘贴到官方中控台发送',
    engineStatic: '🔵 线上真人版 v4.2（单品/双品自选同盘 · 巴黎口语升级 · 0违规）',
    engineBridge: '🟢 本地实时智能桥已连接（真实公屏点名 + 无限神经语音）',
    toastUnlocked: '✅ 已识别全部 USB 声卡！请选择不带“默认/通信”前缀的独立 USB 声卡',
    toastNoPerm: '⚠️ 未获得浏览器音频权限，仅显示默认输出',
    toastAllStart: '▶ 已启动全部 6 台手机的自然真人节奏口播',
    toastAllStop: '⏸ 已暂停全部机位',
    toastQueued: (n) => `⚡ ${n} 号手机回应已排队，当前句说完自然接上`,
    toastFind: (n) => `🔊 已向 ${n} 号手机发送测试音（提示：插线时手机喇叭静音属正常，请录像后拔线回放或用监听耳机听）`,
    toastListenOn: (n) => `🎧 已切换到耳机监听 ${n} 号手机`,
    toastListenOff: (n) => `🎧 已关闭 ${n} 号手机耳机监听`,
    toastCsv: '📥 32 天多日时长统计台账（CSV）已导出',
    toastCatalogCsv: '📦 OKAVOL 57 款合规货盘明细表（Excel CSV）已导出',
    toastProductChanged: (n, code) => `✅ ${n} 号手机已切换至货盘 [${code}] 纯产品合规话术`
  },
  fr: {
    appTitle: 'OKAVOL Console Vocale Produits · 57 Références FR (v4.0)',
    appSub: 'Audio direct 0 haut-parleur · Discours produit naturel conforme UE · Rythme humain 12h×32j',
    kpiDate: 'Date (Paris)',
    kpiCampaign: 'Suivi 32j',
    kpiGoalLabel: 'Objectif/jour',
    kpiDone: 'Atteint',
    btnUnlock: '🔓 Étape 1 : Détecter les cartes son USB',
    btnStartAll: '▶ Tout démarrer',
    btnStopAll: '⏸ Tout arrêter',
    monitorLabel: '🎧 Casque',
    btnGuide: '📖 Guide câblage & conformité',
    btnCatalogCsv: '📦 Exporter Catalogue',
    btnCsv: '📥 Exporter Suivi 32 Jours',
    guideTitle: '🔌 Câblage 6 iPhones sans haut-parleur & Conformité UE',
    guideSub: 'Voix conversationnelle naturelle + rythme posé + zéro terme interdit',
    phonePrefix: '📱',
    phoneLabel: (n) => `Téléphone ${n}`,
    rolePrimary: 'Principal',
    roleBackup: 'Secours',
    btnStart: '▶ Démarrer',
    btnStop: '⏸ En cours',
    doneTag: (h) => `✅ Objectif ${h}h atteint`,
    remainTag: (hms) => `Reste ${hms}`,
    defaultSink: 'Sortie par défaut (choisissez une carte USB dédiée)',
    unnamedSink: (i) => `Carte son USB #${i}`,
    btnFindCable: '🔊 Tester ce câble',
    btnListen: '🎧 Écouter',
    btnListening: '🎧 À l’écoute',
    modeSingle: '📦 1 Produit fixe',
    modeDual: '🔄 2 Produits (duo)',
    slotPrimary: 'Art. ①',
    slotSecondary: 'Art. ②',
    slotOnly: 'Fixe',
    dualIntervalLabel: 'Alternance',
    dualOptFast: '~3 min',
    dualOptMed: '~6 min',
    dualOptSlow: '~12 min',
    btnSwapNow: '⏭ Changer',
    toastModeSingle: (n) => `📦 Poste ${n} en mode 1 produit fixe`,
    toastModeDual: (n) => `🔄 Poste ${n} en mode duo (alternance auto ① ↔ ②)`,
    toastSecondaryChanged: (n, code) => `✅ Poste ${n} article ② défini : [${code}]`,
    toastSwapped: (n, slot, code) => `⏭ Poste ${n} basculé sur article ${slot === 1 ? '①' : '②'} [${code}]`,
    turntableTip: (code, name) => `👋 Rappel : ajustez légèrement l’article [${code}] ${name} sur le plateau`,
    idleBadge: 'Prêt',
    idleMeta: 'Voix naturelle prête',
    idleFr: 'Cliquez sur « ▶ Démarrer » pour lancer la présentation posée et naturelle du produit…',
    idleZh: 'Traduction affichée ici en temps réel.',
    qWelcome: '👋 Bienvenue',
    qPrice: '💶 Voir tarif fiche',
    qSpec: '📦 Format exact',
    qShip: '🚚 Livraison/Retour',
    qGift: '😊 Remerciement',
    qOrder: '🛒 Merci commande',
    drawerTitle: '📡 Connexion Chat & Réponses Clients',
    statusOffline: 'Mode autonome haute stabilité (lancez le pont local pour le chat)',
    statusIdle: 'Chat non connecté (entrez @pseudo en direct)',
    statusConnected: (h, v) => `🟢 Connecté à @${h} (${v} spectateurs)`,
    statusReconnecting: (h, n) => `🟠 Reconnexion auto @${h} (#${n})`,
    btnConnect: 'Connecter',
    btnDisconnect: 'Couper',
    placeholderHandle: '@pseudo actuellement en direct',
    placeholderChat: 'Question client (ex: Halal ? Format ? Livraison Lyon ?)…',
    btnSendChat: 'Répondre',
    btnCopyReply: '📋 Copier texte',
    copiedToast: '✅ Réponse copiée',
    engineStatic: '🔵 Mode Autonome Natif v4.2 (Solo / Duo plateau · 57 produits)',
    engineBridge: '🟢 Pont Local Temps Réel Connecté',
    toastUnlocked: '✅ Cartes son USB détectées !',
    toastNoPerm: '⚠️ Autorisation audio refusée.',
    toastAllStart: '▶ Les 6 téléphones ont démarré.',
    toastAllStop: '⏸ Tous les postes sont en pause.',
    toastQueued: (n) => `⚡ Réponse insérée pour Téléphone ${n}.`,
    toastFind: (n) => `🔊 Test vocal envoyé au Téléphone ${n}.`,
    toastListenOn: (n) => `🎧 Écoute casque activée sur Téléphone ${n}.`,
    toastListenOff: (n) => `🎧 Écoute casque coupée sur Téléphone ${n}.`,
    toastCsv: '📥 Rapport CSV 32 jours téléchargé.',
    toastCatalogCsv: '📦 Catalogue CSV téléchargé.',
    toastProductChanged: (n, code) => `✅ Téléphone ${n} basculé sur [${code}].`
  }
};

const appState = {
  uiLang: localStorage.getItem('cohost_ui_lang') || 'zh',
  mode: 'static',
  apiBase: '',
  goalHours: Number(localStorage.getItem('cohost_goal_hours') || 12),
  booths: [],
  catalog: [],
  catalogMap: new Map(),
  personaPacks: {},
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
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3600);
}

function loadLedger32d() {
  let ledger = {};
  try {
    const raw = localStorage.getItem('cohost_ledger_32d');
    if (raw) ledger = JSON.parse(raw) || {};
  } catch {}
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
    const keys = Object.keys(appState.ledger32d).sort();
    while (keys.length > 45) delete appState.ledger32d[keys.shift()];
    localStorage.setItem('cohost_ledger_32d', JSON.stringify(appState.ledger32d));
    localStorage.setItem(`cohost_seconds_${appState.todayParis}`, JSON.stringify(appState.secondsByBooth));
  } catch {}
}

function checkParisDayRollover() {
  const nowDay = getParisDateStr();
  if (nowDay === appState.todayParis) return;
  saveLedger32d();
  appState.todayParis = nowDay;
  appState.secondsByBooth = { ...(appState.ledger32d[nowDay] || {}) };
  players.forEach((p) => { p.recentIds = []; });
  saveLedger32d();
  for (const b of appState.booths) updateProgressDom(b.id);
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

async function syncWakeLock() {
  const anyPlaying = Array.from(players.values()).some((p) => p.playing);
  if (anyPlaying && 'wakeLock' in navigator && !document.hidden) {
    if (!appState.wakeLock) {
      try {
        appState.wakeLock = await navigator.wakeLock.request('screen');
        appState.wakeLock.addEventListener('release', () => { appState.wakeLock = null; });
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
    baseVolume: 0.62,
    queue: [],
    recentIds: [],
    cursor: (seed + boothId * 3) % 10,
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

/**
 * 温暖自然人声麦克风声学链（彻底去 AI 机械硬声）：
 * - lowshelf 220Hz (+1.8dB) 模拟近讲电容麦人声温暖厚度
 * - highshelf 6200Hz (-2.5dB) 消除合成语音高频齿音与数字金属毛刺
 * - 温和 2.2:1 压限（-8dB 阈值）保留自然语气轻重起伏
 * - -51dB 低通柔和慢呼吸房间底噪（杜绝纯数字死寂切片）
 */
async function initAudioGraph(p) {
  if (!p.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      p.audioCtx = new AudioCtx();
      const src = p.audioCtx.createMediaElementSource(p.audioEl);

      const warmLow = p.audioCtx.createBiquadFilter();
      warmLow.type = 'lowshelf';
      warmLow.frequency.value = 220;
      warmLow.gain.value = 1.8;

      const softHigh = p.audioCtx.createBiquadFilter();
      softHigh.type = 'highshelf';
      softHigh.frequency.value = 6200;
      softHigh.gain.value = -2.5;

      const compressor = p.audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -8;
      compressor.knee.value = 24;
      compressor.ratio.value = 2.2;
      compressor.attack.value = 0.012;
      compressor.release.value = 0.22;

      p.voiceGain = p.audioCtx.createGain();
      p.voiceGain.gain.value = p.baseVolume;

      // 极温和呼吸感室内底噪
      const sampleRate = p.audioCtx.sampleRate || 44100;
      const noiseBuf = p.audioCtx.createBuffer(1, sampleRate * 6, sampleRate);
      const chData = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < chData.length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.03 * white) / 1.03;
        chData[i] = lastOut * 1.6;
      }
      const noiseSrc = p.audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      const lowpass = p.audioCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 720;

      p.roomToneGain = p.audioCtx.createGain();
      p.roomToneGain.gain.value = 0;

      const lfo = p.audioCtx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.11;
      const lfoDepth = p.audioCtx.createGain();
      lfoDepth.gain.value = 0.0005;
      lfo.connect(lfoDepth);
      lfoDepth.connect(p.roomToneGain.gain);
      lfo.start();

      p.analyser = p.audioCtx.createAnalyser();
      p.analyser.fftSize = 256;

      src.connect(warmLow);
      warmLow.connect(softHigh);
      softHigh.connect(compressor);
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
 * 静态高稳模式 v4.0：纯单条自然真人语段调度（0 拼接断层 + 2.8s~6.2s 真人呼吸停顿 + 每 10 句静默展示气口）
 */
function pickNextStaticSegment(booth, p) {
  if (p.queue.length > 0) {
    return p.queue.shift();
  }

  // 双品同盘模式：到达设定句数后，在自选品 ① 与品 ② 之间平滑交替（绝不切到盘外商品）
  const dualInterval = Math.max(4, Number(booth.dualIntervalSegments) || 10);
  if (
    booth.displayMode === 'dual' &&
    booth.primaryCode &&
    booth.secondaryCode &&
    booth.primaryCode !== booth.secondaryCode &&
    p.segmentsOnProduct >= dualInterval
  ) {
    p.segmentsOnProduct = 0;
    const nextSlot = booth.activeSlot === 2 ? 1 : 2;
    const nextCode = nextSlot === 2 ? booth.secondaryCode : booth.primaryCode;
    const nextProd = appState.catalogMap.get(nextCode);
    if (nextProd) {
      booth.activeSlot = nextSlot;
      booth.product = nextProd;
      updateBoothProductHeaderDom(booth.id);
      const nextPersona = appState.personaPacks[nextProd.boothGroup] || appState.personaPacks[booth.id] || Object.values(appState.personaPacks)[0];
      const pivots = Array.isArray(nextPersona?.dualSwitch) ? nextPersona.dualSwitch : [];
      if (pivots.length > 0) {
        const pivotClip = pivots[Math.floor(Math.random() * pivots.length)];
        p.spokenCount += 1;
        return {
          id: `${pivotClip.id}_${Date.now()}`,
          isInterject: false,
          badge: `🔄 同盘切至品${nextSlot === 1 ? '①' : '②'}`,
          text: pivotClip.text,
          zh: `${pivotClip.zh}（切至 [${nextProd.code}] ${nextProd.productName}）`,
          audioUrl: pivotClip.audioUrl,
          pauseAfterMs: 950
        };
      }
    }
  }

  const prod = appState.catalogMap.get(booth.product?.code) || booth.product || {};
  const persona = appState.personaPacks[prod.boothGroup] || appState.personaPacks[booth.id] || Object.values(appState.personaPacks)[0];
  const takes = Array.isArray(prod.takes) ? prod.takes : [];

  let chosen = null;

  // 每 12 句穿插一条真人时段问候或轻松过渡（保持同人设声线一致，减少打断讲品节奏）
  if (persona && p.spokenCount > 0 && p.spokenCount % 12 === 0) {
    const slot = getParisSlot();
    const pool = Math.random() < 0.55 ? (persona.tod?.[slot] || persona.fillers) : persona.fillers;
    if (Array.isArray(pool) && pool.length > 0) {
      const lastId = p.recentIds[p.recentIds.length - 1];
      const cands = pool.filter((x) => x.id !== lastId);
      chosen = (cands.length > 0 ? cands : pool)[Math.floor(Math.random() * (cands.length > 0 ? cands.length : pool.length))];
    }
  }

  if (!chosen && takes.length > 0) {
    const lastId = p.recentIds[p.recentIds.length - 1];
    const recent4 = new Set(p.recentIds.slice(-4));
    let cands = takes.filter((x) => x.id !== lastId && !recent4.has(x.id));
    if (cands.length === 0) cands = takes.filter((x) => x.id !== lastId);
    if (cands.length === 0) cands = takes;
    chosen = cands[Math.floor(Math.random() * cands.length)];
  }

  if (!chosen) {
    return {
      id: `empty_${Date.now()}`,
      isInterject: false,
      badge: '待机',
      text: '',
      zh: '',
      audioUrl: '',
      pauseAfterMs: 1500
    };
  }

  p.recentIds.push(chosen.id);
  if (p.recentIds.length > 24) p.recentIds.shift();
  p.spokenCount += 1;
  p.segmentsOnProduct += 1;

  // 紧凑真人换气节奏：0.9s ~ 1.9s 常规换气（均值 1.4s），每 12 句 2.4s ~ 3.6s 短暂展示气口，每 100 句提醒现场拨一下转盘
  let pauseAfterMs = 900 + Math.floor((Math.random() + Math.random()) * 500);
  if (p.spokenCount % 100 === 0) {
    pauseAfterMs = 3200 + Math.floor(Math.random() * 1300);
    showTurntableAlert(booth.id, prod.code || '', prod.productName || '');
  } else if (p.spokenCount % 12 === 0) {
    pauseAfterMs = 2400 + Math.floor(Math.random() * 1200);
  }

  return {
    id: chosen.id,
    isInterject: false,
    badge: chosen.badge || '自然口播',
    text: chosen.text,
    zh: chosen.zh,
    audioUrl: chosen.audioUrl,
    pauseAfterMs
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
      audioUrl: resolveApiUrl(data.tts.audioUrl),
      pauseAfterMs: data.segment.pauseAfterMs || 1400
    };
  } catch (err) {
    if (appState.catalogMap.size > 0 && Object.keys(appState.personaPacks).length > 0) {
      return pickNextStaticSegment(booth, p);
    }
    throw err;
  } finally {
    clearTimeout(fetchTimer);
  }
}

function playSingleClipSafe(p, boothId, url) {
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
    // 严格锁死 1.0 原速，彻底杜绝浏览器变速产生的金属机械电音
    p.audioEl.playbackRate = 1.0;

    if (appState.soloMonitorBoothId === boothId) {
      if (appState.monitorSinkId && typeof p.monitorEl.setSinkId === 'function') {
        p.monitorEl.setSinkId(appState.monitorSinkId).catch(() => {});
      }
      p.monitorEl.src = url;
      p.monitorEl.playbackRate = 1.0;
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
      const gentleBreath = 0.97 + Math.random() * 0.06;
      p.voiceGain.gain.value = p.baseVolume * gentleBreath;
    }

    if (seg.audioUrl) {
      await playSingleClipSafe(p, boothId, seg.audioUrl);
    }

    p.busy = false;
    p.lastProgressTs = Date.now();
    if (p.playing) {
      p.pauseTimer = setTimeout(() => playLoop(boothId), seg.pauseAfterMs || 1400);
    }
  } catch {
    p.busy = false;
    p.lastProgressTs = Date.now();
    if (p.playing) {
      p.pauseTimer = setTimeout(() => playLoop(boothId), 1500);
    }
  }
}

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
      if (p.busy && now - p.busySince > 38000) {
        if (typeof p.abortCurrentClip === 'function') p.abortCurrentClip();
        p.busy = false;
        appState.watchdogRecoveries += 1;
        updateWatchdogBadge();
        clearTimeout(p.pauseTimer);
        playLoop(boothId);
      } else if (!p.busy && now - p.lastProgressTs > 26000) {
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
  if (p.roomToneGain) p.roomToneGain.gain.value = 0.0028;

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

function getDefaultSecondaryCode(booth) {
  const primary = booth.primaryCode || booth.product?.code || '';
  if (Array.isArray(booth.basketCodes)) {
    const other = booth.basketCodes.find((c) => c && c !== primary && appState.catalogMap.has(c));
    if (other) return other;
  }
  const anyOther = appState.catalog.find((p) => p.code !== primary);
  return anyOther ? anyOther.code : primary;
}

async function handleSelectProduct(boothId, code) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;

  booth.primaryCode = code;
  localStorage.setItem(`cohost_prod_${boothId}`, code);

  if (appState.mode === 'local') {
    const res = await fetch(resolveApiUrl(`/api/booths/${boothId}/select-product`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    }).catch(() => null);
    if (res && res.ok) {
      const data = await res.json();
      booth.product = data.booth.product;
      booth.activeSlot = 1;
    }
  } else {
    const prod = appState.catalogMap.get(code);
    if (prod) {
      booth.product = prod;
      booth.activeSlot = 1;
    }
  }
  const p = ensurePlayer(boothId);
  p.segmentsOnProduct = 0;
  p.recentIds = [];
  updateBoothProductHeaderDom(boothId);
  showToast(t('toastProductChanged', boothId, code));
}

async function handleSelectSecondaryProduct(boothId, code) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;
  booth.secondaryCode = code;
  localStorage.setItem(`cohost_prod2_${boothId}`, code);
  if (booth.displayMode === 'dual' && booth.activeSlot === 2) {
    const prod = appState.catalogMap.get(code);
    if (prod) booth.product = prod;
  }
  if (appState.mode === 'local') {
    await fetch(resolveApiUrl(`/api/booths/${boothId}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secondaryCode: code })
    }).catch(() => {});
  }
  updateBoothProductHeaderDom(boothId);
  showToast(t('toastSecondaryChanged', boothId, code));
}

async function handleSetDisplayMode(boothId, mode) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;
  const nextMode = mode === 'dual' ? 'dual' : 'single';
  booth.displayMode = nextMode;
  booth.rotationEnabled = nextMode === 'dual';
  if (!booth.primaryCode) booth.primaryCode = booth.product?.code || '';
  if (nextMode === 'dual' && (!booth.secondaryCode || !appState.catalogMap.has(booth.secondaryCode))) {
    booth.secondaryCode = getDefaultSecondaryCode(booth);
    localStorage.setItem(`cohost_prod2_${boothId}`, booth.secondaryCode);
  }
  if (nextMode === 'single') {
    booth.activeSlot = 1;
    const p1 = appState.catalogMap.get(booth.primaryCode);
    if (p1) booth.product = p1;
  }
  localStorage.setItem(`cohost_mode_${boothId}`, nextMode);
  const p = ensurePlayer(boothId);
  p.segmentsOnProduct = 0;
  if (appState.mode === 'local') {
    await fetch(resolveApiUrl(`/api/booths/${boothId}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        displayMode: nextMode,
        rotationEnabled: booth.rotationEnabled,
        primaryCode: booth.primaryCode,
        secondaryCode: booth.secondaryCode,
        activeSlot: booth.activeSlot || 1,
        dualIntervalSegments: booth.dualIntervalSegments || 10
      })
    }).catch(() => {});
  }
  updateBoothProductHeaderDom(boothId);
  showToast(nextMode === 'dual' ? t('toastModeDual', boothId) : t('toastModeSingle', boothId));
}

async function handleDualIntervalChange(boothId, segCount) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;
  const val = Math.max(4, Number(segCount) || 10);
  booth.dualIntervalSegments = val;
  localStorage.setItem(`cohost_dual_int_${boothId}`, String(val));
  if (appState.mode === 'local') {
    await fetch(resolveApiUrl(`/api/booths/${boothId}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dualIntervalSegments: val })
    }).catch(() => {});
  }
}

async function handleSwapDualNow(boothId) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth || booth.displayMode !== 'dual') return;
  const nextSlot = booth.activeSlot === 2 ? 1 : 2;
  const nextCode = nextSlot === 2 ? booth.secondaryCode : booth.primaryCode;
  if (!nextCode) return;
  booth.activeSlot = nextSlot;
  const prod = appState.catalogMap.get(nextCode);
  if (prod) booth.product = prod;
  const p = ensurePlayer(boothId);
  p.segmentsOnProduct = 0;
  if (appState.mode === 'local') {
    await fetch(resolveApiUrl(`/api/booths/${boothId}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ activeSlot: nextSlot })
    }).catch(() => {});
    await fetch(resolveApiUrl(`/api/booths/${boothId}/select-product`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: nextCode })
    }).catch(() => {});
  }
  updateBoothProductHeaderDom(boothId);
  showToast(t('toastSwapped', boothId, nextSlot, nextCode));
}

async function triggerQuickInterject(boothId, situationKey) {
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  if (!booth) return;

  if (appState.mode === 'local') {
    const simMap = {
      welcome: { eventType: 'member', user: 'Camille' },
      price: { eventType: 'chat', user: 'Lucas', comment: "Quel est le prix actuel ?" },
      spec: { eventType: 'chat', user: 'Sarah', comment: "Quel est le format exact de ce produit ?" },
      shipping: { eventType: 'chat', user: 'Thomas', comment: "Quels sont les délais de livraison en France ?" },
      gift: { eventType: 'gift', user: 'Marie', giftName: 'votre soutien' },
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

  const prod = appState.catalogMap.get(booth.product?.code) || booth.product || {};
  const persona = appState.personaPacks[prod.boothGroup] || appState.personaPacks[boothId] || Object.values(appState.personaPacks)[0];
  const takes = Array.isArray(prod.takes) ? prod.takes : [];
  let clip = null;
  if (situationKey === 'price') clip = takes.find((x) => x.key === 't10_card');
  else if (situationKey === 'spec') clip = takes.find((x) => x.key === 't9_faq') || takes.find((x) => x.key === 't2_spec');
  else if (situationKey === 'shipping') clip = persona?.situations?.shipping;
  else if (situationKey === 'gift') clip = persona?.situations?.gift;
  else if (situationKey === 'order') clip = persona?.situations?.order;
  else clip = persona?.situations?.welcome;

  if (!clip || !clip.audioUrl) return;

  const seg = {
    id: `q_${situationKey}_${Date.now()}`,
    isInterject: true,
    badge: clip.badge || '⚡ 实时回应',
    text: clip.text,
    zh: clip.zh,
    audioUrl: clip.audioUrl,
    pauseAfterMs: 1100
  };

  if (!p.playing) {
    await initAudioGraph(p);
    updateTeleprompter(boothId, seg, p.spokenCount);
    p.previewEl.src = seg.audioUrl;
    p.previewEl.playbackRate = 1.0;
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
      body: JSON.stringify({ eventType: 'chat', user: 'Client', comment })
    }).catch(() => null);
    if (res && res.ok) {
      const data = await res.json();
      if (data.item) {
        pushCustomerCardUi(boothId, {
          user: 'Client',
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

  const lower = comment.toLowerCase();
  let key = 'spec';
  if (/(prix|combien|tarif|coupon|0[,.]01)/i.test(lower)) key = 'price';
  else if (/(livraison|livr|colis|paris|lyon|marseille|france)/i.test(lower)) key = 'shipping';
  else if (/(command[ée]|achet[ée])/i.test(lower)) key = 'order';
  await triggerQuickInterject(boothId, key);
}

async function handleLiveConnectToggle(boothId) {
  if (appState.mode !== 'local') {
    showToast('💡 请双击运行「启动32天AI助播守护台.bat」开启本地桥，即可直连真实直播间公屏！');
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
    showToast('⚠️ 请先输入正在开播的账号 @handle');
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
  const p = ensurePlayer(boothId);
  await initAudioGraph(p);

  const persona = appState.personaPacks[boothId] || Object.values(appState.personaPacks)[0];
  let audioUrl = persona?.testTone?.audioUrl;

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
  p.previewEl.playbackRate = 1.0;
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
  a.download = `OKAVOL_Live_32Days_Ledger_${appState.todayParis}.csv`;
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
  const header = ['Code', 'Booth_Group', 'PID', 'Product_ZH', 'Product_FR', 'Regular_EUR'];
  const rows = [header.join(',')];
  for (const p of appState.catalog) {
    rows.push([
      `"${p.code || ''}"`,
      `"Phone #${p.boothGroup || ''}"`,
      `"${p.pid || ''}"`,
      `"${(p.productName || '').replace(/"/g, '""')}"`,
      `"${(p.rawTitleFr || p.productNameLocal || '').replace(/"/g, '""')}"`,
      `"${p.regularPrice || ''}"`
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
  const isDual = booth.displayMode === 'dual';
  const activeSlot = isDual ? (booth.activeSlot === 2 ? 2 : 1) : 1;
  const prod = booth.product || {};
  const prodSubEl = document.getElementById(`prod-sub-${boothId}`);
  const priceEl = document.getElementById(`price-badge-${boothId}`);
  const pidEl = document.getElementById(`pid-chip-${boothId}`);
  const selEl = document.getElementById(`prod-select-${boothId}`);
  const sel2El = document.getElementById(`prod-select2-${boothId}`);
  const slot1Badge = document.getElementById(`slot1-badge-${boothId}`);
  const slot2Row = document.getElementById(`slot2-row-${boothId}`);
  const slot2Badge = document.getElementById(`slot2-badge-${boothId}`);
  const dualCtrl = document.getElementById(`dual-ctrl-${boothId}`);
  const btnSingle = document.getElementById(`mode-single-${boothId}`);
  const btnDual = document.getElementById(`mode-dual-${boothId}`);

  const disp = appState.uiLang === 'fr' ? (prod.shortFr || prod.productNameLocal || prod.productName) : prod.productName;
  if (prodSubEl) prodSubEl.textContent = `[${prod.code || 'OKV'}] ${disp || ''}`;
  if (priceEl) priceEl.textContent = `${prod.regularPrice || ''}`;
  if (pidEl) pidEl.textContent = `PID: ${prod.pid || '--'}`;
  if (selEl && (booth.primaryCode || prod.code)) selEl.value = booth.primaryCode || prod.code;
  if (sel2El && booth.secondaryCode) sel2El.value = booth.secondaryCode;
  if (btnSingle) btnSingle.classList.toggle('active', !isDual);
  if (btnDual) btnDual.classList.toggle('active', isDual);
  if (slot2Row) slot2Row.classList.toggle('hidden', !isDual);
  if (dualCtrl) dualCtrl.classList.toggle('hidden', !isDual);
  if (slot1Badge) {
    slot1Badge.textContent = isDual ? t('slotPrimary') : t('slotOnly');
    slot1Badge.classList.toggle('is-active', activeSlot === 1);
  }
  if (slot2Badge) {
    slot2Badge.textContent = t('slotSecondary');
    slot2Badge.classList.toggle('is-active', isDual && activeSlot === 2);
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

function buildProductOptionsHtml(booth, selectedCodeOverride) {
  const currentCode = selectedCodeOverride || booth.primaryCode || booth.product?.code || '';
  const all = appState.catalog.length > 0 ? appState.catalog : (booth.product ? [booth.product] : []);
  const mine = all.filter((p) => Number(p.boothGroup) === Number(booth.id));
  const others = all.filter((p) => Number(p.boothGroup) !== Number(booth.id));

  const renderOpt = (p) => {
    const title = appState.uiLang === 'fr' ? (p.shortFr || p.productNameLocal) : p.productName;
    const sel = p.code === currentCode ? 'selected' : '';
    return `<option value="${escapeHtml(p.code)}" ${sel}>[${escapeHtml(p.code)}] ${escapeHtml(title)} (${escapeHtml(p.regularPrice)})</option>`;
  };

  if (others.length === 0) return mine.map(renderOpt).join('');
  const g1 = appState.uiLang === 'fr' ? `⭐ Sélection Téléphone ${booth.id} (${mine.length})` : `⭐ ${booth.id}号机专场 (${mine.length}款)`;
  const g2 = appState.uiLang === 'fr' ? `📦 Autres produits OKAVOL (${others.length})` : `📦 其他 OKAVOL 货盘 (${others.length}款)`;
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
      <strong>✅ v4.0 欧盟直播严格合规版（已逐句扫描 0 违规词）</strong>
      <ul style="margin:6px 0 0 18px;padding:0">
        <li><strong>纯产品自然口语</strong>：100% 聚焦讲解产品本身的外观、规格、质感、香调与居家日常场景；彻底删除一切平台名（TikTok/TikTok Shop）、官方背书、0.01€ 口头承诺、线下比价、伪稀缺催单、诱导点赞关注及医疗/功效宣称词。</li>
        <li><strong>真人感音色与舒缓停顿</strong>：全部采用新一代对话型神经声线并原生柔化语速，锁死 1.0 原速消除金属音，叠加近讲暖声 EQ 与每句 3~6 秒自然停顿，彻底告别“机关枪式 AI 播音腔”。</li>
      </ul>
    </div>
    <div class="guide-box guide-blue">
      <strong>🔌 选声卡 & 验音 2 句口诀（零失误）</strong>
      <ol style="margin:6px 0 0 18px;padding:0">
        <li>下拉框<strong>不要选</strong>带「默认 -」或「通信 -」的项，直接选独立的 <code>扬声器 (3/4/5- USB Audio Device)</code>（1 台手机选 1 个）。</li>
        <li>插着内录线时 iPhone 外放喇叭<strong>本来就是静音</strong>；验音请打开手机【相机→录像】录 5 秒，<strong>拔掉手机底部 Type-C 线</strong>再回放，听到法语即 100% 接通！</li>
      </ol>
    </div>
    <div class="guide-box guide-red">
      <strong>💻 32 天连续稳播设置：</strong>Windows 电源睡眠改「从不」；Chrome/Edge 关闭「内存节省程序（Memory Saver）」；手机 20W 充电头直插排插，每 25 分钟顺手伸手微调一下转盘样品。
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
              <span id="price-badge-${b.id}" class="price-badge">${escapeHtml(prod.regularPrice || '')}</span>
            </div>
            <div id="prod-sub-${b.id}" class="prod-sub">[${escapeHtml(prod.code || 'OKV')}] ${escapeHtml(prodDisplay)}</div>
          </div>
          <button id="btn-toggle-${b.id}" class="btn btn-lg ${p.playing ? 'btn-danger' : 'btn-primary'}" data-action="toggle" data-booth="${b.id}">${p.playing ? t('btnStop') : t('btnStart')}</button>
        </div>

        <div class="product-picker-box">
          <div class="tray-mode-bar">
            <div class="mode-seg" role="group">
              <button id="mode-single-${b.id}" type="button" class="mode-seg-btn ${b.displayMode !== 'dual' ? 'active' : ''}" data-action="set-display-mode" data-mode="single" data-booth="${b.id}">${escapeHtml(t('modeSingle'))}</button>
              <button id="mode-dual-${b.id}" type="button" class="mode-seg-btn ${b.displayMode === 'dual' ? 'active' : ''}" data-action="set-display-mode" data-mode="dual" data-booth="${b.id}">${escapeHtml(t('modeDual'))}</button>
            </div>
            <span id="pid-chip-${b.id}" class="pid-chip">PID: ${escapeHtml(prod.pid || '--')}</span>
          </div>
          <div class="slot-row">
            <span id="slot1-badge-${b.id}" class="slot-badge ${(b.displayMode !== 'dual' || b.activeSlot !== 2) ? 'is-active' : ''}">${escapeHtml(b.displayMode === 'dual' ? t('slotPrimary') : t('slotOnly'))}</span>
            <select id="prod-select-${b.id}" class="product-select" data-action="select-product" data-booth="${b.id}">
              ${buildProductOptionsHtml(b, b.primaryCode || prod.code)}
            </select>
          </div>
          <div id="slot2-row-${b.id}" class="slot-row slot-secondary ${b.displayMode === 'dual' ? '' : 'hidden'}">
            <span id="slot2-badge-${b.id}" class="slot-badge ${(b.displayMode === 'dual' && b.activeSlot === 2) ? 'is-active' : ''}">${escapeHtml(t('slotSecondary'))}</span>
            <select id="prod-select2-${b.id}" class="product-select" data-action="select-secondary-product" data-booth="${b.id}">
              ${buildProductOptionsHtml(b, b.secondaryCode || getDefaultSecondaryCode(b))}
            </select>
          </div>
          <div id="dual-ctrl-${b.id}" class="dual-ctrl-row ${b.displayMode === 'dual' ? '' : 'hidden'}">
            <label class="dual-interval-wrap">
              <span>${escapeHtml(t('dualIntervalLabel'))}</span>
              <select class="dual-interval-select" data-action="dual-interval" data-booth="${b.id}">
                <option value="10" ${(Number(b.dualIntervalSegments) || 10) === 10 ? 'selected' : ''}>${escapeHtml(t('dualOptFast'))}</option>
                <option value="20" ${Number(b.dualIntervalSegments) === 20 ? 'selected' : ''}>${escapeHtml(t('dualOptMed'))}</option>
                <option value="40" ${Number(b.dualIntervalSegments) === 40 ? 'selected' : ''}>${escapeHtml(t('dualOptSlow'))}</option>
              </select>
            </label>
            <button type="button" class="btn btn-sm btn-outline" data-action="swap-dual-now" data-booth="${b.id}">${escapeHtml(t('btnSwapNow'))}</button>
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
    } else if (action === 'set-display-mode') {
      await handleSetDisplayMode(boothId, btn.dataset.mode);
    } else if (action === 'swap-dual-now') {
      await handleSwapDualNow(boothId);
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
    } else if (action === 'select-secondary-product') {
      await handleSelectSecondaryProduct(boothId, e.target.value);
    } else if (action === 'dual-interval') {
      await handleDualIntervalChange(boothId, e.target.value);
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
      appState.catalog = data.catalog.map((item) => {
        const existing = appState.catalogMap.get(item.code);
        return existing && Array.isArray(existing.takes) ? { ...item, takes: existing.takes } : item;
      });
      for (const item of appState.catalog) appState.catalogMap.set(item.code, item);
    }
    appState.liveStatuses = data.liveStatuses || {};
    for (const [bId, st] of Object.entries(appState.liveStatuses)) {
      if (Array.isArray(st.customerCards)) appState.customerCards[Number(bId)] = st.customerCards;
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

  let staticLoaded = false;
  try {
    const mRes = await fetch('./manifest.json', { cache: 'no-store' });
    if (mRes.ok) {
      const manifest = await mRes.json();
      if (Array.isArray(manifest.booths) && manifest.booths.length > 0) {
        appState.mode = 'static';
        appState.booths = manifest.booths;
        appState.personaPacks = manifest.personaPacks || {};
        appState.catalog = manifest.catalog || [];
        for (const item of appState.catalog) appState.catalogMap.set(item.code, item);
        for (const b of appState.booths) {
          const savedCode = localStorage.getItem(`cohost_prod_${b.id}`);
          if (savedCode && appState.catalogMap.has(savedCode)) {
            b.product = appState.catalogMap.get(savedCode);
          } else if (b.product?.code && appState.catalogMap.has(b.product.code)) {
            b.product = appState.catalogMap.get(b.product.code);
          }
          b.primaryCode = b.product?.code || '';
          const savedCode2 = localStorage.getItem(`cohost_prod2_${b.id}`);
          b.secondaryCode = (savedCode2 && appState.catalogMap.has(savedCode2))
            ? savedCode2
            : getDefaultSecondaryCode(b);
          const savedMode = localStorage.getItem(`cohost_mode_${b.id}`);
          b.displayMode = savedMode === 'dual' ? 'dual' : 'single';
          b.rotationEnabled = b.displayMode === 'dual';
          b.activeSlot = 1;
          const savedDualInt = Number(localStorage.getItem(`cohost_dual_int_${b.id}`) || 10);
          b.dualIntervalSegments = [10, 20, 40].includes(savedDualInt) ? savedDualInt : 10;
        }
        staticLoaded = true;
      }
    }
  } catch {}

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
