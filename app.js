// ===== SUPABASE CONFIG =====
const SUPABASE_URL = 'https://oeqscnccppwfspmdljfc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_9VgclH4DKBXolz2BG5IJqQ_IhrjZ1Qh';
const WEB_PUSH_PUBLIC_KEY = '';
const WEB_PUSH_SUBSCRIPTIONS_TABLE = 'admin_push_subscriptions';

const sbHeaders = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json'
};

// ===== LANGUAGE & TRANSLATIONS (AR / FR) =====
let currentLang = localStorage.getItem('farmup_lang') || 'ar';

const I18N = {
  ar: {
    dir: 'rtl',
    lang: 'ar',
    otherLangLabel: 'FR',
    loginSubtitle: 'إدارة ضيعات النخيل',
    loginError: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
    lblLoginEmail: 'البريد الإلكتروني',
    lblLoginPassword: 'كلمة المرور',
    btnLogin: 'تسجيل الدخول',
    roleAdmin: 'مسؤول',
    roleWorker: 'عامل',
    topDashBtn: '📊 لوحة التحكم',
    topLogoutBtn: 'خروج',
    navScanBtn: '📷 مسح النخلة',
    navDashBtn: '📊 لوحة التحكم',
    qrGenTabBtn: '🔳 مولّد QR',
    lblLastScanned: 'آخر نخلة ممسوحة',
    btnEditLast: '✏️ تعديل',
    scannerCardTitle: '📷 مسح رمز النخلة',
    startScanBtn: '📸 تشغيل الكاميرا للمسح الميداني',
    stopScanBtn: '⏹ إيقاف الكاميرا',
    manualPlaceholder: 'أدخل رمز النخلة (مثال: 0001 أو P1-0001)...',
    btnManualEnter: 'إدخال',
    lblQuickSim: '🧪 مسح سريع تجريبي (Demo)',
    palmFormTitle: '🌴 معلومات وسجل النخلة',
    lblIdentifiantBadge: 'Identifiant / المعرّف',
    lblParcelInput: 'البارسيل (Parcel)',
    lblLineInput: 'الخط (Ligne)',
    lblPalmNumInput: 'رقم النخلة',
    box1Title: '🧹 التنقية والشبكة',
    box1Sub: 'Nettoyage & Filet',
    box2Title: '🌼 التلقيح',
    box2Sub: 'Pollinisation',
    box3Title: '🌴 الإنتاج والصنف',
    box3Sub: 'Production & Variété',
    box4Title: '📝 الملاحظات وتساقط الثمار',
    box4Sub: 'Notes & Chute des fruits',
    btnBackToFourBoxes: '↩ 4 مربعات',
    lblQuickNotes: 'ملاحظات سريعة (Chute des fruits / أمراض):',
    btnQuickChute: 'Chute des fruits',
    btnQuickDisease: 'أمراض / آفات',
    btnQuickWater: 'نقص السقي',
    lblPalmNote: 'ملاحظة (Note)',
    palmNotePlaceholder: 'اكتب ملاحظتك هنا (مثال: تساقط في العراجين أو حالة خاصة)...',
    btnSaveStepRecord: '💾 Enregistrer',
    lblVariety: 'النوع',
    lblNet: 'الشبكة / الفيلي',
    netYes: 'كاينة شبكة',
    netNo: 'بلا شبكة',
    lblPollination: 'التلقيح',
    pollYes: 'ملقحة (نعم)',
    pollNo: 'غير ملقحة (لا)',
    lblCleaning: 'التنقية',
    cleanOk: 'منقية',
    cleanThorns: 'فيها أشواك',
    cleanWeeds: 'فيها ربيع',
    lblPollCount: 'عدد التلقيح',
    lblBunchesSection: 'العراجين وتوزيع الكيلوات',
    lblTotalBunches: 'شحال من عرجون؟ (العدد الإجمالي)',
    lblTotalBunchesSub: 'حدّد عدد العراجين أولاً ثم وزّعهم على مجالات الكيلوات',
    lblRange1: '1 إلى 2 كغ',
    lblRange1Sub: 'متوسط ~1.5 كغ',
    lblRange2: '2 إلى 5 كغ',
    lblRange2Sub: 'متوسط ~3.5 كغ',
    lblRange3: '5 إلى 8 كغ',
    lblRange3Sub: 'متوسط ~6.5 كغ',
    btnSaveRecord: '💾 حفظ السجل الكامل',
    exportCardTitle: '📥 تصدير الملفات المرتبة (CSV / PDF)',
    exportCardDesc: 'اختر الفئة أو القطعة ثم حمّل ملف CSV مرتب كجدول أو ملف PDF جدول مباشرة على هاتفك.',
    lblExportCategory: 'فئة التصدير (Catégorie)',
    catAll: 'الكل (Tous les palmiers)',
    catScanned: 'النخيل الممسوحة فقط',
    catUnscanned: 'النخيل غير الممسوحة فقط',
    catPollinated: 'الملقحة فقط (Pollinisés)',
    catUnpollinated: 'غير الملقحة فقط (Non pollinisés)',
    catWithNotes: 'نخيل بملاحظات / تساقط أو أمراض',
    catNoNet: 'بلا شبكة (Sans filet)',
    catUncleaned: 'غير منقية / أشواك أو ربيع',
    catParcelSummary: 'ملخّص القطع (Résumé par parcelle)',
    lblExportParcel: 'القطعة (Parcelle)',
    parcelAll: 'كل القطع (Toutes)',
    btnDownloadCSV: '⬇️ تحميل CSV',
    btnDownloadPDF: '📄 تحميل PDF جدول',
    adminSectionTitle: '⚙️ أدوات المسؤول',
    btnAddParcel: '➕ إضافة قطعة',
    btnSummaryModal: '📄 ملخص الطوناج',
    btnResetDemo: '🔄 إعادة تعيين',
    filterCardTitle: '🔎 تصفية وبحث النخيل والقطع',
    filterSearchPlaceholder: 'بحث برقم أو رمز نخلة (مثال: P1-0001)...',
    filterVarietyAll: 'كل الأصناف',
    filterScanAll: 'كل المربعات (ممسوحة وغير ممسوحة)',
    filterScanScanned: 'ممسوحة فقط (أخضر)',
    filterScanUnscanned: 'غير ممسوحة فقط (رمادي)',
    parcelGridTitle: '📦 إنتاج القطع وخريطة المربعات (رمادي = غير ممسوح ، أخضر = ممسوح)',
    lblLegendUnscanned: 'غير ممسوحة',
    lblLegendScanned: 'ممسوحة',
    lblLegendWarn: 'ناقصة / غير ملقحة',
    lblLegendAlert: 'تنبيه / ملاحظة',
    syncNowLabel: 'مزامنة',
    btnPrintQR: '🖨️ طباعة الملصقات',
    confirmTitle: 'تأكيد الإجراء',
    confirmCancel: 'إلغاء',
    confirmOk: 'تأكيد',
    breakdownCardTitle: '🌿 توزيع الأصناف وحالة الخدمة والعراجين',
    workersCardTitle: '👷 إنتاج العمال وتنبيهات المتابعة',
    presenceCardTitle: '📡 حالة الاتصال وموقع العمال (En ligne / Localisation)',
    recentScansTitle: '🕐 آخر عمليات المسح',
    qrGenTitle: '🔳 مولّد رموز QR (للأدمن فقط - بدون الخط)',
    qrGenDesc: 'يُولّد رموز QR للنخيل بدون الخط، ويُحدَّد الخط والقطعة عند المسح وتعبئة المعلومات',
    lblQrParcel: 'البارسيل',
    qrNoPrefix: 'بدون بارسيل (رقم النخلة فقط)',
    lblQrStart: 'رقم البداية',
    lblQrCount: 'عدد الرموز',
    btnGenQR: '🔳 إنشاء الرموز',
    addParcelModalTitle: '➕ إضافة قطعة جديدة',
    lblNewParcelName: 'اسم القطعة',
    lblNewParcelCap: 'عدد نخيل القطعة',
    lblNewParcelKg: 'الوزن الأولي (كغ)',
    btnConfirmAddParcel: 'إضافة',
    summaryModalTitle: '📄 ملخص الطوناج والإنتاج',
    btnCopySummary: '📋 نسخ الملخص',
    kgUnit: 'كغ',
    tonUnit: 'طن'
  },
  fr: {
    dir: 'ltr',
    lang: 'fr',
    otherLangLabel: 'AR',
    loginSubtitle: 'Gestion des palmeraies',
    loginError: 'Adresse e-mail ou mot de passe incorrect',
    lblLoginEmail: 'Adresse e-mail',
    lblLoginPassword: 'Mot de passe',
    btnLogin: 'Se connecter',
    roleAdmin: 'Admin',
    roleWorker: 'Ouvrier',
    topDashBtn: '📊 Tableau de bord',
    topLogoutBtn: 'Déconnexion',
    navScanBtn: '📷 Scanner palmier',
    navDashBtn: '📊 Tableau de bord',
    qrGenTabBtn: '🔳 Générateur QR',
    lblLastScanned: 'Dernier palmier scanné',
    btnEditLast: '✏️ Modifier',
    scannerCardTitle: '📷 Scanner le code du palmier',
    startScanBtn: '📸 Activer la caméra',
    stopScanBtn: '⏹ Arrêter la caméra',
    manualPlaceholder: 'Saisir le code (ex: 0001 ou P1-0001)...',
    btnManualEnter: 'Valider',
    lblQuickSim: '🧪 Simulation rapide (Demo)',
    palmFormTitle: '🌴 Informations & fiche du palmier',
    lblIdentifiantBadge: 'Identifiant',
    lblParcelInput: 'Parcelle',
    lblLineInput: 'Ligne',
    lblPalmNumInput: 'Numéro palmier',
    box1Title: '🧹 Nettoyage & Filet',
    box1Sub: 'État & protection',
    box2Title: '🌼 Pollinisation',
    box2Sub: 'Statut & compteur',
    box3Title: '🌴 Production & Variété',
    box3Sub: 'Régimes & poids',
    box4Title: '📝 Notes & Chute des fruits',
    box4Sub: 'Observations & maladies',
    btnBackToFourBoxes: '↩ 4 cases',
    lblQuickNotes: 'Notes rapides (Chute des fruits / maladies) :',
    btnQuickChute: 'Chute des fruits',
    btnQuickDisease: 'Maladies / ravageurs',
    btnQuickWater: 'Manque d’eau',
    lblPalmNote: 'Note',
    palmNotePlaceholder: 'Ajoutez une observation (ex: chute des fruits, cas particulier)...',
    btnSaveStepRecord: '💾 Enregistrer',
    lblVariety: 'Variété',
    lblNet: 'Filet de protection',
    netYes: 'Avec filet',
    netNo: 'Sans filet',
    lblPollination: 'Pollinisation',
    pollYes: 'Pollinisé (Oui)',
    pollNo: 'Non pollinisé (Non)',
    lblCleaning: 'Nettoyage',
    cleanOk: 'Nettoyé',
    cleanThorns: 'Épines présentes',
    cleanWeeds: 'Mauvaises herbes',
    lblPollCount: 'Nombre de pollinisations',
    lblBunchesSection: 'Régimes & répartition par poids',
    lblTotalBunches: 'Nombre total de régimes',
    lblTotalBunchesSub: 'Définissez le total puis répartissez par tranche de poids',
    lblRange1: '1 à 2 kg',
    lblRange1Sub: 'Moy. ~1.5 kg',
    lblRange2: '2 à 5 kg',
    lblRange2Sub: 'Moy. ~3.5 kg',
    lblRange3: '5 à 8 kg',
    lblRange3Sub: 'Moy. ~6.5 kg',
    btnSaveRecord: '💾 Enregistrer la fiche',
    exportCardTitle: '📥 Export structuré (CSV / PDF)',
    exportCardDesc: 'Choisissez la catégorie ou la parcelle puis téléchargez un CSV structuré ou un PDF tableau directement.',
    lblExportCategory: 'Catégorie',
    catAll: 'Tous les palmiers',
    catScanned: 'Scannés uniquement',
    catUnscanned: 'Non scannés uniquement',
    catPollinated: 'Pollinisés uniquement',
    catUnpollinated: 'Non pollinisés uniquement',
    catWithNotes: 'Avec notes / chute / maladies',
    catNoNet: 'Sans filet',
    catUncleaned: 'Non nettoyés / épines / herbes',
    catParcelSummary: 'Résumé par parcelle',
    lblExportParcel: 'Parcelle',
    parcelAll: 'Toutes les parcelles',
    btnDownloadCSV: '⬇️ Télécharger CSV',
    btnDownloadPDF: '📄 Télécharger PDF tableau',
    adminSectionTitle: '⚙️ Outils Admin',
    btnAddParcel: '➕ Ajouter parcelle',
    btnSummaryModal: '📄 Résumé tonnage',
    btnResetDemo: '🔄 Réinitialiser',
    filterCardTitle: '🔎 Filtres & recherche',
    filterSearchPlaceholder: 'Rechercher code ou numéro (ex: P1-0001)...',
    filterVarietyAll: 'Toutes variétés',
    filterScanAll: 'Toutes cases (scannées & non scannées)',
    filterScanScanned: 'Scannées uniquement (vert)',
    filterScanUnscanned: 'Non scannées uniquement (gris)',
    parcelGridTitle: '📦 Production par parcelle & grille (gris = non scanné, vert = scanné)',
    lblLegendUnscanned: 'Non scanné',
    lblLegendScanned: 'Scanné',
    lblLegendWarn: 'Incomplet / non pollinisé',
    lblLegendAlert: 'Alerte / note',
    syncNowLabel: 'Sync',
    btnPrintQR: '🖨️ Imprimer les étiquettes',
    confirmTitle: 'Confirmation',
    confirmCancel: 'Annuler',
    confirmOk: 'Confirmer',
    breakdownCardTitle: '🌿 Variétés, entretien & régimes',
    workersCardTitle: '👷 Rendement ouvriers & alertes',
    presenceCardTitle: '📡 Présence en ligne & localisation des ouvriers',
    recentScansTitle: '🕐 Derniers scans',
    qrGenTitle: '🔳 Générateur QR (Admin uniquement - sans ligne)',
    qrGenDesc: 'Génère des codes QR sans ligne ; la parcelle et la ligne sont précisées au scan',
    lblQrParcel: 'Parcelle',
    qrNoPrefix: 'Sans parcelle (numéro seul)',
    lblQrStart: 'Numéro de début',
    lblQrCount: 'Nombre de codes',
    btnGenQR: '🔳 Générer les codes',
    addParcelModalTitle: '➕ Ajouter une parcelle',
    lblNewParcelName: 'Nom de la parcelle',
    lblNewParcelCap: 'Capacité (palmiers)',
    lblNewParcelKg: 'Poids initial (kg)',
    btnConfirmAddParcel: 'Ajouter',
    summaryModalTitle: '📄 Résumé tonnage & production',
    btnCopySummary: '📋 Copier le résumé',
    kgUnit: 'kg',
    tonUnit: 't'
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key;
}

// ===== SECURITY & UX HELPERS =====
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsArg(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function safeCoord(val) {
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function hapticFeedback(ms = 30) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch (e) {}
}

function neutralizeCsvCell(value) {
  const s = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(s)) {
    return `'${s}`;
  }
  return s;
}

// ===== ODOMETER & INK MOTION HELPERS =====
function animateNumberEl(el, nextText, useInk = false) {
  if (!el) return;
  const valStr = String(nextText);
  const animClass = useInk ? 'ink-odometer' : 'odometer-roll';
  if (el.textContent === valStr && el.classList.contains(animClass)) return;

  el.textContent = valStr;
  el.classList.remove('odometer-roll', 'ink-odometer');
  void el.offsetWidth;
  el.classList.add(animClass);
}

function pulseOdometerContainers() {
  document.querySelectorAll('.farm-tonage-main, .stat-value').forEach((el) => {
    el.classList.remove('ink-odometer');
    void el.offsetWidth;
    el.classList.add('ink-odometer');
  });
}

function buildCheckmarkSvgHtml() {
  return `
    <span class="farmup-check-badge" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <circle class="farmup-check-circle" cx="12" cy="12" r="9.5"></circle>
        <path class="farmup-check-tick" d="M7.8 12.4l2.8 2.8 5.8-6.2"></path>
      </svg>
    </span>
  `;
}

function applyLanguageUI() {
  const cfg = I18N[currentLang] || I18N.ar;
  document.documentElement.lang = cfg.lang;
  document.documentElement.dir = cfg.dir;
  document.body.setAttribute('dir', cfg.dir);

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setPh = (id, val) => { const el = document.getElementById(id); if (el) el.placeholder = val; };

  setText('loginLangLabel', cfg.otherLangLabel);
  setText('topLangLabel', cfg.otherLangLabel);
  setText('loginSubtitle', t('loginSubtitle'));
  setText('loginError', t('loginError'));
  setText('lblLoginEmail', t('lblLoginEmail'));
  setText('lblLoginPassword', t('lblLoginPassword'));
  setText('btnLogin', t('btnLogin'));

  setText('topDashBtn', t('topDashBtn'));
  setText('navScanBtn', t('navScanBtn'));
  setText('navDashBtn', t('navDashBtn'));
  setText('qrGenTabBtn', t('qrGenTabBtn'));

  const logoutBtn = document.getElementById('topLogoutBtn');
  if (logoutBtn) {
    logoutBtn.setAttribute('title', t('topLogoutBtn'));
    logoutBtn.setAttribute('aria-label', t('topLogoutBtn'));
  }

  setText('lblLastScanned', t('lblLastScanned'));
  setText('btnEditLast', t('btnEditLast'));
  setText('scannerCardTitle', t('scannerCardTitle'));
  setText('startScanBtn', scannerRunning ? t('stopScanBtn') : t('startScanBtn'));
  setPh('manualCode', t('manualPlaceholder'));
  setText('btnManualEnter', t('btnManualEnter'));
  setText('lblQuickSim', t('lblQuickSim'));

  setText('palmFormTitle', t('palmFormTitle'));
  setText('lblIdentifiantBadge', t('lblIdentifiantBadge'));
  setText('lblParcelInput', t('lblParcelInput'));
  setText('lblLineInput', t('lblLineInput'));
  setText('lblPalmNumInput', t('lblPalmNumInput'));

  setText('box1Title', t('box1Title'));
  setText('box1Sub', t('box1Sub'));
  setText('box2Title', t('box2Title'));
  setText('box2Sub', t('box2Sub'));
  setText('box3Title', t('box3Title'));
  setText('box3Sub', t('box3Sub'));
  setText('box4Title', t('box4Title'));
  setText('box4Sub', t('box4Sub'));
  setText('btnBackToFourBoxes', t('btnBackToFourBoxes'));
  setText('lblQuickNotes', t('lblQuickNotes'));
  setText('btnQuickChute', t('btnQuickChute'));
  setText('btnQuickDisease', t('btnQuickDisease'));
  setText('btnQuickWater', t('btnQuickWater'));
  setText('lblPalmNote', t('lblPalmNote'));
  setPh('palmNoteInput', t('palmNotePlaceholder'));
  setText('btnSaveStepRecord', t('btnSaveStepRecord'));

  setText('lblVariety', t('lblVariety'));
  setText('lblNet', t('lblNet'));
  setText('lblPollination', t('lblPollination'));
  setText('lblCleaning', t('lblCleaning'));
  setText('lblPollCount', t('lblPollCount'));
  setText('lblBunchesSection', t('lblBunchesSection'));
  setText('lblTotalBunches', t('lblTotalBunches'));
  setText('lblTotalBunchesSub', t('lblTotalBunchesSub'));
  setText('lblRange1', t('lblRange1'));
  setText('lblRange1Sub', t('lblRange1Sub'));
  setText('lblRange2', t('lblRange2'));
  setText('lblRange2Sub', t('lblRange2Sub'));
  setText('lblRange3', t('lblRange3'));
  setText('lblRange3Sub', t('lblRange3Sub'));
  setText('btnSaveRecord', t('btnSaveRecord'));

  const netSel = document.getElementById('palmNet');
  if (netSel && netSel.options.length >= 2) {
    netSel.options[0].text = t('netYes');
    netSel.options[1].text = t('netNo');
  }
  const pollSel = document.getElementById('palmPollination');
  if (pollSel && pollSel.options.length >= 2) {
    pollSel.options[0].text = t('pollYes');
    pollSel.options[1].text = t('pollNo');
  }
  const cleanSel = document.getElementById('palmCleaning');
  if (cleanSel && cleanSel.options.length >= 3) {
    cleanSel.options[0].text = t('cleanOk');
    cleanSel.options[1].text = t('cleanThorns');
    cleanSel.options[2].text = t('cleanWeeds');
  }

  setText('exportCardTitle', t('exportCardTitle'));
  setText('exportCardDesc', t('exportCardDesc'));
  setText('lblExportCategory', t('lblExportCategory'));
  const expCat = document.getElementById('exportCategory');
  if (expCat) {
    const prevCat = expCat.value || 'ALL';
    expCat.innerHTML = [
      `<option value="ALL">${t('catAll')}</option>`,
      `<option value="SCANNED">${t('catScanned')}</option>`,
      `<option value="UNSCANNED">${t('catUnscanned')}</option>`,
      `<option value="POLLINATED">${t('catPollinated')}</option>`,
      `<option value="UNPOLLINATED">${t('catUnpollinated')}</option>`,
      `<option value="WITH_NOTES">${t('catWithNotes')}</option>`,
      `<option value="NO_NET">${t('catNoNet')}</option>`,
      `<option value="UNCLEANED">${t('catUncleaned')}</option>`,
      `<option value="PARCEL_SUMMARY">${t('catParcelSummary')}</option>`
    ].join('');
    if ([...expCat.options].some(o => o.value === prevCat)) expCat.value = prevCat;
  }
  setText('lblExportParcel', t('lblExportParcel'));
  setText('btnDownloadCSV', t('btnDownloadCSV'));
  setText('btnDownloadPDF', t('btnDownloadPDF'));

  setText('adminSectionTitle', t('adminSectionTitle'));
  setText('btnAddParcel', t('btnAddParcel'));
  setText('btnSummaryModal', t('btnSummaryModal'));
  setText('btnResetDemo', t('btnResetDemo'));

  setText('filterCardTitle', t('filterCardTitle'));
  setPh('filterSearch', t('filterSearchPlaceholder'));
  const fVar = document.getElementById('filterVariety');
  if (fVar && fVar.options.length >= 1) fVar.options[0].text = t('filterVarietyAll');
  const fScan = document.getElementById('filterScanStatus');
  if (fScan && fScan.options.length >= 3) {
    fScan.options[0].text = t('filterScanAll');
    fScan.options[1].text = t('filterScanScanned');
    fScan.options[2].text = t('filterScanUnscanned');
  }

  setText('parcelGridTitle', t('parcelGridTitle'));
  setText('lblLegendUnscanned', t('lblLegendUnscanned'));
  setText('lblLegendScanned', t('lblLegendScanned'));
  setText('lblLegendWarn', t('lblLegendWarn'));
  setText('lblLegendAlert', t('lblLegendAlert'));
  setText('syncNowLabel', t('syncNowLabel'));
  setText('breakdownCardTitle', t('breakdownCardTitle'));
  setText('workersCardTitle', t('workersCardTitle'));
  setText('presenceCardTitle', t('presenceCardTitle'));
  setText('recentScansTitle', t('recentScansTitle'));

  setText('qrGenTitle', t('qrGenTitle'));
  setText('qrGenDesc', t('qrGenDesc'));
  setText('lblQrParcel', t('lblQrParcel'));
  const qrPref = document.getElementById('qrPrefix');
  if (qrPref && qrPref.options.length >= 1) qrPref.options[0].text = t('qrNoPrefix');
  setText('lblQrStart', t('lblQrStart'));
  setText('lblQrCount', t('lblQrCount'));
  setText('btnGenQR', t('btnGenQR'));
  setText('btnPrintQR', t('btnPrintQR'));

  setText('addParcelModalTitle', t('addParcelModalTitle'));
  setText('lblNewParcelName', t('lblNewParcelName'));
  setText('lblNewParcelCap', t('lblNewParcelCap'));
  setText('lblNewParcelKg', t('lblNewParcelKg'));
  setText('btnConfirmAddParcel', t('btnConfirmAddParcel'));
  setText('summaryModalTitle', t('summaryModalTitle'));
  setText('btnCopySummary', t('btnCopySummary'));
  setText('confirmActionTitle', t('confirmTitle'));
  setText('confirmCancelBtn', t('confirmCancel'));
  setText('confirmOkBtn', t('confirmOk'));

  if (activeStepBox) {
    const titles = {
      cleaning_net: currentLang === 'fr' ? '🧹 Nettoyage & Filet' : '🧹 التنقية والشبكة',
      pollination: currentLang === 'fr' ? '🌼 Pollinisation' : '🌼 التلقيح',
      production: currentLang === 'fr' ? '🌴 Production & Variété' : '🌴 الإنتاج والصنف',
      notes: currentLang === 'fr' ? '📝 Notes & Chute des fruits' : '📝 الملاحظات وتساقط الثمار'
    };
    setText('activeStepTitle', titles[activeStepBox] || '');
  }

  if (typeof updateLiveConnectionBadge === 'function') updateLiveConnectionBadge();
  renderScanBottomPanels();

  if (currentUser) {
    document.getElementById('userBadge').textContent = currentUser.name + ' • ' + (isAdmin() ? t('roleAdmin') : t('roleWorker'));
    refreshDashboard();
    restoreLastScanned();
    renderBunchUI();
    updateFourBoxesStatus();
  }
}

function toggleLanguage(ev) {
  currentLang = currentLang === 'ar' ? 'fr' : 'ar';
  localStorage.setItem('farmup_lang', currentLang);

  const wipeTargets = [document.getElementById('mainApp'), document.getElementById('loginScreen')].filter(Boolean);
  wipeTargets.forEach((target) => {
    if (getComputedStyle(target).display === 'none') return;
    const rect = target.getBoundingClientRect();
    const x = ev && typeof ev.clientX === 'number' ? `${ev.clientX - rect.left}px` : '50%';
    const y = ev && typeof ev.clientY === 'number' ? `${ev.clientY - rect.top}px` : '24px';
    target.style.setProperty('--wipe-x', x);
    target.style.setProperty('--wipe-y', y);
    target.classList.remove('ink-wipe-active');
    void target.offsetWidth;
    target.classList.add('ink-wipe-active');
  });

  applyLanguageUI();
}

// ===== DATA & STATE =====
const USERS = [
  { email: 'admin@farmup.ma', password: 'Admin@2026', name: 'المسؤول', role: 'admin' },
  { email: 'khaddam1@farmup.ma', password: 'Kh1@2026', name: 'العامل 1', role: 'worker' },
  { email: 'khaddam2@farmup.ma', password: 'Kh2@2026', name: 'العامل 2', role: 'worker' }
];

const RANGE_WEIGHTS = { r1_2: 1.5, r2_5: 3.5, r5_8: 6.5 };

const DEFAULT_PARCELS = {
  'P1': { name: 'P1', capacity: 250, initialKg: 0, records: [] },
  'P2': { name: 'P2', capacity: 250, initialKg: 0, records: [] },
  'P3': { name: 'P3', capacity: 250, initialKg: 0, records: [] },
  'P4': { name: 'P4', capacity: 250, initialKg: 0, records: [] },
  'P5': { name: 'P5', capacity: 250, initialKg: 0, records: [] },
  'P6': { name: 'P6', capacity: 250, initialKg: 0, records: [] },
  'P7': { name: 'P7', capacity: 250, initialKg: 0, records: [] },
  'P8': { name: 'P8', capacity: 250, initialKg: 0, records: [] }
};

let currentUser = null;
let currentPalmCode = '';
let totalBunches = 0;
let bunchRanges = { r1_2: 0, r2_5: 0, r5_8: 0 };
let pollCount = 0;
let scanner = null;
let scannerRunning = false;
let isFlushingQueue = false;
let activeStepBox = '';
let sessionSavedCount = 0;

function isAdmin() {
  return Boolean(currentUser && currentUser.role === 'admin');
}

function kgToTonage(kg) {
  return (Number(kg || 0) / 1000).toFixed(2);
}

// ===== FARMUP FULL GPS MODULE =====
const GPS_CONFIG = {
  onlineWindowMs: 2 * 60 * 1000,
  pollIntervalMs: 30000,
  cacheKey: 'farmup_last_location',
  historyKey: 'farmup_gps_history',
  seenAlertsKey: 'farmup_admin_seen_login_alerts',
  localAlertsKey: 'farmup_local_login_alerts',
  geoOptions: { enableHighAccuracy: true, timeout: 10000, maximumAge: 15000 }
};

let gpsWatchId = null;
let gpsPresenceTimer = null;
let latestPresenceRows = [];
let currentGpsFix = null;

function formatGpsCoords(lat, lng, accuracy = null) {
  const la = safeCoord(lat);
  const lo = safeCoord(lng);
  if (la === null || lo === null) return currentLang === 'fr' ? 'Position indisponible' : 'الموقع غير متاح';
  const accPart = accuracy != null && Number.isFinite(Number(accuracy)) ? ` (±${Math.round(Number(accuracy))}m)` : '';
  return `${la.toFixed(6)}, ${lo.toFixed(6)}${accPart}`;
}

function buildGoogleMapsUrl(lat, lng) {
  const la = safeCoord(lat);
  const lo = safeCoord(lng);
  if (la === null || lo === null) return '';
  return `https://maps.google.com/?q=${encodeURIComponent(`${la},${lo}`)}`;
}

function getCachedGpsLocation() {
  try { return JSON.parse(localStorage.getItem(GPS_CONFIG.cacheKey) || 'null'); } catch (e) { return null; }
}

function getGpsHistory() {
  try {
    const list = JSON.parse(localStorage.getItem(GPS_CONFIG.historyKey) || '[]');
    return Array.isArray(list) ? list : [];
  } catch (e) { return []; }
}

function setCachedGpsLocation(loc) {
  if (!loc) return;
  currentGpsFix = loc;
  localStorage.setItem(GPS_CONFIG.cacheKey, JSON.stringify(loc));
  const list = getGpsHistory();
  list.unshift({ ...loc, userEmail: currentUser?.email || '', palmCode: currentPalmCode || '' });
  localStorage.setItem(GPS_CONFIG.historyKey, JSON.stringify(list.slice(0, 100)));
}

function normalizePosition(pos) {
  return {
    latitude: Number(pos.coords.latitude.toFixed(6)),
    longitude: Number(pos.coords.longitude.toFixed(6)),
    accuracy: Math.round(pos.coords.accuracy || 0),
    altitude: pos.coords.altitude != null ? Number(pos.coords.altitude.toFixed(1)) : null,
    speed: pos.coords.speed != null ? Number(pos.coords.speed.toFixed(2)) : null,
    heading: pos.coords.heading != null ? Number(pos.coords.heading.toFixed(1)) : null,
    updatedAt: new Date().toISOString()
  };
}

function getCurrentGpsOnce(options = GPS_CONFIG.geoOptions) {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve(getCachedGpsLocation());
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => { const loc = normalizePosition(pos); setCachedGpsLocation(loc); resolve(loc); },
      () => resolve(getCachedGpsLocation()),
      options
    );
  });
}

