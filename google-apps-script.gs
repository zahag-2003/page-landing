/**
 * google-apps-script.gs
 * ============================================================
 * كود Google Apps Script لاستقبال بيانات نموذج التسجيل وحفظها
 * تلقائيًا في Google Sheets.
 *
 * خطوات التركيب (تُنفذ مرة واحدة فقط لكل عميل):
 * 1) أنشئ ملف Google Sheets جديد (فارغ).
 * 2) من القائمة: Extensions > Apps Script.
 * 3) احذف الكود الافتراضي والصق هذا الكود كاملًا.
 * 4) احفظ المشروع (سمّه مثلاً "Landing Form Handler").
 * 5) من الأعلى: Deploy > New deployment.
 *    - Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6) اضغط Deploy وامنح الأذونات المطلوبة.
 * 7) انسخ "Web app URL" الناتج.
 * 8) الصق هذا الرابط في js/config.js داخل form.scriptURL.
 * ============================================================
 */

const SHEET_NAME = "Submissions"; // اسم الشيت الذي ستُخزن فيه الطلبات

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "التاريخ والوقت", "الاسم", "اللقب", "البريد الإلكتروني",
        "رقم الهاتف", "الولاية", "الرسالة", "المصدر"
      ]);
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.firstName || "",
      data.lastName || "",
      data.email || "",
      data.phone || "",
      data.state || "",
      data.message || "",
      data.source || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// دالة اختبار بسيطة — يمكنك تشغيلها يدويًا من محرر Apps Script للتأكد أن كل شيء يعمل
function testDoPost() {
  const fake = {
    postData: {
      contents: JSON.stringify({
        firstName: "اختبار", lastName: "تجريبي", email: "test@example.com",
        phone: "0500000000", state: "الرياض", message: "رسالة تجربة", source: "اختبار يدوي"
      })
    }
  };
  doPost(fake);
}
