/**
 * Google Apps Script — Backend đồng bộ 2 chiều cho Studio Thu Chi & Tủ Đồ
 * Dán toàn bộ code này vào: Tiện ích mở rộng (Extensions) -> Apps Script trong file Google Sheets của bạn.
 * Sau đó chọn: Triển khai (Deploy) -> Triển khai mới (New deployment) -> Ứng dụng web (Web app)
 * - Thực thi dưới danh nghĩa (Execute as): Tôi (Me)
 * - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 */

const SHEETS = {
  OVERVIEW: "TỔNG QUAN",
  INCOME: "NHẬT KÝ THU",
  EXPENSE: "NHẬT KÝ CHI",
  WARDROBE: "QUẢN LÝ TỦ ĐỒ",
  CALENDAR: "LỊCH HẸN"
};

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = {
    ok: true,
    settings: readSettings(ss),
    wardrobe: readWardrobe(ss),
    incomes: readIncomes(ss),
    expenses: readExpenses(ss),
    appointments: readAppointments(ss)
  };
  return jsonOut(data);
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const action = payload.action;

    if (action === "addIncome") {
      handleAddIncome(ss, payload);
    } else if (action === "updateDepositStatus") {
      handleUpdateDepositStatus(ss, payload);
    } else if (action === "deleteIncome") {
      handleDeleteRowById(ss, SHEETS.INCOME, payload.rowIndex);
    } else if (action === "addExpense") {
      handleAddExpense(ss, payload.item);
    } else if (action === "deleteExpense") {
      handleDeleteRowById(ss, SHEETS.EXPENSE, payload.rowIndex);
    } else if (action === "addWardrobe") {
      handleAddWardrobe(ss, payload.item);
    } else if (action === "updateWardrobeStatus") {
      handleUpdateWardrobeStatus(ss, payload.code, payload.status);
    } else if (action === "addAppointment") {
      handleAddAppointment(ss, payload.item);
    } else if (action === "deleteAppointment") {
      handleDeleteAppointment(ss, payload.id);
    } else if (action === "updateSettings") {
      handleUpdateSettings(ss, payload.settings);
    }

    return jsonOut({
      ok: true,
      settings: readSettings(ss),
      wardrobe: readWardrobe(ss),
      incomes: readIncomes(ss),
      expenses: readExpenses(ss),
      appointments: readAppointments(ss)
    });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getNextRowInColA(sheet) {
  const vals = sheet.getRange("A:A").getValues();
  for (let i = vals.length - 1; i >= 0; i--) {
    if (String(vals[i][0]).trim() !== "") return i + 2;
  }
  return 2;
}

function toISODate(val) {
  if (!val) return "";
  if (val instanceof Date) {
    return Utilities.formatDate(val, "Asia/Ho_Chi_Minh", "yyyy-MM-dd");
  }
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return s;
}

function readSettings(ss) {
  const sh = ss.getSheetByName(SHEETS.OVERVIEW);
  if (!sh) return { shareYou: 50, capitalRecovery: 0, wardrobeFundPct: 10 };
  const shareRaw = Number(sh.getRange("B4").getValue());
  const shareYou = shareRaw <= 1 ? Math.round(shareRaw * 100) : Math.round(shareRaw);
  const capitalRecovery = Number(sh.getRange("B6").getValue()) || 0;
  const fundRaw = Number(sh.getRange("B7").getValue());
  const wardrobeFundPct = fundRaw <= 1 ? Math.round(fundRaw * 100) : Math.round(fundRaw);
  return { shareYou, capitalRecovery, wardrobeFundPct };
}

function readWardrobe(ss) {
  const sh = ss.getSheetByName(SHEETS.WARDROBE);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 8).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      code: String(r[0]).trim(),
      name: String(r[1] || ""),
      category: String(r[2] || "Váy thường"),
      cost: Number(r[3]) || 0,
      price: Number(r[4]) || 0,
      status: String(r[7] || "Sẵn sàng")
    }));
}

function readIncomes(ss) {
  const sh = ss.getSheetByName(SHEETS.INCOME);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 10).getValues();
  const out = [];
  rows.forEach((r, idx) => {
    if (String(r[0]).trim() === "" && String(r[1]).trim() === "") return;
    out.push({
      id: `row-${idx + 2}`,
      rowIndex: idx + 2,
      date: toISODate(r[0]),
      customer: String(r[1] || ""),
      dressCode: String(r[2] || "").trim(),
      category: String(r[3] || "Makeup"),
      listPrice: Number(r[4]) || 0,
      discount: Number(r[5]) || 0,
      deposit: Number(r[7]) || 0,
      depositStatus: String(r[8] || "Không có"),
      note: String(r[9] || "")
    });
  });
  return out;
}

function readExpenses(ss) {
  const sh = ss.getSheetByName(SHEETS.EXPENSE);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 6).getValues();
  const out = [];
  rows.forEach((r, idx) => {
    if (String(r[0]).trim() === "" && String(r[1]).trim() === "") return;
    out.push({
      id: `row-${idx + 2}`,
      rowIndex: idx + 2,
      date: toISODate(r[0]),
      desc: String(r[1] || ""),
      category: String(r[2] || "Khác"),
      payer: String(r[3] || "Quỹ tiệm"),
      amount: Number(r[4]) || 0,
      note: String(r[5] || "")
    });
  });
  return out;
}

