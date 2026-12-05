// Paste this into Extensions -> Apps Script inside your "TripCraft Bookings & Leads" Google Sheet:
// https://docs.google.com/spreadsheets/d/1ViZw822uFZQF7P_nPUPPBb3TOqsmytT6r2FB-Xiranc/edit
// Then click: Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.

function doPost(e) {
  var sheet = SpreadsheetApp
    .openById('1ViZw822uFZQF7P_nPUPPBb3TOqsmytT6r2FB-Xiranc')
    .getSheets()[0];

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
