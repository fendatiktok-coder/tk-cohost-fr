// OKAVOL 法国实拍讲解助播台 v5.0（纯线上高稳版 · 清透降噪人声链 · 零版权自动闪避 BGM · 浏览器离线缓存 · 全橱窗低价导流）
// 本版核心架构升级：
// 1. 纯线上零双轨：GitHub Pages 彻底取消本地 127.0.0.1:3880 自动劫持，不停播一键热更新话术（同步 manifest.json）；
// 2. 彻底移除人工低频底噪，升级清透广播级人声 EQ（110Hz 高通去闷 + 2.6kHz 人声明亮 + 温和压限）+ 单机独立音量滑块（30%~150%）；
// 3. 内置 100% 原创零版权 Web Audio 柔音氛围 BGM（巴黎暖音 / 午后轻律动），主播开口自动闪避降低音量、气口微升填补空场防 iPhone AGC 抽噪；
// 4. 浏览器 Cache API 自动预缓存当前在讲商品全套音频，防短暂 Wi-Fi 抖动跳过或静音；
// 5. 全橱窗 40+ 低价日用品零违规导流话术自动穿插 + 一键触发 + 每台手机合规法语开播标题与置顶评论一键复制。

const I18N = {
  zh: {
    appTitle: 'OKAVOL 法国实拍语音助播台 · 纯线上合规真人版 v5.0',
    appSub: '纯线上零配置 · 浏览器缓存防断网 · 清透降噪人声链 + 零版权柔音 BGM · 40+ 橱窗低价导流合规话术',
    kpiDate: '巴黎日期',
    kpiCampaign: '32天赛程',
    kpiGoalLabel: '单日目标',
    kpiDone: '今日达标',
    btnUnlock: '🔓 第 1 步：识别全部 USB 声卡线',
    btnStartAll: '▶ 全部开始',
    btnStopAll: '⏸ 全部暂停',
    btnSyncManifest: '🔄 同步最新话术',
    bgmLabel: '🎵 轻音乐',
    bgmOff: '已关（纯净人声）',
    bgmLounge: '巴黎暖音（推荐）',
    bgmBreeze: '午后轻律动',
    monitorLabel: '🎧 监听耳机',
    btnGuide: '📖 接线与防违规指南',
    btnCatalogCsv: '📦 货盘表',
    btnCsv: '📥 32天台账',
    guideTitle: '🔌 6 台手机纯线上开播 & 防底噪 / 防模糊 / 0 违规规范',
    guideSub: '纯线上热更新 + 浏览器缓存兜底 + 清透人声 EQ + 全橱窗低价导流',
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
    volLabel: '🔊 音量',
    unavailWarn: '⚠️ 该品接口未入窗，请确认手机小黄车已手动上架，否则建议换其他在窗品',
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
    idleMeta: '纯线上 v5.0 · 0违规就绪',
    idleFr: '点击右上角「▶ 开始口播」，开始清透自然的法语纯产品讲解与全橱窗低价导流…',
    idleZh: '这里实时同步显示中文意思，方便值班同事随时了解当前讲到的产品细节。',
    qWelcome: '👋 礼貌迎新',
    qShowcase: '🛍️ 导流全橱窗',
    qPrice: '💶 引导看实时价',
    qSpec: '📦 说明真实规格',
    qShip: '🚚 配送与退换',
    qGift: '😊 礼貌致谢',
    qOrder: '🛒 感谢下单',
    drawerTitle: '📡 真实直播间公屏接入 & 客户对症回答',
    drawerTitleOnline: '🎬 直播间屏幕包装工具箱（标题 / 屏幕文字贴纸 / 置顶评论）',
    packTitleLabel: '📝 合规法语开播标题（开播前粘贴）',
    packStickerLabel: '🏷️ 手机直播屏幕文字贴纸（用直播间自带【贴纸/文字】放画面上方，无需纸质立牌）',
    packPinLabel: '📌 合规法语置顶评论（全橱窗 40+ 低价导流）',
    btnCopyTitle: '📋 复制标题',
    btnCopySticker: '🏷️ 复制贴纸字',
    btnCopyPin: '📌 复制置顶评论',
    toastCopiedTitle: '✅ 已复制合规法语开播标题，直接贴到手机开播页！',
    toastCopiedSticker: '✅ 已复制直播画面文字贴纸，在手机开播界面点【贴纸→文字】粘贴即可！',
    toastCopiedPin: '✅ 已复制合规法语置顶评论，发到公屏后长按置顶！',
    statusOffline: '纯线上模式（标题与评论一键复制）',
    statusIdle: '公屏未连接（填入开播 @账号 即可监听）',
    statusConnected: (h, v) => `🟢 已连 @${h} 公屏（在线 ${v} 人）`,
    statusReconnecting: (h, n) => `🟠 @${h} 自动重连中 (#${n})`,
    btnConnect: '连接公屏',
    btnDisconnect: '断开',
    placeholderHandle: '输入正在开播的 @账号',
    placeholderChat: '输入客户法语提问（如 Prix ? / Livraison ? / Autres produits ?）触发对应答疑…',
    btnSendChat: '触发答疑',
    btnCopyReply: '📋 复制法语回评',
    copiedToast: '✅ 已复制合规法语文字回评，可直接粘贴到直播间发送',
    engineStatic: '🔵 纯线上高稳版 v5.0（清透降噪 · 缓存兜底 · 0违规）',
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
    toastProductChanged: (n, code) => `✅ ${n} 号手机已切换至货盘 [${code}] 纯产品合规话术`,
    toastSyncing: '🔄 正在热更新线上最新话术库（不停播、不掉声卡）…',
    toastSynced: (ver) => `✅ 最新线上话术已热更新完成（${ver}），下一句即刻生效！`,
    toastSyncFail: '⚠️ 同步最新话术失败，当前继续使用已缓存话术稳播',
    versionPrefix: '话术版本：'
  },
  fr: {
    appTitle: 'OKAVOL Console Vocale Produits · Édition En Ligne v5.0',
    appSub: '100% En ligne · Cache hors-ligne · Audio clair anti-bruit + BGM libre de droits · Vitrine +40 articles',
    kpiDate: 'Date (Paris)',
    kpiCampaign: 'Suivi 32j',
    kpiGoalLabel: 'Objectif/jour',
    kpiDone: 'Atteint',
    btnUnlock: '🔓 Étape 1 : Détecter les cartes son USB',
    btnStartAll: '▶ Tout démarrer',
    btnStopAll: '⏸ Tout arrêter',
    btnSyncManifest: '🔄 Sync scripts',
    bgmLabel: '🎵 Ambiance',
    bgmOff: 'Coupée (voix pure)',
    bgmLounge: 'Lounge Paris (doux)',
    bgmBreeze: 'Rythme léger',
    monitorLabel: '🎧 Casque',
    btnGuide: '📖 Guide câblage & conformité',
    btnCatalogCsv: '📦 Catalogue',
    btnCsv: '📥 Suivi 32j',
    guideTitle: '🔌 Mode 100% En Ligne · Audio clair, Vidéo nette & Conformité UE',
    guideSub: 'Mise à jour à chaud + cache navigateur + EQ voix claire + vitrine +40 articles',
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
    volLabel: '🔊 Vol.',
    unavailWarn: '⚠️ Non ajouté via API : vérifiez que l’article est bien présent dans le panier du téléphone',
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
    idleMeta: 'En ligne v5.0 · Prêt',
    idleFr: 'Cliquez sur « ▶ Démarrer » pour lancer la présentation posée et naturelle du produit…',
    idleZh: 'Traduction affichée ici en temps réel.',
    qWelcome: '👋 Bienvenue',
    qShowcase: '🛍️ Voir la vitrine',
    qPrice: '💶 Voir tarif fiche',
    qSpec: '📦 Format exact',
    qShip: '🚚 Livraison/Retour',
    qGift: '😊 Remerciement',
    qOrder: '🛒 Merci commande',
    drawerTitle: '📡 Connexion Chat & Réponses Clients',
    drawerTitleOnline: '🎬 Kit Habillage Live (Titre / Sticker écran / Com. épinglé)',
    packTitleLabel: '📝 Titre Live conforme (à copier avant lancement)',
    packStickerLabel: '🏷️ Sticker texte à l’écran (outil Texte du Live, zéro papier sur la table)',
    packPinLabel: '📌 Commentaire épinglé (+40 articles dans le panier)',
    btnCopyTitle: '📋 Copier titre',
    btnCopySticker: '🏷️ Copier sticker',
    btnCopyPin: '📌 Copier com.',
    toastCopiedTitle: '✅ Titre Live copié !',
    toastCopiedSticker: '✅ Texte sticker écran copié !',
    toastCopiedPin: '✅ Commentaire épinglé copié !',
    statusOffline: 'Mode en ligne prêt',
    statusIdle: 'Chat non connecté (entrez @pseudo en direct)',
    statusConnected: (h, v) => `🟢 Connecté à @${h} (${v} spectateurs)`,
    statusReconnecting: (h, n) => `🟠 Reconnexion auto @${h} (#${n})`,
    btnConnect: 'Connecter',
    btnDisconnect: 'Couper',
    placeholderHandle: '@pseudo actuellement en direct',
    placeholderChat: 'Question client (ex: Prix ? Format ? Livraison ? Autres produits ?)…',
    btnSendChat: 'Répondre',
    btnCopyReply: '📋 Copier texte',
    copiedToast: '✅ Réponse copiée',
    engineStatic: '🔵 Mode En Ligne Natif v5.0 (Cache + EQ clair + 0 infraction)',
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
    toastProductChanged: (n, code) => `✅ Téléphone ${n} basculé sur [${code}].`,
    toastSyncing: '🔄 Synchronisation des derniers scripts sans coupure…',
    toastSynced: (ver) => `✅ Scripts mis à jour à chaud (${ver}) !`,
    toastSyncFail: '⚠️ Synchronisation impossible, lecture continue via le cache local',
    versionPrefix: 'Scripts : '
  }
};