function readAppointments(ss) {
  let sh = ss.getSheetByName(SHEETS.CALENDAR);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 8).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      id: String(r[0]).trim(),
      date: toISODate(r[1]),
      startTime: String(r[2] || "09:00"),
      endTime: String(r[3] || "10:00"),
      customer: String(r[4] || ""),
      type: String(r[5] || "Makeup"),
      dressCode: String(r[6] || "").trim(),
      note: String(r[7] || "")
    }));
}

function handleAddIncome(ss, payload) {
  const sh = ss.getSheetByName(SHEETS.INCOME);
  const items = payload.items || [];
  items.forEach((item) => {
    const row = getNextRowInColA(sh);
    sh.getRange(row, 1, 1, 10).setValues([[
      item.date,
      item.customer,
      item.dressCode || "",
      item.category,
      Number(item.listPrice) || 0,
      Number(item.discount) || 0,
      `=IF(E${row}="","",E${row}-F${row})`,
      Number(item.deposit) || 0,
      item.depositStatus || "Không có",
      item.note || ""
    ]]);
    if (item.dressCode) {
      handleUpdateWardrobeStatus(ss, item.dressCode, "Đang thuê");
    }
  });
}

function handleUpdateDepositStatus(ss, payload) {
  const sh = ss.getSheetByName(SHEETS.INCOME);
  if (!payload.rowIndex) return;
  sh.getRange(payload.rowIndex, 9).setValue(payload.depositStatus);
}

function handleDeleteRowById(ss, sheetName, rowIndex) {
  if (!rowIndex || rowIndex < 2) return;
  const sh = ss.getSheetByName(sheetName);
  sh.deleteRow(Number(rowIndex));
}

function handleAddExpense(ss, item) {
  const sh = ss.getSheetByName(SHEETS.EXPENSE);
  const row = getNextRowInColA(sh);
  sh.getRange(row, 1, 1, 6).setValues([[
    item.date,
    item.desc,
    item.category,
    item.payer,
    Number(item.amount) || 0,
    item.note || ""
  ]]);
}

function handleAddWardrobe(ss, item) {
  const sh = ss.getSheetByName(SHEETS.WARDROBE);
  const row = getNextRowInColA(sh);
  sh.getRange(row, 1, 1, 11).setValues([[
    item.code,
    item.name,
    item.category,
    Number(item.cost) || 0,
    Number(item.price) || 0,
    `=COUNTIF('${SHEETS.INCOME}'!C:C,A${row})`,
    `=SUMIF('${SHEETS.INCOME}'!C:C,A${row},'${SHEETS.INCOME}'!G:G)`,
    item.status || "Sẵn sàng",
    `=IF(H${row}="Sẵn sàng",A${row},"")`,
    `=IF(COUNTIF('${SHEETS.INCOME}'!$C:$C,A${row})=0,"",TEXT(MAXIFS('${SHEETS.INCOME}'!$A:$A,'${SHEETS.INCOME}'!$C:$C,A${row}),"dd/mm/yyyy"))`,
    `=IF(J${row}="","",TEXT(MAXIFS('${SHEETS.INCOME}'!$A:$A,'${SHEETS.INCOME}'!$C:$C,A${row})+3,"dd/mm/yyyy"))`
  ]]);
}

function handleUpdateWardrobeStatus(ss, code, status) {
  const sh = ss.getSheetByName(SHEETS.WARDROBE);
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return;
  const codes = sh.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < codes.length; i++) {
    if (String(codes[i][0]).trim() === code) {
      sh.getRange(i + 2, 8).setValue(status);
      break;
    }
  }
}

function handleAddAppointment(ss, item) {
  let sh = ss.getSheetByName(SHEETS.CALENDAR);
  if (!sh) {
    sh = ss.insertSheet(SHEETS.CALENDAR);
    sh.getRange(1, 1, 1, 8).setValues([["ID", "Ngày", "Giờ bắt đầu", "Giờ kết thúc", "Khách hàng / SĐT", "Loại hẹn", "Mã đồ", "Ghi chú"]]);
  }
  const row = getNextRowInColA(sh);
  sh.getRange(row, 1, 1, 8).setValues([[
    item.id,
    item.date,
    item.startTime,
    item.endTime,
    item.customer,
    item.type,
    item.dressCode || "",
    item.note || ""
  ]]);
}

function handleDeleteAppointment(ss, id) {
  const sh = ss.getSheetByName(SHEETS.CALENDAR);
  if (!sh) return;
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return;
  const ids = sh.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === id) {
      sh.deleteRow(i + 2);
      break;
    }
  }
}

function handleUpdateSettings(ss, settings) {
  const sh = ss.getSheetByName(SHEETS.OVERVIEW);
  if (!sh) return;
  sh.getRange("B4").setValue((Number(settings.shareYou) || 50) / 100);
  sh.getRange("B6").setValue(Number(settings.capitalRecovery) || 0);
  sh.getRange("B7").setValue((Number(settings.wardrobeFundPct) || 10) / 100);
}
