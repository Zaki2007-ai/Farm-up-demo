// ===== SUPABASE CONFIG =====
const SUPABASE_URL = 'https://oeqscnccppwfspmdljfc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_9VgclH4DKBXolz2BG5IJqQ_IhrjZ1Qh';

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
    lblLineInput: 'الخط / الليي (Ligne)',
    lblPalmNumInput: 'رقم النخلة',
    box1Title: '🧹 التنقية والشبكة',
    box1Sub: 'Nettoyage & Filet',
    box2Title: '🌼 التلقيح',
    box2Sub: 'Pollinisation',
    box3Title: '🌴 الإنتاج والصنف',
    box3Sub: 'Production & Variété (Inconnu)',
    box4Title: '📝 الملاحظات وتساقط الثمار',
    box4Sub: 'Notes & Chute des fruits',
    btnBackToFourBoxes: '↩ 4 مربعات',
    btnSaveStepRecord: '💾 Enregistrer',
    lblQuickNotes: 'ملاحظات سريعة (Chute des fruits / أمراض):',
    btnQuickChute: 'تساقط الثمار (Chute des fruits)',
    btnQuickDisease: 'أمراض / آفات',
    btnQuickWater: 'نقص السقي',
    lblPalmNote: 'ملاحظة (Note)',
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
    catAll: 'الكل (كل النخيل المسجلة)',
    catScanned: 'النخيل الممسوحة فقط',
    catUnscanned: 'النخيل غير الممسوحة فقط',
    catPollinated: 'الملقحة فقط',
    catUnpollinated: 'غير الملقحة فقط',
    lblExportParcel: 'القطعة (Parcelle)',
    parcelAll: 'كل القطع',
    btnDownloadCSV: '⬇️ تحميل CSV',
    btnDownloadPDF: '📄 تحميل PDF جدول',
    btnCopyFilteredCSV: '📋 نسخ CSV',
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
    breakdownCardTitle: '🌿 توزيع الأصناف وحالة الخدمة والعراجين',
    workersCardTitle: '👷 إنتاج العمال وتنبيهات المتابعة',
    recentScansTitle: '🕐 آخر عمليات المسح',
    qrGenTitle: '🔳 مولّد رموز QR (للأدمن فقط - بدون الخط)',
    qrGenDesc: 'يُولّد رموز QR للنخيل بدون الخط، ويُحدَّد الخط والبارسيل عند المسح وتعبئة المعلومات',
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
    csvModalTitle: '📋 بيانات CSV',
    csvModalDesc: 'انسخ البيانات أدناه:',
    btnCopyCSVModal: '📋 نسخ',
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
    box1Sub: 'التنقية والشبكة',
    box2Title: '🌼 Pollinisation',
    box2Sub: 'التلقيح',
    box3Title: '🌴 Production & Variété',
    box3Sub: 'الإنتاج والصنف (Inconnu)',
    box4Title: '📝 Notes & Chute des fruits',
    box4Sub: 'الملاحظات وتساقط الثمار',
    btnBackToFourBoxes: '↩ 4 cases',
    btnSaveStepRecord: '💾 Enregistrer',
    lblQuickNotes: 'Notes rapides (Chute des fruits / maladies) :',
    btnQuickChute: 'Chute des fruits',
    btnQuickDisease: 'Maladies / ravageurs',
    btnQuickWater: 'Besoin d’eau',
    lblPalmNote: 'Note',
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
    btnSaveRecord: '💾 Enregistrer tout',
    exportCardTitle: '📥 Export structuré (CSV / PDF)',
    exportCardDesc: 'Choisissez la catégorie ou la parcelle puis téléchargez un CSV structuré ou un PDF tableau directement.',
    lblExportCategory: 'Catégorie',
    catAll: 'Tous les palmiers enregistrés',
    catScanned: 'Palmiers scannés uniquement',
    catUnscanned: 'Palmiers non scannés uniquement',
    catPollinated: 'Pollinisés uniquement',
    catUnpollinated: 'Non pollinisés uniquement',
    lblExportParcel: 'Parcelle',
    parcelAll: 'Toutes les parcelles',
    btnDownloadCSV: '⬇️ Télécharger CSV',
    btnDownloadPDF: '📄 Télécharger PDF tableau',
    btnCopyFilteredCSV: '📋 Copier CSV',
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
    breakdownCardTitle: '🌿 Variétés, entretien & régimes',
    workersCardTitle: '👷 Rendement ouvriers & alertes',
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
    csvModalTitle: '📋 Données CSV',
    csvModalDesc: 'Copiez les données ci-dessous :',
    btnCopyCSVModal: '📋 Copier',
    kgUnit: 'kg',
    tonUnit: 't'
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key;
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
  setText('topLogoutBtn', t('topLogoutBtn'));
  setText('navScanBtn', t('navScanBtn'));
  setText('navDashBtn', t('navDashBtn'));
  setText('qrGenTabBtn', t('qrGenTabBtn'));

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
  setText('btnSaveStepRecord', t('btnSaveStepRecord'));

  setText('lblQuickNotes', t('lblQuickNotes'));
  setText('btnQuickChute', t('btnQuickChute'));
  setText('btnQuickDisease', t('btnQuickDisease'));
  setText('btnQuickWater', t('btnQuickWater'));
  setText('lblPalmNote', t('lblPalmNote'));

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

  const varSel = document.getElementById('palmVariety');
  if (varSel && varSel.options.length >= 4) {
    varSel.options[0].text = 'مجهول';
    varSel.options[1].text = 'بوفقوس';
    varSel.options[2].text = 'النجدة';
    varSel.options[3].text = currentLang === 'fr' ? 'Inconnu (غير معروف)' : 'غير معروف (Inconnu)';
  }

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
  if (expCat && expCat.options.length >= 5) {
    expCat.options[0].text = t('catAll');
    expCat.options[1].text = t('catScanned');
    expCat.options[2].text = t('catUnscanned');
    expCat.options[3].text = t('catPollinated');
    expCat.options[4].text = t('catUnpollinated');
  }
  setText('lblExportParcel', t('lblExportParcel'));
  setText('btnDownloadCSV', t('btnDownloadCSV'));
  setText('btnDownloadPDF', t('btnDownloadPDF'));
  setText('btnCopyFilteredCSV', t('btnCopyFilteredCSV'));

  setText('adminSectionTitle', t('adminSectionTitle'));
  setText('btnAddParcel', t('btnAddParcel'));
  setText('btnSummaryModal', t('btnSummaryModal'));
  setText('btnResetDemo', t('btnResetDemo'));

  setText('filterCardTitle', t('filterCardTitle'));
  setPh('filterSearch', t('filterSearchPlaceholder'));
  const fVar = document.getElementById('filterVariety');
  if (fVar && fVar.options.length >= 4) fVar.options[0].text = t('filterVarietyAll');
  const fScan = document.getElementById('filterScanStatus');
  if (fScan && fScan.options.length >= 3) {
    fScan.options[0].text = t('filterScanAll');
    fScan.options[1].text = t('filterScanScanned');
    fScan.options[2].text = t('filterScanUnscanned');
  }

  setText('parcelGridTitle', t('parcelGridTitle'));
  setText('lblLegendUnscanned', t('lblLegendUnscanned'));
  setText('lblLegendScanned', t('lblLegendScanned'));
  setText('breakdownCardTitle', t('breakdownCardTitle'));
  setText('workersCardTitle', t('workersCardTitle'));
  setText('recentScansTitle', t('recentScansTitle'));

  setText('qrGenTitle', t('qrGenTitle'));
  setText('qrGenDesc', t('qrGenDesc'));
  setText('lblQrParcel', t('lblQrParcel'));
  const qrPref = document.getElementById('qrPrefix');
  if (qrPref && qrPref.options.length >= 1) qrPref.options[0].text = t('qrNoPrefix');
  setText('lblQrStart', t('lblQrStart'));
  setText('lblQrCount', t('lblQrCount'));
  setText('btnGenQR', t('btnGenQR'));

  setText('addParcelModalTitle', t('addParcelModalTitle'));
  setText('lblNewParcelName', t('lblNewParcelName'));
  setText('lblNewParcelCap', t('lblNewParcelCap'));
  setText('lblNewParcelKg', t('lblNewParcelKg'));
  setText('btnConfirmAddParcel', t('btnConfirmAddParcel'));
  setText('summaryModalTitle', t('summaryModalTitle'));
  setText('btnCopySummary', t('btnCopySummary'));
  setText('csvModalTitle', t('csvModalTitle'));
  setText('csvModalDesc', t('csvModalDesc'));
  setText('btnCopyCSVModal', t('btnCopyCSVModal'));

  updateFourBoxesSummary();

  if (currentUser) {
    document.getElementById('userBadge').textContent = currentUser.name + ' • ' + (isAdmin() ? t('roleAdmin') : t('roleWorker'));
    refreshDashboard();
    restoreLastScanned();
    renderBunchUI();
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'fr' : 'ar';
  localStorage.setItem('farmup_lang', currentLang);
  applyLanguageUI();
  showToast(currentLang === 'fr' ? '🌐 Français activé' : '🌐 تم التفعيل: العربية');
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
let activeStepBox = null;
let totalBunches = 0;
let bunchRanges = { r1_2: 0, r2_5: 0, r5_8: 0 };
let pollCount = 0;
let currentCalculatedWeight = 0;
let scanner = null;
let scannerRunning = false;

function isAdmin() {
  return currentUser && currentUser.role === 'admin';
}

function kgToTonage(kg) {
  return (Number(kg || 0) / 1000).toFixed(2);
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

// ===== 4 BOXES STEP FLOW =====
function backToFourBoxes() {
  activeStepBox = null;
  const menuEl = document.getElementById('fourBoxesMenu');
  const panelEl = document.getElementById('stepBoxPanel');
  if (menuEl) menuEl.style.display = 'grid';
  if (panelEl) panelEl.style.display = 'none';
  ['cleaning_net', 'pollination', 'production', 'notes'].forEach(k => {
    const subPanel = document.getElementById(`stepPanel_${k}`);
    if (subPanel) subPanel.style.display = 'none';
  });
  updateFourBoxesSummary();
}

function openPalmStepBox(stepKey) {
  activeStepBox = stepKey;
  const menuEl = document.getElementById('fourBoxesMenu');
  const panelEl = document.getElementById('stepBoxPanel');
  if (menuEl) menuEl.style.display = 'none';
  if (panelEl) panelEl.style.display = 'block';

  const titles = {
    cleaning_net: `${t('box1Title')} • ${t('box1Sub')}`,
    pollination: `${t('box2Title')} • ${t('box2Sub')}`,
    production: `${t('box3Title')} • ${t('box3Sub')}`,
    notes: `${t('box4Title')} • ${t('box4Sub')}`
  };
  const titleEl = document.getElementById('activeStepTitle');
  if (titleEl) titleEl.textContent = titles[stepKey] || '';

  ['cleaning_net', 'pollination', 'production', 'notes'].forEach(k => {
    const subPanel = document.getElementById(`stepPanel_${k}`);
    if (subPanel) subPanel.style.display = (k === stepKey) ? 'block' : 'none';
  });
}

function appendQuickNote(text) {
  const el = document.getElementById('palmNoteInput');
  if (!el) return;
  const cur = el.value.trim();
  if (!cur) {
    el.value = text;
  } else if (!cur.includes(text)) {
    el.value = `${cur} | ${text}`;
  }
  updateFourBoxesSummary();
}

function updateFourBoxesSummary() {
  const cleanVal = document.getElementById('palmCleaning')?.value || 'منقية';
  const netVal = document.getElementById('palmNet')?.value || 'كاينة شبكة';
  const pollVal = document.getElementById('palmPollination')?.value || 'ملقحة';
  const varVal = document.getElementById('palmVariety')?.value || 'مجهول';
  const noteVal = (document.getElementById('palmNoteInput')?.value || '').trim();
  const dist = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
  const bVal = Math.max(totalBunches, dist);

  const s1 = document.getElementById('box1Status');
  const s2 = document.getElementById('box2Status');
  const s3 = document.getElementById('box3Status');
  const s4 = document.getElementById('box4Status');

  if (s1) s1.textContent = `${cleanVal} • ${netVal}`;
  if (s2) s2.textContent = `${pollVal} (${pollCount})`;
  if (s3) s3.textContent = `${varVal} • ${bVal} ${currentLang === 'fr' ? 'rég.' : 'عراجين'}`;
  if (s4) s4.textContent = noteVal ? `✓ ${noteVal.slice(0, 26)}` : (currentLang === 'fr' ? 'Aucune note' : 'بدون ملاحظة');
}

// ===== LOCAL STORAGE & SUPABASE SYNC =====
function emptyStore() {
  return {
    parcels: JSON.parse(JSON.stringify(DEFAULT_PARCELS)),
    scans: [],
    lastScanned: null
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
  return parsed;
}

function saveData(data) {
  localStorage.setItem('farmup_data', JSON.stringify(data));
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
    const mNote = meta.match(/NOTE:([^|]+)/i);

    if (m1) r1_2 = parseInt(m1[1], 10) || 0;
    if (m2) r2_5 = parseInt(m2[1], 10) || 0;
    if (m3) r5_8 = parseInt(m3[1], 10) || 0;
    if (mLine && mLine[1]) line = mLine[1].trim();
    if (mNum && mNum[1]) palmNumber = mNum[1].trim();
    if (mWorker && mWorker[1]) worker = mWorker[1].trim();
    if (mNote && mNote[1]) note = decodeURIComponent(mNote[1].trim());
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
  const parcelPrefix = record.parcel || 'P1';
  const r = record.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
  const totalB = Number(record.totalBunches || (r.r1_2 + r.r2_5 + r.r5_8) || 0);
  const safeNote = encodeURIComponent(String(record.note || '').trim());
  const encodedCleaning = `${record.cleaning}|R1_2:${r.r1_2};R2_5:${r.r2_5};R5_8:${r.r5_8};LN:${record.line || ''};PN:${record.palmNumber || ''};W:${record.worker || 'عامل'};NOTE:${safeNote}`;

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

async function syncFromSupabase() {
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

    rows.forEach(row => {
      const code = row.palm_code;
      if (!code) return;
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

    scans.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const updatedData = {
      parcels: mergedParcels,
      scans: scans.slice(0, 50),
      lastScanned: scans[0]
        ? (mergedParcels[scans[0].parcel]?.records.find(r => r.code === scans[0].code) || localData.lastScanned)
        : localData.lastScanned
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

// ===== AUTH & ROLE VISIBILITY =====
function applyRolePermissions() {
  const admin = isAdmin();
  const qrTabBtn = document.getElementById('qrGenTabBtn');
  const qrTabContent = document.getElementById('tab-qrgen');
  if (qrTabBtn) qrTabBtn.style.display = admin ? 'inline-block' : 'none';
  if (!admin && qrTabContent && qrTabContent.classList.contains('active')) {
    switchTab('scan');
  }
  const adminSec = document.getElementById('adminSection');
  if (adminSec) adminSec.style.display = admin ? 'block' : 'none';

  const exportCard = document.getElementById('exportCard');
  if (exportCard) exportCard.style.display = admin ? 'block' : 'none';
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

function handleLogout() {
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
  syncFromSupabase();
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
    showToast(currentLang === 'fr' ? '⚠️ Réservé à l’admin' : '⚠️ توليد QR متاح للمسؤول فقط');
    tab = 'scan';
  }
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  const activeBtn = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  if (tab === 'dashboard') {
    refreshDashboard();
    syncFromSupabase();
  }
  if (tab !== 'scan') stopScanner();
}

// ===== SCANNER =====
function startScanner() {
  if (scannerRunning) { stopScanner(); return; }
  if (typeof Html5Qrcode === 'undefined') {
    showToast(currentLang === 'fr' ? '⚠️ Scanner non chargé' : '⚠️ مكتبة الكاميرا غير محمّلة');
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
  }).catch(() => {
    showToast(currentLang === 'fr' ? '⚠️ Caméra indisponible - saisie manuelle' : '⚠️ تعذر تشغيل الكاميرا - تأكد من صلاحية الكاميرا أو استخدم الإدخال اليدوي');
  });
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
  if (!code) { showToast(currentLang === 'fr' ? '⚠️ Entrez un code' : '⚠️ أدخل رمز النخلة'); return; }
  processScannedCode(code);
  document.getElementById('manualCode').value = '';
}

function simulateScan(code) {
  processScannedCode(code);
}

function renderBunchUI() {
  document.getElementById('totalBunchesCount').textContent = String(totalBunches);
  document.getElementById('count_r1_2').textContent = String(bunchRanges.r1_2);
  document.getElementById('count_r2_5').textContent = String(bunchRanges.r2_5);
  document.getElementById('count_r5_8').textContent = String(bunchRanges.r5_8);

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

  updateWeight();
  updateFourBoxesSummary();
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
  document.getElementById('pollCount').textContent = String(pollCount);
  renderBunchUI();
  backToFourBoxes();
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
  document.getElementById('pollCount').textContent = pollCount;
  updateFourBoxesSummary();
}

function updateWeight() {
  const w = (
    bunchRanges.r1_2 * RANGE_WEIGHTS.r1_2 +
    bunchRanges.r2_5 * RANGE_WEIGHTS.r2_5 +
    bunchRanges.r5_8 * RANGE_WEIGHTS.r5_8
  );
  currentCalculatedWeight = w;
  const estEl = document.getElementById('estimatedWeight');
  if (estEl) {
    estEl.textContent = w.toFixed(1) + ' ' + t('kgUnit');
  }
}

// ===== SAVE PALM RECORD =====
async function savePalmRecord(returnToBoxes = false) {
  if (!currentPalmCode) return;
  const data = getData();

  const parcelPrefix = (document.getElementById('palmParcelInput').value || 'P1').trim().toUpperCase();
  const rawLine = (document.getElementById('palmLineInput').value || '').trim();
  const lNum = rawLine.replace(/^L/i, '');
  const lineVal = rawLine ? (/^\d+$/.test(lNum) ? 'L' + String(parseInt(lNum, 10)).padStart(2, '0') : rawLine.toUpperCase()) : '';
  const palmNumberVal = (document.getElementById('palmNumberInput').value || '').trim();
  const noteVal = (document.getElementById('palmNoteInput')?.value || '').trim();

  const distributed = bunchRanges.r1_2 + bunchRanges.r2_5 + bunchRanges.r5_8;
  const effectiveBunches = Math.max(totalBunches, distributed);
  const weight = (
    bunchRanges.r1_2 * RANGE_WEIGHTS.r1_2 +
    bunchRanges.r2_5 * RANGE_WEIGHTS.r2_5 +
    bunchRanges.r5_8 * RANGE_WEIGHTS.r5_8
  );
  currentCalculatedWeight = weight;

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
    note: noteVal,
    totalBunches: effectiveBunches,
    ranges: { ...bunchRanges },
    weight: weight,
    worker: currentUser ? currentUser.name : 'عامل',
    workerRole: currentUser ? currentUser.role : 'worker',
    timestamp: new Date().toISOString()
  };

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

  saveData(data);
  updateLastScanned(record);
  updateFourBoxesSummary();

  if (returnToBoxes) {
    backToFourBoxes();
  } else {
    document.getElementById('palmFormCard').style.display = 'none';
    currentPalmCode = '';
  }

  try {
    await upsertPalmToSupabase(record);
    await syncFromSupabase();
    showToast(currentLang === 'fr' ? '✅ Enregistré' : '✅ تم الحفظ');
  } catch (err) {
    showToast(currentLang === 'fr' ? '⚠️ Enregistré localement' : '⚠️ تم الحفظ محلياً');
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
  const notePart = record.note ? ` • 📝 ${record.note}` : '';
  document.getElementById('lastScannedDetails').innerHTML =
    `${loc ? loc + ' • ' : ''}${record.variety} • ${currentLang === 'fr' ? 'Régimes' : 'عراجين'}: ${bCount} • ${Number(record.weight || 0).toFixed(1)} ${t('kgUnit')} (${kgToTonage(record.weight)} ${t('tonUnit')})${notePart}`;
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
  document.getElementById('pollCount').textContent = String(pollCount);
  document.getElementById('palmVariety').value = r.variety || 'مجهول';
  document.getElementById('palmNet').value = r.net || 'كاينة شبكة';
  document.getElementById('palmPollination').value = r.pollination || 'ملقحة';
  document.getElementById('palmCleaning').value = r.cleaning || 'منقية';
  document.getElementById('palmNoteInput').value = r.note || '';
  renderBunchUI();
  backToFourBoxes();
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
    sel.innerHTML = `<option value="ALL">${allLabel}</option>` +
      sortedNames.map(n => `<option value="${n}">${pPrefix} ${n}</option>`).join('');
    sel.value = sortedNames.includes(prev) ? prev : 'ALL';
  }

  if (expSel) {
    const prevExp = expSel.value || 'ALL';
    const expAllLabel = t('parcelAll');
    const pPrefix = currentLang === 'fr' ? 'Parcelle' : 'القطعة';
    expSel.innerHTML = `<option value="ALL">${expAllLabel}</option>` +
      sortedNames.map(n => `<option value="${n}">${pPrefix} ${n}</option>`).join('');
    expSel.value = sortedNames.includes(prevExp) ? prevExp : 'ALL';
  }
}

function mapRecordToSlotIndex(rec, capacity) {
  const rawNum = parseInt(String(rec.palmNumber || '').replace(/\D/g, ''), 10);
  if (!isNaN(rawNum) && rawNum >= 1) {
    return (rawNum - 1) % capacity;
  }
  const parsed = parseCodeParts(rec.code);
  const codeNum = parseInt(String(parsed.palmNumber || '').replace(/\D/g, ''), 10);
  if (!isNaN(codeNum) && codeNum >= 1) {
    return (codeNum - 1) % capacity;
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
    } else if (slotIdx >= 0 && slots[slotIdx].scanned) {
      unmatched.push(rec);
    } else {
      unmatched.push(rec);
    }
  });

  unmatched.forEach(rec => {
    const emptySlot = slots.find(s => !s.scanned);
    if (emptySlot) {
      emptySlot.scanned = true;
      emptySlot.record = rec;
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
      <div class="detail-row"><span>Identifiant:</span><strong>${r.code}</strong></div>
      <div class="detail-row"><span>${currentLang === 'fr' ? 'Parcelle / Ligne' : 'القطعة / الخط'}:</span><strong>${r.parcel || parcelName} ${r.line ? '• ' + r.line : ''}</strong></div>
      <div class="detail-row"><span>${t('lblVariety')}:</span><strong>${r.variety || 'مجهول'}</strong></div>
      <div class="detail-row"><span>${t('lblNet')}:</span><strong>${r.net || '-'}</strong></div>
      <div class="detail-row"><span>${t('lblPollination')}:</span><strong>${r.pollination || '-'} (${r.pollCount || 0})</strong></div>
      <div class="detail-row"><span>${t('lblCleaning')}:</span><strong>${r.cleaning || '-'}</strong></div>
      <div class="detail-row"><span>${currentLang === 'fr' ? 'Régimes' : 'العراجين'}:</span><strong>${bCount} (1-2: ${r.ranges?.r1_2 || 0} • 2-5: ${r.ranges?.r2_5 || 0} • 5-8: ${r.ranges?.r5_8 || 0})</strong></div>
      <div class="detail-row"><span>${currentLang === 'fr' ? 'Poids / Tonnage' : 'الوزن / الطوناج'}:</span><strong>${Number(r.weight || 0).toFixed(1)} ${t('kgUnit')} (${kgToTonage(r.weight)} ${t('tonUnit')})</strong></div>
      <div class="detail-row"><span>${t('lblPalmNote')}:</span><strong>${r.note || '-'}</strong></div>
      <div class="detail-row"><span>${currentLang === 'fr' ? 'Ouvrier' : 'العامل'}:</span><strong>${r.worker || '-'}</strong></div>
    `;
    actionsEl.innerHTML = `<button type="button" class="btn btn-sm btn-primary" onclick="closeModal('palmDetailModal');openPalmEditor('${r.code.replace(/'/g, "\\'")}','${parcelName}','${String(slot.seq).padStart(4,'0')}')">${t('btnEditLast')}</button>`;
  } else {
    titleEl.textContent = `⬜ ${slot.code} • ${t('lblLegendUnscanned')}`;
    bodyEl.innerHTML = `
      <p style="font-size:13px;color:var(--text-light);margin-bottom:10px">
        ${currentLang === 'fr' ? `Case #${slot.seq} dans ${parcelName} non enregistrée.` : `المربع رقم #${slot.seq} في القطعة ${parcelName} لم يُسجَّل بعد.`}
      </p>
      <div class="detail-row"><span>Identifiant:</span><strong>${slot.code}</strong></div>
    `;
    actionsEl.innerHTML = `<button type="button" class="btn btn-sm btn-primary" onclick="closeModal('palmDetailModal');openPalmEditor('${slot.code}','${parcelName}','${String(slot.seq).padStart(4,'0')}')">📷 ${currentLang === 'fr' ? 'Enregistrer' : 'تسجيل هذه النخلة الآن'}</button>`;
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
      <div class="farm-tonage-main">${farmTonage} ${t('tonUnit')} <span style="font-size:15px;font-weight:600">(${totalKg.toFixed(1)} ${t('kgUnit')})</span></div>
    </div>
    <div class="farm-tonage-pills">
      <span class="tonage-pill">${currentLang === 'fr' ? 'Avancement' : 'نسبة المسح'}: ${farmCompletionPct}%</span>
      <span class="tonage-pill">${t('lblLegendScanned')}: ${totalScannedPalms}</span>
      <span class="tonage-pill">${t('lblLegendUnscanned')}: ${unscannedPalms}</span>
    </div>
  `;

  document.getElementById('statsGrid').innerHTML = `
  <div class="stat-card">
    <div class="stat-value">${farmTonage} ${t('tonUnit')}</div>
    <div class="stat-sub">${totalKg.toFixed(1)} ${t('kgUnit')}</div>
    <div class="stat-label">${currentLang === 'fr' ? 'Tonnage total' : 'طوناج الضيعة الإجمالي'}</div>
  </div>
  <div class="stat-card">
    <div class="stat-value">${totalScannedPalms} / ${totalFarmCapacity}</div>
    <div class="stat-sub">${farmCompletionPct}%</div>
    <div class="stat-label">${currentLang === 'fr' ? 'Palmiers scannés' : 'النخيل الممسوحة'}</div>
  </div>
  <div class="stat-card">
    <div class="stat-value">${totalBunchesSum}</div>
    <div class="stat-sub">${rangeTotals.r1_2 + rangeTotals.r2_5 + rangeTotals.r5_8}</div>
    <div class="stat-label">${currentLang === 'fr' ? 'Total régimes' : 'مجموع العراجين'}</div>
  </div>
  <div class="stat-card">
    <div class="stat-value">${unscannedPalms}</div>
    <div class="stat-sub">${t('lblLegendUnscanned')}</div>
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
      const stateClass = slot.scanned ? ' scanned' : '';
      const titleTip = slot.scanned
        ? `${rec.code} • ${rec.variety} • ${Number(rec.weight || 0).toFixed(1)} ${t('kgUnit')}`
        : `${slot.code} • ${t('lblLegendUnscanned')}`;

      return `<button type="button" class="palm-sq${stateClass}${hiddenClass}" title="${titleTip}" onclick="inspectPalmSquare('${name}',${slot.index})">${slot.seq}</button>`;
    }).join('');

    parcelHtml += `
    <div class="parcel-item">
      <div class="parcel-header">
        <span class="parcel-name">📦 ${currentLang === 'fr' ? 'Parcelle' : 'قطعة'} ${p.name} • <span style="color:var(--palm-green)">${pTon} ${t('tonUnit')}</span></span>
        <span class="parcel-weight">${pk.toFixed(1)} ${t('kgUnit')} (${pScanned}/${cap} • ${pScanPct}%)</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="parcel-details">
        <span>${t('lblLegendScanned')}: <strong>${pScanned}</strong> / ${cap}</span>
        <span>${currentLang === 'fr' ? 'Restants' : 'متبقية'}: <strong>${Math.max(0, cap - pScanned)}</strong></span>
        <span>${currentLang === 'fr' ? 'Régimes' : 'عراجين'}: <strong>${pBunches}</strong></span>
        <span>${currentLang === 'fr' ? 'Tonnage' : 'الطوناج'}: <strong>${pTon} ${t('tonUnit')}</strong></span>
      </div>
      <div class="palm-squares-grid">${squaresHtml}</div>
    </div>`;
  });

  document.getElementById('parcelList').innerHTML = parcelHtml || `<p style="text-align:center;color:var(--text-light);padding:20px">${currentLang === 'fr' ? 'Aucun résultat' : 'لا توجد قطع مطابقة للفلاتر'}</p>`;

  document.getElementById('breakdownSection').innerHTML = `
    <div class="mini-grid" style="margin-bottom:12px">
      <div class="mini-box">
        <div class="mini-box-title">🌴 مجهول (Mejhoul)</div>
        <div class="mini-box-val">${kgToTonage(varietyStats['مجهول'].kg)} ${t('tonUnit')}</div>
        <div class="mini-box-sub">${varietyStats['مجهول'].kg.toFixed(1)} ${t('kgUnit')} • ${varietyStats['مجهول'].palms}</div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">🌴 بوفقوس (Boufeggous)</div>
        <div class="mini-box-val">${kgToTonage(varietyStats['بوفقوس'].kg)} ${t('tonUnit')}</div>
        <div class="mini-box-sub">${varietyStats['بوفقوس'].kg.toFixed(1)} ${t('kgUnit')} • ${varietyStats['بوفقوس'].palms}</div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">🌴 النجدة (Najda)</div>
        <div class="mini-box-val">${kgToTonage(varietyStats['النجدة'].kg)} ${t('tonUnit')}</div>
        <div class="mini-box-sub">${varietyStats['النجدة'].kg.toFixed(1)} ${t('kgUnit')} • ${varietyStats['النجدة'].palms}</div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">🌴 Inconnu / غير معروف</div>
        <div class="mini-box-val">${kgToTonage(varietyStats['غير معروف'].kg)} ${t('tonUnit')}</div>
        <div class="mini-box-sub">${varietyStats['غير معروف'].kg.toFixed(1)} ${t('kgUnit')} • ${varietyStats['غير معروف'].palms}</div>
      </div>
    </div>
    <div class="mini-grid">
      <div class="mini-box">
        <div class="mini-box-title">✂️ ${t('lblCleaning')}</div>
        <div class="mini-box-sub">${t('cleanOk')}: <strong>${cleaningStats['منقية']}</strong> • ${t('cleanThorns')}: <strong>${cleaningStats['فيها أشواك']}</strong> • ${t('cleanWeeds')}: <strong>${cleaningStats['فيها ربيع']}</strong></div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">🌼 ${t('lblPollination')} & ${t('lblNet')}</div>
        <div class="mini-box-sub">${t('pollYes')}: <strong>${pollinatedCount}</strong> • ${t('pollNo')}: <strong>${unpollinatedCount}</strong> • ${t('netYes')}: <strong>${netYesCount}</strong> / ${t('netNo')}: <strong>${netNoCount}</strong></div>
      </div>
      <div class="mini-box">
        <div class="mini-box-title">⚖️ ${t('lblBunchesSection')}</div>
        <div class="mini-box-sub">1-2 ${t('kgUnit')}: <strong>${rangeTotals.r1_2}</strong> • 2-5 ${t('kgUnit')}: <strong>${rangeTotals.r2_5}</strong> • 5-8 ${t('kgUnit')}: <strong>${rangeTotals.r5_8}</strong></div>
      </div>
    </div>
  `;

  const workerEntries = Object.entries(workerStats);
  const workersHtml = workerEntries.length
    ? workerEntries.map(([wName, st]) => `
        <div class="mini-box">
          <div class="mini-box-title">👷 ${wName}</div>
          <div class="mini-box-val">${st.palms}</div>
          <div class="mini-box-sub">${st.kg.toFixed(1)} ${t('kgUnit')} (${kgToTonage(st.kg)} ${t('tonUnit')})</div>
        </div>
      `).join('')
    : `<div class="mini-box"><div class="mini-box-sub">${currentLang === 'fr' ? 'Aucun enregistrement' : 'لا توجد سجلات عمال بعد'}</div></div>`;

  const alertsHtml = alerts.length
    ? `<div class="alert-list">${alerts.slice(0, 6).map(msg => `<div class="alert-pill">⚠️ ${msg}</div>`).join('')}</div>`
    : `<div class="alert-ok">✅ ${currentLang === 'fr' ? 'Aucune alerte.' : 'لا توجد تنبيهات نواقص أو عراجين غير موزعة حالياً.'}</div>`;

  document.getElementById('workersAndAlertsSection').innerHTML = `
    <div class="mini-grid" style="margin-bottom:12px">${workersHtml}</div>
    ${alertsHtml}
  `;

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
        <span class="scan-item-code">${s.code}</span>
        <span style="font-size:11px;color:var(--text-light)">${locLabel}</span>
        <span class="scan-item-worker">${s.worker}</span>
      </div>
      <div style="text-align:left">
        <div class="scan-item-weight">${Number(s.weight || 0).toFixed(1)} ${t('kgUnit')} (${kgToTonage(s.weight)} ${t('tonUnit')})</div>
        <div style="font-size:11px;color:var(--text-light)">${time}</div>
      </div>
    </div>`;
  });
  document.getElementById('recentScans').innerHTML = scansHtml || `<p style="text-align:center;color:var(--text-light);padding:20px">${currentLang === 'fr' ? 'Aucun scan' : 'لا توجد عمليات مسح'}</p>`;
}

// ===== STRUCTURED EXPORT (ADMIN ONLY - CLEAN CSV & PDF) =====
function getExportRows() {
  const data = getData();
  const cat = document.getElementById('exportCategory')?.value || 'ALL';
  const parcelSel = document.getElementById('exportParcel')?.value || 'ALL';
  const rows = [];

  const sortedParcelNames = Object.keys(data.parcels || {}).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  );

  if (cat === 'UNSCANNED') {
    sortedParcelNames.forEach(pName => {
      if (parcelSel !== 'ALL' && pName !== parcelSel) return;
      const pObj = data.parcels[pName];
      const slots = buildParcelSlots(pObj);

      slots.forEach(slot => {
        if (slot.scanned) return;
        rows.push({
          identifiant: slot.code,
          parcel: pName,
          line: '',
          num: String(slot.seq).padStart(4, '0'),
          statusScan: currentLang === 'fr' ? 'Non scanné' : 'غير ممسوحة',
          variety: '',
          net: '',
          pollination: '',
          pollCount: '',
          cleaning: '',
          totalBunches: '',
          r1_2: '',
          r2_5: '',
          r5_8: '',
          weight: '0.0',
          tonage: '0.00',
          note: '',
          worker: '',
          date: ''
        });
      });
    });

    return { rows, cat, parcelSel };
  }

  sortedParcelNames.forEach(pName => {
    if (parcelSel !== 'ALL' && pName !== parcelSel) return;
    const p = data.parcels[pName];

    (p.records || []).forEach(r => {
      const parsed = parseCodeParts(r.code || '');
      const parcelVal = r.parcel || parsed.parcel || pName;
      const lineVal = r.line || parsed.line || '';
      const numVal = r.palmNumber || parsed.palmNumber || '';
      const identifiantVal = r.code || (numVal ? `${parcelVal}-${String(numVal).padStart(4, '0')}` : '');
      const isUnpollinated = r.pollination === 'غير ملقحة';

      if (cat === 'POLLINATED' && isUnpollinated) return;
      if (cat === 'UNPOLLINATED' && !isUnpollinated) return;

      const ranges = r.ranges || { r1_2: 0, r2_5: 0, r5_8: 0 };
      const totalB = r.totalBunches || (ranges.r1_2 + ranges.r2_5 + ranges.r5_8);
      const dateStr = r.timestamp ? new Date(r.timestamp).toLocaleDateString('fr-FR') : '';

      rows.push({
        identifiant: identifiantVal,
        parcel: parcelVal,
        line: lineVal,
        num: numVal,
        statusScan: currentLang === 'fr' ? 'Scanné' : 'ممسوحة',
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
        note: r.note || '',
        worker: r.worker || '',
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
    'Numero',
    'Statut_Scan',
    'Variete',
    'Filet',
    'Pollinisation',
    'Nb_Pollinisation',
    'Nettoyage',
    'Total_Regimes',
    'Regimes_1_2kg',
    'Regimes_2_5kg',
    'Regimes_5_8kg',
    'Poids_kg',
    'Tonnage_t',
    'Note',
    'Ouvrier',
    'Date'
  ];

  const escapeCell = (val) => {
    const s = String(val ?? '').replace(/\r?\n/g, ' ').replace(/"/g, '""');
    return `"${s}"`;
  };

  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map(r => [
      r.identifiant,
      r.parcel,
      r.line,
      r.num,
      r.statusScan,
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
      r.note,
      r.worker,
      r.date
    ].map(escapeCell).join(','))
  ];

  return '\uFEFF' + lines.join('\r\n');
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
  const slugMap = {
    ALL: 'tous_palmiers',
    SCANNED: 'palmiers_scannes',
    UNSCANNED: 'palmiers_non_scannes',
    POLLINATED: 'palmiers_pollinises',
    UNPOLLINATED: 'palmiers_non_pollinises'
  };
  const catSlug = slugMap[cat] || 'tous_palmiers';
  const pSlug = parcelSel === 'ALL' ? 'toutes_parcelles' : parcelSel.toLowerCase();
  const stamp = new Date().toISOString().slice(0, 10);
  return `farmup_${catSlug}_${pSlug}_${stamp}`;
}

function downloadFilteredCSV() {
  if (!isAdmin()) {
    showToast(currentLang === 'fr' ? '⚠️ Réservé à l’admin' : '⚠️ التصدير متاح للمسؤول فقط');
    return;
  }
  const { rows, cat, parcelSel } = getExportRows();
  const csv = buildCSVString(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const filename = `${getExportFileBaseName(cat, parcelSel)}.csv`;
  triggerFileDownload(blob, filename);
  showToast(`⬇️ ${filename} (${rows.length})`);
}

function buildDirectTablePDFBlob(titleLine, metaLine, tableHeaders, tableRows) {
  const escPdf = (str) => String(str ?? '')
    .replace(/[^\x20-\x7E]/g, (ch) => {
      const map = {
        'é': 'e', 'è': 'e', 'ê': 'e', 'à': 'a', 'ç': 'c', 'ô': 'o', 'ù': 'u',
        '—': '-', '–': '-', '•': '*', '’': "'"
      };
      return map[ch] || '?';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

  const pageW = 842;
  const pageH = 595;
  const marginX = 28;
  const usableW = pageW - marginX * 2;
  const cols = tableHeaders.length;
  const colW = usableW / cols;
  const rowH = 18;

  const pages = [];
  let curOps = [];
  let y = pageH - 42;

  const startPage = () => {
    curOps = [];
    y = pageH - 42;
    curOps.push('BT /F2 13 Tf');
    curOps.push(`${marginX} ${y} Td (${escPdf(titleLine)}) Tj ET`);
    y -= 16;
    curOps.push('BT /F1 9 Tf');
    curOps.push(`${marginX} ${y} Td (${escPdf(metaLine)}) Tj ET`);
    y -= 20;

    curOps.push('0.18 0.42 0.23 rg');
    curOps.push(`${marginX} ${y - 4} ${usableW} ${rowH} re f`);
    curOps.push('1 1 1 rg BT /F2 8 Tf');
    tableHeaders.forEach((h, idx) => {
      const tx = marginX + idx * colW + 4;
      const cellTxt = escPdf(String(h).slice(0, 14));
      curOps.push(`${tx} ${y + 2} Td (${cellTxt}) Tj`);
      curOps.push(`${-tx} ${-(y + 2)} Td`);
    });
    curOps.push('ET 0 0 0 rg');
    y -= rowH;
  };

  const flushPage = () => {
    pages.push(curOps.join('\n'));
  };

  startPage();

  tableRows.forEach((rCells, rIdx) => {
    if (y - rowH < 32) {
      flushPage();
      startPage();
    }
    if (rIdx % 2 === 1) {
      curOps.push('0.96 0.93 0.88 rg');
      curOps.push(`${marginX} ${y - 4} ${usableW} ${rowH} re f`);
      curOps.push('0 0 0 rg');
    }
    curOps.push('0.82 0.77 0.70 RG 0.4 w');
    curOps.push(`${marginX} ${y - 4} m ${marginX + usableW} ${y - 4} l S`);

    curOps.push('BT /F1 8 Tf');
    rCells.forEach((val, cIdx) => {
      const tx = marginX + cIdx * colW + 4;
      const cellTxt = escPdf(String(val ?? '').slice(0, 16));
      curOps.push(`${tx} ${y + 2} Td (${cellTxt}) Tj`);
      curOps.push(`${-tx} ${-(y + 2)} Td`);
    });
    curOps.push('ET');
    y -= rowH;
  });

  flushPage();

  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObj('');
  const pagesId = addObj('');
  const fontRegId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds = pages.map(streamStr => {
    const contentId = addObj(`<< /Length ${streamStr.length} >>\nstream\n${streamStr}\nendstream`);
    return addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
      `/Resources << /Font << /F1 ${fontRegId} 0 R /F2 ${fontBoldId} 0 R >> >> ` +
      `/Contents ${contentId} 0 R >>`
    );
  });

  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((objBody, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objBody}\nendobj\n`;
  });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

function downloadFilteredPDF() {
  if (!isAdmin()) {
    showToast(currentLang === 'fr' ? '⚠️ Réservé à l’admin' : '⚠️ التصدير متاح للمسؤول فقط');
    return;
  }
  const { rows, cat, parcelSel } = getExportRows();
  const totalKg = rows.reduce((s, r) => s + (parseFloat(r.weight) || 0), 0);
  const totalB = rows.reduce((s, r) => s + (parseInt(r.totalBunches, 10) || 0), 0);

  const titleLine = `FarmUp - Tableau Rapport (${cat} | Parcelle: ${parcelSel})`;
  const metaLine = `Total Lignes: ${rows.length} | Total Regimes: ${totalB} | Poids: ${totalKg.toFixed(1)} kg (${kgToTonage(totalKg)} t) | Date: ${new Date().toLocaleDateString('fr-FR')}`;

  const pdfHeaders = [
    'ID', 'Parcelle', 'Ligne', 'N°', 'Variete', 'Filet',
    'Pollinisation', 'NbPoll', 'Nettoyage', 'Regimes',
    '1-2kg', '2-5kg', '5-8kg', 'Kg', 'Tonnage', 'Ouvrier', 'Date'
  ];

  const pdfRows = rows.map(r => [
    r.identifiant, r.parcel, r.line || '-', r.num || '-', r.variety, r.net,
    r.pollination, r.pollCount, r.cleaning, r.totalBunches,
    r.r1_2, r.r2_5, r.r5_8, r.weight, r.tonage, r.worker, r.date
  ]);

  const blob = buildDirectTablePDFBlob(titleLine, metaLine, pdfHeaders, pdfRows);
  const filename = `${getExportFileBaseName(cat, parcelSel)}.pdf`;
  triggerFileDownload(blob, filename);
  showToast(`📄 ${filename} (${rows.length})`);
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
  navigator.clipboard.writeText(txt).then(() => showToast('📋 تم نسخ ملخص الطوناج')).catch(() => showToast('⚠️ انسخ النص يدوياً'));
}

// ===== ADMIN CONTROLS =====
function showAddParcelModal() {
  if (!isAdmin()) { showToast('⚠️ متاح للمسؤول فقط'); return; }
  document.getElementById('addParcelModal').classList.add('show');
  const data = getData();
  const existingNums = Object.keys(data.parcels).map(k => parseInt(k.replace('P', ''))).filter(n => !isNaN(n));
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
  if (!name) { showToast('⚠️ أدخل اسم القطعة'); return; }
  const data = getData();
  if (data.parcels[name]) { showToast('⚠️ القطعة موجودة بالفعل'); return; }
  data.parcels[name] = { name, capacity, initialKg: weight, records: [] };
  saveData(data);
  closeModal('addParcelModal');
  refreshDashboard();
  showToast('✅ تم إضافة القطعة ' + name);
}

async function resetDemo() {
  if (!isAdmin()) { showToast('⚠️ متاح للمسؤول فقط'); return; }
  if (!confirm(currentLang === 'fr' ? 'Réinitialiser toutes les données ?' : 'هل أنت متأكد من إعادة تعيين البيانات؟ سيتم حذف جميع السجلات.')) return;
  localStorage.removeItem('farmup_data');
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/palms?id=gt.0`, {
      method: 'DELETE',
      headers: sbHeaders
    });
  } catch (e) {}
  document.getElementById('lastScannedCard').style.display = 'none';
  refreshDashboard();
  showToast(currentLang === 'fr' ? '🔄 Réinitialisé' : '🔄 تم إعادة تعيين البيانات');
}

function copyCSV() {
  if (!isAdmin()) {
    showToast(currentLang === 'fr' ? '⚠️ Réservé à l’admin' : '⚠️ التصدير متاح للمسؤول فقط');
    return;
  }
  const { rows } = getExportRows();
  const csv = buildCSVString(rows);

  try {
    navigator.clipboard.writeText(csv).then(() => {
      showToast(currentLang === 'fr' ? '📋 CSV copié' : '📋 تم نسخ CSV');
    }).catch(() => {
      showCSVFallback(csv);
    });
  } catch (e) {
    showCSVFallback(csv);
  }
}

function showCSVFallback(csv) {
  document.getElementById('csvTextarea').value = csv;
  document.getElementById('csvModal').classList.add('show');
}

function copyCSVText() {
  const textarea = document.getElementById('csvTextarea');
  textarea.select();
  try {
    document.execCommand('copy');
    showToast(currentLang === 'fr' ? '📋 Copié' : '📋 تم النسخ');
    closeModal('csvModal');
  } catch (e) {
    showToast('⚠️ تعذر النسخ - قم بالنسخ يدوياً');
  }
}

// ===== QR GENERATOR (ADMIN ONLY - NO LINE) =====
function generateQRCodes() {
  if (!isAdmin()) {
    showToast('⚠️ توليد رموز QR متاح للمسؤول فقط');
    return;
  }
  const prefix = (document.getElementById('qrPrefix').value || '').trim().toUpperCase();
  const count = parseInt(document.getElementById('qrCount').value) || 4;
  const start = parseInt(document.getElementById('qrStart').value) || 1;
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
      navigator.clipboard.writeText(code).then(() => showToast('📋 ' + code)).catch(() => showToast(code));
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

// ===== MODALS =====
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('show');
  });
});

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  capturePendingPalmFromUrl();
  applyLanguageUI();
  checkAuth();
  document.getElementById('loginPassword').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
  document.getElementById('loginEmail').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
});