const appState = {
  uiLang: localStorage.getItem('cohost_ui_lang') || 'zh',
  mode: 'static',
  apiBase: '',
  buildId: '',
  generatedAt: '',
  goalHours: Number(localStorage.getItem('cohost_goal_hours') || 12),
  bgmStyle: localStorage.getItem('cohost_bgm_style') || 'off',
  bgmVolumePct: Math.min(28, Math.max(4, Number(localStorage.getItem('cohost_bgm_vol') || 12))),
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
  watchdogRecoveries: 0,
  cachedProductCodes: new Set(),
  cloudRelayUrl: 'https://publish.okavol.com/api/public/live-relay/poll',
  cloudChannel: 'fr_studio_6',
  cloudLastSeq: 0,
  cloudInitialized: false,
  cloudConfig: { showcaseEveryN: 6, autoWelcomeEnabled: true, autoWelcomeEveryN: 12 }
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

function formatManifestTimeShort(isoStr) {
  if (!isoStr) return '--';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '--';
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(d);
}

function getAudioCacheName() {
  return `okavol-audio-${appState.buildId || 'v5'}`;
}

async function pruneOldAudioCaches() {
  if (typeof caches === 'undefined') return;
  try {
    const keep = getAudioCacheName();
    const keys = await caches.keys();
    for (const k of keys) {
      if (k.startsWith('okavol-audio-') && k !== keep) {
        await caches.delete(k).catch(() => {});
      }
    }
  } catch {}
}

async function cacheUrlsBatch(urls) {
  if (typeof caches === 'undefined' || !Array.isArray(urls) || urls.length === 0) return;
  try {
    const cache = await caches.open(getAudioCacheName());
    const uniq = Array.from(new Set(urls.filter(Boolean)));
    for (const u of uniq) {
      try {
        const hit = await cache.match(u);
        if (!hit) {
          const res = await fetch(u, { cache: 'default' });
          if (res.ok) await cache.put(u, res.clone());
        }
      } catch {}
    }
  } catch {}
}

function precacheProductAndPersona(prod, boothId) {
  if (appState.mode !== 'static' || !prod) return;
  const key = `${prod.code || ''}_${boothId || 0}`;
  if (appState.cachedProductCodes.has(key)) return;
  appState.cachedProductCodes.add(key);

  const urls = [];
  if (Array.isArray(prod.takes)) {
    for (const tk of prod.takes) if (tk?.audioUrl) urls.push(tk.audioUrl);
  }
  const persona = appState.personaPacks[prod.boothGroup] || appState.personaPacks[boothId];
  if (persona) {
    for (const arr of Object.values(persona.tod || {})) {
      for (const it of arr || []) if (it?.audioUrl) urls.push(it.audioUrl);
    }
    for (const it of persona.dualSwitch || []) if (it?.audioUrl) urls.push(it.audioUrl);
    for (const it of persona.showcaseBrowse || []) if (it?.audioUrl) urls.push(it.audioUrl);
    for (const it of persona.fillers || []) if (it?.audioUrl) urls.push(it.audioUrl);
    for (const it of Object.values(persona.situations || {})) if (it?.audioUrl) urls.push(it.audioUrl);
    if (persona.testTone?.audioUrl) urls.push(persona.testTone.audioUrl);
  }
  cacheUrlsBatch(urls).catch(() => {});
}

async function resolveCachedAudioUrl(url) {
  if (!url || typeof caches === 'undefined' || !url.startsWith('./')) {
    return { playUrl: url, revoke: null };
  }
  try {
    const cache = await caches.open(getAudioCacheName());
    const hit = await cache.match(url);
    if (hit) {
      const blob = await hit.blob();
      if (blob && blob.size > 1000) {
        const objUrl = URL.createObjectURL(blob);
        return { playUrl: objUrl, revoke: () => URL.revokeObjectURL(objUrl) };
      }
    }
    // 后台补写缓存，不阻塞本次播放
    fetch(url).then((r) => { if (r.ok) cache.put(url, r.clone()).catch(() => {}); }).catch(() => {});
  } catch {}
  return { playUrl: url, revoke: null };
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

  const savedVol = Math.min(150, Math.max(30, Number(localStorage.getItem(`cohost_vol_${boothId}`) || 100)));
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
    bgmBus: null,
    bgmGain: null,
    bgmTimer: null,
    bgmStep: boothId % 4,
    isSpeaking: false,
    analyser: null,
    sinkId: localStorage.getItem(`cohost_sink_${boothId}`) || '',
    volumePct: savedVol,
    baseVolume: 0.65 * (savedVol / 100),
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

function getTargetBgmGain(p, ducked) {
  if (!p.playing || appState.bgmStyle === 'off') return 0;
  // 温和氛围电平（与语音保持约 18~24dB 落差，绝不喧宾夺主）
  const base = (appState.bgmVolumePct / 100) * 0.34 * Math.min(1.25, Math.max(0.5, (p.volumePct || 100) / 100));
  return ducked ? base * 0.32 : base;
}

function updateBgmDucking(p, isSpeaking) {
  p.isSpeaking = Boolean(isSpeaking);
  if (!p.audioCtx || !p.bgmGain) return;
  const now = p.audioCtx.currentTime;
  const target = getTargetBgmGain(p, p.isSpeaking);
  try {
    p.bgmGain.gain.cancelScheduledValues(now);
    p.bgmGain.gain.setTargetAtTime(target, now, p.isSpeaking ? 0.14 : 0.32);
  } catch {}
}

// 100% 原创零版权 Web Audio 巴黎柔音和弦（220Hz~1750Hz 带通，绝不与人声浑浊或触发版权风险）
const BGM_CHORDS_LOUNGE = [
  [261.63, 329.63, 392.00, 493.88], // Cmaj7
  [220.00, 261.63, 329.63, 392.00], // Am7
  [174.61, 220.00, 261.63, 329.63], // Fmaj7
  [196.00, 246.94, 293.66, 329.63]  // G6
];
const BGM_CHORDS_BREEZE = [
  [293.66, 349.23, 440.00, 523.25], // Dm7
  [196.00, 246.94, 349.23, 392.00], // G7
  [261.63, 329.63, 392.00, 493.88], // Cmaj7
  [220.00, 261.63, 329.63, 440.00]  // Am
];

function triggerBgmChord(p) {
  if (!p.playing || appState.bgmStyle === 'off' || !p.audioCtx || !p.bgmBus) return;
  if (p.audioCtx.state === 'suspended') return;
  const style = appState.bgmStyle;
  const chords = style === 'breeze' ? BGM_CHORDS_BREEZE : BGM_CHORDS_LOUNGE;
  const chord = chords[p.bgmStep % chords.length];
  p.bgmStep += 1;

  // 每台机位微调半音，6 路声音各有氛围层次
  const semiShift = [0, 2, -2, 3, -1, 5][(p.boothId - 1) % 6] || 0;
  const pitchMul = Math.pow(2, semiShift / 12);
  const now = p.audioCtx.currentTime;
  const dur = style === 'breeze' ? 2.8 : 3.9;

  chord.forEach((freq, idx) => {
    const osc = p.audioCtx.createOscillator();
    const env = p.audioCtx.createGain();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq * pitchMul, now);

    const delay = style === 'breeze' ? idx * 0.24 : idx * 0.06;
    const t0 = now + delay;
    const peak = idx === 0 ? 0.16 : 0.11;
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(peak, t0 + (style === 'breeze' ? 0.12 : 0.42));
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(env);
    env.connect(p.bgmBus);
    osc.start(t0);
    osc.stop(t0 + dur + 0.08);
  });
}

function startBgmLoop(p) {
  stopBgmLoop(p);
  if (!p.playing || appState.bgmStyle === 'off' || !p.audioCtx || !p.bgmBus) return;
  updateBgmDucking(p, p.isSpeaking);
  triggerBgmChord(p);
  const intervalMs = appState.bgmStyle === 'breeze' ? 2600 : 3600;
  p.bgmTimer = setInterval(() => triggerBgmChord(p), intervalMs);
}

function stopBgmLoop(p) {
  if (p.bgmTimer) {
    clearInterval(p.bgmTimer);
    p.bgmTimer = null;
  }
  if (p.audioCtx && p.bgmGain) {
    try {
      const now = p.audioCtx.currentTime;
      p.bgmGain.gain.cancelScheduledValues(now);
      p.bgmGain.gain.setTargetAtTime(0, now, 0.12);
    } catch {}
  }
}

function applyGlobalBgmSettings() {
  players.forEach((p) => {
    if (!p.playing) {
      stopBgmLoop(p);
      return;
    }
    if (appState.bgmStyle === 'off') {
      stopBgmLoop(p);
    } else {
      startBgmLoop(p);
    }
  });
}

/**
 * v5.0 清透广播级人声声学链（彻底去除人工底噪与低频闷糊）：
 * - highpass 110Hz：滤除低频轰鸣与模拟线缆电源哼声
 * - peaking 2600Hz (+2.0dB)：增强法语辅音咬字清晰度
 * - highshelf 7200Hz (-1.2dB)：轻柔抑制齿音毛刺
 * - 温和 2.5:1 压限（-12dB 阈值）：输出稳定响度，防止 iPhone 麦克风 AGC 来回抽吸放大底噪
 * - 独立 220Hz~1750Hz 带通柔音 BGM 总线（支持自动闪避）
 */
async function initAudioGraph(p) {
  if (!p.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      p.audioCtx = new AudioCtx();
      const src = p.audioCtx.createMediaElementSource(p.audioEl);

      const hp = p.audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 110;
      hp.Q.value = 0.707;

      const presence = p.audioCtx.createBiquadFilter();
      presence.type = 'peaking';
      presence.frequency.value = 2600;
      presence.Q.value = 1.0;
      presence.gain.value = 2.0;

      const softHigh = p.audioCtx.createBiquadFilter();
      softHigh.type = 'highshelf';
      softHigh.frequency.value = 7200;
      softHigh.gain.value = -1.2;

      const compressor = p.audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -12;
      compressor.knee.value = 18;
      compressor.ratio.value = 2.5;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      p.voiceGain = p.audioCtx.createGain();
      p.voiceGain.gain.value = p.baseVolume;

      // 独立零版权柔音 BGM 总线（220Hz~1750Hz，不碰低频浑浊区也不碰高频嘶声区）
      p.bgmBus = p.audioCtx.createGain();
      p.bgmBus.gain.value = 1.0;

      const bgmHp = p.audioCtx.createBiquadFilter();
      bgmHp.type = 'highpass';
      bgmHp.frequency.value = 220;

      const bgmLp = p.audioCtx.createBiquadFilter();
      bgmLp.type = 'lowpass';
      bgmLp.frequency.value = 1750;

      p.bgmGain = p.audioCtx.createGain();
      p.bgmGain.gain.value = 0;

      p.analyser = p.audioCtx.createAnalyser();
      p.analyser.fftSize = 256;

      src.connect(hp);
      hp.connect(presence);
      presence.connect(softHigh);
      softHigh.connect(compressor);
      compressor.connect(p.voiceGain);
      p.voiceGain.connect(p.analyser);

      p.bgmBus.connect(bgmHp);
      bgmHp.connect(bgmLp);
      bgmLp.connect(p.bgmGain);
      p.bgmGain.connect(p.analyser);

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

  // 按总部云端设定的自动周期营销节奏穿插：全橱窗 40+ 低价导流 + 自动周期迎新/时段问候（法国端无需手动设置）
  const scEvery = Number(appState.cloudConfig?.showcaseEveryN ?? 6);
  const awOn = appState.cloudConfig?.autoWelcomeEnabled !== false;
  const awEvery = Number(appState.cloudConfig?.autoWelcomeEveryN ?? 12);

  if (persona && p.spokenCount > 0 && awOn && awEvery > 0 && p.spokenCount % awEvery === 0) {
    const slot = getParisSlot();
    const welcomeClip = persona.situations?.welcome;
    const todPool = persona.tod?.[slot] || persona.fillers || [];
    const pool = welcomeClip ? [welcomeClip, ...todPool] : todPool;
    if (Array.isArray(pool) && pool.length > 0) {
      const lastId = p.recentIds[p.recentIds.length - 1];
      const cands = pool.filter((x) => x.id !== lastId);
      chosen = (cands.length > 0 ? cands : pool)[Math.floor(Math.random() * (cands.length > 0 ? cands.length : pool.length))];
    }
  } else if (persona && p.spokenCount > 0 && scEvery > 0 && p.spokenCount % scEvery === 0 && Array.isArray(persona.showcaseBrowse) && persona.showcaseBrowse.length > 0) {
    const pool = persona.showcaseBrowse;
    const lastId = p.recentIds[p.recentIds.length - 1];
    const cands = pool.filter((x) => x.id !== lastId);
    chosen = (cands.length > 0 ? cands : pool)[Math.floor(Math.random() * (cands.length > 0 ? cands.length : pool.length))];
  } else if (persona && p.spokenCount > 0 && p.spokenCount % 14 === 0 && Array.isArray(persona.fillers) && persona.fillers.length > 0) {
    const pool = persona.fillers;
    const lastId = p.recentIds[p.recentIds.length - 1];
    const cands = pool.filter((x) => x.id !== lastId);
    chosen = (cands.length > 0 ? cands : pool)[Math.floor(Math.random() * (cands.length > 0 ? cands.length : pool.length))];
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

async function playSingleClipSafe(p, boothId, url) {
  const { playUrl, revoke } = await resolveCachedAudioUrl(url);
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(guardTimer);
      p.abortCurrentClip = null;
      p.audioEl.onended = null;
      p.audioEl.onerror = null;
      updateBgmDucking(p, false);
      if (typeof revoke === 'function') {
        try { revoke(); } catch {}
      }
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

    updateBgmDucking(p, true);
    p.audioEl.onended = finish;
    p.audioEl.onerror = finish;
    p.audioEl.src = playUrl;
    // 严格锁死 1.0 原速，彻底杜绝浏览器变速产生的金属机械电音
    p.audioEl.playbackRate = 1.0;

    if (appState.soloMonitorBoothId === boothId) {
      if (appState.monitorSinkId && typeof p.monitorEl.setSinkId === 'function') {
        p.monitorEl.setSinkId(appState.monitorSinkId).catch(() => {});
      }
      p.monitorEl.src = playUrl;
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
  const booth = appState.booths.find((b) => b.id === boothId);
  const p = ensurePlayer(boothId);
  if (p.playing) return;
  p.playing = true;
  p.lastProgressTs = Date.now();
  await initAudioGraph(p);
  if (booth?.product) precacheProductAndPersona(booth.product, boothId);
  if (appState.bgmStyle !== 'off') startBgmLoop(p);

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
  stopBgmLoop(p);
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
  if (booth.product) precacheProductAndPersona(booth.product, boothId);
  updateBoothProductHeaderDom(boothId);
  showToast(t('toastProductChanged', boothId, code));
}

async function handleSelectSecondaryProduct(boothId, code) {
  const booth = appState.booths.find((b) => b.id === boothId);
  if (!booth) return;
  booth.secondaryCode = code;
  localStorage.setItem(`cohost_prod2_${boothId}`, code);
  const secProd = appState.catalogMap.get(code);
  if (secProd) precacheProductAndPersona(secProd, boothId);
  if (booth.displayMode === 'dual' && booth.activeSlot === 2 && secProd) {
    booth.product = secProd;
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
  else if (situationKey === 'showcase') {
    const browsePool = Array.isArray(persona?.showcaseBrowse) ? persona.showcaseBrowse : [];
    clip = persona?.situations?.showcase || (browsePool.length > 0 ? browsePool[Math.floor(Math.random() * browsePool.length)] : null);
  }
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
    const { playUrl, revoke } = await resolveCachedAudioUrl(seg.audioUrl);
    p.previewEl.src = playUrl;
    p.previewEl.playbackRate = 1.0;
    p.previewEl.onended = () => { if (typeof revoke === 'function') revoke(); };
    if (p.sinkId && typeof p.previewEl.setSinkId === 'function') await p.previewEl.setSinkId(p.sinkId).catch(() => {});
    p.previewEl.volume = Math.min(1, p.baseVolume);
    p.previewEl.play().catch(() => { if (typeof revoke === 'function') revoke(); });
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
  if (/(autre|catalogue|vitrine|panier|boutique|liste|plus)/i.test(lower)) key = 'showcase';
  else if (/(prix|combien|tarif|coupon|0[,.]01)/i.test(lower)) key = 'price';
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
  p.previewEl.volume = Math.min(1, p.baseVolume);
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
  const unavailEl = document.getElementById(`unavail-warn-${boothId}`);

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
  if (unavailEl) unavailEl.classList.toggle('hidden', !prod.showcaseUnavailable);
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
  const verEl = document.getElementById('version-pill');
  if (verEl) {
    verEl.textContent = `${t('versionPrefix')}${formatManifestTimeShort(appState.generatedAt)}`;
  }
}

function updateBoothLiveStatusDom(boothId) {
  const dot = document.getElementById(`live-dot-${boothId}`);
  const btn = document.getElementById(`btn-live-conn-${boothId}`);
  if (!dot) return;
  if (appState.mode !== 'local') {
    dot.textContent = t('statusOffline');
    dot.className = 'live-status-dot';
    if (btn) btn.textContent = t('btnConnect');
    return;
  }
  if (!btn) return;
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
  const sortAvailFirst = (arr) => [...arr].sort((a, b) => Number(Boolean(a.showcaseUnavailable)) - Number(Boolean(b.showcaseUnavailable)));
  const mine = sortAvailFirst(all.filter((p) => Number(p.boothGroup) === Number(booth.id)));
  const others = sortAvailFirst(all.filter((p) => Number(p.boothGroup) !== Number(booth.id)));

  const renderOpt = (p) => {
    const title = appState.uiLang === 'fr' ? (p.shortFr || p.productNameLocal) : p.productName;
    const prefix = p.showcaseUnavailable ? (appState.uiLang === 'fr' ? '⚠️ [Hors API] ' : '⚠️ [未入窗] ') : '';
    const sel = p.code === currentCode ? 'selected' : '';
    return `<option value="${escapeHtml(p.code)}" ${sel}>${prefix}[${escapeHtml(p.code)}] ${escapeHtml(title)} (${escapeHtml(p.regularPrice)})</option>`;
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
  const bgmSel = document.getElementById('bgm-style-select');
  if (bgmSel) bgmSel.value = appState.bgmStyle;
  const bgmVol = document.getElementById('bgm-volume-range');
  const bgmVal = document.getElementById('bgm-volume-val');
  if (bgmVol) bgmVol.value = String(appState.bgmVolumePct);
  if (bgmVal) bgmVal.textContent = `${appState.bgmVolumePct}%`;
  renderGuideContent();
  updateTopKpis();
}

function renderGuideContent() {
  const box = document.getElementById('guide-body');
  if (!box) return;
  box.innerHTML = `
    <div class="guide-box guide-green">
      <strong>✅ v5.0 纯线上高稳版（全面停用旧本地 .bat，所有文案实时云端同步）</strong>
      <ul style="margin:6px 0 0 18px;padding:0">
        <li><strong>不停播热更新</strong>：总部改完任何商品话术后，现场点顶部「🔄 同步最新话术」即可生效，<strong>不会停播、不会重置 USB 声卡</strong>。</li>
        <li><strong>浏览器离线缓存防抖</strong>：每选定一款商品，系统自动将该品 10 条法语语音预缓存进浏览器，短暂 Wi-Fi 波动也能 0 延迟稳播。</li>
        <li><strong>全橱窗 40+ 低价好物导流</strong>：每约 6 句自动穿插 1 条温柔合规法语引导（引导路过观众打开左下角小黄车浏览 40+ 低价日用品），也可以点卡片上的「🛍️ 导流全橱窗」随时插播。</li>
      </ul>
    </div>
    <div class="guide-box guide-blue">
      <strong>🔊 防底噪 &amp; 声卡音量调节规范</strong>
      <ol style="margin:6px 0 0 18px;padding:0">
        <li>本版已彻底移除人工房间底噪，改为 110Hz 高通去闷 + 2.6kHz 人声清透 EQ；每台手机支持独立音量滑块（建议 85%–110%），同时电脑对应 USB 声卡系统音量调至 75%–85%。</li>
        <li>如遇某台手机底噪沙沙声，先检查是否使用了劣质充电+音频二合一 Type-C 转接头（拔下充电线听底噪是否骤降），并在 3.5mm 音频线串联共地噪声隔离器。</li>
        <li>顶部可一键开启「🎵 轻音乐（巴黎暖音）」，100% 零版权 Web Audio 合成，主播说话自动闪避压低、气口微升防 iPhone AGC 抽吸底噪。</li>
      </ol>
    </div>
    <div class="guide-box guide-red">
      <strong>📷 防画面模糊 &amp; 32 天连续稳播铁律：</strong>
      6 台手机尽量分 2 个网络（3 台 Wi-Fi + 3 台 5G 热点）避免上行带宽挤爆降到 500kbps；开播前擦干净摄像头并在屏幕轻点商品手动锁焦；Windows 电源改「从不睡眠」，Chrome/Edge 关闭「内存节省程序（Memory Saver）」，窗口不要最小化。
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
          <div id="unavail-warn-${b.id}" class="unavail-warn ${prod.showcaseUnavailable ? '' : 'hidden'}">${escapeHtml(t('unavailWarn'))}</div>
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
          <label class="vol-row">
            <span>${escapeHtml(t('volLabel'))}</span>
            <input id="vol-${b.id}" type="range" min="30" max="150" step="5" value="${p.volumePct}" data-action="volume" data-booth="${b.id}" />
            <span id="vol-val-${b.id}" class="vol-val">${p.volumePct}%</span>
          </label>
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
          <button class="quick-btn showcase-btn" data-action="quick" data-type="showcase" data-booth="${b.id}">${t('qShowcase')}</button>
          <button class="quick-btn" data-action="quick" data-type="price" data-booth="${b.id}">${t('qPrice')}</button>
          <button class="quick-btn" data-action="quick" data-type="spec" data-booth="${b.id}">${t('qSpec')}</button>
          <button class="quick-btn" data-action="quick" data-type="shipping" data-booth="${b.id}">${t('qShip')}</button>
          <button class="quick-btn" data-action="quick" data-type="welcome" data-booth="${b.id}">${t('qWelcome')}</button>
          <button class="quick-btn order-btn" data-action="quick" data-type="order" data-booth="${b.id}">${t('qOrder')}</button>
        </div>

        <details class="live-drawer">
          <summary>
            <span>${escapeHtml(appState.mode === 'local' ? t('drawerTitle') : t('drawerTitleOnline'))}</span>
            <span id="live-dot-${b.id}" class="live-status-dot"></span>
          </summary>
          <div class="live-drawer-body">
            <div class="pack-box">
              <div class="pack-item">
                <div class="pack-item-head">
                  <span>${escapeHtml(t('packTitleLabel'))}</span>
                  <button type="button" class="btn btn-sm btn-outline" data-action="copy-live-title" data-booth="${b.id}">${escapeHtml(t('btnCopyTitle'))}</button>
                </div>
                <div id="pack-title-${b.id}" class="pack-item-text">${escapeHtml(b.liveTitleFr || '')}</div>
              </div>
              <div class="pack-item">
                <div class="pack-item-head">
                  <span>${escapeHtml(t('packStickerLabel'))}</span>
                  <button type="button" class="btn btn-sm btn-outline" data-action="copy-screen-sticker" data-booth="${b.id}">${escapeHtml(t('btnCopySticker'))}</button>
                </div>
                <div id="pack-sticker-${b.id}" class="pack-item-text" style="white-space:pre-line">${escapeHtml(b.screenStickerFr || '')}</div>
              </div>
              <div class="pack-item">
                <div class="pack-item-head">
                  <span>${escapeHtml(t('packPinLabel'))}</span>
                  <button type="button" class="btn btn-sm btn-outline" data-action="copy-pinned-comment" data-booth="${b.id}">${escapeHtml(t('btnCopyPin'))}</button>
                </div>
                <div id="pack-pin-${b.id}" class="pack-item-text">${escapeHtml(b.pinnedCommentFr || '')}</div>
              </div>
            </div>
            ${appState.mode === 'local' ? `
              <div class="live-input-row">
                <input id="handle-input-${b.id}" class="live-input" type="text" value="${escapeHtml(b.handle || '')}" placeholder="${escapeHtml(t('placeholderHandle'))}" />
                <button id="btn-live-conn-${b.id}" class="btn btn-sm btn-primary" data-action="live-connect" data-booth="${b.id}">${escapeHtml(t('btnConnect'))}</button>
              </div>
            ` : ''}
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

async function syncLatestManifest() {
  const btn = document.getElementById('btn-sync-manifest');
  if (btn) btn.disabled = true;
  showToast(t('toastSyncing'));
  try {
    const res = await fetch(`./manifest.json?_=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const manifest = await res.json();
    if (!Array.isArray(manifest.catalog) || manifest.catalog.length === 0) {
      throw new Error('Empty catalog');
    }

    appState.buildId = manifest.buildId || String(Date.now());
    appState.generatedAt = manifest.generatedAt || new Date().toISOString();
    appState.personaPacks = manifest.personaPacks || appState.personaPacks;
    appState.catalog = manifest.catalog;
    appState.catalogMap = new Map(manifest.catalog.map((item) => [item.code, item]));
    appState.cachedProductCodes.clear();

    const boothById = new Map((manifest.booths || []).map((mb) => [mb.id, mb]));
    for (const b of appState.booths) {
      const freshBooth = boothById.get(b.id);
      if (freshBooth) {
        b.liveTitleFr = freshBooth.liveTitleFr || b.liveTitleFr;
        b.screenStickerFr = freshBooth.screenStickerFr || b.screenStickerFr;
        b.pinnedCommentFr = freshBooth.pinnedCommentFr || b.pinnedCommentFr;
        b.basketCodes = freshBooth.basketCodes || b.basketCodes;
      }
      const activeCode = (b.displayMode === 'dual' && b.activeSlot === 2)
        ? (b.secondaryCode || b.primaryCode)
        : (b.primaryCode || b.product?.code);
      if (activeCode && appState.catalogMap.has(activeCode)) {
        b.product = appState.catalogMap.get(activeCode);
      }

      // 原地刷新下拉框与包装卡片，绝不中断当前音频播放和声卡绑定
      const sel1 = document.getElementById(`prod-select-${b.id}`);
      const sel2 = document.getElementById(`prod-select2-${b.id}`);
      if (sel1) sel1.innerHTML = buildProductOptionsHtml(b, b.primaryCode || b.product?.code);
      if (sel2) sel2.innerHTML = buildProductOptionsHtml(b, b.secondaryCode || getDefaultSecondaryCode(b));
      const titleEl = document.getElementById(`pack-title-${b.id}`);
      const stickerEl = document.getElementById(`pack-sticker-${b.id}`);
      const pinEl = document.getElementById(`pack-pin-${b.id}`);
      if (titleEl) titleEl.textContent = b.liveTitleFr || '';
      if (stickerEl) stickerEl.textContent = b.screenStickerFr || '';
      if (pinEl) pinEl.textContent = b.pinnedCommentFr || '';
      updateBoothProductHeaderDom(b.id);
      if (b.product) precacheProductAndPersona(b.product, b.id);
    }

    await pruneOldAudioCaches();
    updateTopKpis();
    showToast(t('toastSynced', formatManifestTimeShort(appState.generatedAt)));
  } catch {
    showToast(t('toastSyncFail'));
  } finally {
    if (btn) btn.disabled = false;
  }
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
  const syncBtn = document.getElementById('btn-sync-manifest');
  if (syncBtn) syncBtn.addEventListener('click', syncLatestManifest);

  const bgmSel = document.getElementById('bgm-style-select');
  if (bgmSel) {
    bgmSel.addEventListener('change', (e) => {
      appState.bgmStyle = e.target.value || 'off';
      localStorage.setItem('cohost_bgm_style', appState.bgmStyle);
      applyGlobalBgmSettings();
    });
  }
  const bgmVol = document.getElementById('bgm-volume-range');
  if (bgmVol) {
    bgmVol.addEventListener('input', (e) => {
      appState.bgmVolumePct = Math.min(28, Math.max(4, Number(e.target.value || 12)));
      localStorage.setItem('cohost_bgm_vol', String(appState.bgmVolumePct));
      const valEl = document.getElementById('bgm-volume-val');
      if (valEl) valEl.textContent = `${appState.bgmVolumePct}%`;
      players.forEach((p) => updateBgmDucking(p, p.isSpeaking));
    });
  }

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
    } else if (action === 'copy-live-title') {
      const b = appState.booths.find((x) => x.id === boothId);
      if (b?.liveTitleFr) {
        await navigator.clipboard.writeText(b.liveTitleFr).catch(() => {});
        showToast(t('toastCopiedTitle'));
      }
    } else if (action === 'copy-screen-sticker') {
      const b = appState.booths.find((x) => x.id === boothId);
      if (b?.screenStickerFr) {
        await navigator.clipboard.writeText(b.screenStickerFr).catch(() => {});
        showToast(t('toastCopiedSticker'));
      }
    } else if (action === 'copy-pinned-comment') {
      const b = appState.booths.find((x) => x.id === boothId);
      if (b?.pinnedCommentFr) {
        await navigator.clipboard.writeText(b.pinnedCommentFr).catch(() => {});
        showToast(t('toastCopiedPin'));
      }
    }
  });

  grid.addEventListener('input', (e) => {
    const action = e.target.dataset.action;
    const boothId = Number(e.target.dataset.booth);
    if (action === 'volume' && boothId) {
      const pct = Math.min(150, Math.max(30, Number(e.target.value || 100)));
      const p = ensurePlayer(boothId);
      p.volumePct = pct;
      p.baseVolume = 0.65 * (pct / 100);
      localStorage.setItem(`cohost_vol_${boothId}`, String(pct));
      const valEl = document.getElementById(`vol-val-${boothId}`);
      if (valEl) valEl.textContent = `${pct}%`;
      if (p.voiceGain && p.audioCtx) {
        try {
          p.voiceGain.gain.setTargetAtTime(p.baseVolume, p.audioCtx.currentTime, 0.05);
        } catch {
          p.voiceGain.gain.value = p.baseVolume;
        }
      }
      updateBgmDucking(p, p.isSpeaking);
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

function startCloudRelaySync() {
  if (appState.mode !== 'static' || !appState.cloudRelayUrl) return;
  const pollOnce = async () => {
    const anyPlaying = Array.from(players.values()).some((p) => p.playing);
    if (appState.cloudInitialized && !anyPlaying) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const u = `${appState.cloudRelayUrl}?channel=${encodeURIComponent(appState.cloudChannel)}&since=${appState.cloudLastSeq}`;
      const res = await fetch(u, { cache: 'no-store', signal: ctrl.signal });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.ok) return;
      if (data.config && typeof data.config === 'object') {
        appState.cloudConfig = {
          showcaseEveryN: Number(data.config.showcaseEveryN ?? 6),
          autoWelcomeEnabled: data.config.autoWelcomeEnabled !== false,
          autoWelcomeEveryN: Number(data.config.autoWelcomeEveryN ?? 12)
        };
      }
      if (!appState.cloudInitialized) {
        appState.cloudInitialized = true;
        appState.cloudLastSeq = Number(data.latestSeq || 0);
        return;
      }
      if (Array.isArray(data.commands) && data.commands.length > 0) {
        for (const cmd of data.commands) {
          const seq = Number(cmd.seq || 0);
          if (seq > appState.cloudLastSeq) appState.cloudLastSeq = seq;
          const bId = Number(cmd.boothId);
          const action = String(cmd.action || '');
          if (!action) continue;
          if (bId === 0) {
            for (const b of appState.booths) {
              const p = players.get(b.id);
              if (p && p.playing) triggerQuickInterject(b.id, action).catch(() => {});
            }
          } else if (bId >= 1 && bId <= 6) {
            const p = players.get(bId);
            if (p && p.playing) triggerQuickInterject(bId, action).catch(() => {});
          }
        }
      }
    } catch {
      // 静默忽略云端临时波动，法国端继续 100% 离线缓存稳播
    } finally {
      clearTimeout(timer);
    }
  };
  pollOnce();
  setInterval(pollOnce, 8000);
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
        appState.buildId = manifest.buildId || '';
        appState.generatedAt = manifest.generatedAt || '';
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

  // P0-1 纯线上隔离：仅当页面明确运行于 localhost / 127.0.0.1 时才连接同源本地后端；
  // 线上站（GitHub Pages / HTTPS）严禁探测 127.0.0.1:3880，彻底杜绝新旧双轨劫持！
  const isLocalHost = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isLocalHost) {
    await tryConnectBackend('');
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
  startCloudRelaySync();
  pruneOldAudioCaches().catch(() => {});
  for (const b of appState.booths) {
    if (b.product) precacheProductAndPersona(b.product, b.id);
  }
}

bootstrap().catch((err) => showToast(`加载失败：${err.message}`));