function startGpsWatch() {
  stopGpsWatch();
  if (typeof navigator === 'undefined' || !navigator.geolocation) return;
  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => setCachedGpsLocation(normalizePosition(pos)),
    () => {},
    GPS_CONFIG.geoOptions
  );
}

function stopGpsWatch() {
  if (gpsWatchId !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
    navigator.geolocation.clearWatch(gpsWatchId);
    gpsWatchId = null;
  }
}

async function attachGpsToPalmRecord(record) {
  const loc = currentGpsFix || await getCurrentGpsOnce();
  if (!loc) return record;
  return { ...record, gps: { latitude: loc.latitude, longitude: loc.longitude, accuracy: loc.accuracy, capturedAt: loc.updatedAt } };
}

async function pushWorkerGpsPresence(isOnline = true, forceFreshFix = false) {
  if (!currentUser || isAdmin()) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  const loc = isOnline
    ? (forceFreshFix ? await getCurrentGpsOnce() : (currentGpsFix || await getCurrentGpsOnce()))
    : getCachedGpsLocation();
  const payload = {
    email: currentUser.email,
    name: currentUser.name,
    role: 'worker',
    is_online: Boolean(isOnline),
    latitude: loc ? loc.latitude : null,
    longitude: loc ? loc.longitude : null,
    accuracy: loc ? loc.accuracy : null,
    location_label: loc ? formatGpsCoords(loc.latitude, loc.longitude, loc.accuracy) : (currentLang === 'fr' ? 'Position non partagée' : 'الموقع غير متاح'),
    last_seen: new Date().toISOString()
  };
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/worker_presence?on_conflict=email`, {
      method: 'POST',
      headers: { ...sbHeaders, 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(payload)
    });
  } catch (e) {}
}

function isWorkerGpsOnline(row) {
  if (!row || !row.is_online || !row.last_seen) return false;
  const age = Date.now() - new Date(row.last_seen).getTime();
  return age >= 0 && age <= GPS_CONFIG.onlineWindowMs;
}

async function fetchWorkersGpsPresence() {
  if (!isAdmin()) { renderWorkersGpsCards([]); return; }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) { renderWorkersGpsCards(latestPresenceRows); return; }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/worker_presence?role=eq.worker&select=*&order=last_seen.desc`, { headers: sbHeaders });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows)) {
      latestPresenceRows = rows.filter(r => r.role === 'worker');
      renderWorkersGpsCards(latestPresenceRows);
    }
  } catch (e) {}
}

