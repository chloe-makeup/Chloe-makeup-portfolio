/**
 * Google Apps Script — Backend đồng bộ 2 chiều cho Chloe Makeup / Studio
 * Dán toàn bộ code này vào: Tiện ích mở rộng (Extensions) -> Apps Script trong file Google Sheets của bạn.
 * Sau đó chọn: Triển khai (Deploy) -> Quản lý các bản triển khai (Manage deployments) -> Chỉnh sửa -> Phiên bản mới (New version) -> Triển khai!
 */

const SHEETS = {
  OVERVIEW: "TỔNG QUAN",
  INCOME: "NHẬT KÝ THU",
  EXPENSE: "NHẬT KÝ CHI",
  WARDROBE: "QUẢN LÝ TỦ ĐỒ",
  CALENDAR: "LỊCH HẸN",
  ACCOUNTS: "TÀI KHOẢN",
  DAILY_TASKS: "CÔNG VIỆC NGÀY",
  SOCIAL: "SOCIAL MEDIA",
  PRICELIST: "BẢNG GIÁ MAKEUP",
  STUDENTS: "HỌC VIÊN"
};

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return jsonOut(readAllData(ss));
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
    } else if (action === "updateAppointmentStatus") {
      handleUpdateAppointmentStatus(ss, payload);
    } else if (action === "deleteAppointment") {
      handleDeleteByIdColA(ss, SHEETS.CALENDAR, payload.id);
    } else if (action === "updateSettings") {
      handleUpdateSettings(ss, payload.settings);
    } else if (action === "saveAccount") {
      handleUpsertAccount(ss, payload.item);
    } else if (action === "deleteAccount") {
      handleDeleteByIdColA(ss, SHEETS.ACCOUNTS, payload.id);
    } else if (action === "saveDailyTask") {
      handleUpsertDailyTask(ss, payload.item);
    } else if (action === "deleteDailyTask") {
      handleDeleteByIdColA(ss, SHEETS.DAILY_TASKS, payload.id);
    } else if (action === "saveSocialPost") {
      handleUpsertSocialPost(ss, payload.item);
    } else if (action === "deleteSocialPost") {
      handleDeleteByIdColA(ss, SHEETS.SOCIAL, payload.id);
    } else if (action === "saveMakeupPrice") {
      handleUpsertMakeupPrice(ss, payload.item);
    } else if (action === "deleteMakeupPrice") {
      handleDeleteByIdColA(ss, SHEETS.PRICELIST, payload.id);
    } else if (action === "saveStudent") {
      handleUpsertStudent(ss, payload.item);
    } else if (action === "deleteStudent") {
      handleDeleteByIdColA(ss, SHEETS.STUDENTS, payload.id);
    } else if (action === "syncAllFromClient") {
      handleSyncAllFromClient(ss, payload);
    }

    return jsonOut(readAllData(ss));
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

function readAllData(ss) {
  return {
    ok: true,
    settings: readSettings(ss),
    wardrobe: readWardrobe(ss),
    incomes: readIncomes(ss),
    expenses: readExpenses(ss),
    appointments: readAppointments(ss),
    accounts: readAccounts(ss),
    dailyTasks: readDailyTasks(ss),
    socialPosts: readSocialPosts(ss),
    makeupPrices: readMakeupPrices(ss),
    students: readStudents(ss)
  };
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) {
      sh.getRange(1, 1, 1, headers.length).setValues([headers]);
      sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    }
  }
  return sh;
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

function toTimeHHMM(val, fallback) {
  if (!val) return fallback || "";
  if (val instanceof Date) {
    return Utilities.formatDate(val, "Asia/Ho_Chi_Minh", "HH:mm");
  }
  const s = String(val).trim();
  const m = s.match(/^(\d{1,2}):(\d{2})/);
  if (m) return `${m[1].padStart(2, "0")}:${m[2]}`;
  return fallback || s;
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
  const maxCols = Math.max(10, sh.getLastColumn());
  const rows = sh.getRange(2, 1, lastRow - 1, Math.min(maxCols, 11)).getValues();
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
      note: String(r[9] || ""),
      accountId: String(r[10] || "").trim()
    });
  });
  return out;
}

