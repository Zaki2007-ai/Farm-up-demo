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
    startScanBtn: '📸 تشغيل الكاميرا',
    stopScanBtn: '⏹ إيقاف الكاميرا',
    manualPlaceholder: 'أدخل رمز النخلة (مثال: 0001 أو P1-0001)...',
    btnManualEnter: 'إدخال',
    lblQuickSim: 'مسح سريع تجريبي:',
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
    lblQuickSim: 'Simulation rapide :',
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
  if (logoutBtn && !logoutBtn.classList.contains('logout-corner-btn')) {
    logoutBtn.textContent = t('topLogoutBtn');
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
    if ([...expCat.options].some(o => o.value === prevCat)) {
      expCat.value = prevCat;
    }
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

  if (typeof updateLiveConnectionBadge === 'function') {
    updateLiveConnectionBadge();
  }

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
  return currentUser && currentUser.role === 'admin';
}

function kgToTonage(kg) {
  return (Number(kg || 0) / 1000).toFixed(2);
}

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

  let totalCap = 0;
  let totalScanned = 0;
  let notesCount = 0;

  Object.values(parcelsObj).forEach(p => {
    totalCap += parseInt(p.capacity || 250, 10);
    const recs = Array.isArray(p.records) ? p.records : [];
    totalScanned += recs.length;
    recs.forEach(r => {
      if (r && String(r.note || '').trim().length > 0) {
        notesCount += 1;
      }
    });
  });

  const remaining = Math.max(0, totalCap - totalScanned);
  const pct = totalCap > 0 ? Math.min(100, Math.round((totalScanned / totalCap) * 100)) : 0;
  const pendingCount = Array.isArray(data.pendingQueue) ? data.pendingQueue.length : 0;

  const pendingBadgeEl = document.getElementById('pendingSyncBadge');
  if (pendingBadgeEl) {
    pendingBadgeEl.textContent = String(pendingCount);
    pendingBadgeEl.style.display = pendingCount > 0 ? 'inline-flex' : 'none';
  }

  const pulseTitle = document.getElementById('pulseCardTitle');
  const btnDash = document.getElementById('btnJumpDashboard');
  const lblSession = document.getElementById('lblSessionScannedCount');
  const lblRemaining = document.getElementById('lblRemainingPalmsCount');
  const sessionCountEl = document.getElementById('sessionScannedCount');
  const remainingCountEl = document.getElementById('remainingPalmsCount');
  const progressBarEl = document.getElementById('sessionProgressBar');
  const miniListEl = document.getElementById('scanRecentMiniList');

  if (pulseTitle) pulseTitle.textContent = isFr ? '⚡ Activité & progression' : '⚡ نشاط الجلسة والتقدّم الميداني';
  if (btnDash) btnDash.textContent = isFr ? '📊 Tableau de bord' : '📊 لوحة التحكم';
  if (lblSession) lblSession.textContent = isFr ? 'Enregistrés (session)' : 'مسجّل في الجلسة';
  if (lblRemaining) lblRemaining.textContent = isFr ? 'Non scannés' : 'متبقي غير ممسوح';
  if (sessionCountEl) animateNumberEl(sessionCountEl, sessionSavedCount, false);
  if (remainingCountEl) animateNumberEl(remainingCountEl, remaining, false);
  if (progressBarEl) progressBarEl.style.width = `${pct}%`;

  if (miniListEl) {
    const recentItems = (data.scans || []).slice(0, 3);
    if (!recentItems.length) {
      miniListEl.innerHTML = `<div style="font-size:12px;color:var(--text-light)">${
        isFr ? 'Aucun scan récent enregistré.' : 'لا توجد عمليات مسح مسجلة بعد.'
      }</div>`;
    } else {
      miniListEl.innerHTML = recentItems.map(item => {
        const jsCode = escapeHtml(escapeJsArg(item.code || ''));
        const jsParcel = escapeHtml(escapeJsArg(item.parcel || 'P1'));
        const jsNum = escapeHtml(escapeJsArg(item.palmNumber || ''));
        const locStr = [item.parcel, item.line, item.palmNumber ? `#${item.palmNumber}` : ''].filter(Boolean).join(' • ');
        const timeStr = item.timestamp
          ? new Date(item.timestamp).toLocaleTimeString(isFr ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit' })
          : '';
        return `
          <button type="button" class="recent-mini-item" onclick="openPalmEditor('${jsCode}','${jsParcel}','${jsNum}')">
            <span><strong>${escapeHtml(item.code)}</strong>${locStr ? ` • ${escapeHtml(locStr)}` : ''}</span>
            <span style="color:var(--text-light);font-weight:700">${Number(item.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))} • ${escapeHtml(timeStr)}</span>
          </button>
        `;
      }).join('');
    }
  }

  const alertsTitle = document.getElementById('alertsCardTitle');
  const alertsChipsEl = document.getElementById('scanAlertsChips');
  if (alertsTitle) alertsTitle.textContent = isFr ? '🚨 Alertes terrain & notes' : '🚨 تنبيهات الملاحظات والحالة';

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

  const footerSync = document.getElementById('footerSyncInfo');
  const footerBrand = document.getElementById('footerBrandInfo');
  if (footerSync) {
    footerSync.textContent = isFr
      ? (isOnline ? `Supabase • ${totalScanned}/${totalCap} scannés (${pct}%)` : `Supabase • Hors ligne (${pendingCount} en attente)`)
      : (isOnline ? `Supabase • ممسوح ${totalScanned}/${totalCap} (${pct}%)` : `Supabase • أوفلاين (${pendingCount} بالانتظار)`);
  }
  if (footerBrand) {
    footerBrand.textContent = isFr
      ? 'FarmUp PWA • Gestion palmeraies'
      : 'FarmUp PWA • إدارة ضيعات النخيل';
  }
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
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  } catch (e) {}
}

function handlePendingPalmAfterAuth() {
  const pending = sessionStorage.getItem('farmup_pending_palm');
  if (pending && currentUser) {
    sessionStorage.removeItem('farmup_pending_palm');
    switchTab('scan');
    setTimeout(() => {
      processScannedCode(pending);
    }, 150);
  }
}

function parseCodeParts(code) {
  const clean = String(code || '').trim();
  let parcel = 'P1';
  let line = '';
  let palmNumber = clean;

  const fullMatch = clean.match(/^(P\d+)[-_]?(?:L|Ligne)?(\d+)[-_](\d+)$/i);
  if (fullMatch) {
    parcel = fullMatch[1].toUpperCase();
    line = 'L' + String(parseInt(fullMatch[2], 10)).padStart(2, '0');
    palmNumber = fullMatch[3];
    return { parcel, line, palmNumber };
  }

  const parcelNumMatch = clean.match(/^(P\d+)[-_](\d+)$/i);
  if (parcelNumMatch) {
    parcel = parcelNumMatch[1].toUpperCase();
    palmNumber = parcelNumMatch[2];
    return { parcel, line: '', palmNumber };
  }

  const pOnly = clean.match(/^(P\d+)/i);
  if (pOnly) parcel = pOnly[1].toUpperCase();
  return { parcel, line: '', palmNumber: clean };
}

function syncLocationMeta() {
  const p = (document.getElementById('palmParcelInput').value || 'P1').trim().toUpperCase();
  const rawLine = (document.getElementById('palmLineInput').value || '').trim();
  let formattedLine = rawLine;
  if (rawLine) {
    const lNum = rawLine.replace(/^L/i, '');
    formattedLine = /^\d+$/.test(lNum) ? 'L' + String(parseInt(lNum, 10)).padStart(2, '0') : rawLine.toUpperCase();
    document.getElementById('palmLineInput').value = formattedLine;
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
  const pCount = pollCount;
  const varName = document.getElementById('palmVariety')?.value || '-';
  const bSum = Math.max(totalBunches, bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8);
  const noteTxt = (document.getElementById('palmNoteInput')?.value || '').trim();

  const s1 = document.getElementById('box1Status');
  const s2 = document.getElementById('box2Status');
  const s3 = document.getElementById('box3Status');
  const s4 = document.getElementById('box4Status');

  if (s1) s1.textContent = `${clean} • ${net}`;
  if (s2) s2.textContent = `${poll} (${pCount})`;
  if (s3) s3.textContent = `${varName} • ${bSum} ${currentLang === 'fr' ? 'régimes' : 'عراجين'}`;
  if (s4) s4.textContent = noteTxt ? `✓ ${noteTxt.slice(0, 24)}${noteTxt.length > 24 ? '...' : ''}` : (currentLang === 'fr' ? 'Aucune note' : 'بدون ملاحظة');
}

// ===== LOCAL STORAGE, OFFLINE QUEUE & SUPABASE SYNC =====
function emptyStore() {
  return {
    parcels: JSON.parse(JSON.stringify(DEFAULT_PARCELS)),
    scans: [],
    lastScanned: null,
    pendingQueue: []
  };
}

function getData() {
  const d = localStorage.getItem('farmup_data');
  if (!d) {
    const fresh = emptyStore();
    localStorage.setItem('farmup_data', JSON.stringify(fresh));
    return fresh;
  }
  const parsed = JSON.parse(d);
  if (!parsed.parcels) parsed.parcels = JSON.parse(JSON.stringify(DEFAULT_PARCELS));
  Object.keys(DEFAULT_PARCELS).forEach(k => {
    if (!parsed.parcels[k]) {
      parsed.parcels[k] = { ...DEFAULT_PARCELS[k], records: [] };
    } else if (!parsed.parcels[k].capacity) {
      parsed.parcels[k].capacity = DEFAULT_PARCELS[k].capacity;
    }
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
  filtered.push({
    ...record,
    queuedAt: new Date().toISOString()
  });
  data.pendingQueue = filtered;
  saveData(data);
}

function removeFromPendingQueue(code) {
  const data = getData();
  data.pendingQueue = (data.pendingQueue || []).filter(item => item.code !== code);
  saveData(data);
}

function parseMetaFromRow(row) {
  let r1_2 = 0, r2_5 = 0, r5_8 = 0;
  let line = '';
  let palmNumber = '';
  let worker = 'فريق الضيعة';
  let note = '';

  if (typeof row.cleaning_status === 'string' && row.cleaning_status.includes('|')) {
    const meta = row.cleaning_status.split('|').slice(1).join('|');
    const m1 = meta.match(/R1_2:(\d+)/i) || meta.match(/G:(\d+)/i);
    const m2 = meta.match(/R2_5:(\d+)/i) || meta.match(/M:(\d+)/i);
    const m3 = meta.match(/R5_8:(\d+)/i) || meta.match(/P:(\d+)/i);
    const mLine = meta.match(/LN:([^;|]+)/i);
    const mNum = meta.match(/PN:([^;|]+)/i);
    const mWorker = meta.match(/W:([^;|]+)/i);
    const mNote = meta.match(/NT:([^|]+)/i);

    const safeDecode = (val) => {
      try { return decodeURIComponent(val); } catch (e) { return val; }
    };

    if (m1) r1_2 = parseInt(m1[1], 10) || 0;
    if (m2) r2_5 = parseInt(m2[1], 10) || 0;
    if (m3) r5_8 = parseInt(m3[1], 10) || 0;
    if (mLine && mLine[1]) line = safeDecode(mLine[1].trim());
    if (mNum && mNum[1]) palmNumber = safeDecode(mNum[1].trim());
    if (mWorker && mWorker[1]) worker = safeDecode(mWorker[1].trim());
    if (mNote && mNote[1]) note = safeDecode(mNote[1].trim());
  }

  if (!r1_2 && !r2_5 && !r5_8 && Number(row.bunch_count) > 0) {
    r2_5 = parseInt(row.bunch_count, 10) || 0;
  }

  const parsedCode = parseCodeParts(row.palm_code);
  if (!line) line = parsedCode.line;
  if (!palmNumber) palmNumber = parsedCode.palmNumber;

  const totalBunchesVal = Math.max(
    parseInt(row.bunch_count || 0, 10) || 0,
    r1_2 + r2_5 + r5_8
  );

  return {
    line,
    palmNumber,
    worker,
    note,
    totalBunches: totalBunchesVal,
    ranges: { r1_2, r2_5, r5_8 }
  };
}

function cleanStatusText(raw) {
  if (!raw) return 'منقية';
  return String(raw).split('|')[0].trim() || 'منقية';
}

async function upsertPalmToSupabase(record) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('OFFLINE');
  }

  const parcelPrefix = record.parcel || 'P1';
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
    parcel: parcelPrefix,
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
    headers: {
      ...sbHeaders,
      'Prefer': 'resolution=merge-duplicates,return=representation'
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `HTTP ${res.status}`);
  }
  return await res.json();
}

