/* =====================================================================
   إعدادات نظام حصر المركبات — ملف مشترك بين التطبيق ولوحة المتابعة
   ===================================================================== */

const CONFIG = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzpnpp_ZOaSo0YeBIErlyAi2tXIZKZgLaHGcB0IZKk7dep_bLZwZxp8prcMnSWZBR51/exec',
  API_KEY: 'IRSM-HASR-2026',           // يطابق API_KEY في Google Apps Script
  GATES:  ['البوابة الشرقية', 'البوابة الغربية', 'البوابة الجنوبية'],
  DIRECTIONS: ['داخل إلى سرت', 'خارج من سرت'],
  SHIFTS: ['الأولى', 'الثانية', 'الثالثة'],
  GROUPS: ['المجموعة 1', 'المجموعة 2', 'المجموعة 3'],
  AUTO_SYNC_SECONDS: 90,
  // فئات المركبات — 3 أزرار لكل اتجاه (hint: سطر توضيحي صغير تحت اسم الزر)
  CATEGORIES: [
    { code: 'S', name: 'مركبة صغيرة',  short: 'مركبة صغيرة',  hint: '' },
    { code: 'T', name: 'سيارة نقل',    short: 'سيارة نقل',    hint: 'بورتر / كانتر' },
    { code: 'H', name: 'شاحنة كبيرة',  short: 'شاحنة كبيرة',  hint: '' },
  ],
};
if (typeof self !== 'undefined') self.CONFIG = CONFIG;
