const SHEET_DEFINITIONS = {
  Users: ['id', 'name', 'role', 'password', 'class', 'createdAt'],
  Plans: ['id', 'userId', 'date', 'subject', 'minutes', 'type', 'testId', 'createdAt'],
  Diaries: ['id', 'userId', 'date', 'mood', 'learningReflection', 'effortScore', 'satisfactionScore', 'teacherComment', 'createdAt'],
  Tests: ['id', 'name', 'startDate', 'examDate'],
  TestSubjects: ['id', 'testId', 'subject', 'rangeText', 'adviceText', 'recommendedWeight'],
  TestReflections: ['id', 'userId', 'testId', 'date', 'reflectionText', 'stressLevel', 'confidenceLevel'],
  Reports: ['id', 'userId', 'type', 'periodStart', 'periodEnd', 'aiSummary', 'teacherComment', 'pdfUrl'],
  AlertSettings: ['id', 'alertType', 'threshold', 'duration', 'isActive'],
  Alerts: ['id', 'userId', 'alertType', 'level', 'message', 'createdAt', 'resolved'],
  GuidanceLogs: ['id', 'userId', 'date', 'category', 'title', 'detail', 'createdAt'],
};

function setupSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  Object.keys(SHEET_DEFINITIONS).forEach((sheetName) => {
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) sheet = ss.insertSheet(sheetName);

    const headers = SHEET_DEFINITIONS[sheetName];
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
    }
  });
}

function generateId(prefix) {
  return `${prefix}_${Utilities.getUuid()}`;
}