// ===== LOCAL & WEB PUSH NOTIFICATIONS VIA SERVICE WORKER =====
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

async function savePushSubscriptionToSupabase(subscription) {
  if (!currentUser || !isAdmin() || !subscription) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

  const subJson = subscription.toJSON ? subscription.toJSON() : subscription;
  const endpoint = subJson.endpoint || subscription.endpoint || '';
  if (!endpoint) return false;

  const payload = {
    endpoint: endpoint,
    admin_email: currentUser.email,
    admin_name: currentUser.name,
    subscription: subJson,
    user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    updated_at: new Date().toISOString()
  };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${WEB_PUSH_SUBSCRIPTIONS_TABLE}?on_conflict=endpoint`, {
      method: 'POST',
      headers: {
        ...sbHeaders,
        'Prefer': 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function subscribeAdminToPush(forcePrompt = false) {
  if (!currentUser || !isAdmin()) return null;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return null;
  if (!WEB_PUSH_PUBLIC_KEY) return null;

  try {
    let permission = 'Notification' in window ? Notification.permission : 'denied';
    if (permission === 'default' && forcePrompt) {
      permission = await Notification.requestPermission();
    }
    if (permission !== 'granted') return null;

    const reg = await navigator.serviceWorker.ready;
    let subscription = await reg.pushManager.getSubscription();

    if (!subscription) {
      subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(WEB_PUSH_PUBLIC_KEY)
      });
    }

    await savePushSubscriptionToSupabase(subscription);
    return subscription;
  } catch (e) {
    return null;
  }
}

async function requestFarmUpNotificationPermission() {
  if (!('Notification' in window)) return 'unsupported';
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    if (isAdmin()) {
      await subscribeAdminToPush(true);
    }
    await showFarmUpNotification(
      currentLang === 'fr' ? 'Notifications activées' : 'تم تفعيل إشعارات FarmUp',
      currentLang === 'fr'
        ? 'Vous serez alerté lors de la synchronisation et des notes urgentes.'
        : 'غادي يوصلك تنبيه عند مزامنة النخيل أو تسجيل ملاحظات طارئة.'
    );
  }
  return perm;
}

async function showFarmUpNotification(title, body) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, {
        body: body,
        icon: './icon.png',
        badge: './icon.png',
        vibrate: [200, 100, 200]
      });
    } else {
      new Notification(title, { body: body, icon: './icon.png' });
    }
  } catch (e) {}
}

function isUrgentPalmNote(noteText) {
  const txt = String(noteText || '').toLowerCase();
  return (
    txt.includes('chute') ||
    txt.includes('تساقط') ||
    txt.includes('مرض') ||
    txt.includes('آفة') ||
    txt.includes('maladie') ||
    txt.includes('ravageur')
  );
}

async function flushPendingQueue() {
  if (isFlushingQueue) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  const data = getData();
  const queue = Array.isArray(data.pendingQueue) ? [...data.pendingQueue] : [];
  if (!queue.length) return;

  isFlushingQueue = true;
  let syncedCount = 0;

  try {
    for (const item of queue) {
      try {
        await upsertPalmToSupabase(item);
        removeFromPendingQueue(item.code);
        syncedCount += 1;
      } catch (e) {
        break;
      }
    }

    if (syncedCount > 0) {
      await syncFromSupabase();
      await showFarmUpNotification(
        currentLang === 'fr' ? 'Synchronisation FarmUp terminée' : 'تمت مزامنة FarmUp بنجاح',
        currentLang === 'fr'
          ? `${syncedCount} palmier(s) envoyé(s) vers le tableau de bord.`
          : `تم إرسال ${syncedCount} نخلة مسجلة أوفلاين إلى لوحة التحكم.`
      );
    }
  } finally {
    isFlushingQueue = false;
    renderScanBottomPanels();
  }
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
    if (ok) {
      hapticFeedback(25);
      showToast(currentLang === 'fr' ? 'Synchronisation terminée' : 'تمت المزامنة بنجاح', true);
    } else {
      showToast(currentLang === 'fr' ? 'Échec de synchronisation' : 'تعذّرت المزامنة حالياً', false);
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function syncFromSupabase() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/palms?select=*&order=updated_at.desc`, {
      headers: sbHeaders
    });
    if (!res.ok) return false;
    const rows = await res.json();
    if (!Array.isArray(rows)) return false;

    const localData = getData();
    const mergedParcels = JSON.parse(JSON.stringify(DEFAULT_PARCELS));

    Object.keys(localData.parcels || {}).forEach(k => {
      mergedParcels[k] = {
        name: k,
        capacity: localData.parcels[k]?.capacity || DEFAULT_PARCELS[k]?.capacity || 250,
        initialKg: localData.parcels[k]?.initialKg || 0,
        records: []
      };
    });

    const scans = [];
    const seenCodes = new Set();

    rows.forEach(row => {
      const code = row.palm_code;
      if (!code) return;
      seenCodes.add(code);
      const meta = parseMetaFromRow(row);
      let parcelPrefix = (row.parcel || '').trim().toUpperCase();
      if (!parcelPrefix) {
        parcelPrefix = parseCodeParts(code).parcel || 'P1';
      }
      if (!mergedParcels[parcelPrefix]) {
        mergedParcels[parcelPrefix] = { name: parcelPrefix, capacity: 250, initialKg: 0, records: [] };
      }

      const calcWeight = (
        meta.ranges.r1_2 * RANGE_WEIGHTS.r1_2 +
        meta.ranges.r2_5 * RANGE_WEIGHTS.r2_5 +
        meta.ranges.r5_8 * RANGE_WEIGHTS.r5_8
      );
      const weight = Number(row.estimated_weight) > 0 ? Number(row.estimated_weight) : calcWeight;
      const ts = row.updated_at || new Date().toISOString();

      const record = {
        code: code,
        parcel: parcelPrefix,
        line: meta.line,
        palmNumber: meta.palmNumber,
        variety: row.variety || 'مجهول',
        net: row.net_status || 'كاينة شبكة',
        pollination: row.pollinated || 'ملقحة',
        pollCount: parseInt(row.pollination_count || 0, 10),
        cleaning: cleanStatusText(row.cleaning_status),
        note: meta.note || '',
        totalBunches: meta.totalBunches,
        ranges: meta.ranges,
        weight: weight,
        worker: meta.worker,
        workerRole: 'worker',
        timestamp: ts
      };

      mergedParcels[parcelPrefix].records.push(record);
      scans.push({
        code: code,
        weight: weight,
        parcel: parcelPrefix,
        line: meta.line,
        palmNumber: meta.palmNumber,
        worker: meta.worker,
        timestamp: ts
      });
    });

    (localData.pendingQueue || []).forEach(pendingRec => {
      const pPrefix = pendingRec.parcel || parseCodeParts(pendingRec.code).parcel || 'P1';
      if (!mergedParcels[pPrefix]) {
        mergedParcels[pPrefix] = { name: pPrefix, capacity: 250, initialKg: 0, records: [] };
      }
      const existingIdx = mergedParcels[pPrefix].records.findIndex(r => r.code === pendingRec.code);
      if (existingIdx >= 0) {
        mergedParcels[pPrefix].records[existingIdx] = pendingRec;
      } else {
        mergedParcels[pPrefix].records.push(pendingRec);
      }
      if (!seenCodes.has(pendingRec.code)) {
        scans.push({
          code: pendingRec.code,
          weight: pendingRec.weight,
          parcel: pPrefix,
          line: pendingRec.line,
          palmNumber: pendingRec.palmNumber,
          worker: pendingRec.worker || 'عامل',
          timestamp: pendingRec.timestamp
        });
      }
    });

    scans.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const updatedData = {
      parcels: mergedParcels,
      scans: scans.slice(0, 50),
      lastScanned: scans[0]
        ? (mergedParcels[scans[0].parcel]?.records.find(r => r.code === scans[0].code) || localData.lastScanned)
        : localData.lastScanned,
      pendingQueue: localData.pendingQueue || []
    };

    saveData(updatedData);
    restoreLastScanned();
    if (document.getElementById('tab-dashboard')?.classList.contains('active')) {
      refreshDashboard();
    }
    return true;
  } catch (e) {
    return false;
  }
}

// ===== PRESENCE & GEOLOCATION (WORKERS ONLY -> VISIBLE TO ADMIN ONLY) =====
const ONLINE_WINDOW_MS = 2 * 60 * 1000;
let presenceTimer = null;
let latestPresenceRows = [];

function getCachedLocation() {
  try {
    return JSON.parse(localStorage.getItem('farmup_last_location') || 'null');
  } catch (e) {
    return null;
  }
}

function setCachedLocation(loc) {
  localStorage.setItem('farmup_last_location', JSON.stringify(loc));
}

function requestCurrentPositionOnce() {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve(getCachedLocation());
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          latitude: Number(pos.coords.latitude.toFixed(6)),
          longitude: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy || 0),
          updatedAt: new Date().toISOString()
        };
        setCachedLocation(loc);
        resolve(loc);
      },
      () => resolve(getCachedLocation()),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  });
}