function readExpenses(ss) {
  const sh = ss.getSheetByName(SHEETS.EXPENSE);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const maxCols = Math.max(6, sh.getLastColumn());
  const rows = sh.getRange(2, 1, lastRow - 1, Math.min(maxCols, 7)).getValues();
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
      note: String(r[5] || ""),
      accountId: String(r[6] || "").trim()
    });
  });
  return out;
}

function readAppointments(ss) {
  const sh = ss.getSheetByName(SHEETS.CALENDAR);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const maxCols = Math.max(8, sh.getLastColumn());
  const rows = sh.getRange(2, 1, lastRow - 1, Math.min(maxCols, 12)).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      id: String(r[0]).trim(),
      date: toISODate(r[1]),
      startTime: toTimeHHMM(r[2], "09:00"),
      endTime: toTimeHHMM(r[3], "10:30"),
      customer: String(r[4] || ""),
      type: String(r[5] || "Makeup"),
      dressCode: String(r[6] || "").trim(),
      note: String(r[7] || ""),
      staff: String(r[8] || "Double 2T"),
      status: String(r[9] || "Chờ xác nhận"),
      laundryStartDate: toISODate(r[10]),
      laundryDoneCodes: String(r[11] || "").split(",").map((s) => s.trim()).filter(Boolean)
    }));
}

function readAccounts(ss) {
  const sh = ss.getSheetByName(SHEETS.ACCOUNTS);
  if (!sh) return null;
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 4).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      id: String(r[0]).trim(),
      name: String(r[1] || ""),
      initialBalance: Number(r[2]) || 0,
      note: String(r[3] || "")
    }));
}

function readDailyTasks(ss) {
  const sh = ss.getSheetByName(SHEETS.DAILY_TASKS);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 6).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      id: String(r[0]).trim(),
      date: toISODate(r[1]),
      title: String(r[2] || ""),
      assignee: String(r[3] || "Double 2T"),
      priority: String(r[4] || "Thường"),
      done: r[5] === true || String(r[5]).toUpperCase() === "TRUE"
    }));
}

function readSocialPosts(ss) {
  const sh = ss.getSheetByName(SHEETS.SOCIAL);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 10).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      id: String(r[0]).trim(),
      title: String(r[1] || ""),
      platforms: String(r[2] || "").split(",").map((s) => s.trim()).filter(Boolean),
      shootDate: toISODate(r[3]),
      shootTime: toTimeHHMM(r[4], ""),
      postDate: toISODate(r[5]),
      postTime: toTimeHHMM(r[6], ""),
      assignee: String(r[7] || "Double 2T"),
      status: String(r[8] || "Lên ý tưởng"),
      script: String(r[9] || "")
    }));
}

