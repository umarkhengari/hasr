/* =====================================================================
   إعدادات نظام حصر المركبات — ملف مشترك بين التطبيق ولوحة المتابعة
   ===================================================================== */
const LOAD4 = ['شحن محمّلة', 'شحن فارغة', 'ركاب ممتلئة', 'ركاب فارغة'];
const LOAD2 = ['محمّلة', 'فارغة'];

const CONFIG = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzpnpp_ZOaSo0YeBIErlyAi2tXIZKZgLaHGcB0IZKk7dep_bLZwZxp8prcMnSWZBR51/exec',
  API_KEY: 'IRSM-HASR-2026',           // يطابق API_KEY في Google Apps Script
  GATES:  ['البوابة الشرقية', 'البوابة الغربية', 'البوابة الجنوبية'],
  DIRECTIONS: ['داخل إلى سرت', 'خارج من سرت'],
  SHIFTS: ['الأولى', 'الثانية', 'الثالثة'],
  GROUPS: ['المجموعة 1', 'المجموعة 2', 'المجموعة 3'],
  AUTO_SYNC_SECONDS: 90,
  // فئات المركبات وفق القرار الوزاري — tariff بالدينار الليبي
  CATEGORIES: [
    { code: '1', name: 'الدراجات النارية',                                   short: 'دراجة نارية',     tariff: 2.5, load: null },
    { code: '2', name: 'مركبات خفيفة بمحورين – ارتفاع أقل من 2م',          short: 'خفيفة',           tariff: 5,   load: null },
    { code: '3', name: 'دفع رباعي بمحورين – ارتفاع أقل من 2م',             short: 'دفع رباعي',       tariff: 7,   load: null },
    { code: '4', name: 'متوسطة بمحورين – ارتفاع 2م فأكثر، إطارات خلفية مفردة', short: 'متوسطة',      tariff: 8,   load: LOAD4 },
    { code: '5', name: 'ثقيلة بمحورين – إطارات خلفية مزدوجة',               short: 'ثقيلة محوران',    tariff: 15,  load: LOAD4 },
    { code: '6', name: 'ثلاثة محاور (مركبة أو مجمّعة)',                     short: '3 محاور',         tariff: 20,  load: LOAD4 },
    { code: '7', name: 'أربعة محاور (مركبة أو مجمّعة)',                     short: '4 محاور',         tariff: 25,  load: LOAD2 },
    { code: '8', name: 'خمسة محاور فأكثر (مركبة أو مجمّعة)',                short: '5 محاور فأكثر',   tariff: 30,  load: LOAD2 },
  ],
};
if (typeof self !== 'undefined') self.CONFIG = CONFIG;
