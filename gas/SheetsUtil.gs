function getDataRows(sheetName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return [];

  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];

  const [headers, ...rows] = values;
  return rows.map((row) => {
    const record = {};
    headers.forEach((header, i) => {
      record[header] = row[i];
    });
    return record;
  });
}

function appendRow(sheetName, rowObj) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) throw new Error(`Sheet not found: ${sheetName}`);

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const row = headers.map((header) => rowObj[header] ?? '');
  sheet.appendRow(row);
}

function getRecentRowsByUser(sheetName, userId, days) {
  const rows = getDataRows(sheetName).filter((r) => r.userId === userId);
  const threshold = new Date();
  threshold.setDate(threshold.getDate() - days + 1);

  return rows.filter((row) => {
    const date = new Date(row.date);
    return !Number.isNaN(date.getTime()) && date >= threshold;
  });
}

function getRowsByUserAndRange(sheetName, userId, startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return getDataRows(sheetName).filter((row) => {
    if (row.userId !== userId) return false;
    const d = new Date(row.date);
    if (Number.isNaN(d.getTime())) return false;
    return d >= start && d <= end;
  });
}