function handleAddIncome(ss, payload) {
  const sh = getOrCreateSheet(ss, SHEETS.INCOME, [
    "Ngày", "Khách hàng / SĐT", "Mã đồ", "Phân loại", "Giá niêm yết", "Giảm giá", "Thực thu", "Tiền cọc", "Trạng thái cọc", "Ghi chú", "ID Tài khoản"
  ]);
  const items = payload.items || [];
  items.forEach((item) => {
    const row = getNextRowInColA(sh);
    sh.getRange(row, 1, 1, 11).setValues([[
      item.date,
      item.customer,
      item.dressCode || "",
      item.category,
      Number(item.listPrice) || 0,
      Number(item.discount) || 0,
      `=IF(E${row}="","",E${row}-F${row})`,
      Number(item.deposit) || 0,
      item.depositStatus || "Không có",
      item.note || "",
      item.accountId || ""
    ]]);
    if (item.dressCode) {
      handleUpdateWardrobeStatus(ss, item.dressCode, "Đang cho thuê");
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
  const sh = getOrCreateSheet(ss, SHEETS.EXPENSE, [
    "Ngày", "Nội dung chi", "Phân loại", "Người chi", "Số tiền", "Ghi chú", "ID Tài khoản"
  ]);
  const row = getNextRowInColA(sh);
  sh.getRange(row, 1, 1, 7).setValues([[
    item.date,
    item.desc,
    item.category,
    item.payer,
    Number(item.amount) || 0,
    item.note || "",
    item.accountId || ""
  ]]);
}

function handleAddWardrobe(ss, item) {
  const sh = getOrCreateSheet(ss, SHEETS.WARDROBE, [
    "Mã đồ", "Tên mẫu", "Phân loại", "Giá vốn", "Giá thuê", "Số lần thuê", "Tổng doanh thu", "Trạng thái", "Mã sẵn sàng", "Ngày thuê gần nhất", "Ngày dự kiến trả/giặt"
  ]);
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

function handleUpsertWardrobe(ss, item) {
  if (!item || !item.code) return;
  const sh = getOrCreateSheet(ss, SHEETS.WARDROBE, [
    "Mã đồ", "Tên mẫu", "Phân loại", "Giá vốn", "Giá thuê", "Số lần thuê", "Tổng doanh thu", "Trạng thái", "Mã sẵn sàng", "Ngày thuê gần nhất", "Ngày dự kiến trả/giặt"
  ]);
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow >= 2) {
    const codes = sh.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < codes.length; i++) {
      if (String(codes[i][0]).trim() === String(item.code).trim()) {
        const r = i + 2;
        sh.getRange(r, 2, 1, 4).setValues([[
          item.name || "",
          item.category || "Váy thường",
          Number(item.cost) || 0,
          Number(item.price) || 0
        ]]);
        sh.getRange(r, 8).setValue(item.status || "Sẵn sàng");
        return;
      }
    }
  }
  handleAddWardrobe(ss, item);
}

function handleUpdateWardrobeStatus(ss, code, status) {
  const sh = ss.getSheetByName(SHEETS.WARDROBE);
  if (!sh) return;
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
  const sh = getOrCreateSheet(ss, SHEETS.CALENDAR, [
    "ID", "Ngày", "Giờ bắt đầu", "Giờ kết thúc", "Khách hàng / SĐT", "Loại hẹn", "Mã đồ", "Ghi chú", "Nhân viên", "Trạng thái", "Ngày đưa giặt", "Đã giặt xong"
  ]);
  upsertRowById(sh, item.id, [
    item.id,
    item.date,
    item.startTime,
    item.endTime,
    item.customer,
    item.type,
    item.dressCode || "",
    item.note || "",
    item.staff || "Double 2T",
    item.status || "Chờ xác nhận",
    item.laundryStartDate || "",
    Array.isArray(item.laundryDoneCodes) ? item.laundryDoneCodes.join(", ") : ""
  ]);
}

function handleUpdateAppointmentStatus(ss, payload) {
  const sh = ss.getSheetByName(SHEETS.CALENDAR);
  if (!sh || !payload.id) return;
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return;
  const ids = sh.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === payload.id) {
      const r = i + 2;
      if (payload.status !== undefined) sh.getRange(r, 10).setValue(payload.status);
      if (payload.laundryStartDate !== undefined) sh.getRange(r, 11).setValue(payload.laundryStartDate || "");
      if (payload.laundryDoneCodes !== undefined) {
        sh.getRange(r, 12).setValue(Array.isArray(payload.laundryDoneCodes) ? payload.laundryDoneCodes.join(", ") : "");
      }
      break;
    }
  }
}

function handleUpsertAccount(ss, item) {
  if (!item || !item.id) return;
  const sh = getOrCreateSheet(ss, SHEETS.ACCOUNTS, ["ID", "Tên tài khoản", "Số dư ban đầu", "Ghi chú"]);
  upsertRowById(sh, item.id, [item.id, item.name, Number(item.initialBalance) || 0, item.note || ""]);
}