function renderWorkersGpsCards(rows) {
  const container = document.getElementById('presenceListSection');
  if (!container || !isAdmin()) return;
  const workers = USERS.filter(u => u.role === 'worker');
  const mapByEmail = new Map((rows || []).filter(r => r.role === 'worker').map(r => [r.email, r]));
  const combined = workers.map(u => mapByEmail.get(u.email) || {
    email: u.email, name: u.name, role: 'worker', is_online: false,
    latitude: null, longitude: null, accuracy: null,
    location_label: currentLang === 'fr' ? 'Jamais connecté' : 'لم يتصل بعد', last_seen: null
  });
  container.innerHTML = combined.map(r => {
    const online = isWorkerGpsOnline(r);
    const statusText = online
      ? `<span style="color:#15803d;font-weight:800">● ${currentLang === 'fr' ? 'En ligne' : 'متصل'}</span>`
      : `<span style="color:#b91c1c;font-weight:800">○ ${currentLang === 'fr' ? 'Hors ligne' : 'غير متصل'}</span>`;
    const mapsUrl = buildGoogleMapsUrl(r.latitude, r.longitude);
    const locHtml = mapsUrl
      ? `<a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener" style="color:var(--palm-green);font-weight:700;text-decoration:underline">${escapeHtml(formatGpsCoords(r.latitude, r.longitude, r.accuracy))}</a>`
      : `<span>${escapeHtml(r.location_label || '-')}</span>`;
    const seenStr = r.last_seen ? new Date(r.last_seen).toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit' }) : '-';
    return `
      <div class="mini-box">
        <div class="mini-box-title">👷 ${escapeHtml(r.name)} • ${statusText}</div>
        <div class="mini-box-sub">📍 ${locHtml}</div>
        <div class="mini-box-sub">${currentLang === 'fr' ? 'Dernier signal' : 'آخر تحديث'}: ${escapeHtml(seenStr)}</div>
      </div>
    `;
  }).join('');
}

function startGpsTrackingSession() {
  stopGpsTrackingSession();
  if (!currentUser) return;
  if (isAdmin()) {
    fetchWorkersGpsPresence();
    gpsPresenceTimer = setInterval(() => {
      if (!currentUser || document.hidden || !isAdmin()) return;
      if (document.getElementById('tab-dashboard')?.classList.contains('active')) {
        fetchWorkersGpsPresence();
        checkAndNotifyAdminForWorkerLogins().catch(() => {});
      }
    }, GPS_CONFIG.pollIntervalMs);
  } else {
    startGpsWatch();
    pushWorkerGpsPresence(true, true);
    gpsPresenceTimer = setInterval(() => {
      if (!currentUser || document.hidden || isAdmin()) return;
      pushWorkerGpsPresence(true, false);
    }, GPS_CONFIG.pollIntervalMs);
  }
}

function stopGpsTrackingSession() {
  stopGpsWatch();
  if (gpsPresenceTimer) { clearInterval(gpsPresenceTimer); gpsPresenceTimer = null; }
}

document.addEventListener('visibilitychange', () => {
  if (!currentUser) return;
  if (document.hidden) {
    if (!isAdmin()) pushWorkerGpsPresence(false, false);
  } else {
    if (isAdmin()) fetchWorkersGpsPresence();
    else pushWorkerGpsPresence(true, true);
  }
});

// ===== BOTTOM PANELS ON SCAN TAB =====
function renderScanBottomPanels() {
  const pulseCard = document.getElementById('sessionPulseCard');
  const alertsCard = document.getElementById('fieldAlertsCard');
  const footerEl = document.getElementById('farmupBottomFooter');
  if (!pulseCard && !alertsCard && !footerEl) return;

  const isFr = currentLang === 'fr';
  const isOnline = typeof navigator === 'undefined' ? true : Boolean(navigator.onLine);
  const data = getData();
  const parcelsObj = data.parcels || {};

  let totalCap = 0, totalScanned = 0, notesCount = 0;
  Object.values(parcelsObj).forEach(p => {
    totalCap += parseInt(p.capacity || 250, 10);
    const recs = Array.isArray(p.records) ? p.records : [];
    totalScanned += recs.length;
    recs.forEach(r => { if (r && String(r.note || '').trim().length > 0) notesCount += 1; });
  });

  const remaining = Math.max(0, totalCap - totalScanned);
  const pct = totalCap > 0 ? Math.min(100, Math.round((totalScanned / totalCap) * 100)) : 0;
  const pendingCount = Array.isArray(data.pendingQueue) ? data.pendingQueue.length : 0;

  const pendingBadgeEl = document.getElementById('pendingSyncBadge');
  if (pendingBadgeEl) {
    pendingBadgeEl.textContent = String(pendingCount);
    pendingBadgeEl.style.display = pendingCount > 0 ? 'inline-flex' : 'none';
  }

  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setT('pulseCardTitle', isFr ? '⚡ Activité & progression' : '⚡ نشاط الجلسة والتقدّم الميداني');
  setT('btnJumpDashboard', isFr ? '📊 Tableau de bord' : '📊 لوحة التحكم');
  setT('lblSessionScannedCount', isFr ? 'Enregistrés (session)' : 'مسجّل في الجلسة');
  setT('lblRemainingPalmsCount', isFr ? 'Non scannés' : 'متبقي غير ممسوح');

  animateNumberEl(document.getElementById('sessionScannedCount'), sessionSavedCount, false);
  animateNumberEl(document.getElementById('remainingPalmsCount'), remaining, false);
  const progressBarEl = document.getElementById('sessionProgressBar');
  if (progressBarEl) progressBarEl.style.width = `${pct}%`;

  const miniListEl = document.getElementById('scanRecentMiniList');
  if (miniListEl) {
    const recentItems = (data.scans || []).slice(0, 3);
    if (!recentItems.length) {
      miniListEl.innerHTML = `<div style="font-size:12px;color:var(--text-light)">${isFr ? 'Aucun scan récent enregistré.' : 'لا توجد عمليات مسح مسجلة بعد.'}</div>`;
    } else {
      miniListEl.innerHTML = recentItems.map(item => {
        const jsCode = escapeHtml(escapeJsArg(item.code || ''));
        const jsParcel = escapeHtml(escapeJsArg(item.parcel || 'P1'));
        const jsNum = escapeHtml(escapeJsArg(item.palmNumber || ''));
        const locStr = [item.parcel, item.line, item.palmNumber ? `#${item.palmNumber}` : ''].filter(Boolean).join(' • ');
        const timeStr = item.timestamp ? new Date(item.timestamp).toLocaleTimeString(isFr ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit' }) : '';
        return `
          <button type="button" class="recent-mini-item" onclick="openPalmEditor('${jsCode}','${jsParcel}','${jsNum}')">
            <span><strong>${escapeHtml(item.code)}</strong>${locStr ? ` • ${escapeHtml(locStr)}` : ''}</span>
            <span style="color:var(--text-light);font-weight:700">${Number(item.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))} • ${escapeHtml(timeStr)}</span>
          </button>
        `;
      }).join('');
    }
  }

  setT('alertsCardTitle', isFr ? '🚨 Alertes terrain & notes' : '🚨 تنبيهات الملاحظات والحالة');
  const alertsChipsEl = document.getElementById('scanAlertsChips');
  if (alertsChipsEl) {
    const netChip = isOnline
      ? `<span class="alert-chip ok">${isFr ? '🟢 Connexion active' : '🟢 الاتصال نشط'}</span>`
      : `<span class="alert-chip">${isFr ? '🟠 Mode hors ligne' : '🟠 وضع أوفلاين'}</span>`;
    const queueChip = pendingCount > 0
      ? `<span class="alert-chip">${isFr ? `⏳ ${pendingCount} en attente sync` : `⏳ ${pendingCount} بانتظار المزامنة`}</span>`
      : `<span class="alert-chip ok">${isFr ? '☁️ Sync à jour' : '☁️ المزامنة مكتملة'}</span>`;
    const notesChip = notesCount > 0
      ? `<span class="alert-chip">${isFr ? `📝 ${notesCount} note(s)` : `📝 ${notesCount} نخلة عليها ملاحظة`}</span>`
      : `<span class="alert-chip ok">${isFr ? '✅ Aucune note' : '✅ لا توجد ملاحظات'}</span>`;
    alertsChipsEl.innerHTML = netChip + queueChip + notesChip;
  }

  setT('footerSyncInfo', isFr
    ? (isOnline ? `Supabase • ${totalScanned}/${totalCap} scannés (${pct}%)` : `Supabase • Hors ligne (${pendingCount} en attente)`)
    : (isOnline ? `Supabase • ممسوح ${totalScanned}/${totalCap} (${pct}%)` : `Supabase • أوفلاين (${pendingCount} بالانتظار)`));
  setT('footerBrandInfo', isFr ? 'FarmUp PWA • Gestion palmeraies' : 'FarmUp PWA • إدارة ضيعات النخيل');
}

function extractPalmCodeFromInput(rawInput) {
  const clean = String(rawInput || '').trim();
  if (!clean) return '';
  try {
    if (clean.startsWith('http://') || clean.startsWith('https://')) {
      const urlObj = new URL(clean);
      const paramCode = urlObj.searchParams.get('palm') || urlObj.searchParams.get('code');
      if (paramCode) return paramCode.trim();
    }
  } catch (e) {}
  return clean;
}

function capturePendingPalmFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const palmFromUrl = params.get('palm') || params.get('code');
    if (palmFromUrl) {
      sessionStorage.setItem('farmup_pending_palm', palmFromUrl.trim());
      window.history.replaceState({}, document.title, window.location.origin + window.location.pathname);
    }
  } catch (e) {}
}

function handlePendingPalmAfterAuth() {
  const pending = sessionStorage.getItem('farmup_pending_palm');
  if (pending && currentUser) {
    sessionStorage.removeItem('farmup_pending_palm');
    switchTab('scan');
    setTimeout(() => processScannedCode(pending), 150);
  }
}

function parseCodeParts(code) {
  const clean = String(code || '').trim();
  let parcel = 'P1', line = '', palmNumber = clean;
  const fullMatch = clean.match(/^(P\d+)[-_]?(?:L|Ligne)?(\d+)[-_](\d+)$/i);
  if (fullMatch) {
    return { parcel: fullMatch[1].toUpperCase(), line: 'L' + String(parseInt(fullMatch[2], 10)).padStart(2, '0'), palmNumber: fullMatch[3] };
  }
  const parcelNumMatch = clean.match(/^(P\d+)[-_](\d+)$/i);
  if (parcelNumMatch) return { parcel: parcelNumMatch[1].toUpperCase(), line: '', palmNumber: parcelNumMatch[2] };
  const pOnly = clean.match(/^(P\d+)/i);
  if (pOnly) parcel = pOnly[1].toUpperCase();
  return { parcel, line, palmNumber };
}

function syncLocationMeta() {
  const p = (document.getElementById('palmParcelInput').value || 'P1').trim().toUpperCase();
  const rawLine = (document.getElementById('palmLineInput').value || '').trim();
  if (rawLine) {
    const lNum = rawLine.replace(/^L/i, '');
    document.getElementById('palmLineInput').value = /^\d+$/.test(lNum) ? 'L' + String(parseInt(lNum, 10)).padStart(2, '0') : rawLine.toUpperCase();
  }
  document.getElementById('palmParcelInput').value = p;
}

// ===== 4 BOXES WORKFLOW =====
function backToFourBoxes() {
  activeStepBox = '';
  document.getElementById('stepBoxPanel').style.display = 'none';
  document.getElementById('fourBoxesMenu').style.display = 'grid';
  updateFourBoxesStatus();
}

function openPalmStepBox(stepName) {
  activeStepBox = stepName;
  document.getElementById('fourBoxesMenu').style.display = 'none';
  document.getElementById('stepBoxPanel').style.display = 'block';
  ['cleaning_net', 'pollination', 'production', 'notes'].forEach(key => {
    const el = document.getElementById('stepPanel_' + key);
    if (el) el.style.display = (key === stepName) ? 'block' : 'none';
  });
  const titles = {
    cleaning_net: currentLang === 'fr' ? '🧹 Nettoyage & Filet' : '🧹 التنقية والشبكة',
    pollination: currentLang === 'fr' ? '🌼 Pollinisation' : '🌼 التلقيح',
    production: currentLang === 'fr' ? '🌴 Production & Variété' : '🌴 الإنتاج والصنف',
    notes: currentLang === 'fr' ? '📝 Notes & Chute des fruits' : '📝 الملاحظات وتساقط الثمار'
  };
  document.getElementById('activeStepTitle').textContent = titles[stepName] || '';
}