async function pushWorkerPresence(isOnline = true) {
  if (!currentUser) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  if (isAdmin()) return;

  const loc = isOnline ? await requestCurrentPositionOnce() : getCachedLocation();
  const nowIso = new Date().toISOString();
  const locLabel = loc
    ? `${loc.latitude}, ${loc.longitude} (±${loc.accuracy || 0}m)`
    : (currentLang === 'fr' ? 'Position non partagée' : 'الموقع غير متاح');

  const payload = {
    email: currentUser.email,
    name: currentUser.name,
    role: 'worker',
    is_online: Boolean(isOnline),
    latitude: loc ? loc.latitude : null,
    longitude: loc ? loc.longitude : null,
    accuracy: loc ? loc.accuracy : null,
    location_label: locLabel,
    last_seen: nowIso
  };

  try {
    await fetch(`${SUPABASE_URL}/rest/v1/worker_presence?on_conflict=email`, {
      method: 'POST',
      headers: {
        ...sbHeaders,
        'Prefer': 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(payload)
    });
  } catch (e) {}
}

async function fetchAllWorkersPresence() {
  if (!isAdmin()) {
    renderPresenceSection([]);
    return;
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    renderPresenceSection(latestPresenceRows.filter(r => r.role === 'worker'));
    return;
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/worker_presence?role=eq.worker&select=*&order=last_seen.desc`, {
      headers: sbHeaders
    });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows)) {
      const onlyWorkers = rows.filter(r => r.role === 'worker');
      latestPresenceRows = onlyWorkers;
      renderPresenceSection(onlyWorkers);
    }
  } catch (e) {}
}

function isWorkerCurrentlyOnline(row) {
  if (!row || !row.is_online || !row.last_seen) return false;
  const age = Date.now() - new Date(row.last_seen).getTime();
  return age >= 0 && age <= ONLINE_WINDOW_MS;
}

function renderPresenceSection(rows) {
  const container = document.getElementById('presenceListSection');
  if (!container) return;

  if (!isAdmin()) {
    container.innerHTML = '';
    return;
  }

  const workersOnlyUsers = USERS.filter(u => u.role === 'worker');
  const filteredRows = (rows || []).filter(r => r.role === 'worker');
  const knownEmails = new Set(filteredRows.map(r => r.email));
  const combined = [...filteredRows];

  workersOnlyUsers.forEach(u => {
    if (!knownEmails.has(u.email)) {
      combined.push({
        email: u.email,
        name: u.name,
        role: 'worker',
        is_online: false,
        latitude: null,
        longitude: null,
        location_label: currentLang === 'fr' ? 'Jamais connecté' : 'لم يتصل بعد',
        last_seen: null
      });
    }
  });

  container.innerHTML = combined.map(r => {
    const online = isWorkerCurrentlyOnline(r);
    const statusBadge = online
      ? `<span style="color:#15803d;font-weight:700">● ${currentLang === 'fr' ? 'En ligne' : 'متصل'}</span>`
      : `<span style="color:#b91c1c;font-weight:700">○ ${currentLang === 'fr' ? 'Hors ligne' : 'غير متصل'}</span>`;

    const lat = safeCoord(r.latitude);
    const lng = safeCoord(r.longitude);
    const mapsLink = (lat !== null && lng !== null)
      ? `<a href="https://maps.google.com/?q=${encodeURIComponent(lat + ',' + lng)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--palm-green);text-decoration:underline">${lat}, ${lng}</a>`
      : `<span style="font-size:12px;color:var(--text-light)">${escapeHtml(r.location_label || '-')}</span>`;

    const seenText = r.last_seen
      ? new Date(r.last_seen).toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit' })
      : '-';

    return `
      <div class="mini-box">
        <div class="mini-box-title">👷 ${escapeHtml(r.name)} • ${statusBadge}</div>
        <div class="mini-box-sub">📍 ${mapsLink}</div>
        <div class="mini-box-sub">${currentLang === 'fr' ? 'Dernier signal' : 'آخر تحديث'}: ${escapeHtml(seenText)}</div>
      </div>
    `;
  }).join('');
}

function startPresenceLoop() {
  stopPresenceLoop();
  if (isAdmin()) {
    fetchAllWorkersPresence();
    presenceTimer = setInterval(() => {
      if (!currentUser || document.hidden || !isAdmin()) return;
      if (document.getElementById('tab-dashboard')?.classList.contains('active')) {
        fetchAllWorkersPresence();
        checkAndNotifyAdminForWorkerLogins().catch(() => {});
      }
    }, 30000);
  } else {
    pushWorkerPresence(true);
    presenceTimer = setInterval(() => {
      if (!currentUser || document.hidden || isAdmin()) return;
      pushWorkerPresence(true);
    }, 30000);
  }
}

function stopPresenceLoop() {
  if (presenceTimer) {
    clearInterval(presenceTimer);
    presenceTimer = null;
  }
}

// ===== ADMIN LOGIN + LOCATION ALERTS FOR NON-ADMIN USERS =====
const ADMIN_SEEN_ALERTS_KEY = 'farmup_admin_seen_login_alerts';
const LOCAL_LOGIN_ALERTS_KEY = 'farmup_local_login_alerts';

function getLocalLoginAlerts() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_LOGIN_ALERTS_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
}

function saveLocalLoginAlerts(list) {
  localStorage.setItem(LOCAL_LOGIN_ALERTS_KEY, JSON.stringify((list || []).slice(0, 100)));
}

function getSeenAlertIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(ADMIN_SEEN_ALERTS_KEY) || '[]');
    return new Set(Array.isArray(raw) ? raw : []);
  } catch (e) {
    return new Set();
  }
}

function markAlertIdsSeen(ids) {
  const seen = getSeenAlertIds();
  (ids || []).forEach(id => seen.add(String(id)));
  localStorage.setItem(ADMIN_SEEN_ALERTS_KEY, JSON.stringify([...seen].slice(-200)));
}

async function recordNonAdminLoginAlert() {
  if (!currentUser || isAdmin()) return;

  const loc = await requestCurrentPositionOnce();
  const nowIso = new Date().toISOString();
  const alertId = `${currentUser.email}_${Date.now()}`;
  const locText = loc
    ? `${loc.latitude}, ${loc.longitude} (±${loc.accuracy || 0}m)`
    : (currentLang === 'fr' ? 'Position indisponible' : 'الموقع غير متاح');

  const alertEntry = {
    id: alertId,
    email: currentUser.email,
    name: currentUser.name,
    role: currentUser.role || 'worker',
    latitude: loc ? loc.latitude : null,
    longitude: loc ? loc.longitude : null,
    accuracy: loc ? loc.accuracy : null,
    location_label: locText,
    logged_in_at: nowIso
  };

  const existingLocal = getLocalLoginAlerts();
  existingLocal.unshift(alertEntry);
  saveLocalLoginAlerts(existingLocal);

  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/worker_login_alerts`, {
        method: 'POST',
        headers: {
          ...sbHeaders,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(alertEntry)
      });
    } catch (e) {}
  }
}

async function checkAndNotifyAdminForWorkerLogins() {
  if (!currentUser || !isAdmin()) return;

  let remoteAlerts = [];
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/worker_login_alerts?select=*&order=logged_in_at.desc&limit=30`, {
        headers: sbHeaders
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) remoteAlerts = rows;
      }
    } catch (e) {}
  }

  const localAlerts = getLocalLoginAlerts();
  const mergedMap = new Map();
  [...remoteAlerts, ...localAlerts].forEach(item => {
    if (!item || item.email === currentUser.email || item.role === 'admin') return;
    const key = item.id || `${item.email}_${item.logged_in_at}`;
    if (!mergedMap.has(key)) {
      mergedMap.set(key, { ...item, id: key });
    }
  });

  const nonAdminAlerts = [...mergedMap.values()].sort(
    (a, b) => new Date(b.logged_in_at || 0) - new Date(a.logged_in_at || 0)
  );

  renderAdminLoginAlertsBanner(nonAdminAlerts.slice(0, 5));

  const seenIds = getSeenAlertIds();
  const unseen = nonAdminAlerts.filter(a => !seenIds.has(String(a.id)));
  if (!unseen.length) return;

  markAlertIdsSeen(unseen.map(a => a.id));

  if ('Notification' in window && Notification.permission === 'default') {
    try { await Notification.requestPermission(); } catch (e) {}
  }

  const latest = unseen[0];
  const locSummary = (latest.latitude != null && latest.longitude != null)
    ? `${latest.latitude}, ${latest.longitude}`
    : (latest.location_label || (currentLang === 'fr' ? 'Position inconnue' : 'موقع غير محدد'));

  const title = unseen.length > 1
    ? (currentLang === 'fr' ? `${unseen.length} connexions d'équipe` : `${unseen.length} عمليات دخول جديدة للعمال`)
    : (currentLang === 'fr' ? `Connexion : ${latest.name}` : `دخول جديد: ${latest.name}`);

  const body = currentLang === 'fr'
    ? `${latest.name} (${latest.email}) est connecté • Position: ${locSummary}`
    : `${latest.name} (${latest.email}) دخل الآن • الموقع: ${locSummary}`;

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

  if (!alerts || !alerts.length) {
    box.innerHTML = '';
    return;
  }

  box.innerHTML = alerts.map(a => {
    const timeStr = a.logged_in_at
      ? new Date(a.logged_in_at).toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit' })
      : '-';
    const lat = safeCoord(a.latitude);
    const lng = safeCoord(a.longitude);
    const mapHtml = (lat !== null && lng !== null)
      ? `<a href="https://maps.google.com/?q=${encodeURIComponent(lat + ',' + lng)}" target="_blank" rel="noopener" style="color:var(--palm-green);font-weight:700;text-decoration:underline">${lat}, ${lng}</a>`
      : `<span>${escapeHtml(a.location_label || '-')}</span>`;

    return `
      <div class="alert-pill" style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <span>🔔 <strong>${escapeHtml(a.name)}</strong> (${escapeHtml(a.email)}) • ${mapHtml}</span>
        <span style="font-size:11px;opacity:0.85">${escapeHtml(timeStr)}</span>
      </div>
    `;
  }).join('');
}

// ===== AUTH & ROLE VISIBILITY =====
function applyRolePermissions() {
  const admin = isAdmin();
  const qrTabBtn = document.getElementById('qrGenTabBtn');
  const qrTabContent = document.getElementById('tab-qrgen');
  if (qrTabBtn) qrTabBtn.style.display = admin ? 'inline-block' : 'none';
  if (!admin && qrTabContent && qrTabContent.classList.contains('active')) {
    switchTab('scan');
  }
  document.getElementById('adminSection').style.display = admin ? 'block' : 'none';

  const presenceTitle = document.getElementById('presenceCardTitle');
  const presenceList = document.getElementById('presenceListSection');
  const presenceCard = presenceTitle ? presenceTitle.closest('.card') : null;
  if (presenceCard) {
    presenceCard.style.display = admin ? 'block' : 'none';
  } else {
    if (presenceTitle) presenceTitle.style.display = admin ? 'block' : 'none';
    if (presenceList) presenceList.style.display = admin ? 'grid' : 'none';
  }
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
  stopPresenceLoop();
  if (!isAdmin()) {
    await pushWorkerPresence(false);
  }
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
  startPresenceLoop();

  if (!isAdmin()) {
    recordNonAdminLoginAlert().catch(() => {});
  } else {
    subscribeAdminToPush(false).catch(() => {});
    checkAndNotifyAdminForWorkerLogins().catch(() => {});
  }

  flushPendingQueue().then(() => syncFromSupabase());
  handlePendingPalmAfterAuth();
}

