/**
 * The Next Chapter: RSVP receiver.
 *
 * Paste this file into Extensions → Apps Script of the Google Sheet that should
 * collect replies, then deploy it as a web app (see README.md, "RSVP sheet").
 * Each reply becomes one row in the "RSVP" tab, which is created on first use.
 */

const SHEET_NAME = 'RSVP'
const HEADERS = ['Thời gian', 'Tên', 'Lời nhắn']

function doPost(e) {
  const lock = LockService.getScriptLock()
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}')

    // Bots fill the hidden "website" field; accept silently and store nothing.
    if (data.website) return json_({ ok: true })

    const name = clean_(data.name, 60)
    if (!name) return json_({ ok: false, error: 'invalid' })

    const message = clean_(data.message, 500)

    lock.waitLock(10000)
    sheet_().appendRow([new Date(), name, message])
    return json_({ ok: true })
  } catch (error) {
    console.error(error)
    return json_({ ok: false, error: 'server' })
  } finally {
    if (lock.hasLock()) lock.releaseLock()
  }
}

function doGet() {
  return json_({ ok: true, service: 'rsvp' })
}

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = book.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME)
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
  }
  return sheet
}

// Trim, cap the length and stop spreadsheet formula injection (=, +, -, @).
function clean_(value, max) {
  const text = String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max)
  return /^[=+\-@]/.test(text) ? "'" + text : text
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON)
}