function appendQuickNote(text) {
  const ta = document.getElementById('palmNoteInput');
  if (!ta) return;
  const cur = ta.value.trim();
  ta.value = cur ? `${cur} • ${text}` : text;
  updateFourBoxesStatus();
}

function updateFourBoxesStatus() {
  const clean = document.getElementById('palmCleaning')?.value || '-';
  const net = document.getElementById('palmNet')?.value || '-';
  const poll = document.getElementById('palmPollination')?.value || '-';
  const varName = document.getElementById('palmVariety')?.value || '-';
  const bSum = Math.max(totalBunches, bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8);
  const noteTxt = (document.getElementById('palmNoteInput')?.value || '').trim();
  const s1 = document.getElementById('box1Status'), s2 = document.getElementById('box2Status'), s3 = document.getElementById('box3Status'), s4 = document.getElementById('box4Status');
  if (s1) s1.textContent = `${clean} • ${net}`;
  if (s2) s2.textContent = `${poll} (${pollCount})`;
  if (s3) s3.textContent = `${varName} • ${bSum} ${currentLang === 'fr' ? 'régimes' : 'عراجين'}`;
  if (s4) s4.textContent = noteTxt ? `✓ ${noteTxt.slice(0, 24)}${noteTxt.length > 24 ? '...' : ''}` : (currentLang === 'fr' ? 'Aucune note' : 'بدون ملاحظة');
}

// ===== LOCAL STORAGE, OFFLINE QUEUE & SUPABASE SYNC =====
function emptyStore() {
  return { parcels: JSON.parse(JSON.stringify(DEFAULT_PARCELS)), scans: [], lastScanned: null, pendingQueue: [] };
}

function getData() {
  const d = localStorage.getItem('farmup_data');
  if (!d) { const fresh = emptyStore(); localStorage.setItem('farmup_data', JSON.stringify(fresh)); return fresh; }
  const parsed = JSON.parse(d);
  if (!parsed.parcels) parsed.parcels = JSON.parse(JSON.stringify(DEFAULT_PARCELS));
  Object.keys(DEFAULT_PARCELS).forEach(k => {
    if (!parsed.parcels[k]) parsed.parcels[k] = { ...DEFAULT_PARCELS[k], records: [] };
    else if (!parsed.parcels[k].capacity) parsed.parcels[k].capacity = DEFAULT_PARCELS[k].capacity;
  });
  if (!Array.isArray(parsed.scans)) parsed.scans = [];
  if (!Array.isArray(parsed.pendingQueue)) parsed.pendingQueue = [];
  return parsed;
}

function saveData(data) {
  localStorage.setItem('farmup_data', JSON.stringify(data));
  renderScanBottomPanels();
}

function enqueuePendingRecord(record) {
  const data = getData();
  const filtered = (data.pendingQueue || []).filter(item => item.code !== record.code);
  filtered.push({ ...record, queuedAt: new Date().toISOString() });
  data.pendingQueue = filtered;
  saveData(data);
}

function removeFromPendingQueue(code) {
  const data = getData();
  data.pendingQueue = (data.pendingQueue || []).filter(item => item.code !== code);
  saveData(data);
}

function parseMetaFromRow(row) {
  let r1_2 = 0, r2_5 = 0, r5_8 = 0, line = '', palmNumber = '', worker = 'فريق الضيعة', note = '';
  if (typeof row.cleaning_status === 'string' && row.cleaning_status.includes('|')) {
    const meta = row.cleaning_status.split('|').slice(1).join('|');
    const m1 = meta.match(/R1_2:(\d+)/i) || meta.match(/G:(\d+)/i);
    const m2 = meta.match(/R2_5:(\d+)/i) || meta.match(/M:(\d+)/i);
    const m3 = meta.match(/R5_8:(\d+)/i) || meta.match(/P:(\d+)/i);
    const mLine = meta.match(/LN:([^;|]+)/i);
    const mNum = meta.match(/PN:([^;|]+)/i);
    const mWorker = meta.match(/W:([^;|]+)/i);
    const mNote = meta.match(/NT:([^|]+)/i);
    const safeDecode = (val) => { try { return decodeURIComponent(val); } catch (e) { return val; } };
    if (m1) r1_2 = parseInt(m1[1], 10) || 0;
    if (m2) r2_5 = parseInt(m2[1], 10) || 0;
    if (m3) r5_8 = parseInt(m3[1], 10) || 0;
    if (mLine && mLine[1]) line = safeDecode(mLine[1].trim());
    if (mNum && mNum[1]) palmNumber = safeDecode(mNum[1].trim());
    if (mWorker && mWorker[1]) worker = safeDecode(mWorker[1].trim());
    if (mNote && mNote[1]) note = safeDecode(mNote[1].trim());
  }
  if (!r1_2 && !r2_5 && !r5_8 && Number(row.bunch_count) > 0) r2_5 = parseInt(row.bunch_count, 10) || 0;
  const parsedCode = parseCodeParts(row.palm_code);
  if (!line) line = parsedCode.line;
  if (!palmNumber) palmNumber = parsedCode.palmNumber;
  return { line, palmNumber, worker, note, totalBunches: Math.max(parseInt(row.bunch_count || 0, 10) || 0, r1_2 + r2_5 + r5_8), ranges: { r1_2, r2_5, r5_8 } };
}

function cleanStatusText(raw) {
  if (!raw) return 'منقية';
  return String(raw).split('|')[0].trim() || 'منقية';
}

async function upsertPalmToSupabase(record) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('OFFLINE');
  const r = record.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
  const totalB = Number(record.totalBunches || (r.r1_2 + r.r2_5 + r.r5_8) || 0);
  const safeClean = String(record.cleaning || 'منقية').replace(/[|;]/g, ' ').trim();
  const safeLine = encodeURIComponent(String(record.line || '').replace(/[|;]/g, ' ').trim());
  const safeNum = encodeURIComponent(String(record.palmNumber || '').replace(/[|;]/g, ' ').trim());
  const safeWorker = encodeURIComponent(String(record.worker || 'عامل').replace(/[|;]/g, ' ').trim());
  const safeNote = encodeURIComponent(String(record.note || '').replace(/\|/g, ' ').slice(0, 240));
  const encodedCleaning = `${safeClean}|R1_2:${r.r1_2};R2_5:${r.r2_5};R5_8:${r.r5_8};LN:${safeLine};PN:${safeNum};W:${safeWorker};NT:${safeNote}`;
  const payload = {
    palm_code: record.code,
    parcel: record.parcel || 'P1',
    variety: record.variety,
    net_status: record.net,
    pollinated: record.pollination,
    cleaning_status: encodedCleaning,
    pollination_count: parseInt(record.pollCount || 0, 10),
    bunch_count: totalB,
    estimated_weight: Number(record.weight || 0),
    updated_at: record.timestamp || new Date().toISOString()
  };
  const res = await fetch(`${SUPABASE_URL}/rest/v1/palms?on_conflict=palm_code`, {
    method: 'POST',
    headers: { ...sbHeaders, 'Prefer': 'resolution=merge-duplicates,return=representation' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(await res.text() || `HTTP ${res.status}`);
  return await res.json();
}

// ===== LOCAL & WEB PUSH NOTIFICATIONS =====
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map(c => c.charCodeAt(0)));
}

async function savePushSubscriptionToSupabase(subscription) {
  if (!currentUser || !isAdmin() || !subscription) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  const subJson = subscription.toJSON ? subscription.toJSON() : subscription;
  const endpoint = subJson.endpoint || subscription.endpoint || '';
  if (!endpoint) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${WEB_PUSH_SUBSCRIPTIONS_TABLE}?on_conflict=endpoint`, {
      method: 'POST',
      headers: { ...sbHeaders, 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ endpoint, admin_email: currentUser.email, admin_name: currentUser.name, subscription: subJson, user_agent: navigator.userAgent || '', updated_at: new Date().toISOString() })
    });
    return res.ok;
  } catch (e) { return false; }
}

async function subscribeAdminToPush(forcePrompt = false) {
  if (!currentUser || !isAdmin() || !WEB_PUSH_PUBLIC_KEY) return null;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return null;
  try {
    let perm = 'Notification' in window ? Notification.permission : 'denied';
    if (perm === 'default' && forcePrompt) perm = await Notification.requestPermission();
    if (perm !== 'granted') return null;
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(WEB_PUSH_PUBLIC_KEY) });
    await savePushSubscriptionToSupabase(sub);
    return sub;
  } catch (e) { return null; }
}

async function requestFarmUpNotificationPermission() {
  if (!('Notification' in window)) return 'unsupported';
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    if (isAdmin()) await subscribeAdminToPush(true);
    await showFarmUpNotification(
      currentLang === 'fr' ? 'Notifications activées' : 'تم تفعيل إشعارات FarmUp',
      currentLang === 'fr' ? 'Vous serez alerté lors de la synchronisation et des notes urgentes.' : 'غادي يوصلك تنبيه عند مزامنة النخيل أو تسجيل ملاحظات طارئة.'
    );
  }
  return perm;
}

async function showFarmUpNotification(title, body) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, { body, icon: './icon.png', badge: './icon.png', vibrate: [200, 100, 200] });
    } else {
      new Notification(title, { body, icon: './icon.png' });
    }
  } catch (e) {}
}

function isUrgentPalmNote(noteText) {
  const txt = String(noteText || '').toLowerCase();
  return txt.includes('chute') || txt.includes('تساقط') || txt.includes('مرض') || txt.includes('آفة') || txt.includes('maladie') || txt.includes('ravageur');
}

async function flushPendingQueue() {
  if (isFlushingQueue || (typeof navigator !== 'undefined' && navigator.onLine === false)) return;
  const queue = [...(getData().pendingQueue || [])];
  if (!queue.length) return;
  isFlushingQueue = true;
  let syncedCount = 0;
  try {
    for (const item of queue) {
      try { await upsertPalmToSupabase(item); removeFromPendingQueue(item.code); syncedCount += 1; } catch (e) { break; }
    }
    if (syncedCount > 0) {
      await syncFromSupabase();
      await showFarmUpNotification(
        currentLang === 'fr' ? 'Synchronisation FarmUp terminée' : 'تمت مزامنة FarmUp بنجاح',
        currentLang === 'fr' ? `${syncedCount} palmier(s) envoyé(s).` : `تم إرسال ${syncedCount} نخلة إلى لوحة التحكم.`
      );
    }
  } finally { isFlushingQueue = false; renderScanBottomPanels(); }
}

async function manualSyncNow() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    showToast(currentLang === 'fr' ? 'Hors ligne — enregistré localement' : 'لا يوجد اتصال — البيانات محفوظة محلياً', false);
    return;
  }
  const btn = document.getElementById('btnSyncNow');
  if (btn) btn.disabled = true;
  try {
    await flushPendingQueue();
    const ok = await syncFromSupabase();
    renderScanBottomPanels();
    hapticFeedback(25);
    showToast(ok ? (currentLang === 'fr' ? 'Synchronisation terminée' : 'تمت المزامنة بنجاح') : (currentLang === 'fr' ? 'Échec de synchronisation' : 'تعذّرت المزامنة حالياً'), ok);
  } finally { if (btn) btn.disabled = false; }
}

async function syncFromSupabase() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/palms?select=*&order=updated_at.desc`, { headers: sbHeaders });
    if (!res.ok) return false;
    const rows = await res.json();
    if (!Array.isArray(rows)) return false;

    const localData = getData();
    const mergedParcels = JSON.parse(JSON.stringify(DEFAULT_PARCELS));
    Object.keys(localData.parcels || {}).forEach(k => {
      mergedParcels[k] = { name: k, capacity: localData.parcels[k]?.capacity || 250, initialKg: localData.parcels[k]?.initialKg || 0, records: [] };
    });

    const scans = [], seenCodes = new Set();
    rows.forEach(row => {
      const code = row.palm_code;
      if (!code) return;
      seenCodes.add(code);
      const meta = parseMetaFromRow(row);
      const parcelPrefix = (row.parcel || '').trim().toUpperCase() || parseCodeParts(code).parcel || 'P1';
      if (!mergedParcels[parcelPrefix]) mergedParcels[parcelPrefix] = { name: parcelPrefix, capacity: 250, initialKg: 0, records: [] };
      const calcWeight = meta.ranges.r1_2 * RANGE_WEIGHTS.r1_2 + meta.ranges.r2_5 * RANGE_WEIGHTS.r2_5 + meta.ranges.r5_8 * RANGE_WEIGHTS.r5_8;
      const weight = Number(row.estimated_weight) > 0 ? Number(row.estimated_weight) : calcWeight;
      const ts = row.updated_at || new Date().toISOString();
      const record = {
        code, parcel: parcelPrefix, line: meta.line, palmNumber: meta.palmNumber,
        variety: row.variety || 'مجهول', net: row.net_status || 'كاينة شبكة', pollination: row.pollinated || 'ملقحة',
        pollCount: parseInt(row.pollination_count || 0, 10), cleaning: cleanStatusText(row.cleaning_status),
        note: meta.note || '', totalBunches: meta.totalBunches, ranges: meta.ranges,
        weight, worker: meta.worker, workerRole: 'worker', timestamp: ts
      };
      mergedParcels[parcelPrefix].records.push(record);
      scans.push({ code, weight, parcel: parcelPrefix, line: meta.line, palmNumber: meta.palmNumber, worker: meta.worker, timestamp: ts });
    });

    (localData.pendingQueue || []).forEach(pendingRec => {
      const pPrefix = pendingRec.parcel || parseCodeParts(pendingRec.code).parcel || 'P1';
      if (!mergedParcels[pPrefix]) mergedParcels[pPrefix] = { name: pPrefix, capacity: 250, initialKg: 0, records: [] };
      const idx = mergedParcels[pPrefix].records.findIndex(r => r.code === pendingRec.code);
      if (idx >= 0) mergedParcels[pPrefix].records[idx] = pendingRec;
      else mergedParcels[pPrefix].records.push(pendingRec);
      if (!seenCodes.has(pendingRec.code)) {
        scans.push({ code: pendingRec.code, weight: pendingRec.weight, parcel: pPrefix, line: pendingRec.line, palmNumber: pendingRec.palmNumber, worker: pendingRec.worker || 'عامل', timestamp: pendingRec.timestamp });
      }
    });

    scans.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    saveData({
      parcels: mergedParcels,
      scans: scans.slice(0, 50),
      lastScanned: scans[0] ? (mergedParcels[scans[0].parcel]?.records.find(r => r.code === scans[0].code) || localData.lastScanned) : localData.lastScanned,
      pendingQueue: localData.pendingQueue || []
    });
    restoreLastScanned();
    if (document.getElementById('tab-dashboard')?.classList.contains('active')) refreshDashboard();
    return true;
  } catch (e) { return false; }
}

// ===== ADMIN LOGIN + LOCATION ALERTS FOR NON-ADMIN USERS =====
function getLocalLoginAlerts() {
  try { const raw = JSON.parse(localStorage.getItem(GPS_CONFIG.localAlertsKey) || '[]'); return Array.isArray(raw) ? raw : []; } catch (e) { return []; }
}