function handleUpsertDailyTask(ss, item) {
  if (!item || !item.id) return;
  const sh = getOrCreateSheet(ss, SHEETS.DAILY_TASKS, ["ID", "Ngày", "Nội dung", "Phụ trách", "Ưu tiên", "Hoàn thành"]);
  upsertRowById(sh, item.id, [item.id, item.date, item.title, item.assignee || "Double 2T", item.priority || "Thường", Boolean(item.done)]);
}

function handleUpsertSocialPost(ss, item) {
  if (!item || !item.id) return;
  const sh = getOrCreateSheet(ss, SHEETS.SOCIAL, [
    "ID", "Tiêu đề", "Nền tảng", "Ngày quay", "Giờ quay", "Ngày đăng", "Giờ đăng", "Phụ trách", "Trạng thái", "Kịch bản"
  ]);
  upsertRowById(sh, item.id, [
    item.id,
    item.title,
    Array.isArray(item.platforms) ? item.platforms.join(", ") : (item.platforms || ""),
    item.shootDate || "",
    item.shootTime || "",
    item.postDate || "",
    item.postTime || "",
    item.assignee || "Double 2T",
    item.status || "Lên ý tưởng",
    item.script || ""
  ]);
}

function upsertRowById(sh, id, values) {
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow >= 2) {
    const ids = sh.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]).trim() === String(id).trim()) {
        sh.getRange(i + 2, 1, 1, values.length).setValues([values]);
        return;
      }
    }
  }
  const row = getNextRowInColA(sh);
  sh.getRange(row, 1, 1, values.length).setValues([values]);
}

function handleDeleteByIdColA(ss, sheetName, id) {
  const sh = ss.getSheetByName(sheetName);
  if (!sh || !id) return;
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return;
  const ids = sh.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === String(id).trim()) {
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

function handleSyncAllFromClient(ss, payload) {
  if (payload.settings) handleUpdateSettings(ss, payload.settings);
  if (Array.isArray(payload.accounts)) {
    payload.accounts.forEach((acc) => handleUpsertAccount(ss, acc));
  }
  if (Array.isArray(payload.wardrobe)) {
    payload.wardrobe.forEach((w) => handleUpsertWardrobe(ss, w));
  }
  if (Array.isArray(payload.incomes)) {
    const incSh = getOrCreateSheet(ss, SHEETS.INCOME, [
      "Ngày", "Khách hàng / SĐT", "Mã đồ", "Phân loại", "Giá niêm yết", "Giảm giá", "Thực thu", "Tiền cọc", "Trạng thái cọc", "Ghi chú", "ID Tài khoản"
    ]);
    const lastInc = incSh.getLastRow();
    if (lastInc >= 2) incSh.getRange(2, 1, lastInc - 1, 11).clearContent();
    if (payload.incomes.length > 0) {
      const rows = payload.incomes.map((item, idx) => {
        const row = idx + 2;
        return [
          item.date || "",
          item.customer || "",
          item.dressCode || "",
          item.category || "Makeup",
          Number(item.listPrice) || 0,
          Number(item.discount) || 0,
          `=IF(E${row}="","",E${row}-F${row})`,
          Number(item.deposit) || 0,
          item.depositStatus || "Không có",
          item.note || "",
          item.accountId || ""
        ];
      });
      incSh.getRange(2, 1, rows.length, 11).setValues(rows);
    }
  }
  if (Array.isArray(payload.expenses)) {
    const expSh = getOrCreateSheet(ss, SHEETS.EXPENSE, [
      "Ngày", "Nội dung chi", "Phân loại", "Người chi", "Số tiền", "Ghi chú", "ID Tài khoản"
    ]);
    const lastExp = expSh.getLastRow();
    if (lastExp >= 2) expSh.getRange(2, 1, lastExp - 1, 7).clearContent();
    if (payload.expenses.length > 0) {
      const rows = payload.expenses.map((item) => [
        item.date || "",
        item.desc || "",
        item.category || "Khác",
        item.payer || "Quỹ tiệm",
        Number(item.amount) || 0,
        item.note || "",
        item.accountId || ""
      ]);
      expSh.getRange(2, 1, rows.length, 7).setValues(rows);
    }
  }
  if (Array.isArray(payload.dailyTasks)) {
    payload.dailyTasks.forEach((t) => handleUpsertDailyTask(ss, t));
  }
  if (Array.isArray(payload.socialPosts)) {
    payload.socialPosts.forEach((p) => handleUpsertSocialPost(ss, p));
  }
  if (Array.isArray(payload.appointments)) {
    payload.appointments.forEach((a) => handleAddAppointment(ss, a));
  }
  if (Array.isArray(payload.makeupPrices)) {
    payload.makeupPrices.forEach((p) => handleUpsertMakeupPrice(ss, p));
  }
  if (Array.isArray(payload.students)) {
    payload.students.forEach((s) => handleUpsertStudent(ss, s));
  }
}

function readStudents(ss) {
  const sh = ss.getSheetByName(SHEETS.STUDENTS);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 9).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => {
      let sessions = [];
      try { sessions = JSON.parse(String(r[8] || "[]")); } catch {}
      return {
        id: String(r[0]).trim(),
        name: String(r[1] || ""),
        phone: String(r[2] || ""),
        startDate: toISODate(r[3]),
        packageId: String(r[4] || ""),
        packageName: String(r[5] || ""),
        totalSessions: Number(r[6]) || 1,
        tuitionFee: Number(r[7]) || 0,
        sessions: Array.isArray(sessions) ? sessions : []
      };
    });
}