function checkAuth() {
  const saved = localStorage.getItem('farmup_user');
  if (saved) {
    currentUser = JSON.parse(saved);
    showApp();
  }
}

// ===== TABS =====
function switchTab(tab) {
  if (tab === 'qrgen' && !isAdmin()) {
    tab = 'scan';
  }
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  const activeBtn = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  if (tab === 'scan') {
    renderScanBottomPanels();
  }
  if (tab === 'dashboard') {
    refreshDashboard();
    pulseOdometerContainers();
    if (isAdmin()) {
      subscribeAdminToPush(false).catch(() => {});
      fetchAllWorkersPresence();
      checkAndNotifyAdminForWorkerLogins().catch(() => {});
    }
    flushPendingQueue().then(() => syncFromSupabase());
  }
  if (tab !== 'scan') stopScanner();
}

// ===== SCANNER =====
function startScanner() {
  if (scannerRunning) { stopScanner(); return; }
  if (typeof Html5Qrcode === 'undefined') {
    return;
  }
  scanner = new Html5Qrcode("qr-reader");
  scanner.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: { width: 250, height: 250 } },
    (decodedText) => {
      processScannedCode(decodedText);
      stopScanner();
    },
    () => {}
  ).then(() => {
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

function simulateScan(code) {
  processScannedCode(code);
}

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
    noteEl.textContent = currentLang === 'fr'
      ? `Attention : ${distributed} répartis pour ${totalBunches} régimes`
      : `تنبيه: وزّعت ${distributed} عراجين بينما العدد المحدد هو ${totalBunches}`;
  } else if (totalBunches > 0 && distributed < totalBunches) {
    noteEl.textContent = currentLang === 'fr'
      ? `Réparti : ${distributed} / ${totalBunches} (reste ${totalBunches - distributed})`
      : `الموزّع: ${distributed} من أصل ${totalBunches} عرجون (باقي ${totalBunches - distributed} للتوزيع)`;
  } else {
    noteEl.textContent = currentLang === 'fr'
      ? `Réparti : ${distributed} / ${totalBunches} régimes`
      : `الموزّع: ${distributed} من أصل ${totalBunches} عرجون`;
  }

  updateFourBoxesStatus();
}

function openPalmEditor(code, fallbackParcel = 'P1', fallbackNum = '') {
  switchTab('scan');
  processScannedCode(code, fallbackParcel, fallbackNum);
}

function processScannedCode(code, fallbackParcel = '', fallbackNum = '') {
  code = extractPalmCodeFromInput(code);
  if (!code) return;
  currentPalmCode = code;
  const parsed = parseCodeParts(code);

  totalBunches = 0;
  bunchRanges = { r1_2: 0, r2_5: 0, r5_8: 0 };
  pollCount = 0;

  let parcelVal = fallbackParcel || parsed.parcel;
  let lineVal = parsed.line;
  let numVal = fallbackNum || parsed.palmNumber;

  const data = getData();
  let existing = null;
  Object.values(data.parcels || {}).forEach(p => {
    const found = (p.records || []).find(r => r.code === code);
    if (found) existing = found;
  });

  if (existing) {
    parcelVal = existing.parcel || parcelVal;
    lineVal = existing.line || lineVal;
    numVal = existing.palmNumber || numVal;
    bunchRanges = { ...(existing.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 }) };
    const sumR = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
    totalBunches = Math.max(existing.totalBunches || 0, sumR);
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
  backToFourBoxes();
  renderBunchUI();
  document.getElementById('palmFormCard').style.display = 'block';
  document.getElementById('palmFormCard').scrollIntoView({ behavior: 'smooth' });
}

// ===== COUNTERS =====
function updateTotalBunches(delta) {
  totalBunches = Math.max(0, totalBunches + delta);
  const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
  if (distributed > totalBunches) {
    let excess = distributed - totalBunches;
    ['r5_8', 'r2_5', 'r1_2'].forEach(k => {
      const take = Math.min(bunchRanges[k], excess);
      bunchRanges[k] -= take;
      excess -= take;
    });
  }
  renderBunchUI();
}

function updateRangeCount(rangeKey, delta) {
  if (delta > 0) {
    const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
    if (distributed + 1 > totalBunches) {
      totalBunches = distributed + 1;
    }
    bunchRanges[rangeKey] += 1;
  } else {
    bunchRanges[rangeKey] = Math.max(0, bunchRanges[rangeKey] - 1);
  }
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
  const effectiveBunches = Math.max(totalBunches, distributed);
  const weight = (
    bunchRanges.r1_2 * RANGE_WEIGHTS.r1_2 +
    bunchRanges.r2_5 * RANGE_WEIGHTS.r2_5 +
    bunchRanges.r5_8 * RANGE_WEIGHTS.r5_8
  );

  if (!data.parcels[parcelPrefix]) {
    data.parcels[parcelPrefix] = { name: parcelPrefix, capacity: 250, initialKg: 0, records: [] };
  }

  const record = {
    code: currentPalmCode,
    parcel: parcelPrefix,
    line: lineVal,
    palmNumber: palmNumberVal,
    variety: document.getElementById('palmVariety').value,
    net: document.getElementById('palmNet').value,
    pollination: document.getElementById('palmPollination').value,
    pollCount: pollCount,
    cleaning: document.getElementById('palmCleaning').value,
    note: (document.getElementById('palmNoteInput')?.value || '').trim(),
    totalBunches: effectiveBunches,
    ranges: { ...bunchRanges },
    weight: weight,
    worker: currentUser ? currentUser.name : 'عامل',
    workerRole: currentUser ? currentUser.role : 'worker',
    timestamp: new Date().toISOString()
  };

  Object.keys(data.parcels).forEach(pKey => {
    if (pKey !== parcelPrefix && Array.isArray(data.parcels[pKey].records)) {
      data.parcels[pKey].records = data.parcels[pKey].records.filter(r => r.code !== currentPalmCode);
    }
  });

  const existingIdx = data.parcels[parcelPrefix].records.findIndex(r => r.code === currentPalmCode);
  if (existingIdx >= 0) {
    data.parcels[parcelPrefix].records[existingIdx] = record;
  } else {
    data.parcels[parcelPrefix].records.push(record);
  }

  data.scans.unshift({
    code: currentPalmCode,
    weight: weight,
    parcel: parcelPrefix,
    line: lineVal,
    palmNumber: palmNumberVal,
    worker: record.worker,
    timestamp: record.timestamp
  });
  if (data.scans.length > 50) data.scans = data.scans.slice(0, 50);

  data.lastScanned = record;
  if (!stayInForm) {
    sessionSavedCount += 1;
  }

  saveData(data);
  enqueuePendingRecord(record);
  updateLastScanned(record);
  backToFourBoxes();
  if (!stayInForm) {
    document.getElementById('palmFormCard').style.display = 'none';
    currentPalmCode = '';
  }

  hapticFeedback(35);
  showToast(currentLang === 'fr' ? 'Enregistré' : 'تم الحفظ', true);

  if (isUrgentPalmNote(record.note)) {
    showFarmUpNotification(
      currentLang === 'fr' ? `Alerte palmier ${record.code}` : `تنبيه نخلة ${record.code}`,
      `${record.parcel}${record.line ? ' • ' + record.line : ''} — ${record.note}`
    );
  }

  if (!isAdmin()) {
    pushWorkerPresence(true).catch(() => {});
  }

  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      await flushPendingQueue();
      await syncFromSupabase();
    } catch (err) {}
  }
}

// ===== LAST SCANNED =====
function formatLocationMeta(r) {
  const parts = [];
  if (r.parcel) parts.push(`${currentLang === 'fr' ? 'Parcelle' : 'البارسيل'}: ${r.parcel}`);
  if (r.line) parts.push(`${currentLang === 'fr' ? 'Ligne' : 'الخط'}: ${r.line}`);
  if (r.palmNumber) parts.push(`${currentLang === 'fr' ? 'N°' : 'النخلة'}: ${r.palmNumber}`);
  return parts.join(' • ');
}

function updateLastScanned(record) {
  document.getElementById('lastScannedCard').style.display = 'block';
  document.getElementById('lastScannedCode').textContent = record.code;
  document.getElementById('lastScannedIdentifiant').textContent = `Identifiant / ${currentLang === 'fr' ? 'ID' : 'المعرّف'}: ${record.code}`;
  const loc = formatLocationMeta(record);
  const bCount = record.totalBunches || ((record.ranges?.r1_2 || 0) + (record.ranges?.r2_5 || 0) + (record.ranges?.r5_8 || 0));
  document.getElementById('lastScannedDetails').innerHTML =
    `${loc ? escapeHtml(loc) + ' • ' : ''}${escapeHtml(record.variety)} • ${currentLang === 'fr' ? 'Régimes' : 'عراجين'}: ${bCount} • ${Number(record.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))} (${kgToTonage(record.weight)} ${escapeHtml(t('tonUnit'))})${record.note ? ' • 📝 ' + escapeHtml(record.note) : ''}`;
}

function restoreLastScanned() {
  const data = getData();
  if (data.lastScanned) {
    updateLastScanned(data.lastScanned);
  }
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
  backToFourBoxes();
  renderBunchUI();
  document.getElementById('palmFormCard').style.display = 'block';
  document.getElementById('palmFormCard').scrollIntoView({ behavior: 'smooth' });
}

// ===== DASHBOARD & SQUARE MAP =====
function populateParcelFilterOptions(parcels) {
  const sel = document.getElementById('filterParcel');
  const expSel = document.getElementById('exportParcel');
  const sortedNames = Object.keys(parcels).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (sel) {
    const prev = sel.value || 'ALL';
    const allLabel = currentLang === 'fr' ? `Toutes parcelles (${sortedNames.length})` : `كل القطع (${sortedNames.length})`;
    const pPrefix = currentLang === 'fr' ? 'Parcelle' : 'القطعة';
    sel.innerHTML = `<option value="ALL">${escapeHtml(allLabel)}</option>` +
      sortedNames.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(pPrefix)} ${escapeHtml(n)}</option>`).join('');
    sel.value = sortedNames.includes(prev) ? prev : 'ALL';
  }

  if (expSel) {
    const prevExp = expSel.value || 'ALL';
    const expAllLabel = t('parcelAll');
    const pPrefix = currentLang === 'fr' ? 'Parcelle' : 'القطعة';
    expSel.innerHTML = `<option value="ALL">${escapeHtml(expAllLabel)}</option>` +
      sortedNames.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(pPrefix)} ${escapeHtml(n)}</option>`).join('');
    expSel.value = sortedNames.includes(prevExp) ? prevExp : 'ALL';
  }
}

function getPalmSquareStatusClass(rec) {
  if (!rec) return '';
  const hasNote = Boolean(String(rec.note || '').trim());
  if (isUrgentPalmNote(rec.note) || hasNote) return ' scanned status-alert';
  const rng = rec.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
  const dist = Number(rng.r1_2 || 0) + Number(rng.r2_5 || 0) + Number(rng.r5_8 || 0);
  const totalB = Number(rec.totalBunches || dist || 0);
  const isUnpollinated = rec.pollination === 'غير ملقحة';
  const isIncomplete = totalB === 0 || dist < totalB;
  const isNoNet = rec.net === 'بلا شبكة';
  if (isUnpollinated || isIncomplete || isNoNet) return ' scanned status-warn';
  return ' scanned';
}