function getSeenAlertIds() {
  try { const raw = JSON.parse(localStorage.getItem(GPS_CONFIG.seenAlertsKey) || '[]'); return new Set(Array.isArray(raw) ? raw : []); } catch (e) { return new Set(); }
}

function markAlertIdsSeen(ids) {
  const seen = getSeenAlertIds();
  (ids || []).forEach(id => seen.add(String(id)));
  localStorage.setItem(GPS_CONFIG.seenAlertsKey, JSON.stringify([...seen].slice(-200)));
}

async function recordNonAdminLoginAlert() {
  if (!currentUser || isAdmin()) return;
  const loc = await getCurrentGpsOnce();
  const alertEntry = {
    id: `${currentUser.email}_${Date.now()}`,
    email: currentUser.email, name: currentUser.name, role: currentUser.role || 'worker',
    latitude: loc ? loc.latitude : null, longitude: loc ? loc.longitude : null, accuracy: loc ? loc.accuracy : null,
    location_label: loc ? formatGpsCoords(loc.latitude, loc.longitude, loc.accuracy) : (currentLang === 'fr' ? 'Position indisponible' : 'الموقع غير متاح'),
    logged_in_at: new Date().toISOString()
  };
  const existingLocal = getLocalLoginAlerts();
  existingLocal.unshift(alertEntry);
  localStorage.setItem(GPS_CONFIG.localAlertsKey, JSON.stringify(existingLocal.slice(0, 100)));
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/worker_login_alerts`, {
        method: 'POST', headers: { ...sbHeaders, 'Prefer': 'return=minimal' }, body: JSON.stringify(alertEntry)
      });
    } catch (e) {}
  }
}

async function checkAndNotifyAdminForWorkerLogins() {
  if (!currentUser || !isAdmin()) return;
  let remoteAlerts = [];
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/worker_login_alerts?select=*&order=logged_in_at.desc&limit=30`, { headers: sbHeaders });
      if (res.ok) { const rows = await res.json(); if (Array.isArray(rows)) remoteAlerts = rows; }
    } catch (e) {}
  }
  const mergedMap = new Map();
  [...remoteAlerts, ...getLocalLoginAlerts()].forEach(item => {
    if (!item || item.email === currentUser.email || item.role === 'admin') return;
    const key = item.id || `${item.email}_${item.logged_in_at}`;
    if (!mergedMap.has(key)) mergedMap.set(key, { ...item, id: key });
  });
  const nonAdminAlerts = [...mergedMap.values()].sort((a, b) => new Date(b.logged_in_at || 0) - new Date(a.logged_in_at || 0));
  renderAdminLoginAlertsBanner(nonAdminAlerts.slice(0, 5));

  const seenIds = getSeenAlertIds();
  const unseen = nonAdminAlerts.filter(a => !seenIds.has(String(a.id)));
  if (!unseen.length) return;
  markAlertIdsSeen(unseen.map(a => a.id));

  if ('Notification' in window && Notification.permission === 'default') {
    try { await Notification.requestPermission(); } catch (e) {}
  }
  const latest = unseen[0];
  const locSummary = (latest.latitude != null && latest.longitude != null) ? formatGpsCoords(latest.latitude, latest.longitude) : (latest.location_label || '-');
  const title = unseen.length > 1
    ? (currentLang === 'fr' ? `${unseen.length} connexions d'équipe` : `${unseen.length} عمليات دخول جديدة للعمال`)
    : (currentLang === 'fr' ? `Connexion : ${latest.name}` : `دخول جديد: ${latest.name}`);
  const body = currentLang === 'fr' ? `${latest.name} (${latest.email}) • ${locSummary}` : `${latest.name} (${latest.email}) • الموقع: ${locSummary}`;
  await showFarmUpNotification(title, body);
  showToast(title, true);
}

function renderAdminLoginAlertsBanner(alerts) {
  if (!isAdmin()) return;
  const presenceCard = document.getElementById('presenceCardTitle')?.closest('.card');
  if (!presenceCard) return;
  let box = document.getElementById('adminLoginAlertsBox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'adminLoginAlertsBox';
    box.style.marginBottom = '12px';
    presenceCard.insertBefore(box, document.getElementById('presenceListSection'));
  }
  if (!alerts || !alerts.length) { box.innerHTML = ''; return; }
  box.innerHTML = alerts.map(a => {
    const timeStr = a.logged_in_at ? new Date(a.logged_in_at).toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit' }) : '-';
    const mapsUrl = buildGoogleMapsUrl(a.latitude, a.longitude);
    const mapHtml = mapsUrl
      ? `<a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener" style="color:var(--palm-green);font-weight:700;text-decoration:underline">${escapeHtml(formatGpsCoords(a.latitude, a.longitude))}</a>`
      : `<span>${escapeHtml(a.location_label || '-')}</span>`;
    return `<div class="alert-pill" style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span>🔔 <strong>${escapeHtml(a.name)}</strong> (${escapeHtml(a.email)}) • ${mapHtml}</span><span style="font-size:11px;opacity:0.85">${escapeHtml(timeStr)}</span></div>`;
  }).join('');
}

// ===== AUTH & ROLE VISIBILITY =====
function applyRolePermissions() {
  const admin = isAdmin();
  const qrTabBtn = document.getElementById('qrGenTabBtn');
  const qrTabContent = document.getElementById('tab-qrgen');
  if (qrTabBtn) qrTabBtn.style.display = admin ? 'inline-block' : 'none';
  if (!admin && qrTabContent && qrTabContent.classList.contains('active')) switchTab('scan');
  document.getElementById('adminSection').style.display = admin ? 'block' : 'none';
  const presenceCard = document.getElementById('presenceCardTitle')?.closest('.card');
  if (presenceCard) presenceCard.style.display = admin ? 'block' : 'none';
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const user = USERS.find(u => u.email === email && u.password === password);
  if (user) {
    currentUser = user;
    localStorage.setItem('farmup_user', JSON.stringify(user));
    showApp();
  } else {
    document.getElementById('loginError').style.display = 'block';
    setTimeout(() => document.getElementById('loginError').style.display = 'none', 3000);
  }
}

async function handleLogout() {
  stopGpsTrackingSession();
  if (!isAdmin()) await pushWorkerGpsPresence(false, false);
  currentUser = null;
  localStorage.removeItem('farmup_user');
  stopScanner();
  document.getElementById('mainApp').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
}

function showApp() {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'block';
  document.getElementById('userBadge').textContent = currentUser.name + ' • ' + (isAdmin() ? t('roleAdmin') : t('roleWorker'));
  applyRolePermissions();
  applyLanguageUI();
  refreshDashboard();
  restoreLastScanned();
  renderScanBottomPanels();
  startGpsTrackingSession();

  if (!isAdmin()) recordNonAdminLoginAlert().catch(() => {});
  else { subscribeAdminToPush(false).catch(() => {}); checkAndNotifyAdminForWorkerLogins().catch(() => {}); }

  flushPendingQueue().then(() => syncFromSupabase());
  handlePendingPalmAfterAuth();
}

function checkAuth() {
  const saved = localStorage.getItem('farmup_user');
  if (saved) { currentUser = JSON.parse(saved); showApp(); }
}

// ===== TABS =====
function switchTab(tab) {
  if (tab === 'qrgen' && !isAdmin()) tab = 'scan';
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  const activeBtn = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  if (tab === 'scan') renderScanBottomPanels();
  if (tab === 'dashboard') {
    refreshDashboard();
    pulseOdometerContainers();
    if (isAdmin()) { subscribeAdminToPush(false).catch(() => {}); fetchWorkersGpsPresence(); checkAndNotifyAdminForWorkerLogins().catch(() => {}); }
    flushPendingQueue().then(() => syncFromSupabase());
  }
  if (tab !== 'scan') stopScanner();
}

// ===== SCANNER =====
function startScanner() {
  if (scannerRunning) { stopScanner(); return; }
  if (typeof Html5Qrcode === 'undefined') return;
  scanner = new Html5Qrcode("qr-reader");
  scanner.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 250, height: 250 } }, (decodedText) => {
    processScannedCode(decodedText);
    stopScanner();
  }, () => {}).then(() => {
    scannerRunning = true;
    document.getElementById('startScanBtn').textContent = t('stopScanBtn');
  }).catch(() => {});
}

function stopScanner() {
  if (scanner && scannerRunning) {
    scanner.stop().then(() => {
      scannerRunning = false;
      document.getElementById('startScanBtn').textContent = t('startScanBtn');
    }).catch(() => {});
  }
}

function submitManualCode() {
  const code = document.getElementById('manualCode').value.trim();
  if (!code) return;
  processScannedCode(code);
  document.getElementById('manualCode').value = '';
}

function simulateScan(code) { processScannedCode(code); }

function renderBunchUI() {
  animateNumberEl(document.getElementById('totalBunchesCount'), totalBunches, true);
  animateNumberEl(document.getElementById('count_r1_2'), bunchRanges.r1_2, false);
  animateNumberEl(document.getElementById('count_r2_5'), bunchRanges.r2_5, false);
  animateNumberEl(document.getElementById('count_r5_8'), bunchRanges.r5_8, false);
  const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
  const noteEl = document.getElementById('bunchDistributionNote');
  noteEl.classList.remove('warn');
  if (distributed > totalBunches) {
    noteEl.classList.add('warn');
    noteEl.textContent = currentLang === 'fr' ? `Attention : ${distributed} répartis pour ${totalBunches} régimes` : `تنبيه: وزّعت ${distributed} عراجين بينما العدد المحدد هو ${totalBunches}`;
  } else if (totalBunches > 0 && distributed < totalBunches) {
    noteEl.textContent = currentLang === 'fr' ? `Réparti : ${distributed} / ${totalBunches} (reste ${totalBunches - distributed})` : `الموزّع: ${distributed} من أصل ${totalBunches} عرجون (باقي ${totalBunches - distributed} للتوزيع)`;
  } else {
    noteEl.textContent = currentLang === 'fr' ? `Réparti : ${distributed} / ${totalBunches} régimes` : `الموزّع: ${distributed} من أصل ${totalBunches} عرجون`;
  }
  updateFourBoxesStatus();
}

function openPalmEditor(code, fallbackParcel = 'P1', fallbackNum = '') { switchTab('scan'); processScannedCode(code, fallbackParcel, fallbackNum); }

function processScannedCode(code, fallbackParcel = '', fallbackNum = '') {
  code = extractPalmCodeFromInput(code);
  if (!code) return;
  currentPalmCode = code;
  const parsed = parseCodeParts(code);
  totalBunches = 0; bunchRanges = { r1_2: 0, r2_5: 0, r5_8: 0 }; pollCount = 0;
  let parcelVal = fallbackParcel || parsed.parcel, lineVal = parsed.line, numVal = fallbackNum || parsed.palmNumber;
  const data = getData();
  let existing = null;
  Object.values(data.parcels || {}).forEach(p => { const found = (p.records || []).find(r => r.code === code); if (found) existing = found; });
  if (existing) {
    parcelVal = existing.parcel || parcelVal; lineVal = existing.line || lineVal; numVal = existing.palmNumber || numVal;
    bunchRanges = { ...(existing.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 }) };
    totalBunches = Math.max(existing.totalBunches || 0, bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8);
    pollCount = existing.pollCount || 0;
    document.getElementById('palmVariety').value = existing.variety || 'مجهول';
    document.getElementById('palmNet').value = existing.net || 'كاينة شبكة';
    document.getElementById('palmPollination').value = existing.pollination || 'ملقحة';
    document.getElementById('palmCleaning').value = existing.cleaning || 'منقية';
    document.getElementById('palmNoteInput').value = existing.note || '';
  } else {
    document.getElementById('palmVariety').value = 'مجهول';
    document.getElementById('palmNet').value = 'كاينة شبكة';
    document.getElementById('palmPollination').value = 'ملقحة';
    document.getElementById('palmCleaning').value = 'منقية';
    document.getElementById('palmNoteInput').value = '';
  }
  document.getElementById('palmParcelInput').value = parcelVal;
  document.getElementById('palmLineInput').value = lineVal;
  document.getElementById('palmNumberInput').value = numVal;
  document.getElementById('currentPalmCode').textContent = code;
  animateNumberEl(document.getElementById('pollCount'), pollCount, false);
  backToFourBoxes(); renderBunchUI();
  document.getElementById('palmFormCard').style.display = 'block';
  document.getElementById('palmFormCard').scrollIntoView({ behavior: 'smooth' });
}

// ===== COUNTERS =====
function updateTotalBunches(delta) {
  totalBunches = Math.max(0, totalBunches + delta);
  const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
  if (distributed > totalBunches) {
    let excess = distributed - totalBunches;
    ['r5_8', 'r2_5', 'r1_2'].forEach(k => { const take = Math.min(bunchRanges[k], excess); bunchRanges[k] -= take; excess -= take; });
  }
  renderBunchUI();
}

function updateRangeCount(rangeKey, delta) {
  if (delta > 0) {
    const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
    if (distributed + 1 > totalBunches) totalBunches = distributed + 1;
    bunchRanges[rangeKey] += 1;
  } else bunchRanges[rangeKey] = Math.max(0, bunchRanges[rangeKey] - 1);
  renderBunchUI();
}

function updatePollCount(delta) {
  pollCount = Math.max(0, pollCount + delta);
  animateNumberEl(document.getElementById('pollCount'), pollCount, false);
  updateFourBoxesStatus();
}

// ===== SAVE PALM RECORD =====
async function savePalmRecord(stayInForm = false) {
  if (!currentPalmCode) return;
  const data = getData();
  const parcelPrefix = (document.getElementById('palmParcelInput').value || 'P1').trim().toUpperCase();
  const rawLine = (document.getElementById('palmLineInput').value || '').trim();
  const lNum = rawLine.replace(/^L/i, '');
  const lineVal = rawLine ? (/^\d+$/.test(lNum) ? 'L' + String(parseInt(lNum, 10)).padStart(2, '0') : rawLine.toUpperCase()) : '';
  const palmNumberVal = (document.getElementById('palmNumberInput').value || '').trim();
  const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
  const weight = bunchRanges.r1_2 * RANGE_WEIGHTS.r1_2 + bunchRanges.r2_5 * RANGE_WEIGHTS.r2_5 + bunchRanges.r5_8 * RANGE_WEIGHTS.r5_8;

  if (!data.parcels[parcelPrefix]) data.parcels[parcelPrefix] = { name: parcelPrefix, capacity: 250, initialKg: 0, records: [] };

  let record = {
    code: currentPalmCode, parcel: parcelPrefix, line: lineVal, palmNumber: palmNumberVal,
    variety: document.getElementById('palmVariety').value, net: document.getElementById('palmNet').value,
    pollination: document.getElementById('palmPollination').value, pollCount,
    cleaning: document.getElementById('palmCleaning').value,
    note: (document.getElementById('palmNoteInput')?.value || '').trim(),
    totalBunches: Math.max(totalBunches, distributed), ranges: { ...bunchRanges },
    weight, worker: currentUser ? currentUser.name : 'عامل', workerRole: currentUser ? currentUser.role : 'worker',
    timestamp: new Date().toISOString()
  };

  record = await attachGpsToPalmRecord(record);

  Object.keys(data.parcels).forEach(pKey => {
    if (pKey !== parcelPrefix && Array.isArray(data.parcels[pKey].records)) {
      data.parcels[pKey].records = data.parcels[pKey].records.filter(r => r.code !== currentPalmCode);
    }
  });
  const existingIdx = data.parcels[parcelPrefix].records.findIndex(r => r.code === currentPalmCode);
  if (existingIdx >= 0) data.parcels[parcelPrefix].records[existingIdx] = record;
  else data.parcels[parcelPrefix].records.push(record);

  data.scans.unshift({ code: currentPalmCode, weight, parcel: parcelPrefix, line: lineVal, palmNumber: palmNumberVal, worker: record.worker, timestamp: record.timestamp });
  if (data.scans.length > 50) data.scans = data.scans.slice(0, 50);
  data.lastScanned = record;
  if (!stayInForm) sessionSavedCount += 1;

  saveData(data);
  enqueuePendingRecord(record);
  updateLastScanned(record);
  backToFourBoxes();
  if (!stayInForm) { document.getElementById('palmFormCard').style.display = 'none'; currentPalmCode = ''; }

  hapticFeedback(35);
  showToast(currentLang === 'fr' ? 'Enregistré' : 'تم الحفظ', true);

  if (isUrgentPalmNote(record.note)) {
    showFarmUpNotification(currentLang === 'fr' ? `Alerte palmier ${record.code}` : `تنبيه نخلة ${record.code}`, `${record.parcel}${record.line ? ' • ' + record.line : ''} — ${record.note}`);
  }
  if (!isAdmin()) pushWorkerGpsPresence(true, false).catch(() => {});
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try { await flushPendingQueue(); await syncFromSupabase(); } catch (err) {}
  }
}