function handleUpsertStudent(ss, item) {
  if (!item || !item.id) return;
  const sh = getOrCreateSheet(ss, SHEETS.STUDENTS, [
    "ID", "Tên học viên", "SĐT", "Ngày bắt đầu", "ID Gói", "Tên gói", "Tổng buổi", "Học phí", "Lịch sử buổi (JSON)"
  ]);
  upsertRowById(sh, item.id, [
    item.id,
    item.name || "",
    item.phone || "",
    item.startDate || "",
    item.packageId || "",
    item.packageName || "",
    Number(item.totalSessions) || 1,
    Number(item.tuitionFee) || 0,
    JSON.stringify(Array.isArray(item.sessions) ? item.sessions : [])
  ]);
}

function readMakeupPrices(ss) {
  const sh = ss.getSheetByName(SHEETS.PRICELIST);
  if (!sh) return [];
  const lastRow = getNextRowInColA(sh) - 1;
  if (lastRow < 2) return [];
  const rows = sh.getRange(2, 1, lastRow - 1, 6).getValues();
  return rows
    .filter((r) => String(r[0]).trim() !== "")
    .map((r) => ({
      id: String(r[0]).trim(),
      group: String(r[1] || "MAKEUP BRIDAL"),
      name: String(r[2] || ""),
      price: Number(r[3]) || 0,
      note: String(r[4] || ""),
      active: r[5] === "" ? true : (r[5] === true || String(r[5]).toUpperCase() === "TRUE")
    }));
}

function handleUpsertMakeupPrice(ss, item) {
  if (!item || !item.id) return;
  const sh = getOrCreateSheet(ss, SHEETS.PRICELIST, [
    "ID", "Nhóm dịch vụ", "Tên dịch vụ", "Giá niêm yết", "Ghi chú", "Đang mở"
  ]);
  upsertRowById(sh, item.id, [
    item.id,
    item.group || "MAKEUP BRIDAL",
    item.name || "",
    Number(item.price) || 0,
    item.note || "",
    item.active !== false
  ]);
}