function mapRecordToSlotIndex(rec, capacity) {
  const rawNum = parseInt(String(rec.palmNumber || '').replace(/\D/g, ''), 10);
  if (!isNaN(rawNum) && rawNum >= 1 && rawNum <= capacity) {
    return rawNum - 1;
  }
  const parsed = parseCodeParts(rec.code);
  const codeNum = parseInt(String(parsed.palmNumber || '').replace(/\D/g, ''), 10);
  if (!isNaN(codeNum) && codeNum >= 1 && codeNum <= capacity) {
    return codeNum - 1;
  }
  return -1;
}

function buildParcelSlots(parcelObj) {
  const capacity = Math.max(1, parseInt(parcelObj.capacity || 250, 10));
  const prefix = parcelObj.name;
  const slots = Array.from({ length: capacity }, (_, idx) => {
    const seq = idx + 1;
    const code = `${prefix}-${String(seq).padStart(4, '0')}`;
    return {
      index: idx,
      seq,
      code,
      scanned: false,
      record: null
    };
  });

  const unmatched = [];
  (parcelObj.records || []).forEach(rec => {
    const slotIdx = mapRecordToSlotIndex(rec, capacity);
    if (slotIdx >= 0 && !slots[slotIdx].scanned) {
      slots[slotIdx].scanned = true;
      slots[slotIdx].record = rec;
    } else {
      unmatched.push(rec);
    }
  });

  unmatched.forEach(rec => {
    const emptySlot = slots.find(s => !s.scanned);
    const parsedNum = parseInt(String(rec.palmNumber || parseCodeParts(rec.code).palmNumber || '').replace(/\D/g, ''), 10);
    if (emptySlot && (isNaN(parsedNum) || parsedNum <= capacity)) {
      emptySlot.scanned = true;
      emptySlot.record = rec;
    } else {
      const nextIdx = slots.length;
      const seqLabel = !isNaN(parsedNum) && parsedNum > 0 ? parsedNum : nextIdx + 1;
      slots.push({
        index: nextIdx,
        seq: seqLabel,
        code: rec.code || `${prefix}-${String(seqLabel).padStart(4, '0')}`,
        scanned: true,
        record: rec,
        overflow: true
      });
    }
  });

  return slots;
}

