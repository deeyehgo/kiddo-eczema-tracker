// Paste into Google Sheets -> Extensions -> Apps Script -> Deploy as Web App
// Execute as: Me | Who has access: Anyone
const SHEET_NAME = 'Entries';
const HEADERS = [
  'id', 'timestamp', 'type', 'summary', 'foods', 'mealType',
  'allergens', 'isNewFood', 'isRestaurant', 'spots', 'intensity',
  'itchScore', 'symptoms', 'relief', 'routine', 'envTriggers',
  'sleep', 'mood', 'notes', 'updatedAt', 'deleted'
];

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet() {
  const sheet = getSheet();
  const data = sheet.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const obj = {};
    HEADERS.forEach((h, idx) => { obj[h] = data[i][idx]; });
    rows.push(obj);
  }
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, entries: rows }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const payload = JSON.parse(e.postData.contents);
    const incoming = Array.isArray(payload.entries) ? payload.entries : [];
    const sheet = getSheet();
    const values = sheet.getDataRange().getValues();
    const rowIndexById = {};
    for (let i = 1; i < values.length; i++) {
      rowIndexById[String(values[i][0])] = i + 1;
    }

    incoming.forEach(item => {
      const id = String(item.id);
      const rowData = HEADERS.map(h => {
        const v = item[h];
        if (Array.isArray(v)) return v.join(', ');
        if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
        return v === undefined || v === null ? '' : String(v);
      });
      const existingRow = rowIndexById[id];
      if (existingRow) {
        const existingUpdated = String(values[existingRow - 1][HEADERS.indexOf('updatedAt')] || '');
        if (String(item.updatedAt || '') >= existingUpdated) {
          sheet.getRange(existingRow, 1, 1, HEADERS.length).setValues([rowData]);
        }
      } else {
        sheet.appendRow(rowData);
      }
    });

    return doGet();
  } finally {
    lock.releaseLock();
  }
}