// ===== LAST SCANNED =====
function updateLastScanned(record) {
  const card = document.getElementById('lastScannedCard');
  if (!card) return;
  card.style.display = 'block';
  document.getElementById('lastScannedCode').textContent = record.code;
  document.getElementById('lastScannedIdentifiant').textContent = `${currentLang === 'fr' ? 'ID' : 'المعرّف'}: ${record.code}`;
  const bCount = record.totalBunches || ((record.ranges?.r1_2 || 0) + (record.ranges?.r2_5 || 0) + (record.ranges?.r5_8 || 0));
  const isFr = currentLang === 'fr';
  const chips = [];
  if (record.parcel) chips.push(`<span class="meta-chip">📍 ${escapeHtml(record.parcel)}</span>`);
  if (record.line) chips.push(`<span class="meta-chip">📏 ${escapeHtml(record.line)}</span>`);
  if (record.palmNumber) chips.push(`<span class="meta-chip">#${escapeHtml(record.palmNumber)}</span>`);
  if (record.variety) chips.push(`<span class="meta-chip">🌴 ${escapeHtml(record.variety)}</span>`);
  chips.push(`<span class="meta-chip">${isFr ? 'Régimes' : 'عراجين'}: <strong>${bCount}</strong></span>`);
  chips.push(`<span class="meta-chip"><strong>${Number(record.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))}</strong> (${kgToTonage(record.weight)} ${escapeHtml(t('tonUnit'))})</span>`);
  const noteHtml = record.note ? `<div class="${isUrgentPalmNote(record.note) ? 'alert-chip' : 'meta-chip'}" style="margin-top:6px">📝 ${escapeHtml(record.note)}</div>` : '';
  document.getElementById('lastScannedDetails').innerHTML = `<div class="last-scanned-meta">${chips.join('')}</div>${noteHtml}`;
}

function restoreLastScanned() {
  const data = getData();
  if (data.lastScanned) updateLastScanned(data.lastScanned);
}

function editLastScanned() {
  const data = getData();
  if (!data.lastScanned) return;
  const r = data.lastScanned;
  currentPalmCode = r.code;
  const parsed = parseCodeParts(r.code);
  document.getElementById('palmParcelInput').value = r.parcel || parsed.parcel;
  document.getElementById('palmLineInput').value = r.line || parsed.line;
  document.getElementById('palmNumberInput').value = r.palmNumber || parsed.palmNumber;
  bunchRanges = { ...(r.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 }) };
  totalBunches = Math.max(r.totalBunches || 0, bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8);
  pollCount = r.pollCount || 0;
  document.getElementById('currentPalmCode').textContent = r.code;
  animateNumberEl(document.getElementById('pollCount'), pollCount, false);
  document.getElementById('palmVariety').value = r.variety || 'مجهول';
  document.getElementById('palmNet').value = r.net || 'كاينة شبكة';
  document.getElementById('palmPollination').value = r.pollination || 'ملقحة';
  document.getElementById('palmCleaning').value = r.cleaning || 'منقية';
  document.getElementById('palmNoteInput').value = r.note || '';
  backToFourBoxes(); renderBunchUI();
  document.getElementById('palmFormCard').style.display = 'block';
  document.getElementById('palmFormCard').scrollIntoView({ behavior: 'smooth' });
}

// ===== DASHBOARD & SQUARE MAP =====
function populateParcelFilterOptions(parcels) {
  const sel = document.getElementById('filterParcel'), expSel = document.getElementById('exportParcel');
  const sortedNames = Object.keys(parcels).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const pPrefix = currentLang === 'fr' ? 'Parcelle' : 'القطعة';
  if (sel) {
    const prev = sel.value || 'ALL';
    const allLabel = currentLang === 'fr' ? `Toutes parcelles (${sortedNames.length})` : `كل القطع (${sortedNames.length})`;
    sel.innerHTML = `<option value="ALL">${escapeHtml(allLabel)}</option>` + sortedNames.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(pPrefix)} ${escapeHtml(n)}</option>`).join('');
    sel.value = sortedNames.includes(prev) ? prev : 'ALL';
  }
  if (expSel) {
    const prevExp = expSel.value || 'ALL';
    expSel.innerHTML = `<option value="ALL">${escapeHtml(t('parcelAll'))}</option>` + sortedNames.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(pPrefix)} ${escapeHtml(n)}</option>`).join('');
    expSel.value = sortedNames.includes(prevExp) ? prevExp : 'ALL';
  }
}

function getPalmSquareStatusClass(rec) {
  if (!rec) return '';
  if (isUrgentPalmNote(rec.note) || Boolean(String(rec.note || '').trim())) return ' scanned status-alert';
  const rng = rec.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
  const dist = Number(rng.r1_2 || 0) + Number(rng.r2_5 || 0) + Number(rng.r5_8 || 0);
  const totalB = Number(rec.totalBunches || dist || 0);
  if (rec.pollination === 'غير ملقحة' || totalB === 0 || dist < totalB || rec.net === 'بلا شبكة') return ' scanned status-warn';
  return ' scanned';
}

function mapRecordToSlotIndex(rec, capacity) {
  const rawNum = parseInt(String(rec.palmNumber || '').replace(/\D/g, ''), 10);
  if (!isNaN(rawNum) && rawNum >= 1 && rawNum <= capacity) return rawNum - 1;
  const codeNum = parseInt(String(parseCodeParts(rec.code).palmNumber || '').replace(/\D/g, ''), 10);
  if (!isNaN(codeNum) && codeNum >= 1 && codeNum <= capacity) return codeNum - 1;
  return -1;
}

function buildParcelSlots(parcelObj) {
  const capacity = Math.max(1, parseInt(parcelObj.capacity || 250, 10));
  const prefix = parcelObj.name;
  const slots = Array.from({ length: capacity }, (_, idx) => ({ index: idx, seq: idx + 1, code: `${prefix}-${String(idx + 1).padStart(4, '0')}`, scanned: false, record: null }));
  const unmatched = [];
  (parcelObj.records || []).forEach(rec => {
    const slotIdx = mapRecordToSlotIndex(rec, capacity);
    if (slotIdx >= 0 && !slots[slotIdx].scanned) { slots[slotIdx].scanned = true; slots[slotIdx].record = rec; }
    else unmatched.push(rec);
  });
  unmatched.forEach(rec => {
    const emptySlot = slots.find(s => !s.scanned);
    const parsedNum = parseInt(String(rec.palmNumber || parseCodeParts(rec.code).palmNumber || '').replace(/\D/g, ''), 10);
    if (emptySlot && (isNaN(parsedNum) || parsedNum <= capacity)) { emptySlot.scanned = true; emptySlot.record = rec; }
    else slots.push({ index: slots.length, seq: !isNaN(parsedNum) && parsedNum > 0 ? parsedNum : slots.length + 1, code: rec.code || `${prefix}-${String(slots.length + 1).padStart(4, '0')}`, scanned: true, record: rec, overflow: true });
  });
  return slots;
}