function inspectPalmSquare(parcelName, slotIdx) {
  const data = getData();
  const parcelObj = data.parcels[parcelName];
  if (!parcelObj) return;
  const slots = buildParcelSlots(parcelObj);
  const slot = slots[slotIdx];
  if (!slot) return;

  const modal = document.getElementById('palmDetailModal');
  const titleEl = document.getElementById('palmDetailTitle');
  const bodyEl = document.getElementById('palmDetailBody');
  const actionsEl = document.getElementById('palmDetailActions');

  if (slot.scanned && slot.record) {
    const r = slot.record;
    const bCount = r.totalBunches || ((r.ranges?.r1_2 || 0) + (r.ranges?.r2_5 || 0) + (r.ranges?.r5_8 || 0));
    titleEl.textContent = `🌴 ${r.code} • ${t('lblLegendScanned')}`;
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
      ${r.note ? `<div class="detail-row"><span>Note:</span><strong>${escapeHtml(r.note)}</strong></div>` : ''}
    `;
    const jsCode = escapeHtml(escapeJsArg(r.code));
    const jsParcel = escapeHtml(escapeJsArg(parcelName));
    const jsNum = escapeHtml(escapeJsArg(String(slot.seq).padStart(4, '0')));
    actionsEl.innerHTML = `<button type="button" class="btn btn-sm btn-primary" onclick="closeModal('palmDetailModal');openPalmEditor('${jsCode}','${jsParcel}','${jsNum}')">${escapeHtml(t('btnEditLast'))}</button>`;
  } else {
    titleEl.textContent = `⬜ ${slot.code} • ${t('lblLegendUnscanned')}`;
    bodyEl.innerHTML = `
      <p style="font-size:13px;color:var(--text-light);margin-bottom:10px">
        ${escapeHtml(currentLang === 'fr' ? `Case #${slot.seq} dans ${parcelName} non enregistrée.` : `المربع رقم #${slot.seq} في القطعة ${parcelName} لم يُسجَّل بعد.`)}
      </p>
      <div class="detail-row"><span>Identifiant:</span><strong>${escapeHtml(slot.code)}</strong></div>
    `;
    const jsCode = escapeHtml(escapeJsArg(slot.code));
    const jsParcel = escapeHtml(escapeJsArg(parcelName));
    const jsNum = escapeHtml(escapeJsArg(String(slot.seq).padStart(4, '0')));
    actionsEl.innerHTML = `<button type="button" class="btn btn-sm btn-primary" onclick="closeModal('palmDetailModal');openPalmEditor('${jsCode}','${jsParcel}','${jsNum}')">📷 ${escapeHtml(currentLang === 'fr' ? 'Enregistrer' : 'تسجيل هذه النخلة الآن')}</button>`;
  }

  modal.classList.add('show');
}

function applyDashboardFilters() {
  refreshDashboard();
}

function refreshDashboard() {
  const data = getData();
  const parcels = data.parcels;
  populateParcelFilterOptions(parcels);
  renderScanBottomPanels();

  const pendingCount = (data.pendingQueue || []).length;

  const searchQ = (document.getElementById('filterSearch')?.value || '').trim().toLowerCase();
  const parcelFilter = document.getElementById('filterParcel')?.value || 'ALL';
  const varietyFilter = document.getElementById('filterVariety')?.value || 'ALL';
  const statusFilter = document.getElementById('filterScanStatus')?.value || 'ALL';

  let totalKg = 0;
  let totalBunchesSum = 0;
  let totalScannedPalms = 0;
  let totalFarmCapacity = 0;

  const varietyStats = {
    'مجهول': { palms: 0, kg: 0 },
    'بوفقوس': { palms: 0, kg: 0 },
    'النجدة': { palms: 0, kg: 0 },
    'غير معروف': { palms: 0, kg: 0 }
  };

  const varietyBunches = {
    'مجهول': 0,
    'بوفقوس': 0,
    'النجدة': 0,
    'غير معروف': 0
  };

  const cleaningStats = {
    'منقية': 0,
    'فيها أشواك': 0,
    'فيها ربيع': 0
  };

  let pollinatedCount = 0;
  let unpollinatedCount = 0;
  let netYesCount = 0;
  let netNoCount = 0;

  const rangeTotals = { r1_2: 0, r2_5: 0, r5_8: 0 };
  const workerStats = {};
  const alerts = [];

  const sortedParcelNames = Object.keys(parcels).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  sortedParcelNames.forEach(pName => {
    const p = parcels[pName];
    const cap = parseInt(p.capacity || 250, 10);
    totalFarmCapacity += cap;
    totalScannedPalms += p.records.length;
    totalKg += Number(p.initialKg || 0);

    p.records.forEach(r => {
      const w = Number(r.weight || 0);
      totalKg += w;
      const rng = r.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
      const b = Number(r.totalBunches || ((rng.r1_2 || 0) + (rng.r2_5 || 0) + (rng.r5_8 || 0)) || 0);
      totalBunchesSum += b;

      rangeTotals.r1_2 += Number(rng.r1_2 || 0);
      rangeTotals.r2_5 += Number(rng.r2_5 || 0);
      rangeTotals.r5_8 += Number(rng.r5_8 || 0);

      const vKey = varietyStats[r.variety] ? r.variety : 'غير معروف';
      varietyStats[vKey].palms += 1;
      varietyStats[vKey].kg += w;
      varietyBunches[vKey] += b;

      const cKey = cleaningStats[r.cleaning] !== undefined ? r.cleaning : 'منقية';
      cleaningStats[cKey] += 1;

      if (r.pollination === 'غير ملقحة') unpollinatedCount += 1;
      else pollinatedCount += 1;

      if (r.net === 'بلا شبكة') netNoCount += 1;
      else netYesCount += 1;

      const wName = r.worker || 'عامل';
      if (!workerStats[wName]) workerStats[wName] = { palms: 0, kg: 0 };
      workerStats[wName].palms += 1;
      workerStats[wName].kg += w;

      if (b === 0) {
        alerts.push(`${r.code} (${pName}): ${currentLang === 'fr' ? '0 régime' : 'مسجلة بـ 0 عرجون'}.`);
      } else if ((rng.r1_2 + rng.r2_5 + rng.r5_8) < b) {
        alerts.push(`${r.code} (${pName}): ${currentLang === 'fr' ? 'répartition incomplète' : 'توزيع العراجين ناقص'} (${rng.r1_2 + rng.r2_5 + rng.r5_8}/${b}).`);
      }
      if (r.pollination === 'غير ملقحة') {
        alerts.push(`${r.code} (${pName}): ${currentLang === 'fr' ? 'non pollinisé' : 'غير ملقحة'}.`);
      }
      if (r.note) {
        alerts.push(`${r.code} (${pName}): ${r.note}`);
      }
    });
  });

  const farmTonage = kgToTonage(totalKg);
  const farmCompletionPct = totalFarmCapacity > 0 ? ((totalScannedPalms / totalFarmCapacity) * 100).toFixed(1) : '0.0';
  const unscannedPalms = Math.max(0, totalFarmCapacity - totalScannedPalms);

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
    <div class="stat-card">
      <div class="stat-value ink-odometer">${farmTonage} ${t('tonUnit')}</div>
      <div class="stat-sub">${totalKg.toFixed(1)} ${t('kgUnit')}</div>
      <div class="stat-label">${currentLang === 'fr' ? 'Tonnage total' : 'طوناج الضيعة الإجمالي'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-value odometer-roll">${totalScannedPalms} / ${totalFarmCapacity}</div>
      <div class="stat-sub">${farmCompletionPct}%</div>
      <div class="stat-label">${currentLang === 'fr' ? 'Palmiers scannés' : 'النخيل الممسوحة'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-value ink-odometer">${totalBunchesSum}</div>
      <div class="stat-sub">${rangeTotals.r1_2 + rangeTotals.r2_5 + rangeTotals.r5_8}</div>
      <div class="stat-label">${currentLang === 'fr' ? 'Total régimes' : 'مجموع العراجين'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-value odometer-roll">${unscannedPalms}</div>
      <div class="stat-sub">${pendingCount > 0 ? pendingCount : '0'}</div>
      <div class="stat-label">${currentLang === 'fr' ? 'Restants' : 'نخيل متبقية للمسح'}</div>
    </div>
  `;

  document.getElementById('gridCapacityNote').textContent = currentLang === 'fr'
    ? `Total : ${totalFarmCapacity} • ${sortedParcelNames.length} parcelles`
    : `الإجمالي: ${totalFarmCapacity} نخلة موزعة على ${sortedParcelNames.length} قطع`;

  const maxKg = Math.max(...sortedParcelNames.map(name => {
    const p = parcels[name];
    return p.records.reduce((s, r) => s + (r.weight || 0), 0) + (p.initialKg || 0);
  }), 1);

  let parcelHtml = '';
  sortedParcelNames.forEach(name => {
    if (parcelFilter !== 'ALL' && parcelFilter !== name) return;
    const p = parcels[name];
    const cap = parseInt(p.capacity || 250, 10);
    const pk = p.records.reduce((s, r) => s + (r.weight || 0), 0) + (p.initialKg || 0);
    const pTon = kgToTonage(pk);
    const pct = Math.min(100, (pk / maxKg) * 100);
    const pScanned = p.records.length;
    const pScanPct = cap > 0 ? ((pScanned / cap) * 100).toFixed(1) : '0.0';
    const pBunches = p.records.reduce((s, r) => s + (r.totalBunches || ((r.ranges?.r1_2 || 0) + (r.ranges?.r2_5 || 0) + (r.ranges?.r5_8 || 0))), 0);

    const slots = buildParcelSlots(p);
    const squaresHtml = slots.map(slot => {
      const rec = slot.record;
      const matchesSearch = !searchQ ||
        slot.code.toLowerCase().includes(searchQ) ||
        String(slot.seq).includes(searchQ) ||
        (rec && (
          String(rec.code || '').toLowerCase().includes(searchQ) ||
          String(rec.palmNumber || '').toLowerCase().includes(searchQ) ||
          String(rec.line || '').toLowerCase().includes(searchQ)
        ));
      const matchesVariety = varietyFilter === 'ALL' || (rec && rec.variety === varietyFilter);
      const matchesStatus = statusFilter === 'ALL' ||
        (statusFilter === 'SCANNED' && slot.scanned) ||
        (statusFilter === 'UNSCANNED' && !slot.scanned);

      const hiddenClass = (matchesSearch && matchesVariety && matchesStatus) ? '' : ' hidden-sq';
      const stateClass = slot.scanned ? getPalmSquareStatusClass(rec) : '';
      const titleTip = slot.scanned
        ? escapeHtml(`${rec.code} • ${rec.variety} • ${Number(rec.weight || 0).toFixed(1)} ${t('kgUnit')}${rec.note ? ' • ' + rec.note : ''}`)
        : escapeHtml(`${slot.code} • ${t('lblLegendUnscanned')}`);
      const jsName = escapeHtml(escapeJsArg(name));

      return `<button type="button" class="palm-sq${stateClass}${hiddenClass}" title="${titleTip}" onclick="inspectPalmSquare('${jsName}',${slot.index})">${slot.seq}</button>`;
    }).join('');

    parcelHtml += `
    <div class="parcel-item">
      <div class="parcel-header">
        <span class="parcel-name">📦 ${currentLang === 'fr' ? 'Parcelle' : 'قطعة'} ${escapeHtml(p.name)} • <span style="color:var(--palm-green)">${pTon} ${escapeHtml(t('tonUnit'))}</span></span>
        <span class="parcel-weight">${pk.toFixed(1)} ${escapeHtml(t('kgUnit'))} (${pScanned}/${cap} • ${pScanPct}%)</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="parcel-details">
        <span>${escapeHtml(t('lblLegendScanned'))}: <strong>${pScanned}</strong> / ${cap}</span>
        <span>${currentLang === 'fr' ? 'Restants' : 'متبقية'}: <strong>${Math.max(0, cap - pScanned)}</strong></span>
        <span>${currentLang === 'fr' ? 'Régimes' : 'عراجين'}: <strong>${pBunches}</strong></span>
        <span>${currentLang === 'fr' ? 'Tonnage' : 'الطوناج'}: <strong>${pTon} ${escapeHtml(t('tonUnit'))}</strong></span>
      </div>
      <div class="palm-squares-grid">${squaresHtml}</div>
    </div>`;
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
    const st = varietyStats[item.key] || { palms: 0, kg: 0 };
    const bCount = varietyBunches[item.key] || 0;
    const pct = totalVarietyKg > 0 ? Math.min(100, (st.kg / totalVarietyKg) * 100) : 0;
    const summaryInline = `${st.kg.toFixed(1)} ${t('kgUnit')} (${kgToTonage(st.kg)} ${t('tonUnit')}) • ${bCount} ${currentLang === 'fr' ? 'rég.' : 'عرجون'}`;

    return `
      <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);margin-bottom:8px;flex-wrap:wrap">
        <div style="min-width:110px;font-weight:700;font-size:14px">${escapeHtml(item.label)}</div>
        <div style="flex:1;min-width:120px;height:12px;background:var(--surface-soft);border-radius:999px;overflow:hidden">
          <div style="width:${pct.toFixed(1)}%;height:100%;background:var(--palm-green);border-radius:999px;transition:width 0.3s ease"></div>
        </div>
        <div style="min-width:155px;text-align:end;font-weight:700;font-size:13px;white-space:nowrap">${escapeHtml(summaryInline)}</div>
      </div>
    `;
  }).join('');

  document.getElementById('breakdownSection').innerHTML = `
    <div style="margin-bottom:14px">${varietyBarsHtml}</div>
    <div class="mini-grid">
      <div class="mini-box">
        <div class="mini-box-title">✂️ ${escapeHtml(t('lblCleaning'))}</div>
        <div class="mini-box-sub">${escapeHtml(t('cleanOk'))}: <strong>${cleaningStats['منقية']}</strong> • ${escapeHtml(t('cleanThorns'))}: <strong>${cleaningStats['فيها أشواك']}</strong> • ${escapeHtml(t('cleanWeeds'))}: <strong>${cleaningStats['فيها ربيع']}</strong></div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">🌼 ${escapeHtml(t('lblPollination'))} &amp; ${escapeHtml(t('lblNet'))}</div>
        <div class="mini-box-sub">${escapeHtml(t('pollYes'))}: <strong>${pollinatedCount}</strong> • ${escapeHtml(t('pollNo'))}: <strong>${unpollinatedCount}</strong> • ${escapeHtml(t('netYes'))}: <strong>${netYesCount}</strong> / ${escapeHtml(t('netNo'))}: <strong>${netNoCount}</strong></div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">⚖️ ${escapeHtml(t('lblBunchesSection'))}</div>
        <div class="mini-box-sub">1-2 ${escapeHtml(t('kgUnit'))}: <strong>${rangeTotals.r1_2}</strong> • 2-5 ${escapeHtml(t('kgUnit'))}: <strong>${rangeTotals.r2_5}</strong> • 5-8 ${escapeHtml(t('kgUnit'))}: <strong>${rangeTotals.r5_8}</strong></div>
      </div>
    </div>
  `;

  const workerEntries = Object.entries(workerStats);
  const workersHtml = workerEntries.length
    ? workerEntries.map(([wName, st]) => `
        <div class="mini-box">
          <div class="mini-box-title">👷 ${escapeHtml(wName)}</div>
          <div class="mini-box-val">${st.palms}</div>
          <div class="mini-box-sub">${st.kg.toFixed(1)} ${escapeHtml(t('kgUnit'))} (${kgToTonage(st.kg)} ${escapeHtml(t('tonUnit'))})</div>
        </div>
      `).join('')
    : `<div class="mini-box"><div class="mini-box-sub">${currentLang === 'fr' ? 'Aucun enregistrement' : 'لا توجد سجلات عمال بعد'}</div></div>`;

  const alertsHtml = alerts.length
    ? `<div class="alert-list">${alerts.slice(0, 6).map(msg => `<div class="alert-pill">⚠️ ${escapeHtml(msg)}</div>`).join('')}</div>`
    : `<div class="alert-ok">✅ ${currentLang === 'fr' ? 'Aucune alerte.' : 'لا توجد تنبيهات نواقص أو عراجين غير موزعة حالياً.'}</div>`;

  document.getElementById('workersAndAlertsSection').innerHTML = `
    <div class="mini-grid" style="margin-bottom:12px">${workersHtml}</div>
    ${alertsHtml}
  `;

  renderPresenceSection(latestPresenceRows);

  let scansHtml = '';
  data.scans.slice(0, 15).forEach(s => {
    const time = new Date(s.timestamp).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'ar-MA', { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
    const locParts = [];
    if (s.parcel) locParts.push(s.parcel);
    if (s.line) locParts.push(s.line);
    if (s.palmNumber) locParts.push(`#${s.palmNumber}`);
    const locLabel = locParts.length ? ` (${locParts.join(' • ')})` : '';
    scansHtml += `
    <div class="scan-item">
      <div class="scan-item-info">
        <span class="scan-item-code">${escapeHtml(s.code)}</span>
        <span style="font-size:11px;color:var(--text-light)">${escapeHtml(locLabel)}</span>
        <span class="scan-item-worker">${escapeHtml(s.worker)}</span>
      </div>
      <div style="text-align:left">
        <div class="scan-item-weight">${Number(s.weight || 0).toFixed(1)} ${escapeHtml(t('kgUnit'))} (${kgToTonage(s.weight)} ${escapeHtml(t('tonUnit'))})</div>
        <div style="font-size:11px;color:var(--text-light)">${escapeHtml(time)}</div>
      </div>
    </div>`;
  });
  document.getElementById('recentScans').innerHTML = scansHtml || `<p style="text-align:center;color:var(--text-light);padding:20px">${currentLang === 'fr' ? 'Aucun scan' : 'لا توجد عمليات مسح'}</p>`;
}

// ===== STRUCTURED EXPORT (FILTERED CSV & PDF TABLE DOWNLOAD) =====
function getExportRows() {
  const data = getData();
  const cat = document.getElementById('exportCategory')?.value || 'ALL';
  const parcelSel = document.getElementById('exportParcel')?.value || 'ALL';
  const rows = [];

  if (cat === 'PARCEL_SUMMARY') {
    const sortedNames = Object.keys(data.parcels || {}).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    sortedNames.forEach(pName => {
      if (parcelSel !== 'ALL' && pName !== parcelSel) return;
      const p = data.parcels[pName];
      const cap = parseInt(p.capacity || 250, 10);
      const scanned = (p.records || []).length;
      const remaining = Math.max(0, cap - scanned);
      const totalKg = (p.records || []).reduce((s, r) => s + (Number(r.weight) || 0), 0) + Number(p.initialKg || 0);
      const bunches = (p.records || []).reduce((s, r) => s + (Number(r.totalBunches) || ((r.ranges?.r1_2 || 0) + (r.ranges?.r2_5 || 0) + (r.ranges?.r5_8 || 0))), 0);

      rows.push({
        identifiant: `RES-${pName}`,
        parcel: pName,
        line: '-',
        num: `${scanned}/${cap}`,
        status: `Restants: ${remaining}`,
        variety: '-',
        net: '-',
        pollination: '-',
        pollCount: 0,
        cleaning: '-',
        totalBunches: bunches,
        r1_2: 0,
        r2_5: 0,
        r5_8: 0,
        weight: totalKg.toFixed(1),
        tonage: kgToTonage(totalKg),
        worker: '-',
        note: `Scannés: ${scanned}/${cap} • Restants: ${remaining}`,
        date: new Date().toLocaleDateString('fr-FR')
      });
    });
    return { rows, cat, parcelSel };
  }

  Object.values(data.parcels || {}).forEach(p => {
    const slots = buildParcelSlots(p);
    if (cat === 'UNSCANNED') {
      slots.filter(s => !s.scanned).forEach(s => {
        if (parcelSel !== 'ALL' && p.name !== parcelSel) return;
        rows.push({
          identifiant: s.code,
          parcel: p.name,
          line: '',
          num: String(s.seq).padStart(4, '0'),
          status: 'Non scanné',
          variety: '',
          net: '',
          pollination: '',
          pollCount: 0,
          cleaning: '',
          totalBunches: 0,
          r1_2: 0,
          r2_5: 0,
          r5_8: 0,
          weight: '0.0',
          tonage: '0.00',
          worker: '',
          note: '',
          date: ''
        });
      });
      return;
    }

    (p.records || []).forEach(r => {
      const parsed = parseCodeParts(r.code || '');
      const parcelVal = r.parcel || parsed.parcel || '';
      const lineVal = r.line || parsed.line || '';
      const numVal = r.palmNumber || parsed.palmNumber || '';
      const identifiantVal = r.code || (numVal ? `#${String(numVal).padStart(4, '0')}` : '');
      const isUnpollinated = r.pollination === 'غير ملقحة';
      const hasNoteOrAlert = Boolean(String(r.note || '').trim()) || isUrgentPalmNote(r.note);
      const hasNoNet = r.net === 'بلا شبكة';
      const isUncleaned = r.cleaning && r.cleaning !== 'منقية';

      if (parcelSel !== 'ALL' && parcelVal !== parcelSel) return;
      if (cat === 'POLLINATED' && isUnpollinated) return;
      if (cat === 'UNPOLLINATED' && !isUnpollinated) return;
      if (cat === 'WITH_NOTES' && !hasNoteOrAlert) return;
      if (cat === 'NO_NET' && !hasNoNet) return;
      if (cat === 'UNCLEANED' && !isUncleaned) return;

      const ranges = r.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
      const totalB = r.totalBunches || (ranges.r1_2 + ranges.r2_5 + ranges.r5_8);
      const dateStr = r.timestamp ? new Date(r.timestamp).toLocaleDateString('fr-FR') : '';

      rows.push({
        identifiant: identifiantVal,
        parcel: parcelVal,
        line: lineVal,
        num: numVal,
        status: 'Scanné',
        variety: r.variety || '',
        net: r.net || '',
        pollination: r.pollination || '',
        pollCount: r.pollCount || 0,
        cleaning: r.cleaning || '',
        totalBunches: totalB,
        r1_2: ranges.r1_2 || 0,
        r2_5: ranges.r2_5 || 0,
        r5_8: ranges.r5_8 || 0,
        weight: Number(r.weight || 0).toFixed(1),
        tonage: kgToTonage(r.weight || 0),
        worker: r.worker || '',
        note: r.note || '',
        date: dateStr
      });
    });
  });

  rows.sort((a, b) => {
    const pCmp = String(a.parcel).localeCompare(String(b.parcel), undefined, { numeric: true });
    if (pCmp !== 0) return pCmp;
    const lCmp = String(a.line).localeCompare(String(b.line), undefined, { numeric: true });
    if (lCmp !== 0) return lCmp;
    return String(a.num).localeCompare(String(b.num), undefined, { numeric: true });
  });

  return { rows, cat, parcelSel };
}

function buildCSVString(rows) {
  const headers = [
    'Identifiant',
    'Parcelle',
    'Ligne',
    'Numéro',
    'Statut',
    'Variété',
    'الشبكة',
    'التلقيح',
    'عدد التلقيح',
    'التنقية',
    'مجموع العراجين',
    '1-2 كغ',
    '2-5 كغ',
    '5-8 كغ',
    'الوزن (كغ)',
    'الطوناج (طن)',
    'العامل',
    'Note',
    'التاريخ'
  ];

  const escapeCell = (val) => {
    const s = neutralizeCsvCell(val).replace(/"/g, '""');
    return `"${s}"`;
  };

  let csv = '\uFEFF' + headers.map(escapeCell).join(';') + '\n';
  rows.forEach(r => {
    csv += [
      r.identifiant,
      r.parcel,
      r.line,
      r.num,
      r.status,
      r.variety,
      r.net,
      r.pollination,
      r.pollCount,
      r.cleaning,
      r.totalBunches,
      r.r1_2,
      r.r2_5,
      r.r5_8,
      r.weight,
      r.tonage,
      r.worker,
      r.note,
      r.date
    ].map(escapeCell).join(';') + '\n';
  });
  return csv;
}

function triggerFileDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getExportFileBaseName(cat, parcelSel) {
  const catSlug = cat.toLowerCase();
  const pSlug = parcelSel === 'ALL' ? 'toutes_parcelles' : parcelSel.toLowerCase();
  const stamp = new Date().toISOString().slice(0, 10);
  return `farmup_${catSlug}_${pSlug}_${stamp}`;
}

function downloadFilteredCSV() {
  const { rows, cat, parcelSel } = getExportRows();
  const csv = buildCSVString(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const filename = `${getExportFileBaseName(cat, parcelSel)}.csv`;
  triggerFileDownload(blob, filename);
}

function printHtmlDocument(htmlContent) {
  const existing = document.getElementById('farmupPrintFrame');
  if (existing) existing.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'farmupPrintFrame';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(htmlContent);
  doc.close();

  const triggerPrint = () => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } catch (e) {
      showToast(currentLang === 'fr' ? 'Impression indisponible' : 'تعذّرت الطباعة', false);
    }
    setTimeout(() => iframe.remove(), 1500);
  };

  if (iframe.contentDocument.readyState === 'complete') {
    setTimeout(triggerPrint, 250);
  } else {
    iframe.onload = () => setTimeout(triggerPrint, 250);
  }
}

function downloadFilteredPDF() {
  const { rows, cat, parcelSel } = getExportRows();
  const isFr = currentLang === 'fr';
  const dir = isFr ? 'ltr' : 'rtl';
  const lang = isFr ? 'fr' : 'ar';
  const totalKg = rows.reduce((s, r) => s + (parseFloat(r.weight) || 0), 0);
  const totalB = rows.reduce((s, r) => s + (parseInt(r.totalBunches, 10) || 0), 0);
  const dateStr = new Date().toLocaleString(isFr ? 'fr-FR' : 'ar-MA');

  const headers = isFr
    ? ['ID', 'Parcelle', 'Ligne', 'N°', 'Statut', 'Variété', 'Filet', 'Pollinisation', 'Nettoyage', 'Régimes', 'Poids (kg)', 'Tonnage (t)', 'Ouvrier', 'Note', 'Date']
    : ['المعرّف', 'القطعة', 'الخط', 'الرقم', 'الحالة', 'الصنف', 'الشبكة', 'التلقيح', 'التنقية', 'العراجين', 'الوزن (كغ)', 'الطوناج (طن)', 'العامل', 'ملاحظة', 'التاريخ'];

  const title = isFr
    ? `FarmUp — Rapport (${cat} • Parcelle: ${parcelSel})`
    : `FarmUp — تقرير الضيعة (${cat} • القطعة: ${parcelSel})`;

  const bodyRows = rows.length
    ? rows.map(r => `
      <tr>
        <td><strong>${escapeHtml(r.identifiant)}</strong></td>
        <td>${escapeHtml(r.parcel)}</td>
        <td>${escapeHtml(r.line || '-')}</td>
        <td>${escapeHtml(r.num || '-')}</td>
        <td>${escapeHtml(r.status || '-')}</td>
        <td>${escapeHtml(r.variety || '-')}</td>
        <td>${escapeHtml(r.net || '-')}</td>
        <td>${escapeHtml(r.pollination || '-')}${r.pollCount ? ` (${Number(r.pollCount)})` : ''}</td>
        <td>${escapeHtml(r.cleaning || '-')}</td>
        <td>${Number(r.totalBunches || 0)}</td>
        <td>${escapeHtml(r.weight)}</td>
        <td>${escapeHtml(r.tonage)}</td>
        <td>${escapeHtml(r.worker || '-')}</td>
        <td>${escapeHtml(r.note || '')}</td>
        <td>${escapeHtml(r.date || '')}</td>
      </tr>`).join('')
    : `<tr><td colspan="${headers.length}" style="text-align:center;padding:18px;color:#6b7280">${isFr ? 'Aucune donnée' : 'لا توجد بيانات مطابقة'}</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(title)}</title>
<style>
  @page { size: A4 landscape; margin: 12mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Noto Kufi Arabic', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; color: #3E2A1A; margin: 0; padding: 0; font-size: 11px; }
  .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #2E6B3A; padding-bottom: 10px; margin-bottom: 12px; }
  .brand { font-size: 18px; font-weight: 800; color: #2E6B3A; }
  .meta { font-size: 11px; color: #7A6F60; }
  .kpis { display: flex; gap: 10px; margin-bottom: 12px; flex-wrap: wrap; }
  .kpi { border: 1px solid #E3D6C3; background: #F5EBDD; border-radius: 8px; padding: 8px 12px; min-width: 130px; }
  .kpi-val { font-size: 15px; font-weight: 800; color: #2E6B3A; }
  .kpi-lbl { font-size: 10px; color: #7A6F60; }
  table { width: 100%; border-collapse: collapse; font-size: 9.5px; }
  th { background: #2E6B3A; color: #fff; padding: 6px 5px; text-align: start; font-weight: 700; white-space: nowrap; }
  td { border-bottom: 1px solid #E3D6C3; padding: 5px; vertical-align: top; }
  tr:nth-child(even) td { background: #FBF7F0; }
  .footer { margin-top: 10px; font-size: 10px; color: #7A6F60; text-align: center; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">🌴 ${escapeHtml(title)}</div>
      <div class="meta">${escapeHtml(isFr ? 'Généré le' : 'تاريخ الإصدار')}: ${escapeHtml(dateStr)}</div>
    </div>
    <div class="meta">FarmUp • ${escapeHtml(getExportFileBaseName(cat, parcelSel))}</div>
  </div>
  <div class="kpis">
    <div class="kpi"><div class="kpi-val">${rows.length}</div><div class="kpi-lbl">${isFr ? 'Total lignes' : 'عدد السجلات'}</div></div>
    <div class="kpi"><div class="kpi-val">${totalB}</div><div class="kpi-lbl">${isFr ? 'Total régimes' : 'مجموع العراجين'}</div></div>
    <div class="kpi"><div class="kpi-val">${totalKg.toFixed(1)} ${escapeHtml(t('kgUnit'))}</div><div class="kpi-lbl">${isFr ? 'Poids total' : 'الوزن الإجمالي'}</div></div>
    <div class="kpi"><div class="kpi-val">${kgToTonage(totalKg)} ${escapeHtml(t('tonUnit'))}</div><div class="kpi-lbl">${isFr ? 'Tonnage total' : 'الطوناج الإجمالي'}</div></div>
  </div>
  <table>
    <thead><tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
    <tbody>${bodyRows}</tbody>
  </table>
  <div class="footer">${escapeHtml(isFr ? 'FarmUp — Gestion professionnelle des palmeraies' : 'FarmUp — نظام إدارة ضيعات النخيل')}</div>
</body>
</html>`;

  printHtmlDocument(html);
}

// ===== SUMMARY REPORT MODAL =====
function openSummaryModal() {
  const data = getData();
  const parcels = data.parcels;
  const sortedNames = Object.keys(parcels).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  let farmKg = 0;
  let farmCap = 0;
  let farmScanned = 0;
  const lines = [];

  sortedNames.forEach(name => {
    const p = parcels[name];
    const cap = parseInt(p.capacity || 250, 10);
    const pk = p.records.reduce((s, r) => s + (r.weight || 0), 0) + (p.initialKg || 0);
    const sc = p.records.length;
    farmKg += pk;
    farmCap += cap;
    farmScanned += sc;
    lines.push(`• ${name}: ${kgToTonage(pk)} طن (${pk.toFixed(1)} كغ) | ممسوح: ${sc}/${cap} نخلة`);
  });

  const report = [
    `🌴 تقرير ضيعة FarmUp`,
    `إجمالي الطوناج: ${kgToTonage(farmKg)} طن (${farmKg.toFixed(1)} كغ)`,
    `نسبة إنجاز المسح: ${farmScanned}/${farmCap} نخلة (${farmCap ? ((farmScanned / farmCap) * 100).toFixed(1) : 0}%)`,
    `-------------------------`,
    ...lines
  ].join('\n');

  document.getElementById('summaryTextarea').value = report;
  document.getElementById('summaryModal').classList.add('show');
}

function copySummaryText() {
  const txt = document.getElementById('summaryTextarea').value;
  navigator.clipboard.writeText(txt)
    .then(() => showToast(currentLang === 'fr' ? 'Résumé copié' : 'تم نسخ الملخص', true))
    .catch(() => showToast(currentLang === 'fr' ? 'Copie impossible' : 'تعذّر النسخ', false));
}

// ===== ADMIN CONTROLS =====
function showAddParcelModal() {
  if (!isAdmin()) return;
  document.getElementById('addParcelModal').classList.add('show');
  const data = getData();
  const existingNums = Object.keys(data.parcels).map(k => parseInt(k.replace('P', ''), 10)).filter(n => !isNaN(n));
  const nextNum = existingNums.length ? Math.max(...existingNums) + 1 : 1;
  document.getElementById('newParcelName').value = 'P' + nextNum;
  document.getElementById('newParcelCapacity').value = '250';
  document.getElementById('newParcelWeight').value = '0';
}

function addParcel() {
  if (!isAdmin()) return;
  const name = document.getElementById('newParcelName').value.trim().toUpperCase();
  const capacity = Math.max(1, parseInt(document.getElementById('newParcelCapacity').value, 10) || 250);
  const weight = parseFloat(document.getElementById('newParcelWeight').value) || 0;
  if (!name) return;
  const data = getData();
  if (data.parcels[name]) {
    showToast(currentLang === 'fr' ? `La parcelle ${name} existe déjà` : `القطعة ${name} موجودة مسبقاً`, false);
    return;
  }
  data.parcels[name] = { name, capacity, initialKg: weight, records: [] };
  saveData(data);
  closeModal('addParcelModal');
  refreshDashboard();
  showToast(currentLang === 'fr' ? `Parcelle ${name} ajoutée` : `تمت إضافة القطعة ${name}`, true);
}

function openConfirmModal({ title, message, okLabel, onConfirm }) {
  const modal = document.getElementById('confirmActionModal');
  if (!modal) {
    if (window.confirm(message)) onConfirm();
    return;
  }
  const titleEl = document.getElementById('confirmActionTitle');
  const msgEl = document.getElementById('confirmActionMessage');
  const okBtn = document.getElementById('confirmOkBtn');
  const cancelBtn = document.getElementById('confirmCancelBtn');

  if (titleEl) titleEl.textContent = title || t('confirmTitle');
  if (msgEl) msgEl.textContent = message || '';
  if (cancelBtn) cancelBtn.textContent = t('confirmCancel');
  if (okBtn) {
    okBtn.textContent = okLabel || t('confirmOk');
    okBtn.onclick = async () => {
      closeModal('confirmActionModal');
      if (typeof onConfirm === 'function') await onConfirm();
    };
  }
  modal.classList.add('show');
}

async function resetDemo() {
  if (!isAdmin()) return;
  openConfirmModal({
    title: currentLang === 'fr' ? 'Réinitialiser les données' : 'إعادة تعيين البيانات',
    message: currentLang === 'fr'
      ? 'Voulez-vous vraiment supprimer tous les enregistrements locaux et distants ?'
      : 'هل أنت متأكد من إعادة تعيين البيانات؟ سيتم حذف جميع السجلات الحالية.',
    okLabel: currentLang === 'fr' ? 'Supprimer tout' : 'حذف الكل',
    onConfirm: async () => {
      localStorage.removeItem('farmup_data');
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/palms?id=gt.0`, {
          method: 'DELETE',
          headers: sbHeaders
        });
      } catch (e) {}
      document.getElementById('lastScannedCard').style.display = 'none';
      refreshDashboard();
      showToast(currentLang === 'fr' ? 'Données réinitialisées' : 'تمت إعادة التعيين', true);
    }
  });
}

// ===== QR GENERATOR (ADMIN ONLY - NO LINE) =====
function generateQRCodes() {
  if (!isAdmin()) return;
  const prefix = (document.getElementById('qrPrefix').value || '').trim().toUpperCase();
  const count = Math.min(100, Math.max(1, parseInt(document.getElementById('qrCount').value, 10) || 4));
  const start = Math.max(1, parseInt(document.getElementById('qrStart').value, 10) || 1);
  const grid = document.getElementById('qrCodesGrid');
  grid.innerHTML = '';

  const baseUrl = window.location.origin + window.location.pathname;

  for (let i = 0; i < count; i++) {
    const num = String(start + i).padStart(4, '0');
    const code = prefix ? `${prefix}-${num}` : num;
    const qrPayloadUrl = `${baseUrl}?palm=${encodeURIComponent(code)}`;

    const item = document.createElement('div');
    item.className = 'qr-item';
    const qrDiv = document.createElement('div');
    qrDiv.id = 'qr-' + i;
    item.appendChild(qrDiv);
    const textDiv = document.createElement('div');
    textDiv.className = 'qr-code-text';
    textDiv.textContent = code;
    item.appendChild(textDiv);
    const copyBtn = document.createElement('button');
    copyBtn.className = 'qr-copy-btn';
    copyBtn.textContent = currentLang === 'fr' ? '📋 Copier' : '📋 نسخ الرمز';
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(code)
        .then(() => showToast(currentLang === 'fr' ? `Copié : ${code}` : `تم نسخ ${code}`, true))
        .catch(() => {});
    };
    item.appendChild(copyBtn);
    grid.appendChild(item);

    new QRCode(qrDiv, {
      text: qrPayloadUrl,
      width: 120,
      height: 120,
      colorDark: '#3E2A1A',
      colorLight: '#FFFDF8',
      correctLevel: QRCode.CorrectLevel.M
    });
  }
}

function printQRCodes() {
  if (!isAdmin()) return;
  const grid = document.getElementById('qrCodesGrid');
  if (!grid || !grid.querySelectorAll('.qr-item').length) {
    generateQRCodes();
  }
  const items = Array.from(grid.querySelectorAll('.qr-item'));
  if (!items.length) return;

  const cardsHtml = items.map(item => {
    const codeText = item.querySelector('.qr-code-text')?.textContent || '';
    const canvas = item.querySelector('canvas');
    const img = item.querySelector('img');
    const dataUrl = canvas ? canvas.toDataURL('image/png') : (img ? img.src : '');
    if (!dataUrl) return '';
    return `
      <div class="label-card">
        <div class="label-brand">FarmUp</div>
        <img src="${dataUrl}" alt="${escapeHtml(codeText)}" width="115" height="115">
        <div class="label-code">${escapeHtml(codeText)}</div>
      </div>`;
  }).join('');

  const html = `<!DOCTYPE html>
<html lang="${currentLang}" dir="${currentLang === 'fr' ? 'ltr' : 'rtl'}">
<head>
<meta charset="UTF-8">
<title>FarmUp QR Labels</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Plus Jakarta Sans', 'Noto Kufi Arabic', system-ui, sans-serif; margin: 0; color: #3E2A1A; }
  .sheet { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .label-card { border: 1px dashed #7A6F60; border-radius: 8px; padding: 10px 6px; text-align: center; page-break-inside: avoid; }
  .label-brand { font-size: 10px; font-weight: 800; color: #2E6B3A; margin-bottom: 4px; letter-spacing: 0.5px; }
  .label-card img { display: block; margin: 0 auto 6px; }
  .label-code { font-size: 13px; font-weight: 800; direction: ltr; }
</style>
</head>
<body><div class="sheet">${cardsHtml}</div></body>
</html>`;

  printHtmlDocument(html);
}

// ===== MODALS =====
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('show');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show').forEach(overlay => overlay.classList.remove('show'));
  }
});

// ===== TOAST WITH CHECKMARK DRAW =====
function showToast(msg, withCheck = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  const cleanMsg = String(msg).replace(/\s*✓\s*$/, '').trim();
  if (withCheck) {
    toast.innerHTML = `${buildCheckmarkSvgHtml()}<span>${escapeHtml(cleanMsg)}</span>`;
  } else {
    toast.textContent = msg;
  }
  toast.classList.remove('show');
  void toast.offsetWidth;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2100);
}

// ===== AUTO SYNC WHEN CONNECTION RETURNS =====
window.addEventListener('online', () => {
  if (typeof updateLiveConnectionBadge === 'function') {
    updateLiveConnectionBadge();
  }
  renderScanBottomPanels();
  if (!currentUser) return;
  if (!isAdmin()) {
    pushWorkerPresence(true).catch(() => {});
    recordNonAdminLoginAlert().catch(() => {});
  } else {
    subscribeAdminToPush(false).catch(() => {});
    checkAndNotifyAdminForWorkerLogins().catch(() => {});
  }
  flushPendingQueue().then(() => syncFromSupabase());
});

window.addEventListener('offline', () => {
  if (typeof updateLiveConnectionBadge === 'function') {
    updateLiveConnectionBadge();
  }
  renderScanBottomPanels();
  if (!currentUser) return;
  if (document.getElementById('tab-dashboard')?.classList.contains('active')) {
    refreshDashboard();
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  capturePendingPalmFromUrl();
  applyLanguageUI();
  renderScanBottomPanels();
  checkAuth();
  document.getElementById('loginPassword').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      if (typeof triggerLiquidLogin === 'function') triggerLiquidLogin();
      else handleLogin();
    }
  });
  document.getElementById('loginEmail').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      if (typeof triggerLiquidLogin === 'function') triggerLiquidLogin();
      else handleLogin();
    }
  });
});
