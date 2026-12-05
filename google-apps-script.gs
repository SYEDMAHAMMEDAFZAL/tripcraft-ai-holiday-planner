// Paste this into Extensions -> Apps Script inside your "TripCraft Bookings & Leads" Google Sheet:
// https://docs.google.com/spreadsheets/d/1ViZw822uFZQF7P_nPUPPBb3TOqsmytT6r2FB-Xiranc/edit
// Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.

var SHEET_ID = '1ViZw822uFZQF7P_nPUPPBb3TOqsmytT6r2FB-Xiranc';

function doPost(e) {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  var data = JSON.parse(e.postData.contents || '{}');

  sheet.appendRow([
    new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    data.type || '',
    data.refId || '',
    data.name || '',
    data.phone || '',
    data.email || '',
    data.destination || '',
    data.crew || '',
    data.nights || '',
    data.travelers || '',
    data.startDate || '',
    data.packageType || '',
    data.hotel || '',
    data.flightRoute || '',
    data.totalInr || '',
    data.notes || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Allows TripCraft CRM to pull rows directly from Google Sheets
function doGet() {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  var values = sheet.getDataRange().getValues();
  var rows = [];
  for (var i = 1; i < values.length; i++) {
    var r = values[i];
    if (!r[2] && !r[3]) continue;
    rows.push({
      timestamp: r[0],
      type: r[1],
      refId: r[2],
      name: r[3],
      phone: r[4],
      email: r[5],
      destination: r[6],
      crew: r[7],
      nights: r[8],
      travelers: r[9],
      startDate: r[10],
      packageType: r[11],
      hotel: r[12],
      flightRoute: r[13],
      totalInr: r[14],
      notes: r[15]
    });
  }
  return ContentService
    .createTextOutput(JSON.stringify({ rows: rows }))
    .setMimeType(ContentService.MimeType.JSON);
}