function inspectPalmSquare(parcelName, slotIdx) {
  const parcelObj = getData().parcels[parcelName];
  if (!parcelObj) return;
  const slot = buildParcelSlots(parcelObj)[slotIdx];
  if (!slot) return;
  const modal = document.getElementById('palmDetailModal'), titleEl = document.getElementById('palmDetailTitle'), bodyEl = document.getElementById('palmDetailBody'), actionsEl = document.getElementById('palmDetailActions');
  const jsParcel = escapeHtml(escapeJsArg(parcelName)), jsNum = escapeHtml(escapeJsArg(String(slot.seq).padStart(4, '0')));
  if (slot.scanned && slot.record) {
    const r = slot.record;
    const bCount = r.totalBunches || ((r.ranges?.r1_2 || 0) + (r.ranges?.r2_5 || 0) + (r.ranges?.r5_8 || 0));
    titleEl.textContent = `🌴 ${r.code} • ${t('lblLegendScanned')}`;
    const mapsUrl = r.gps ? buildGoogleMapsUrl(r.gps.latitude, r.gps.longitude) : '';
    bodyEl.innerHTML = `
      <div class="detail-row"><span>Identifiant:</span><strong>${escapeHtml(r.code)}</strong></div>
      <div class="detail-row"><span>${escapeHtml(currentLang === 'fr' ? 'Parcelle / Ligne' : 'القطعة / الخط')}:</span><strong>${escapeHtml(r.parcel || parcelName)}${r.line ? ' • ' + escapeHtml(r.line) : ''}</strong></div>
      <div class="detail-row"><span>${escapeHtml(t('lblVariety'))}:</span><strong>${escapeHtml(r.variety || 'مجهول')}</strong></div>
      <div class="detail-row"><span>${escapeHtml(t('lblNet'))}:</span><strong>${escapeHtml(r.net || '-')}</strong></div>
      <div class="detail-row"><span>${escapeHtml(t('lblPollination'))}:</span><strong>${escapeHtml(r.pollination || '-')} (${Number(r.pollCount || 0)})</strong></div>
      <div class="detail-row"><span>${escapeHtml(t('lblCleaning'))}:</span><strong>${escapeHtml(r.cleaning || '-')}</strong></div>
      <div class="detail-row"><span>${escapeHtml(currentLang === 'fr' ? 'Régimes' : 'العراجين')}:</span><strong>${bCount} (1-2: ${Number(r.ranges?.r1_2 || 0)} • 2-5: ${Number(r.ranges?.r2_5 || 0)} • 5-8: ${Number(r.ranges?.r5_8 || 0)})</strong></div>
      <div class="detail-row"><span>${escapeHtml(currentLang === 'fr' ? 'Poids / Tonnage' : 'الوزن / الطوناج')}:</span><strong>${Number(r.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))} (${kgToTonage(r.weight)} ${escapeHtml(t('tonUnit'))})</strong></div>
      <div class="detail-row"><span>${escapeHtml(currentLang === 'fr' ? 'Ouvrier' : 'العامل')}:</span><strong>${escapeHtml(r.worker || '-')}</strong></div>
      ${mapsUrl ? `<div class="detail-row"><span>GPS:</span><a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener" style="color:var(--palm-green);font-weight:700;text-decoration:underline">${escapeHtml(formatGpsCoords(r.gps.latitude, r.gps.longitude, r.gps.accuracy))}</a></div>` : ''}
      ${r.note ? `<div class="detail-row"><span>Note:</span><strong>${escapeHtml(r.note)}</strong></div>` : ''}
    `;
    actionsEl.innerHTML = `<button type="button" class="btn btn-sm btn-primary" onclick="closeModal('palmDetailModal');openPalmEditor('${escapeHtml(escapeJsArg(r.code))}','${jsParcel}','${jsNum}')">${escapeHtml(t('btnEditLast'))}</button>`;
  } else {
    titleEl.textContent = `⬜ ${slot.code} • ${t('lblLegendUnscanned')}`;
    bodyEl.innerHTML = `<p style="font-size:13px;color:var(--text-light);margin-bottom:10px">${escapeHtml(currentLang === 'fr' ? `Case #${slot.seq} dans ${parcelName} non enregistrée.` : `المربع رقم #${slot.seq} في القطعة ${parcelName} لم يُسجَّل بعد.`)}</p><div class="detail-row"><span>Identifiant:</span><strong>${escapeHtml(slot.code)}</strong></div>`;
    actionsEl.innerHTML = `<button type="button" class="btn btn-sm btn-primary" onclick="closeModal('palmDetailModal');openPalmEditor('${escapeHtml(escapeJsArg(slot.code))}','${jsParcel}','${jsNum}')">📷 ${escapeHtml(currentLang === 'fr' ? 'Enregistrer' : 'تسجيل هذه النخلة الآن')}</button>`;
  }
  modal.classList.add('show');
}

function applyDashboardFilters() { refreshDashboard(); }

function refreshDashboard() {
  const data = getData(), parcels = data.parcels;
  populateParcelFilterOptions(parcels);
  renderScanBottomPanels();
  const pendingCount = (data.pendingQueue || []).length;
  const searchQ = (document.getElementById('filterSearch')?.value || '').trim().toLowerCase();
  const parcelFilter = document.getElementById('filterParcel')?.value || 'ALL';
  const varietyFilter = document.getElementById('filterVariety')?.value || 'ALL';
  const statusFilter = document.getElementById('filterScanStatus')?.value || 'ALL';

  let totalKg = 0, totalBunchesSum = 0, totalScannedPalms = 0, totalFarmCapacity = 0;
  const varietyStats = { 'مجهول': { palms: 0, kg: 0 }, 'بوفقوس': { palms: 0, kg: 0 }, 'النجدة': { palms: 0, kg: 0 }, 'غير معروف': { palms: 0, kg: 0 } };
  const varietyBunches = { 'مجهول': 0, 'بوفقوس': 0, 'النجدة': 0, 'غير معروف': 0 };
  const cleaningStats = { 'منقية': 0, 'فيها أشواك': 0, 'فيها ربيع': 0 };
  let pollinatedCount = 0, unpollinatedCount = 0, netYesCount = 0, netNoCount = 0;
  const rangeTotals = { r1_2: 0, r2_5: 0, r5_8: 0 }, workerStats = {}, alerts = [];
  const sortedParcelNames = Object.keys(parcels).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  sortedParcelNames.forEach(pName => {
    const p = parcels[pName], cap = parseInt(p.capacity || 250, 10);
    totalFarmCapacity += cap; totalScannedPalms += p.records.length; totalKg += Number(p.initialKg || 0);
    p.records.forEach(r => {
      const w = Number(r.weight || 0); totalKg += w;
      const rng = r.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
      const b = Number(r.totalBunches || ((rng.r1_2 || 0) + (rng.r2_5 || 0) + (rng.r5_8 || 0)) || 0);
      totalBunchesSum += b;
      rangeTotals.r1_2 += Number(rng.r1_2 || 0); rangeTotals.r2_5 += Number(rng.r2_5 || 0); rangeTotals.r5_8 += Number(rng.r5_8 || 0);
      const vKey = varietyStats[r.variety] ? r.variety : 'غير معروف';
      varietyStats[vKey].palms += 1; varietyStats[vKey].kg += w; varietyBunches[vKey] += b;
      cleaningStats[cleaningStats[r.cleaning] !== undefined ? r.cleaning : 'منقية'] += 1;
      if (r.pollination === 'غير ملقحة') unpollinatedCount += 1; else pollinatedCount += 1;
      if (r.net === 'بلا شبكة') netNoCount += 1; else netYesCount += 1;
      const wName = r.worker || 'عامل';
      if (!workerStats[wName]) workerStats[wName] = { palms: 0, kg: 0 };
      workerStats[wName].palms += 1; workerStats[wName].kg += w;
      if (b === 0) alerts.push(`${r.code} (${pName}): ${currentLang === 'fr' ? '0 régime' : 'مسجلة بـ 0 عرجون'}.`);
      else if ((rng.r1_2 + rng.r2_5 + rng.r5_8) < b) alerts.push(`${r.code} (${pName}): ${currentLang === 'fr' ? 'répartition incomplète' : 'توزيع العراجين ناقص'}.`);
      if (r.pollination === 'غير ملقحة') alerts.push(`${r.code} (${pName}): ${currentLang === 'fr' ? 'non pollinisé' : 'غير ملقحة'}.`);
      if (r.note) alerts.push(`${r.code} (${pName}): ${r.note}`);
    });
  });

  const farmTonage = kgToTonage(totalKg), farmCompletionPct = totalFarmCapacity > 0 ? ((totalScannedPalms / totalFarmCapacity) * 100).toFixed(1) : '0.0', unscannedPalms = Math.max(0, totalFarmCapacity - totalScannedPalms);

  document.getElementById('farmTonageBanner').innerHTML = `
    <div>
      <div class="farm-tonage-sub">${currentLang === 'fr' ? `Tonnage total • Capacité ${totalFarmCapacity} (${sortedParcelNames.length} parcelles)` : `إجمالي طوناج الضيعة • سعة ${totalFarmCapacity} نخلة (${sortedParcelNames.length} قطع)`}</div>
      <div class="farm-tonage-main"><span class="ink-odometer">${farmTonage} ${t('tonUnit')}</span> <span style="font-size:15px;font-weight:600">(${totalKg.toFixed(1)} ${t('kgUnit')})</span></div>
    </div>
    <div class="farm-tonage-pills">
      <span class="tonage-pill">${currentLang === 'fr' ? 'Avancement' : 'نسبة المسح'}: ${farmCompletionPct}%</span>
      <span class="tonage-pill">${t('lblLegendScanned')}: ${totalScannedPalms}</span>
      <span class="tonage-pill">${t('lblLegendUnscanned')}: ${unscannedPalms}</span>
    </div>
  `;

  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-card"><div class="stat-value ink-odometer">${farmTonage} ${t('tonUnit')}</div><div class="stat-sub">${totalKg.toFixed(1)} ${t('kgUnit')}</div><div class="stat-label">${currentLang === 'fr' ? 'Tonnage total' : 'طوناج الضيعة الإجمالي'}</div></div>
    <div class="stat-card"><div class="stat-value odometer-roll">${totalScannedPalms} / ${totalFarmCapacity}</div><div class="stat-sub">${farmCompletionPct}%</div><div class="stat-label">${currentLang === 'fr' ? 'Palmiers scannés' : 'النخيل الممسوحة'}</div></div>
    <div class="stat-card"><div class="stat-value ink-odometer">${totalBunchesSum}</div><div class="stat-sub">${rangeTotals.r1_2 + rangeTotals.r2_5 + rangeTotals.r5_8}</div><div class="stat-label">${currentLang === 'fr' ? 'Total régimes' : 'مجموع العراجين'}</div></div>
    <div class="stat-card"><div class="stat-value odometer-roll">${unscannedPalms}</div><div class="stat-sub">${pendingCount}</div><div class="stat-label">${currentLang === 'fr' ? 'Restants' : 'نخيل متبقية للمسح'}</div></div>
  `;

  document.getElementById('gridCapacityNote').textContent = currentLang === 'fr' ? `Total : ${totalFarmCapacity} • ${sortedParcelNames.length} parcelles` : `الإجمالي: ${totalFarmCapacity} نخلة موزعة على ${sortedParcelNames.length} قطع`;

  const maxKg = Math.max(...sortedParcelNames.map(name => parcels[name].records.reduce((s, r) => s + (r.weight || 0), 0) + (parcels[name].initialKg || 0)), 1);
  let parcelHtml = '';
  sortedParcelNames.forEach(name => {
    if (parcelFilter !== 'ALL' && parcelFilter !== name) return;
    const p = parcels[name], cap = parseInt(p.capacity || 250, 10);
    const pk = p.records.reduce((s, r) => s + (r.weight || 0), 0) + (p.initialKg || 0);
    const pTon = kgToTonage(pk), pct = Math.min(100, (pk / maxKg) * 100), pScanned = p.records.length, pScanPct = cap > 0 ? ((pScanned / cap) * 100).toFixed(1) : '0.0';
    const pBunches = p.records.reduce((s, r) => s + (r.totalBunches || ((r.ranges?.r1_2 || 0) + (r.ranges?.r2_5 || 0) + (r.ranges?.r5_8 || 0))), 0);
    const slots = buildParcelSlots(p);
    const squaresHtml = slots.map(slot => {
      const rec = slot.record;
      const matchesSearch = !searchQ || slot.code.toLowerCase().includes(searchQ) || String(slot.seq).includes(searchQ) || (rec && (String(rec.code || '').toLowerCase().includes(searchQ) || String(rec.palmNumber || '').toLowerCase().includes(searchQ) || String(rec.line || '').toLowerCase().includes(searchQ)));
      const matchesVariety = varietyFilter === 'ALL' || (rec && rec.variety === varietyFilter);
      const matchesStatus = statusFilter === 'ALL' || (statusFilter === 'SCANNED' && slot.scanned) || (statusFilter === 'UNSCANNED' && !slot.scanned);
      const hiddenClass = (matchesSearch && matchesVariety && matchesStatus) ? '' : ' hidden-sq';
      const stateClass = slot.scanned ? getPalmSquareStatusClass(rec) : '';
      const titleTip = slot.scanned ? escapeHtml(`${rec.code} • ${rec.variety} • ${Number(rec.weight || 0).toFixed(1)} ${t('kgUnit')}`) : escapeHtml(`${slot.code} • ${t('lblLegendUnscanned')}`);
      return `<button type="button" class="palm-sq${stateClass}${hiddenClass}" title="${titleTip}" onclick="inspectPalmSquare('${escapeHtml(escapeJsArg(name))}',${slot.index})">${slot.seq}</button>`;
    }).join('');
    parcelHtml += `<div class="parcel-item"><div class="parcel-header"><span class="parcel-name">📦 ${currentLang === 'fr' ? 'Parcelle' : 'قطعة'} ${escapeHtml(p.name)} • <span style="color:var(--palm-green)">${pTon} ${escapeHtml(t('tonUnit'))}</span></span><span class="parcel-weight">${pk.toFixed(1)} ${escapeHtml(t('kgUnit'))} (${pScanned}/${cap} • ${pScanPct}%)</span></div><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div><div class="parcel-details"><span>${escapeHtml(t('lblLegendScanned'))}: <strong>${pScanned}</strong> / ${cap}</span><span>${currentLang === 'fr' ? 'Restants' : 'متبقية'}: <strong>${Math.max(0, cap - pScanned)}</strong></span><span>${currentLang === 'fr' ? 'Régimes' : 'عراجين'}: <strong>${pBunches}</strong></span><span>${currentLang === 'fr' ? 'Tonnage' : 'الطوناج'}: <strong>${pTon} ${escapeHtml(t('tonUnit'))}</strong></span></div><div class="palm-squares-grid">${squaresHtml}</div></div>`;
  });
  document.getElementById('parcelList').innerHTML = parcelHtml || `<p style="text-align:center;color:var(--text-light);padding:20px">${currentLang === 'fr' ? 'Aucun résultat' : 'لا توجد قطع مطابقة للفلاتر'}</p>`;

  const totalVarietyKg = Object.values(varietyStats).reduce((acc, item) => acc + Number(item.kg || 0), 0);
  const varietyRowsOrder = [
    { key: 'مجهول', label: currentLang === 'fr' ? 'Medjool (مجهول)' : 'مجهول' },
    { key: 'بوفقوس', label: currentLang === 'fr' ? 'Boufeggous (بوفقوس)' : 'بوفقوس' },
    { key: 'النجدة', label: currentLang === 'fr' ? 'Najda (النجدة)' : 'النجدة' },
    { key: 'غير معروف', label: currentLang === 'fr' ? 'Inconnu' : 'غير معروف' }
  ];
  const varietyBarsHtml = varietyRowsOrder.map(item => {
    const st = varietyStats[item.key] || { palms: 0, kg: 0 }, bCount = varietyBunches[item.key] || 0;
    const pct = totalVarietyKg > 0 ? Math.min(100, (st.kg / totalVarietyKg) * 100) : 0;
    return `<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);margin-bottom:8px;flex-wrap:wrap"><div style="min-width:110px;font-weight:700;font-size:14px">${escapeHtml(item.label)}</div><div style="flex:1;min-width:120px;height:12px;background:var(--surface-soft);border-radius:999px;overflow:hidden"><div style="width:${pct.toFixed(1)}%;height:100%;background:var(--palm-green);border-radius:999px"></div></div><div style="min-width:155px;text-align:end;font-weight:700;font-size:13px">${escapeHtml(`${st.kg.toFixed(1)} ${t('kgUnit')} (${kgToTonage(st.kg)} ${t('tonUnit')}) • ${bCount}`)}</div></div>`;
  }).join('');

  document.getElementById('breakdownSection').innerHTML = `<div style="margin-bottom:14px">${varietyBarsHtml}</div><div class="mini-grid"><div class="mini-box"><div class="mini-box-title">✂️ ${escapeHtml(t('lblCleaning'))}</div><div class="mini-box-sub">${escapeHtml(t('cleanOk'))}: <strong>${cleaningStats['منقية']}</strong> • ${escapeHtml(t('cleanThorns'))}: <strong>${cleaningStats['فيها أشواك']}</strong> • ${escapeHtml(t('cleanWeeds'))}: <strong>${cleaningStats['فيها ربيع']}</strong></div></div><div class="mini-box"><div class="mini-box-title">🌼 ${escapeHtml(t('lblPollination'))} &amp; ${escapeHtml(t('lblNet'))}</div><div class="mini-box-sub">${escapeHtml(t('pollYes'))}: <strong>${pollinatedCount}</strong> • ${escapeHtml(t('pollNo'))}: <strong>${unpollinatedCount}</strong> • ${escapeHtml(t('netYes'))}: <strong>${netYesCount}</strong> / ${escapeHtml(t('netNo'))}: <strong>${netNoCount}</strong></div></div><div class="mini-box"><div class="mini-box-title">⚖️ ${escapeHtml(t('lblBunchesSection'))}</div><div class="mini-box-sub">1-2: <strong>${rangeTotals.r1_2}</strong> • 2-5: <strong>${rangeTotals.r2_5}</strong> • 5-8: <strong>${rangeTotals.r5_8}</strong></div></div></div>`;

  const workerEntries = Object.entries(workerStats);
  const workersHtml = workerEntries.length ? workerEntries.map(([wName, st]) => `<div class="mini-box"><div class="mini-box-title">👷 ${escapeHtml(wName)}</div><div class="mini-box-val">${st.palms}</div><div class="mini-box-sub">${st.kg.toFixed(1)} ${escapeHtml(t('kgUnit'))} (${kgToTonage(st.kg)} ${escapeHtml(t('tonUnit'))})</div></div>`).join('') : `<div class="mini-box"><div class="mini-box-sub">${currentLang === 'fr' ? 'Aucun enregistrement' : 'لا توجد سجلات عمال بعد'}</div></div>`;
  const alertsHtml = alerts.length ? `<div class="alert-list">${alerts.slice(0, 6).map(msg => `<div class="alert-pill">⚠️ ${escapeHtml(msg)}</div>`).join('')}</div>` : `<div class="alert-ok">✅ ${currentLang === 'fr' ? 'Aucune alerte.' : 'لا توجد تنبيهات حالياً.'}</div>`;
  document.getElementById('workersAndAlertsSection').innerHTML = `<div class="mini-grid" style="margin-bottom:12px">${workersHtml}</div>${alertsHtml}`;

  renderWorkersGpsCards(latestPresenceRows);

  let scansHtml = '';
  data.scans.slice(0, 15).forEach(s => {
    const time = new Date(s.timestamp).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
    const locLabel = [s.parcel, s.line, s.palmNumber ? `#${s.palmNumber}` : ''].filter(Boolean).join(' • ');
    scansHtml += `<div class="scan-item"><div class="scan-item-info"><span class="scan-item-code">${escapeHtml(s.code)}</span><span style="font-size:11px;color:var(--text-light)">${locLabel ? ` (${escapeHtml(locLabel)})` : ''}</span><span class="scan-item-worker">${escapeHtml(s.worker)}</span></div><div style="text-align:left"><div class="scan-item-weight">${Number(s.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))} (${kgToTonage(s.weight)} ${escapeHtml(t('tonUnit'))})</div><div style="font-size:11px;color:var(--text-light)">${escapeHtml(time)}</div></div></div>`;
  });
  document.getElementById('recentScans').innerHTML = scansHtml || `<p style="text-align:center;color:var(--text-light);padding:20px">${currentLang === 'fr' ? 'Aucun scan' : 'لا توجد عمليات مسح'}</p>`;
}

// ===== STRUCTURED EXPORT (CSV / PDF) =====
function getExportRows() {
  const data = getData(), cat = document.getElementById('exportCategory')?.value || 'ALL', parcelSel = document.getElementById('exportParcel')?.value || 'ALL', rows = [];
  if (cat === 'PARCEL_SUMMARY') {
    Object.keys(data.parcels || {}).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).forEach(pName => {
      if (parcelSel !== 'ALL' && pName !== parcelSel) return;
      const p = data.parcels[pName], cap = parseInt(p.capacity || 250, 10), scanned = (p.records || []).length;
      const totalKg = (p.records || []).reduce((s, r) => s + (Number(r.weight) || 0), 0) + Number(p.initialKg || 0);
      const bunches = (p.records || []).reduce((s, r) => s + (Number(r.totalBunches) || ((r.ranges?.r1_2 || 0) + (r.ranges?.r2_5 || 0) + (r.ranges?.r5_8 || 0))), 0);
      rows.push({ identifiant: `RES-${pName}`, parcel: pName, line: '-', num: `${scanned}/${cap}`, status: `Restants: ${Math.max(0, cap - scanned)}`, variety: '-', net: '-', pollination: '-', pollCount: 0, cleaning: '-', totalBunches: bunches, r1_2: 0, r2_5: 0, r5_8: 0, weight: totalKg.toFixed(1), tonage: kgToTonage(totalKg), worker: '-', note: `Scannés: ${scanned}/${cap}`, date: new Date().toLocaleDateString('fr-FR') });
    });
    return { rows, cat, parcelSel };
  }
  Object.values(data.parcels || {}).forEach(p => {
    if (cat === 'UNSCANNED') {
      buildParcelSlots(p).filter(s => !s.scanned).forEach(s => {
        if (parcelSel !== 'ALL' && p.name !== parcelSel) return;
        rows.push({ identifiant: s.code, parcel: p.name, line: '', num: String(s.seq).padStart(4, '0'), status: 'Non scanné', variety: '', net: '', pollination: '', pollCount: 0, cleaning: '', totalBunches: 0, r1_2: 0, r2_5: 0, r5_8: 0, weight: '0.0', tonage: '0.00', worker: '', note: '', date: '' });
      });
      return;
    }
    (p.records || []).forEach(r => {
      const parsed = parseCodeParts(r.code || ''), parcelVal = r.parcel || parsed.parcel || '', lineVal = r.line || parsed.line || '', numVal = r.palmNumber || parsed.palmNumber || '';
      if (parcelSel !== 'ALL' && parcelVal !== parcelSel) return;
      if (cat === 'POLLINATED' && r.pollination === 'غير ملقحة') return;
      if (cat === 'UNPOLLINATED' && r.pollination !== 'غير ملقحة') return;
      if (cat === 'WITH_NOTES' && !(Boolean(String(r.note || '').trim()) || isUrgentPalmNote(r.note))) return;
      if (cat === 'NO_NET' && r.net !== 'بلا شبكة') return;
      if (cat === 'UNCLEANED' && (!r.cleaning || r.cleaning === 'منقية')) return;
      const ranges = r.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
      rows.push({ identifiant: r.code || '', parcel: parcelVal, line: lineVal, num: numVal, status: 'Scanné', variety: r.variety || '', net: r.net || '', pollination: r.pollination || '', pollCount: r.pollCount || 0, cleaning: r.cleaning || '', totalBunches: r.totalBunches || (ranges.r1_2 + ranges.r2_5 + ranges.r5_8), r1_2: ranges.r1_2 || 0, r2_5: ranges.r2_5 || 0, r5_8: ranges.r5_8 || 0, weight: Number(r.weight || 0).toFixed(1), tonage: kgToTonage(r.weight || 0), worker: r.worker || '', note: r.note || '', date: r.timestamp ? new Date(r.timestamp).toLocaleDateString('fr-FR') : '' });
    });
  });
  rows.sort((a, b) => String(a.parcel).localeCompare(String(b.parcel), undefined, { numeric: true }) || String(a.line).localeCompare(String(b.line), undefined, { numeric: true }) || String(a.num).localeCompare(String(b.num), undefined, { numeric: true }));
  return { rows, cat, parcelSel };
}

function getExportFileBaseName(cat, parcelSel) {
  return `farmup_${cat.toLowerCase()}_${parcelSel === 'ALL' ? 'toutes_parcelles' : parcelSel.toLowerCase()}_${new Date().toISOString().slice(0, 10)}`;
}

function downloadFilteredCSV() {
  const { rows, cat, parcelSel } = getExportRows();
  const headers = ['Identifiant', 'Parcelle', 'Ligne', 'Numéro', 'Statut', 'Variété', 'الشبكة', 'التلقيح', 'عدد التلقيح', 'التنقية', 'مجموع العراجين', '1-2 كغ', '2-5 كغ', '5-8 كغ', 'الوزن (كغ)', 'الطوناج (طن)', 'العامل', 'Note', 'التاريخ'];
  const esc = (v) => `"${neutralizeCsvCell(v).replace(/"/g, '""')}"`;
  const csv = '\uFEFF' + headers.map(esc).join(';') + '\n' + rows.map(r => [r.identifiant, r.parcel, r.line, r.num, r.status, r.variety, r.net, r.pollination, r.pollCount, r.cleaning, r.totalBunches, r.r1_2, r.r2_5, r.r5_8, r.weight, r.tonage, r.worker, r.note, r.date].map(esc).join(';')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = `${getExportFileBaseName(cat, parcelSel)}.csv`; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printHtmlDocument(htmlContent) {
  const existing = document.getElementById('farmupPrintFrame');
  if (existing) existing.remove();
  const iframe = document.createElement('iframe');
  iframe.id = 'farmupPrintFrame'; iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow.document; doc.open(); doc.write(htmlContent); doc.close();
  const triggerPrint = () => { try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch (e) { showToast('تعذّرت الطباعة', false); } setTimeout(() => iframe.remove(), 1500); };
  if (iframe.contentDocument.readyState === 'complete') setTimeout(triggerPrint, 250);
  else iframe.onload = () => setTimeout(triggerPrint, 250);
}

function downloadFilteredPDF() {
  const { rows, cat, parcelSel } = getExportRows();
  const isFr = currentLang === 'fr';
  const headers = isFr ? ['ID', 'Parcelle', 'Ligne', 'N°', 'Statut', 'Variété', 'Filet', 'Pollinisation', 'Nettoyage', 'Régimes', 'Poids', 'Tonnage', 'Ouvrier', 'Note', 'Date'] : ['المعرّف', 'القطعة', 'الخط', 'الرقم', 'الحالة', 'الصنف', 'الشبكة', 'التلقيح', 'التنقية', 'العراجين', 'الوزن', 'الطوناج', 'العامل', 'ملاحظة', 'التاريخ'];
  const totalKg = rows.reduce((s, r) => s + (parseFloat(r.weight) || 0), 0);
  const totalB = rows.reduce((s, r) => s + (parseInt(r.totalBunches, 10) || 0), 0);
  const bodyRows = rows.length ? rows.map(r => `<tr><td><strong>${escapeHtml(r.identifiant)}</strong></td><td>${escapeHtml(r.parcel)}</td><td>${escapeHtml(r.line || '-')}</td><td>${escapeHtml(r.num || '-')}</td><td>${escapeHtml(r.status || '-')}</td><td>${escapeHtml(r.variety || '-')}</td><td>${escapeHtml(r.net || '-')}</td><td>${escapeHtml(r.pollination || '-')}</td><td>${escapeHtml(r.cleaning || '-')}</td><td>${Number(r.totalBunches || 0)}</td><td>${escapeHtml(r.weight)}</td><td>${escapeHtml(r.tonage)}</td><td>${escapeHtml(r.worker || '-')}</td><td>${escapeHtml(r.note || '')}</td><td>${escapeHtml(r.date || '')}</td></tr>`).join('') : `<tr><td colspan="${headers.length}" style="text-align:center;padding:18px">-</td></tr>`;
  printHtmlDocument(`<!DOCTYPE html><html lang="${isFr ? 'fr' : 'ar'}" dir="${isFr ? 'ltr' : 'rtl'}"><head><meta charset="UTF-8"><style>@page{size:A4 landscape;margin:12mm}body{font-family:'Noto Kufi Arabic','Plus Jakarta Sans',system-ui,sans-serif;color:#3E2A1A;font-size:11px}table{width:100%;border-collapse:collapse;font-size:9.5px}th{background:#2E6B3A;color:#fff;padding:6px 5px;text-align:start}td{border-bottom:1px solid #E3D6C3;padding:5px}</style></head><body><h3>FarmUp • ${escapeHtml(getExportFileBaseName(cat, parcelSel))} (${rows.length} • ${totalB} • ${kgToTonage(totalKg)} ${t('tonUnit')})</h3><table><thead><tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${bodyRows}</tbody></table></body></html>`);
}

// ===== SUMMARY, ADMIN & QR =====
function openSummaryModal() {
  const parcels = getData().parcels;
  let farmKg = 0, farmCap = 0, farmScanned = 0;
  const lines = Object.keys(parcels).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(name => {
    const p = parcels[name], cap = parseInt(p.capacity || 250, 10), pk = p.records.reduce((s, r) => s + (r.weight || 0), 0) + (p.initialKg || 0), sc = p.records.length;
    farmKg += pk; farmCap += cap; farmScanned += sc;
    return `• ${name}: ${kgToTonage(pk)} طن (${pk.toFixed(1)} كغ) | ممسوح: ${sc}/${cap}`;
  });
  document.getElementById('summaryTextarea').value = [`🌴 تقرير ضيعة FarmUp`, `الإجمالي: ${kgToTonage(farmKg)} طن (${farmKg.toFixed(1)} كغ)`, `المسح: ${farmScanned}/${farmCap}`, '---', ...lines].join('\n');
  document.getElementById('summaryModal').classList.add('show');
}

function copySummaryText() {
  navigator.clipboard.writeText(document.getElementById('summaryTextarea').value)
    .then(() => showToast(currentLang === 'fr' ? 'Résumé copié' : 'تم نسخ الملخص', true))
    .catch(() => showToast('تعذّر النسخ', false));
}

function showAddParcelModal() {
  if (!isAdmin()) return;
  document.getElementById('addParcelModal').classList.add('show');
  const nums = Object.keys(getData().parcels).map(k => parseInt(k.replace('P', ''), 10)).filter(n => !isNaN(n));
  document.getElementById('newParcelName').value = 'P' + (nums.length ? Math.max(...nums) + 1 : 1);
  document.getElementById('newParcelCapacity').value = '250';
  document.getElementById('newParcelWeight').value = '0';
}

function addParcel() {
  if (!isAdmin()) return;
  const name = document.getElementById('newParcelName').value.trim().toUpperCase();
  if (!name) return;
  const data = getData();
  if (data.parcels[name]) { showToast(`${name} موجودة مسبقاً`, false); return; }
  data.parcels[name] = { name, capacity: Math.max(1, parseInt(document.getElementById('newParcelCapacity').value, 10) || 250), initialKg: parseFloat(document.getElementById('newParcelWeight').value) || 0, records: [] };
  saveData(data); closeModal('addParcelModal'); refreshDashboard(); showToast(`تمت إضافة ${name}`, true);
}

function openConfirmModal({ title, message, okLabel, onConfirm }) {
  const modal = document.getElementById('confirmActionModal');
  if (!modal) { if (window.confirm(message)) onConfirm(); return; }
  document.getElementById('confirmActionTitle').textContent = title || t('confirmTitle');
  document.getElementById('confirmActionMessage').textContent = message || '';
  document.getElementById('confirmCancelBtn').textContent = t('confirmCancel');
  const okBtn = document.getElementById('confirmOkBtn');
  okBtn.textContent = okLabel || t('confirmOk');
  okBtn.onclick = async () => { closeModal('confirmActionModal'); if (typeof onConfirm === 'function') await onConfirm(); };
  modal.classList.add('show');
}

async function resetDemo() {
  if (!isAdmin()) return;
  openConfirmModal({
    title: currentLang === 'fr' ? 'Réinitialiser les données' : 'إعادة تعيين البيانات',
    message: currentLang === 'fr' ? 'Supprimer tous les enregistrements ?' : 'هل أنت متأكد من حذف جميع السجلات الحالية؟',
    okLabel: currentLang === 'fr' ? 'Supprimer' : 'حذف الكل',
    onConfirm: async () => {
      localStorage.removeItem('farmup_data');
      try { await fetch(`${SUPABASE_URL}/rest/v1/palms?id=gt.0`, { method: 'DELETE', headers: sbHeaders }); } catch (e) {}
      document.getElementById('lastScannedCard').style.display = 'none';
      refreshDashboard();
      showToast('تمت إعادة التعيين', true);
    }
  });
}

function generateQRCodes() {
  if (!isAdmin()) return;
  const prefix = (document.getElementById('qrPrefix').value || '').trim().toUpperCase();
  const count = Math.min(100, Math.max(1, parseInt(document.getElementById('qrCount').value, 10) || 4));
  const start = Math.max(1, parseInt(document.getElementById('qrStart').value, 10) || 1);
  const grid = document.getElementById('qrCodesGrid'); grid.innerHTML = '';
  const baseUrl = window.location.origin + window.location.pathname;
  for (let i = 0; i < count; i++) {
    const code = prefix ? `${prefix}-${String(start + i).padStart(4, '0')}` : String(start + i).padStart(4, '0');
    const item = document.createElement('div'); item.className = 'qr-item';
    const qrDiv = document.createElement('div'); item.appendChild(qrDiv);
    const textDiv = document.createElement('div'); textDiv.className = 'qr-code-text'; textDiv.textContent = code; item.appendChild(textDiv);
    const copyBtn = document.createElement('button'); copyBtn.className = 'qr-copy-btn'; copyBtn.textContent = '📋'; copyBtn.onclick = () => navigator.clipboard.writeText(code).then(() => showToast(code, true)).catch(() => {}); item.appendChild(copyBtn);
    grid.appendChild(item);
    new QRCode(qrDiv, { text: `${baseUrl}?palm=${encodeURIComponent(code)}`, width: 120, height: 120, colorDark: '#3E2A1A', colorLight: '#FFFDF8', correctLevel: QRCode.CorrectLevel.M });
  }
}

function printQRCodes() {
  if (!isAdmin()) return;
  const grid = document.getElementById('qrCodesGrid');
  if (!grid.querySelectorAll('.qr-item').length) generateQRCodes();
  const cardsHtml = Array.from(grid.querySelectorAll('.qr-item')).map(item => {
    const codeText = item.querySelector('.qr-code-text')?.textContent || '';
    const canvas = item.querySelector('canvas'), img = item.querySelector('img');
    const dataUrl = canvas ? canvas.toDataURL('image/png') : (img ? img.src : '');
    return dataUrl ? `<div style="border:1px dashed #7A6F60;border-radius:8px;padding:10px;text-align:center"><div style="font-size:10px;font-weight:800;color:#2E6B3A">FarmUp</div><img src="${dataUrl}" width="115" height="115"><div style="font-size:13px;font-weight:800;direction:ltr">${escapeHtml(codeText)}</div></div>` : '';
  }).join('');
  printHtmlDocument(`<!DOCTYPE html><html><head><meta charset="UTF-8"><style>@page{size:A4 portrait;margin:10mm}.sheet{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}</style></head><body><div class="sheet">${cardsHtml}</div></body></html>`);
}

// ===== MODALS, TOAST & INIT =====
function closeModal(id) { document.getElementById(id).classList.remove('show'); }
document.querySelectorAll('.modal-overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) o.classList.remove('show'); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.show').forEach(o => o.classList.remove('show')); });

function showToast(msg, withCheck = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  const cleanMsg = String(msg).replace(/\s*✓\s*$/, '').trim();
  toast.innerHTML = withCheck ? `${buildCheckmarkSvgHtml()}<span>${escapeHtml(cleanMsg)}</span>` : escapeHtml(msg);
  toast.classList.remove('show'); void toast.offsetWidth; toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2100);
}

window.addEventListener('online', () => {
  if (typeof updateLiveConnectionBadge === 'function') updateLiveConnectionBadge();
  renderScanBottomPanels();
  if (!currentUser) return;
  if (!isAdmin()) { pushWorkerGpsPresence(true, true).catch(() => {}); recordNonAdminLoginAlert().catch(() => {}); }
  else { subscribeAdminToPush(false).catch(() => {}); checkAndNotifyAdminForWorkerLogins().catch(() => {}); }
  flushPendingQueue().then(() => syncFromSupabase());
});

window.addEventListener('offline', () => {
  if (typeof updateLiveConnectionBadge === 'function') updateLiveConnectionBadge();
  renderScanBottomPanels();
  if (currentUser && document.getElementById('tab-dashboard')?.classList.contains('active')) refreshDashboard();
});

document.addEventListener('DOMContentLoaded', () => {
  capturePendingPalmFromUrl();
  applyLanguageUI();
  renderScanBottomPanels();
  checkAuth();
  ['loginPassword', 'loginEmail'].forEach(id => {
    document.getElementById(id)?.addEventListener('keypress', e => {
      if (e.key === 'Enter') (typeof triggerLiquidLogin === 'function' ? triggerLiquidLogin() : handleLogin());
    });
  });
});
