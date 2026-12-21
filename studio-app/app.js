const STORAGE_KEY = "studio_makeup_rental_v1";
const API_URL_KEY = "studio_sheets_api_url";

const DEFAULT_STATE = {
  role: "manager",
  selectedMonth: "2026-12",
  apiUrl: "",
  settings: {
    shareYou: 50,
    capitalRecovery: 0,
    wardrobeFundPct: 10
  },
  accounts: [
    { id: "acc-cash", name: "Tiền mặt", initialBalance: 0, note: "Tiền mặt tại quầy" },
    { id: "acc-mb", name: "MB Bank", initialBalance: 0, note: "Tài khoản ngân hàng chính" },
    { id: "acc-momo", name: "Ví Momo", initialBalance: 0, note: "Ví điện tử thanh toán nhanh" }
  ],
  appointments: [
    { id: "a1", date: "2026-12-08", startTime: "09:00", endTime: "10:30", customer: "Chị Ngọc - 0908111222", type: "Makeup", dressCode: "", staff: "Double 2T", status: "Chờ xác nhận", note: "Makeup đi tiệc sáng" },
    { id: "a2", date: "2026-12-08", startTime: "14:00", endTime: "15:00", customer: "Bạn Vy - 0913444555", type: "Thử đồ", dressCode: "VC-02", staff: "Double 2T", status: "Đã giao đồ", note: "Thử váy cao cấp cho tiệc cuối tuần" }
  ],
  dailyTasks: [],
  socialPosts: [],
  wardrobe: [
    { code: "AD-01", name: "Áo dài mẫu 1", category: "Áo dài", cost: 500000, price: 200000, status: "Sẵn sàng" },
    { code: "AD-02", name: "Áo dài mẫu 2", category: "Áo dài", cost: 500000, price: 200000, status: "Sẵn sàng" },
    { code: "AD-03", name: "Áo dài mẫu 3", category: "Áo dài", cost: 500000, price: 200000, status: "Sẵn sàng" },
    { code: "AD-04", name: "Áo dài mẫu 4", category: "Áo dài", cost: 500000, price: 200000, status: "Sẵn sàng" },
    { code: "AD-05", name: "Áo dài mẫu 5", category: "Áo dài", cost: 500000, price: 200000, status: "Đang cho thuê" },
    { code: "VT-01", name: "Váy thường mẫu 1", category: "Váy thường", cost: 800000, price: 250000, status: "Sẵn sàng" },
    { code: "VT-02", name: "Váy thường mẫu 2", category: "Váy thường", cost: 800000, price: 250000, status: "Sẵn sàng" },
    { code: "VT-03", name: "Váy thường mẫu 3", category: "Váy thường", cost: 800000, price: 250000, status: "Đang cho thuê" },
    { code: "VT-04", name: "Váy thường mẫu 4", category: "Váy thường", cost: 800000, price: 250000, status: "Sẵn sàng" },
    { code: "VT-05", name: "Váy thường mẫu 5", category: "Váy thường", cost: 800000, price: 250000, status: "Sẵn sàng" },
    { code: "VT-06", name: "Váy thường mẫu 6", category: "Váy thường", cost: 800000, price: 250000, status: "Sẵn sàng" },
    { code: "VC-01", name: "Váy cao cấp mẫu 1", category: "Váy cao cấp", cost: 1500000, price: 450000, status: "Đang cho thuê" },
    { code: "VC-02", name: "Váy cao cấp mẫu 2", category: "Váy cao cấp", cost: 1500000, price: 450000, status: "Sẵn sàng" },
    { code: "VC-03", name: "Váy cao cấp mẫu 3", category: "Váy cao cấp", cost: 2000000, price: 550000, status: "Sẵn sàng" },
    { code: "VC-04", name: "Váy cao cấp mẫu 4", category: "Váy cao cấp", cost: 2000000, price: 550000, status: "Sẵn sàng" }
  ],
  incomes: [
    { id: "i1", date: "2026-12-05", customer: "Chị Lan - 0909123456", dressCode: "", category: "Makeup", listPrice: 500000, discount: 50000, deposit: 0, depositStatus: "Không có", accountId: "acc-mb", note: "CK - Combo đi tiệc (dòng Makeup)" },
    { id: "i2", date: "2026-12-05", customer: "Chị Lan - 0909123456", dressCode: "VC-01", category: "Thuê đồ", listPrice: 450000, discount: 50000, deposit: 500000, depositStatus: "Đang giữ cọc", accountId: "acc-mb", note: "CK - Combo đi tiệc (dòng Thuê váy)" },
    { id: "i3", date: "2026-12-06", customer: "Bạn Mai - 0912345678", dressCode: "", category: "Dạy học", listPrice: 1500000, discount: 0, deposit: 0, depositStatus: "Không có", accountId: "acc-mb", note: "CK - Khóa makeup cá nhân" },
    { id: "i4", date: "2026-12-06", customer: "Chị Lan - 0909123456", dressCode: "VT-03", category: "Thuê đồ", listPrice: 250000, discount: 0, deposit: 400000, depositStatus: "Đang giữ cọc", accountId: "acc-cash", note: "Thuê váy thường" },
    { id: "i5", date: "2026-12-06", customer: "Chị Lan - 0909123456", dressCode: "AD-05", category: "Thuê đồ", listPrice: 200000, discount: 0, deposit: 300000, depositStatus: "Đang giữ cọc", accountId: "acc-momo", note: "Thuê áo dài" }
  ],
  expenses: [
    { id: "e1", date: "2026-12-06", desc: "Giặt hấp váy VC-01", category: "Giặt ủi", payer: "Double 2T", accountId: "acc-cash", amount: 100000, note: "Tiệm giặt cô Ba (Double 2T ứng trước)" },
    { id: "e2", date: "2026-12-06", desc: "Bóp eo áo dài AD-02 cho khách", category: "Sửa đồ", payer: "Quỹ tiệm", accountId: "acc-cash", amount: 50000, note: "Cô Tư sửa đồ" },
    { id: "e3", date: "2026-12-07", desc: "Bông tẩy trang + mút dùng 1 lần", category: "Mỹ phẩm/Vật tư", payer: "Bạn", accountId: "acc-mb", amount: 250000, note: "Mua sỉ đầu tháng" }
  ],
  forecast: {
    capex: [
      { id: "c1", name: "Váy thường", qty: 6, unitPrice: 800000 },
      { id: "c2", name: "Áo dài", qty: 5, unitPrice: 500000 },
      { id: "c3", name: "Váy cao cấp", qty: 4, unitPrice: 1500000 },
      { id: "c4", name: "Trang sức & Phụ kiện", qty: 1, unitPrice: 2000000 },
      { id: "c5", name: "Đầu tư công cụ dụng cụ", qty: 1, unitPrice: 15000000 },
      { id: "c6", name: "Chi phí phát sinh ban đầu", qty: 1, unitPrice: 5000000 }
    ],
    revenue: [
      { id: "r1", name: "Thuê Váy thường (lẻ)", qty: 2, unitPrice: 250000, isRental: true },
      { id: "r2", name: "Thuê Áo dài (lẻ)", qty: 2, unitPrice: 200000, isRental: true },
      { id: "r3", name: "Thuê Váy cao cấp (lẻ)", qty: 0, unitPrice: 450000, isRental: true },
      { id: "r4", name: "Dạy makeup cá nhân (6 buổi)", qty: 2, unitPrice: 2000000, isRental: false },
      { id: "r5", name: "Makeup dâu", qty: 1, unitPrice: 2000000, isRental: false },
      { id: "r6", name: "Makeup thường", qty: 3, unitPrice: 400000, isRental: false },
      { id: "r7", name: "Makeup event", qty: 3, unitPrice: 700000, isRental: false },
      { id: "r8", name: "Combo Makeup thường + Váy thường (-50k)", qty: 2, unitPrice: 600000, isRental: true }
    ],
    laundryUnitPrice: 50000,
    opex: [
      { id: "o2", name: "Sửa đồ", qty: 1, unitPrice: 200000 },
      { id: "o3", name: "Mỹ phẩm & Vật tư tiêu hao", qty: 1, unitPrice: 500000 },
      { id: "o4", name: "Điện, nước, internet", qty: 1, unitPrice: 800000 },
      { id: "o5", name: "Chi phí phát sinh hằng tháng", qty: 1, unitPrice: 2000000 }
    ]
  },
  makeupPrices: [
    { id: "pl-1", group: "MAKEUP BRIDAL", name: "Makeup dâu tại nhà", price: 2200000, note: "Tặng kèm Lens + hỗ trợ phụ kiện", active: true },
    { id: "pl-2", group: "MAKEUP BRIDAL", name: "Makeup dâu tại tiệm", price: 1800000, note: "Tặng kèm Lens + hỗ trợ phụ kiện", active: true },
    { id: "pl-3", group: "MAKEUP BRIDAL", name: "Makeup test cô dâu", price: 1000000, note: "", active: true },
    { id: "pl-4", group: "MAKEUP BRIDAL", name: "Makeup dặm ngõ", price: 1000000, note: "Tặng kèm Lens", active: true },
    { id: "pl-5", group: "MAKEUP BRIDAL", name: "Makeup chú rể", price: 500000, note: "", active: true },
    { id: "pl-6", group: "MAKEUP BRIDAL", name: "Makeup bà sui", price: 600000, note: "", active: true },
    { id: "pl-7", group: "MAKEUP BRIDAL", name: "Take care cô dâu", price: 500000, note: "", active: true },
    { id: "pl-8", group: "MAKEUP EVENT", name: "Makeup nhẹ nhàng", price: 350000, note: "", active: true },
    { id: "pl-9", group: "MAKEUP EVENT", name: "Makeup kỷ yếu", price: 450000, note: "", active: true },
    { id: "pl-10", group: "MAKEUP EVENT", name: "Makeup event", price: 800000, note: "Tặng kèm Lens", active: true },
    { id: "pl-11", group: "KHOÁ DẠY MAKEUP CÁ NHÂN", name: "Khoá cá nhân (5 buổi)", price: 1590000, note: "Bốc thăm tặng mỹ phẩm", active: true },
    { id: "pl-12", group: "KHOÁ DẠY MAKEUP CÁ NHÂN", name: "Khoá cá nhân nâng cao (8 buổi)", price: 2490000, note: "Tặng kèm 1 bộ cọ", active: true }
  ],
  students: [
    {
      id: "stu-1",
      name: "Bạn Mai",
      phone: "0912345678",
      startDate: "2026-12-06",
      packageId: "pl-11",
      packageName: "Khoá cá nhân (5 buổi)",
      totalSessions: 5,
      tuitionFee: 1590000,
      sessions: [
        { id: "ses-1", date: "2026-12-06", note: "Buổi 1: Skincare & Chọn nền phù hợp" }
      ]
    }
  ]
};

let state = loadState();
let wardrobeFilter = "ALL";
let studentFilter = "ALL";
let selectedIncServices = [];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : [],
      socialPosts: Array.isArray(parsed.socialPosts) ? parsed.socialPosts : [],
      makeupPrices: Array.isArray(parsed.makeupPrices) && parsed.makeupPrices.length
        ? parsed.makeupPrices
        : structuredClone(DEFAULT_STATE.makeupPrices),
      students: Array.isArray(parsed.students) ? parsed.students : structuredClone(DEFAULT_STATE.students),
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      forecast: { ...DEFAULT_STATE.forecast, ...(parsed.forecast || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatVND(num) {
  return `${Math.round(Number(num) || 0).toLocaleString("vi-VN")}đ`;
}

function normalizeDate(val) {
  if (!val) return "";
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const vn = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (vn) return `${vn[3]}-${vn[2].padStart(2, "0")}-${vn[1].padStart(2, "0")}`;
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) {
    const y = parsed.getFullYear();
    const m = String(parsed.getMonth() + 1).padStart(2, "0");
    const d = String(parsed.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  return "";
}

function normalizeTime(val) {
  if (!val) return "09:00";
  const s = String(val).trim();
  if (/^\d{1,2}:\d{2}$/.test(s)) return s.padStart(5, "0");
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) {
    const hh = String(parsed.getHours()).padStart(2, "0");
    const mm = String(parsed.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }
  return "09:00";
}

function formatDateVN(isoDate) {
  const norm = normalizeDate(isoDate);
  if (!norm) return "";
  const [y, m, d] = norm.split("-");
  return `${d}/${m}/${y}`;
}

function addDaysISO(isoDate, days) {
  const norm = normalizeDate(isoDate);
  if (!norm) return "";
  const [y, m, d] = norm.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return Number.isNaN(dt.getTime()) ? "" : dt.toISOString().slice(0, 10);
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseMoneyInput(val) {
  return Math.max(0, Number(String(val ?? "").replace(/[^\d]/g, "")) || 0);
}

function formatMoneyInput(val) {
  if (val === "" || val === null || val === undefined) return "";
  const num = Math.max(0, Number(String(val).replace(/[^\d]/g, "")) || 0);
  return num.toLocaleString("en-US");
}

function normalizeSearchText(str) {
  return String(str ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function matchesSearch(rawQuery, fields) {
  const q = normalizeSearchText(rawQuery);
  if (!q) return true;
  const haystack = normalizeSearchText(fields.filter(Boolean).join(" "));
  return haystack.includes(q);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
}

function suggestedDeposit(category) {
  if (category === "Áo dài") return 300000;
  if (category === "Váy thường") return 400000;
  return 800000;
}

/* ---------------- ROLE & NAVIGATION ---------------- */
function applyRoleUI() {
  const isManager = state.role === "manager";
  document.querySelectorAll(".role-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.role === state.role);
  });
  document.querySelectorAll('[data-manager-only="true"]').forEach((el) => {
    el.classList.toggle("hidden", !isManager);
  });

  const activeTab = document.querySelector(".tab-btn.active")?.dataset.tab;
  const managerOnlyTabs = ["overview", "accounts", "reports", "chart", "forecast"];
  if (!isManager && managerOnlyTabs.includes(activeTab)) {
    switchTab("dashboard");
  }
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabId}`);
  });
}

function inferAccountId(item) {
  if (item.accountId && state.accounts.some((a) => a.id === item.accountId)) return item.accountId;
  const note = String(item.note || "").toLowerCase();
  if (note.includes("momo")) return "acc-momo";
  if (note.includes("ck") || note.includes("chuyển khoản") || note.includes("mb")) return "acc-mb";
  return state.accounts[0]?.id || "acc-cash";
}

function getAccountName(accountId) {
  const acc = state.accounts.find((a) => a.id === accountId);
  return acc ? acc.name : "Tiền mặt";
}

function populateAccountDropdowns() {
  const incSel = document.getElementById("incAccount");
  const expSel = document.getElementById("expAccount");
  const paySel = document.getElementById("payAccountId");
  const cfSel = document.getElementById("cfAccountFilter");
  const opts = state.accounts.map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join("");

  if (incSel) {
    const prev = incSel.value;
    incSel.innerHTML = opts;
    if (prev && state.accounts.some((a) => a.id === prev)) incSel.value = prev;
  }
  if (expSel) {
    const prev = expSel.value;
    expSel.innerHTML = opts;
    if (prev && state.accounts.some((a) => a.id === prev)) expSel.value = prev;
  }
  if (paySel) {
    const prev = paySel.value;
    paySel.innerHTML = opts;
    if (prev && state.accounts.some((a) => a.id === prev)) paySel.value = prev;
  }
  if (cfSel) {
    const prev = cfSel.value || "ALL";
    cfSel.innerHTML = `<option value="ALL">Tất cả tài khoản</option>${opts}`;
    cfSel.value = prev === "ALL" || state.accounts.some((a) => a.id === prev) ? prev : "ALL";
  }
}

/* ---------------- DASHBOARD TAB (NEW TỔNG QUAN) ---------------- */
let dashPeriod = "month";

function getDashDateRange(period) {
  const now = new Date();
  const todayISO = now.toISOString().slice(0, 10);
  if (period === "today") return { start: todayISO, end: todayISO, label: "Hôm nay" };
  if (period === "week") {
    const day = (now.getDay() + 6) % 7; // Monday = 0
    const startDt = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() - day));
    const endDt = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() - day + 6));
    return { start: startDt.toISOString().slice(0, 10), end: endDt.toISOString().slice(0, 10), label: "Tuần này" };
  }
  const ym = state.selectedMonth || todayISO.slice(0, 7);
  const [y, m] = ym.split("-").map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  return {
    start: `${ym}-01`,
    end: `${ym}-${String(lastDay).padStart(2, "0")}`,
    label: `Tháng ${String(m).padStart(2, "0")}/${y}`
  };
}

function animateCounter(elOrId, target) {
  const el = typeof elOrId === "string" ? document.getElementById(elOrId) : elOrId;
  if (!el) return;
  const finalVal = Math.round(Number(target) || 0);
  if (el.dataset.lastVal === String(finalVal)) {
    el.textContent = formatVND(finalVal);
    return;
  }
  el.dataset.lastVal = String(finalVal);
  const startTime = performance.now();
  const duration = 420;
  const tick = (now) => {
    const p = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatVND(finalVal * eased);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = formatVND(finalVal);
  };
  requestAnimationFrame(tick);
}

function buildSmoothPath(pts) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function normalizeStaffName(name) {
  if (!name || name === "2T") return "Double 2T";
  return name;
}

const SOCIAL_STATUSES = ["Lên ý tưởng", "Đã quay / Chụp", "Đang edit", "Đã đăng bài"];

function socialStatusClass(st) {
  if (st === "Đã đăng bài") return "soc-status-posted";
  if (st === "Đang edit") return "soc-status-editing";
  if (st === "Đã quay / Chụp") return "soc-status-shot";
  return "soc-status-idea";
}

function renderDashboard() {
  const range = getDashDateRange(dashPeriod);
  const filteredInc = state.incomes.filter((i) => i.date >= range.start && i.date <= range.end);
  const filteredExp = state.expenses.filter((e) => e.date >= range.start && e.date <= range.end);

  const grossRev = filteredInc.reduce((s, i) => s + (Number(i.listPrice) || 0), 0);
  const netRev = filteredInc.reduce((s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)), 0);
  const totalExp = filteredExp.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const netProfit = netRev - totalExp;

  animateCounter("dashGrossRev", grossRev);
  document.getElementById("dashGrossSub").textContent = `${filteredInc.length} giao dịch (${range.label})`;
  animateCounter("dashNetRev", netRev);
  document.getElementById("dashNetSub").textContent = `Giảm giá/Combo: ${formatVND(grossRev - netRev)}`;
  animateCounter("dashTotalExp", totalExp);
  document.getElementById("dashExpSub").textContent = `${filteredExp.length} khoản chi (${range.label})`;
  animateCounter("dashNetProfit", netProfit);
  document.getElementById("dashProfitSub").textContent = netProfit >= 0 ? "Lãi dương trong kỳ" : "Chi vượt thu trong kỳ";

  // Service Breakdown Chart
  const cats = [
    { key: "Makeup", color: "#5D5FEF" },
    { key: "Dạy học", color: "#0095FF" },
    { key: "Thuê đồ", color: "#00E096" },
    { key: "Phụ kiện/Khác", color: "#FFA800" }
  ];
  const catTotals = cats.map((c) => {
    const val = filteredInc
      .filter((i) => i.category === c.key)
      .reduce((s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)), 0);
    return { ...c, val };
  });
  const maxCat = Math.max(100000, ...catTotals.map((c) => c.val));
  const totalForPct = Math.max(1, netRev);

  const svgRows = catTotals.map((c, idx) => {
    const y = 16 + idx * 46;
    const barMaxW = 420;
    const barW = Math.max(6, (c.val / maxCat) * barMaxW);
    const pct = Math.round((c.val / totalForPct) * 100);
    return `
      <text x="8" y="${y + 18}" font-size="12" font-weight="600" fill="#151D48">${esc(c.key)}</text>
      <rect x="130" y="${y + 3}" width="${barMaxW}" height="22" rx="6" fill="#EFF1F3" />
      <rect x="130" y="${y + 3}" width="${barW}" height="22" rx="6" fill="${c.color}" />
      <text x="562" y="${y + 18}" font-size="12" font-weight="700" fill="#151D48">${formatVND(c.val)} (${pct}%)</text>
    `;
  }).join("");

  document.getElementById("dashServiceChart").innerHTML = `
    <svg class="chart-svg" viewBox="0 0 700 204" role="img" aria-label="Biểu đồ doanh thu theo nhóm dịch vụ">
      ${svgRows}
    </svg>
  `;

  // Today's Appointments
  const todayISO = new Date().toISOString().slice(0, 10);
  document.getElementById("dashTodayLabel").textContent = formatDateVN(todayISO);
  const todayAppts = state.appointments
    .filter((a) => a.date === todayISO)
    .sort((a, b) => (a.startTime || "").localeCompare(b.startTime || ""));

  document.getElementById("dashTodayCount").textContent = `${todayAppts.length} lịch hẹn`;
  const tbody = document.getElementById("dashTodayTableBody");
  if (todayAppts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="muted">Hôm nay chưa có lịch hẹn nào.</td></tr>`;
  } else {
    tbody.innerHTML = todayAppts.map((a) => {
      const st = normalizeApptStatus(a.status);
      const stCls = apptStatusClass(st);
      const codes = getApptDressCodes(a);
      const serviceLabel = `${a.type}${codes.length ? ` (${codes.join(", ")})` : ""}`;
      return `<tr>
        <td><strong>${esc(a.startTime)} – ${esc(a.endTime)}</strong></td>
        <td>${esc(a.customer)}</td>
        <td><span class="badge">${esc(serviceLabel)}</span></td>
        <td>${esc(normalizeStaffName(a.staff))}</td>
        <td>
          <select class="status-select ${stCls}" data-appt-status-id="${esc(a.id)}">
            ${APPT_STATUSES
              .map((opt) => `<option value="${opt}" ${st === opt ? "selected" : ""}>${opt}</option>`)
              .join("")}
          </select>
        </td>
      </tr>`;
    }).join("");
  }

  // 2. Công việc vận hành hôm nay (từ Ghi chú Lịch hẹn)
  const todayTasks = state.dailyTasks.filter((t) => t.date === todayISO);
  const doneCount = todayTasks.filter((t) => t.done).length;
  const taskCountEl = document.getElementById("dashTodayTaskCount");
  if (taskCountEl) taskCountEl.textContent = `${doneCount}/${todayTasks.length} xong`;
  const taskListEl = document.getElementById("dashTodayTasksList");
  if (taskListEl) {
    if (todayTasks.length === 0) {
      taskListEl.innerHTML = `<p class="muted">Hôm nay chưa có ghi chú công việc vận hành nào.</p>`;
    } else {
      taskListEl.innerHTML = todayTasks.map((t) => `
        <div class="task-item ${t.done ? "is-done" : ""}">
          <label class="task-left">
            <input type="checkbox" class="task-checkbox" data-dash-toggle-task="${esc(t.id)}" ${t.done ? "checked" : ""} />
            <div>
              <div class="task-title">${esc(t.title)}</div>
              <div class="task-meta">
                <span class="badge">${esc(t.assignee || "Double 2T")}</span>
                <span class="badge ${t.priority === "Gấp" ? "badge-rented" : ""}">${esc(t.priority || "Thường")}</span>
              </div>
            </div>
          </label>
        </div>
      `).join("");
    }
  }

  // 3. Lịch Social Media hôm nay
  const todaySocial = state.socialPosts.filter((p) => p.shootDate === todayISO || p.postDate === todayISO);
  const socCountEl = document.getElementById("dashTodaySocialCount");
  if (socCountEl) socCountEl.textContent = `${todaySocial.length} nội dung`;
  const socListEl = document.getElementById("dashTodaySocialList");
  if (socListEl) {
    if (todaySocial.length === 0) {
      socListEl.innerHTML = `<p class="muted">Hôm nay chưa có lịch Quay / Chụp hoặc Đăng bài nào.</p>`;
    } else {
      socListEl.innerHTML = todaySocial.map((p) => {
        const isShoot = p.shootDate === todayISO;
        const isPost = p.postDate === todayISO;
        const typeBadges = [
          isShoot ? `<span class="badge" style="background:#E0F2FE;color:#0369A1;">Quay / Chụp ${esc(p.shootTime || "")}</span>` : "",
          isPost ? `<span class="badge" style="background:#F3E8FF;color:#7E22CE;">Đăng bài ${esc(p.postTime || "")}</span>` : ""
        ].filter(Boolean).join(" ");
        const platBadges = (p.platforms || []).map((pl) => `<span class="badge">${esc(pl)}</span>`).join(" ");
        const st = p.status || "Lên ý tưởng";
        return `
          <div class="ops-item">
            <div class="ops-item-top">
              <div>${typeBadges} ${platBadges}</div>
              <span class="badge">${esc(p.assignee || "Double 2T")}</span>
            </div>
            <div style="font-weight:700;color:var(--ink);">${esc(p.title)}</div>
            <div class="ops-item-actions">
              <button type="button" class="btn-view-sched" data-view-social-script="${esc(p.id)}">Xem kịch bản / cách quay</button>
              <select class="status-select ${socialStatusClass(st)}" data-dash-social-status="${esc(p.id)}">
                ${SOCIAL_STATUSES.map((opt) => `<option value="${opt}" ${st === opt ? "selected" : ""}>${opt}</option>`).join("")}
              </select>
            </div>
          </div>
        `;
      }).join("");
    }
  }
}

/* ---------------- OVERVIEW TAB (NGÂN SÁCH) ---------------- */
function renderOverview() {
  const month = state.selectedMonth;
  const monthIncomes = state.incomes.filter((i) => !month || i.date.startsWith(month));
  const monthExpenses = state.expenses.filter((e) => !month || e.date.startsWith(month));

  const sumCat = (cat) =>
    monthIncomes
      .filter((i) => i.category === cat)
      .reduce((s, i) => s + Math.max(0, (i.listPrice || 0) - (i.discount || 0)), 0);

  const revMakeup = sumCat("Makeup");
  const revTeach = sumCat("Dạy học");
  const revRent = sumCat("Thuê đồ");
  const revOther = sumCat("Phụ kiện/Khác");
  const totalRev = revMakeup + revTeach + revRent + revOther;

  const depositHeld = state.incomes
    .filter((i) => i.depositStatus === "Đang giữ cọc")
    .reduce((s, i) => s + (Number(i.deposit) || 0), 0);

  const sumExp = (cat) =>
    monthExpenses.filter((e) => e.category === cat).reduce((s, e) => s + (Number(e.amount) || 0), 0);

  const expLaundry = sumExp("Giặt ủi");
  const expRepair = sumExp("Sửa đồ");
  const expCosmetic = sumExp("Mỹ phẩm/Vật tư");
  const expUtil = sumExp("Điện/Nước/Net");
  const expMkt = sumExp("Marketing");
  const expOther = sumExp("Khác");
  const totalExp = expLaundry + expRepair + expCosmetic + expUtil + expMkt + expOther;

  const grossProfit = totalRev - totalExp;
  const shareYouPct = Number(state.settings.shareYou) / 100;
  const share2TPct = 1 - shareYouPct;
  const capRec = Math.min(Math.max(0, grossProfit), Number(state.settings.capitalRecovery) || 0);
  const wardrobeFund = Math.round(revRent * ((Number(state.settings.wardrobeFundPct) || 0) / 100));
  const netToSplit = Math.max(0, grossProfit - capRec - wardrobeFund);
  const youReceive = Math.round(netToSplit * shareYouPct + capRec);
  const twoTReceive = Math.round(netToSplit * share2TPct);

  const reimburse2T = monthExpenses
    .filter((e) => e.payer === "2T" || e.payer === "Double 2T")
    .reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const reimburseYou = monthExpenses
    .filter((e) => e.payer === "Bạn")
    .reduce((s, e) => s + (Number(e.amount) || 0), 0);

  const lockedItems = state.wardrobe.filter((w) => w.status !== "Sẵn sàng");

  animateCounter("kpiTotalIncome", totalRev);
  document.getElementById("kpiIncomeBreakdown").innerHTML =
    `Makeup: ${formatVND(revMakeup)} • Dạy: ${formatVND(revTeach)}<br>Thuê đồ: ${formatVND(revRent)} • Khác: ${formatVND(revOther)}`;

  animateCounter("kpiTotalExpense", totalExp);
  document.getElementById("kpiExpenseBreakdown").innerHTML =
    `Giặt/Sửa: ${formatVND(expLaundry + expRepair)} • Vật tư: ${formatVND(expCosmetic)}<br>Điện/Net/Mkt/Khác: ${formatVND(expUtil + expMkt + expOther)}`;

  animateCounter("kpiEachProfit", twoTReceive);
  document.getElementById("kpiReimburseBreakdown").innerHTML =
    `Bạn nhận: ${formatVND(youReceive)} • Double 2T nhận: ${formatVND(twoTReceive)}<br>Hoàn ứng Double 2T: ${formatVND(reimburse2T)} • Hoàn ứng Bạn: ${formatVND(reimburseYou)}`;

  animateCounter("kpiDepositHeld", depositHeld);
  document.getElementById("kpiLockedCount").innerHTML =
    `Đang khóa: <strong>${lockedItems.length}/${state.wardrobe.length}</strong> bộ<br>(${lockedItems.map((w) => w.code).join(", ") || "Tất cả sẵn sàng"})`;

  document.getElementById("cfgShareYou").value = state.settings.shareYou;
  document.getElementById("cfgShare2T").value = 100 - Number(state.settings.shareYou);
  document.getElementById("cfgCapitalRecovery").value = formatMoneyInput(state.settings.capitalRecovery);
  document.getElementById("cfgWardrobeFundPct").value = state.settings.wardrobeFundPct;

  const rows = [
    ["I. Tổng Doanh thu tháng", formatVND(totalRev), "row-total"],
    ["Theo dõi riêng: Tiền cọc đang giữ", formatVND(depositHeld), ""],
    ["II. Tổng Chi phí vận hành", formatVND(totalExp), "row-total"],
    ["Lợi nhuận gộp (Doanh thu - Chi phí)", formatVND(grossProfit), ""],
    ["Trừ trích hoàn vốn / Khấu hao cho Bạn", formatVND(capRec), ""],
    ["Trừ Quỹ tái đầu tư tủ đồ", formatVND(wardrobeFund), ""],
    ["LÃI RÒNG ĐỂ CHIA", formatVND(netToSplit), "row-total"],
    [`Bạn nhận (${state.settings.shareYou}% lãi + hoàn vốn)`, formatVND(youReceive), "row-highlight"],
    [`Double 2T nhận (${100 - state.settings.shareYou}% lãi)`, formatVND(twoTReceive), "row-highlight"],
    ["Hoàn lại tiền ứng cho Double 2T", formatVND(reimburse2T), ""],
    ["Hoàn lại tiền ứng cho Bạn", formatVND(reimburseYou), ""]
  ];

  document.getElementById("overviewSummaryBody").innerHTML = rows
    .map(
      ([label, val, cls]) =>
        `<tr class="${cls}"><td>${esc(label)}</td><td class="num">${esc(val)}</td></tr>`
    )
    .join("");
}

/* ---------------- INCOME TAB ---------------- */
function updateIncomeFormUI() {
  const type = document.getElementById("incType").value;
  const hasMakeup = type === "Makeup" || type === "Dạy học" || type === "Phụ kiện/Khác" || type === "Combo";
  const hasDress = type === "Thuê đồ" || type === "Combo";

  document.getElementById("incServicePickerWrap")?.classList.toggle("hidden", !hasMakeup);
  document.getElementById("incMakeupPriceWrap").classList.toggle("hidden", !hasMakeup);
  document.getElementById("incDressWrap").classList.toggle("hidden", !hasDress);
  document.getElementById("incDressPriceWrap").classList.toggle("hidden", !hasDress);
  document.getElementById("incAccQtyWrap")?.classList.toggle("hidden", !hasDress);
  document.getElementById("incAccFeeWrap")?.classList.toggle("hidden", !hasDress);
  document.getElementById("incAccNoteWrap")?.classList.toggle("hidden", !hasDress);
  document.getElementById("incDepositWrap").classList.toggle("hidden", !hasDress);
  document.getElementById("incDepositStatusWrap").classList.toggle("hidden", !hasDress);

  document.getElementById("incMakeupPriceLabel").textContent =
    type === "Combo" ? "Giá Makeup trong Combo (đ)" : "Số tiền thu dịch vụ (đ)";

  if (type === "Combo" && parseMoneyInput(document.getElementById("incDiscount").value) === 0) {
    document.getElementById("incDiscount").value = formatMoneyInput(50000);
  }

  renderIncServicePicker();
  populateAvailableDressOptions();
  updateIncomeLiveTotal();
}

function renderIncServicePicker() {
  const chipsEl = document.getElementById("incServiceChips");
  const dropdownEl = document.getElementById("incServiceDropdown");
  const searchEl = document.getElementById("incServiceSearch");
  if (!chipsEl || !dropdownEl) return;

  const activeItems = (state.makeupPrices || []).filter((p) => p.active !== false);
  const query = searchEl?.value || "";

  chipsEl.innerHTML = selectedIncServices
    .map((id) => state.makeupPrices.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => `<span class="dress-chip">${esc(p.name)} (${formatVND(p.price)}) <button type="button" data-remove-inc-service="${esc(p.id)}" title="Bỏ chọn">✕</button></span>`)
    .join("");

  const filtered = activeItems.filter((p) => matchesSearch(query, [p.name, p.group, p.note]));

  dropdownEl.innerHTML = filtered.map((p) => {
    const isSel = selectedIncServices.includes(p.id);
    return `<button type="button" class="dress-option ${isSel ? "is-selected" : ""}" data-pick-inc-service="${esc(p.id)}">
      <span class="dress-opt-left">
        <span>
          <div class="dress-opt-title">${esc(p.name)}</div>
          <div class="dress-opt-sub">${esc(p.group)}${p.note ? ` • ${esc(p.note)}` : ""}</div>
        </span>
      </span>
      <span class="badge">${formatVND(p.price)}</span>
    </button>`;
  }).join("") || `<div class="muted" style="padding:8px;">Không tìm thấy gói dịch vụ phù hợp</div>`;
}

function applySelectedServicesToIncomeForm() {
  const pkgs = selectedIncServices
    .map((id) => state.makeupPrices.find((p) => p.id === id))
    .filter(Boolean);
  if (pkgs.length > 0) {
    const total = pkgs.reduce((s, p) => s + (Number(p.price) || 0), 0);
    document.getElementById("incMakeupPrice").value = formatMoneyInput(total);
    const desc = pkgs
      .map((p) => (p.note ? `${p.name} (${p.note})` : p.name))
      .join(" + ");
    document.getElementById("incNote").value = desc;
  } else {
    document.getElementById("incMakeupPrice").value = "0";
    document.getElementById("incNote").value = "";
  }
  updateIncomeLiveTotal();
}

/* ---------------- BẢNG GIÁ MAKEUP TAB ---------------- */
function renderPriceList() {
  const container = document.getElementById("priceListGroups");
  if (!container) return;

  const defaultGroups = ["MAKEUP BRIDAL", "MAKEUP EVENT", "KHOÁ DẠY MAKEUP CÁ NHÂN"];
  const allGroups = [...defaultGroups];
  (state.makeupPrices || []).forEach((p) => {
    if (p.group && !allGroups.includes(p.group)) allGroups.push(p.group);
  });

  container.innerHTML = allGroups.map((grp) => {
    const rows = (state.makeupPrices || []).filter((p) => p.group === grp);
    const rowsHtml = rows.length
      ? rows.map((p) => {
          const isOn = p.active !== false;
          return `<div class="pricelist-row ${isOn ? "" : "is-hidden-pkg"}">
            <div class="pricelist-row-main">
              <div class="pricelist-row-name">${esc(p.name)}</div>
              ${p.note ? `<div class="pricelist-row-note">(${esc(p.note)})</div>` : ""}
            </div>
            <div class="pricelist-row-right">
              <span class="pricelist-price-tag">${formatVND(p.price)}</span>
              <button type="button" class="btn-pl-quick-bill" data-pl-bill="${esc(p.id)}" ${isOn ? "" : "disabled"}>Tạo phiếu thu</button>
              <button type="button" class="pl-toggle-pill ${isOn ? "is-on" : "is-off"}" data-pl-toggle="${esc(p.id)}">${isOn ? "Đang mở" : "Tạm ẩn"}</button>
              <button type="button" class="btn-pl-ghost" data-pl-edit="${esc(p.id)}">Sửa</button>
              <button type="button" class="btn-pl-ghost" data-pl-del="${esc(p.id)}">Xóa</button>
            </div>
          </div>`;
        }).join("")
      : `<p class="muted" style="padding:8px 0;">Chưa có gói dịch vụ nào trong nhóm này.</p>`;

    return `<div class="pricelist-card">
      <div class="pricelist-card-head">
        <h2 class="pricelist-group-title">${esc(grp)}</h2>
        <span class="badge">${rows.filter((r) => r.active !== false).length}/${rows.length} đang mở</span>
      </div>
      <div class="pricelist-rows">${rowsHtml}</div>
    </div>`;
  }).join("");
}

/* ---------------- HỌC VIÊN & ĐIỂM DANH TAB ---------------- */
function parseSessionsFromPackageName(name) {
  const m = String(name || "").match(/(\d+)\s*buổi/i);
  return m ? Math.max(1, Number(m[1])) : 1;
}

function getStudentIncomes(stu) {
  const phoneNorm = normalizeSearchText(stu.phone);
  const nameNorm = normalizeSearchText(stu.name);
  return state.incomes.filter((i) => {
    if (i.studentId && i.studentId === stu.id) return true;
    if (i.category !== "Dạy học") return false;
    const custNorm = normalizeSearchText(i.customer);
    if (phoneNorm && custNorm.includes(phoneNorm)) return true;
    if (nameNorm && custNorm.includes(nameNorm)) return true;
    return false;
  });
}

function getStudentFinance(stu) {
  const matched = getStudentIncomes(stu);
  const byAccount = {};
  let paid = 0;
  matched.forEach((i) => {
    const net = Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0));
    paid += net;
    const accName = getAccountName(inferAccountId(i));
    byAccount[accName] = (byAccount[accName] || 0) + net;
  });
  const totalFee = Math.max(0, Number(stu.tuitionFee) || 0);
  const debt = Math.max(0, totalFee - paid);
  let payStatus = "Chưa đóng";
  let payCls = "status-rented";
  if (totalFee > 0 && paid >= totalFee) {
    payStatus = "Đã thanh toán đủ";
    payCls = "status-ready";
  } else if (paid > 0) {
    payStatus = "Đã cọc - Còn thiếu";
    payCls = "status-cleaning";
  }
  return { paid, debt, byAccount, payStatus, payCls };
}

function populateStudentPackageOptions() {
  const sel = document.getElementById("stuPackageId");
  if (!sel) return;
  const prev = sel.value;
  const active = (state.makeupPrices || []).filter((p) => p.active !== false);
  const sorted = [...active].sort((a, b) => {
    const aCourse = a.group === "KHOÁ DẠY MAKEUP CÁ NHÂN" ? 0 : 1;
    const bCourse = b.group === "KHOÁ DẠY MAKEUP CÁ NHÂN" ? 0 : 1;
    return aCourse - bCourse;
  });
  sel.innerHTML = sorted
    .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} – ${formatVND(p.price)}</option>`)
    .join("");
  if (prev && sorted.some((p) => p.id === prev)) {
    sel.value = prev;
  } else if (sorted.length && !document.getElementById("stuEditId")?.value) {
    const first = sorted[0];
    document.getElementById("stuTotalSessions").value = parseSessionsFromPackageName(first.name);
    document.getElementById("stuTuitionFee").value = formatMoneyInput(first.price);
  }
}

function renderStudents() {
  const tbody = document.getElementById("studentsTableBody");
  if (!tbody) return;
  const list = state.students || [];

  let activeCount = 0;
  let completedCount = 0;
  let sumFee = 0;
  let sumPaid = 0;
  let sumDebt = 0;
  let debtCount = 0;

  const enriched = list.map((stu) => {
    const sessions = Array.isArray(stu.sessions) ? stu.sessions : [];
    const attended = sessions.length;
    const totalSes = Math.max(1, Number(stu.totalSessions) || 1);
    const isCompleted = attended >= totalSes;
    if (isCompleted) completedCount++;
    else activeCount++;

    const fin = getStudentFinance(stu);
    sumFee += Math.max(0, Number(stu.tuitionFee) || 0);
    sumPaid += fin.paid;
    sumDebt += fin.debt;
    if (fin.debt > 0) debtCount++;

    return { stu, sessions, attended, totalSes, isCompleted, fin };
  });

  const elCount = document.getElementById("stuTotalCount");
  if (elCount) elCount.textContent = String(list.length);
  const elCountSub = document.getElementById("stuCountSub");
  if (elCountSub) elCountSub.textContent = `${activeCount} đang học • ${completedCount} hoàn thành`;
  const elFee = document.getElementById("stuTotalFee");
  if (elFee) elFee.textContent = formatVND(sumFee);
  const elPaid = document.getElementById("stuTotalPaid");
  if (elPaid) elPaid.textContent = formatVND(sumPaid);
  const elDebt = document.getElementById("stuTotalDebt");
  if (elDebt) elDebt.textContent = formatVND(sumDebt);
  const elDebtSub = document.getElementById("stuDebtSub");
  if (elDebtSub) elDebtSub.textContent = `${debtCount} học viên còn nợ`;

  const query = document.getElementById("stuSearchInput")?.value || "";
  const filtered = enriched.filter((row) => {
    if (studentFilter === "Đang học" && row.isCompleted) return false;
    if (studentFilter === "Đã hoàn thành" && !row.isCompleted) return false;
    if (studentFilter === "Còn nợ học phí" && row.fin.debt <= 0) return false;
    return matchesSearch(query, [row.stu.name, row.stu.phone, row.stu.packageName]);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="search-empty-cell">Không tìm thấy học viên phù hợp</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(({ stu, attended, totalSes, isCompleted, fin }) => {
    const remainingSes = Math.max(0, totalSes - attended);
    const pct = Math.min(100, Math.round((attended / totalSes) * 100));
    const accDetails = Object.entries(fin.byAccount)
      .map(([acc, amt]) => `${esc(acc)}: ${formatVND(amt)}`)
      .join(" • ");

    return `<tr>
      <td>
        <strong>${esc(stu.name)}</strong>
        <div class="muted" style="font-size:12px;">${esc(stu.phone)}</div>
        <div class="muted" style="font-size:11.5px;">Bắt đầu: ${esc(formatDateVN(stu.startDate))}</div>
      </td>
      <td>
        <span class="badge">${esc(stu.packageName || "Khoá cá nhân")}</span>
      </td>
      <td>
        <div class="stu-progress-wrap">
          <div class="stu-progress-top">
            <span>${attended} / ${totalSes} buổi</span>
            <span class="muted" style="font-size:11.5px;">${isCompleted ? "Hoàn thành" : `Còn ${remainingSes} buổi`}</span>
          </div>
          <div class="stu-progress-bar">
            <div class="stu-progress-fill ${isCompleted ? "is-done" : ""}" style="width:${pct}%"></div>
          </div>
        </div>
      </td>
      <td class="num"><strong>${formatVND(stu.tuitionFee)}</strong></td>
      <td>
        <strong style="color:var(--green);">${formatVND(fin.paid)}</strong>
        ${accDetails ? `<div class="muted" style="font-size:11.5px;margin-top:3px;">${accDetails}</div>` : `<div class="muted" style="font-size:11.5px;">Chưa có khoản thu</div>`}
      </td>
      <td>
        <div><strong>${formatVND(fin.debt)}</strong></div>
        <span class="status-select ${fin.payCls}" style="margin-top:4px;display:inline-block;cursor:default;">${fin.payStatus}</span>
      </td>
      <td>
        <div class="stu-actions-col">
          <button type="button" class="btn-stu-attend" data-stu-attend="${esc(stu.id)}">+1 buổi (${attended}/${totalSes})</button>
          <button type="button" class="btn-stu-pay" data-stu-pay="${esc(stu.id)}">Thu học phí</button>
          <button type="button" class="btn-icon-edit" data-stu-edit="${esc(stu.id)}">Sửa</button>
          <button type="button" class="btn-icon-del" data-stu-del="${esc(stu.id)}">Xóa</button>
        </div>
      </td>
    </tr>`;
  }).join("");
}

function renderAttendanceHistory(stuId) {
  const stu = state.students.find((s) => s.id === stuId);
  const listEl = document.getElementById("attHistoryList");
  if (!stu || !listEl) return;
  const sessions = Array.isArray(stu.sessions) ? stu.sessions : [];
  if (sessions.length === 0) {
    listEl.innerHTML = `<p class="muted">Chưa có buổi học nào được điểm danh.</p>`;
    return;
  }
  listEl.innerHTML = sessions.map((ses, idx) => `
    <div class="task-item">
      <div class="task-left" style="flex-direction:column;gap:2px;">
        <div class="task-title">${esc(ses.note || `Buổi ${idx + 1}`)}</div>
        <div class="muted" style="font-size:12px;">Ngày học: ${esc(formatDateVN(ses.date))}</div>
      </div>
      <div class="task-actions">
        <button type="button" class="btn-icon-edit" data-att-edit="${esc(ses.id)}">Sửa</button>
        <button type="button" class="btn-icon-del" data-att-del="${esc(ses.id)}">Xóa</button>
      </div>
    </div>
  `).join("");
}

function openAttendanceModal(stuId) {
  const stu = state.students.find((s) => s.id === stuId);
  if (!stu) return;
  const todayISO = new Date().toISOString().slice(0, 10);
  const nextNum = (stu.sessions?.length || 0) + 1;
  document.getElementById("attModalTitle").textContent = `Điểm danh: ${stu.name} (${stu.sessions?.length || 0}/${stu.totalSessions} buổi)`;
  document.getElementById("attStudentId").value = stu.id;
  document.getElementById("attEditSessionId").value = "";
  document.getElementById("attDate").value = todayISO;
  document.getElementById("attNote").value = `Buổi ${nextNum}: `;
  document.getElementById("btnSaveAtt").textContent = "+ Ghi nhận buổi học";
  document.getElementById("btnCancelAttEdit").classList.add("hidden");
  renderAttendanceHistory(stu.id);
  document.getElementById("attendanceModal").classList.remove("hidden");
  document.getElementById("attNote").focus();
}

function openTuitionPayModal(stuId) {
  const stu = state.students.find((s) => s.id === stuId);
  if (!stu) return;
  const fin = getStudentFinance(stu);
  const todayISO = new Date().toISOString().slice(0, 10);
  document.getElementById("payModalTitle").textContent = `Thu học phí: ${stu.name}`;
  document.getElementById("payStudentId").value = stu.id;
  document.getElementById("payDate").value = todayISO;
  document.getElementById("payAmount").value = formatMoneyInput(fin.debt > 0 ? fin.debt : 0);
  document.getElementById("payNote").value = fin.paid > 0 ? "Đóng tiếp học phí" : "Cọc / Đóng học phí đợt 1";
  populateAccountDropdowns();
  document.getElementById("tuitionPayModal").classList.remove("hidden");
}

function populateAvailableDressOptions() {
  const select = document.getElementById("incDressCode");
  const currentVal = select.value;
  const readyItems = state.wardrobe.filter((w) => w.status === "Sẵn sàng");

  select.innerHTML = `<option value="">-- Chọn mã đồ (${readyItems.length} sẵn sàng) --</option>`;
  readyItems.forEach((w) => {
    const opt = document.createElement("option");
    opt.value = w.code;
    opt.textContent = `${w.code} — ${w.name} (${formatVND(w.price)})`;
    select.appendChild(opt);
  });

  if (readyItems.some((w) => w.code === currentVal)) {
    select.value = currentVal;
  } else {
    document.getElementById("incDressPrice").value = "";
  }
}

function updateIncomeLiveTotal() {
  const type = document.getElementById("incType").value;
  const makeupPrice = parseMoneyInput(document.getElementById("incMakeupPrice").value);
  const dressPrice = parseMoneyInput(document.getElementById("incDressPrice").value);
  const accFee = parseMoneyInput(document.getElementById("incAccFee")?.value);
  const discount = parseMoneyInput(document.getElementById("incDiscount").value);

  let gross = 0;
  if (type === "Combo") gross = makeupPrice + dressPrice + accFee;
  else if (type === "Thuê đồ") gross = dressPrice + accFee;
  else gross = makeupPrice;

  const net = Math.max(0, gross - discount);
  document.getElementById("incLiveTotal").textContent = formatVND(net);
}

function renderIncomes() {
  const tbody = document.getElementById("incomeTableBody");
  const query = document.getElementById("incSearchInput")?.value || "";
  const sorted = [...state.incomes]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((item) =>
      matchesSearch(query, [
        item.customer,
        item.dressCode,
        item.id,
        item.category,
        item.accessoryNote,
        item.note,
        getAccountName(inferAccountId(item)),
        formatDateVN(item.date)
      ])
    );

  if (sorted.length === 0) {
    tbody.innerHTML = `<tr><td colspan="12" class="search-empty-cell">Không tìm thấy kết quả phù hợp</td></tr>`;
    return;
  }

  tbody.innerHTML = sorted
    .map((item) => {
      const net = Math.max(0, (Number(item.listPrice) || 0) - (Number(item.discount) || 0));
      const depCell = item.deposit > 0
        ? `<select class="status-select" data-deposit-id="${esc(item.id)}">
            ${["Đang giữ cọc", "Đã hoàn cọc", "Trừ cọc hỏng đồ", "Không có"]
              .map((st) => `<option value="${st}" ${item.depositStatus === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>`
        : `<span class="muted">Không có</span>`;

      const accBadge = (Number(item.accessoryQty) > 0 || item.accessoryNote)
        ? `<div style="margin-top:4px;"><span class="badge" style="background:#FFF4DE;color:#B45309;">+${Number(item.accessoryQty) || 0} PK${item.accessoryNote ? `: ${esc(item.accessoryNote)}` : ""}</span></div>`
        : "";

      return `<tr>
        <td>${esc(formatDateVN(item.date))}</td>
        <td>${esc(item.customer)}</td>
        <td>${item.dressCode ? `<span class="badge">${esc(item.dressCode)}</span>` : "—"}${accBadge}</td>
        <td>${esc(item.category)}</td>
        <td class="num">${formatVND(item.listPrice)}</td>
        <td class="num">${formatVND(item.discount)}</td>
        <td class="num"><strong>${formatVND(net)}</strong></td>
        <td><span class="badge">${esc(getAccountName(inferAccountId(item)))}</span></td>
        <td class="num">${formatVND(item.deposit)}</td>
        <td>${depCell}</td>
        <td>${esc(item.note)}</td>
        <td><button type="button" class="btn-icon-del" data-del-income="${esc(item.id)}" title="Xóa">✕</button></td>
      </tr>`;
    })
    .join("");
}

/* ---------------- EXPENSE TAB ---------------- */
function renderExpenses() {
  const tbody = document.getElementById("expenseTableBody");
  const query = document.getElementById("expSearchInput")?.value || "";
  const sorted = [...state.expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((item) =>
      matchesSearch(query, [
        item.desc,
        item.payer,
        item.category,
        item.note,
        getAccountName(inferAccountId(item)),
        formatDateVN(item.date)
      ])
    );

  if (sorted.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="search-empty-cell">Không tìm thấy kết quả phù hợp</td></tr>`;
    return;
  }

  tbody.innerHTML = sorted
    .map(
      (item) => `<tr>
        <td>${esc(formatDateVN(item.date))}</td>
        <td>${esc(item.desc)}</td>
        <td><span class="badge">${esc(item.category)}</span></td>
        <td>${esc(item.payer)}</td>
        <td><span class="badge">${esc(getAccountName(inferAccountId(item)))}</span></td>
        <td class="num"><strong>${formatVND(item.amount)}</strong></td>
        <td>${esc(item.note)}</td>
        <td><button type="button" class="btn-icon-del" data-del-expense="${esc(item.id)}" title="Xóa">✕</button></td>
      </tr>`
    )
    .join("");
}

/* ---------------- BOOKING / WARDROBE AUTO-SYNC HELPERS ---------------- */
let selectedCalDresses = [];

const TIME_SLOTS_24H = (() => {
  const slots = [];
  for (let h = 5; h <= 22; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 22) slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
})();

function getApptDressCodes(appt) {
  if (Array.isArray(appt.dressCodes) && appt.dressCodes.length) return appt.dressCodes;
  if (appt.dressCode) {
    return String(appt.dressCode)
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
  }
  return [];
}

function dateDiffDays(isoA, isoB) {
  if (!isoA || !isoB) return 999;
  const a = new Date(isoA + "T00:00:00Z");
  const b = new Date(isoB + "T00:00:00Z");
  return Math.round((a - b) / 86400000);
}

const APPT_STATUSES = [
  "Chờ xác nhận",
  "Đã giao đồ",
  "Đã trả đồ (Chuyển giặt)",
  "Hoàn tất"
];

function normalizeApptStatus(st) {
  if (st === "Đang thực hiện") return "Đã giao đồ";
  if (st === "Hoàn thành") return "Hoàn tất";
  return APPT_STATUSES.includes(st) ? st : "Chờ xác nhận";
}

function isApptCompleted(appt) {
  return normalizeApptStatus(appt?.status) === "Hoàn tất";
}

function apptStatusClass(st) {
  const norm = normalizeApptStatus(st);
  if (norm === "Hoàn tất") return "appt-status-done";
  if (norm === "Đã giao đồ") return "appt-status-progress";
  if (norm === "Đã trả đồ (Chuyển giặt)") return "appt-status-cleaning";
  return "appt-status-pending";
}

function normalizeWardrobeStatus(st) {
  if (st === "Đang thuê" || st === "Đang cho thuê") return "Đang cho thuê";
  if (st === "Đang giặt-sửa" || st === "Đang giặt ủi") return "Đang giặt ủi";
  return "Sẵn sàng";
}

function isRentalLockingAppt(appt) {
  return appt && appt.type !== "Thử đồ" && appt.type !== "Dạy học";
}

function checkDressConflict(code, targetDate, bookingType = "Thuê/Trả đồ") {
  if (!targetDate) return null;
  const todayISO = new Date().toISOString().slice(0, 10);
  let warnHit = null;

  for (const a of state.appointments) {
    if (isApptCompleted(a)) continue;
    if (!isRentalLockingAppt(a)) continue;
    if (!getApptDressCodes(a).includes(code)) continue;
    if ((a.laundryDoneCodes || []).includes(code)) continue;

    const diff = dateDiffDays(targetDate, a.date);
    const rentShort = formatDateVN(a.date).slice(0, 5);
    const readyShort = formatDateVN(addDaysISO(a.date, 2)).slice(0, 5);
    const st = normalizeApptStatus(a.status);

    if (diff === 0 && st !== "Đã trả đồ (Chuyển giặt)") {
      if (bookingType === "Thử đồ") {
        warnHit = {
          level: "warn",
          phase: "rented",
          rentShort,
          readyShort,
          msg: `Lưu ý: Mẫu ${code} đang cho thuê ngày ${rentShort} (Khách: ${a.customer})`,
          appt: a
        };
      } else {
        return {
          level: "error",
          phase: "rented",
          rentShort,
          readyShort,
          msg: `Mẫu ${code} đang cho thuê ngày ${rentShort} (Khách: ${a.customer})`,
          appt: a
        };
      }
    } else if ((diff === 0 && st === "Đã trả đồ (Chuyển giặt)") || diff === 1 || diff === 2) {
      if (bookingType === "Thử đồ") {
        warnHit = {
          level: "warn",
          phase: "cleaning",
          rentShort,
          readyShort,
          msg: `Lưu ý: Mẫu ${code} đang giặt ủi (Dự kiến lên kệ ${readyShort}, Khách: ${a.customer})`,
          appt: a
        };
      } else {
        return {
          level: "error",
          phase: "cleaning",
          rentShort,
          readyShort,
          msg: `Mẫu ${code} đang giặt ủi sau đơn ngày ${rentShort} (Dự kiến lên kệ ${readyShort})`,
          appt: a
        };
      }
    } else if (diff >= -2 && diff < 0 && bookingType !== "Thử đồ" && !warnHit) {
      warnHit = {
        level: "warn",
        phase: "upcoming",
        rentShort,
        readyShort,
        msg: `Lưu ý: Mẫu ${code} có lịch thuê ngày ${rentShort} (Khách: ${a.customer}), không đủ 3 ngày giao–mặc–giặt`,
        appt: a
      };
    }
  }

  if (!warnHit && targetDate === todayISO && bookingType !== "Thử đồ") {
    const item = state.wardrobe.find((w) => w.code === code);
    const wStatus = item ? normalizeWardrobeStatus(item.status) : "Sẵn sàng";
    if (wStatus === "Đang giặt ủi") {
      return {
        level: "error",
        phase: "cleaning",
        rentShort: formatDateVN(todayISO).slice(0, 5),
        readyShort: formatDateVN(todayISO).slice(0, 5),
        msg: `Mẫu ${code} đang giặt ủi, vui lòng bấm "Đã giặt xong → Lên kệ" trước khi đặt`
      };
    }
    if (wStatus === "Đang cho thuê") {
      return {
        level: "error",
        phase: "rented",
        rentShort: formatDateVN(todayISO).slice(0, 5),
        readyShort: formatDateVN(addDaysISO(todayISO, 2)).slice(0, 5),
        msg: `Mẫu ${code} đang cho thuê hôm nay`
      };
    }
  }

  return warnHit;
}

function syncWardrobeOnApptStatus(appt, newStatus) {
  if (!isRentalLockingAppt(appt)) return;
  const codes = getApptDressCodes(appt);
  if (!codes.length) return;
  const norm = normalizeApptStatus(newStatus);
  const todayISO = new Date().toISOString().slice(0, 10);
  let changed = false;

  codes.forEach((code) => {
    const item = state.wardrobe.find((w) => w.code === code);
    if (!item) return;
    const curStatus = normalizeWardrobeStatus(item.status);

    if (norm === "Đã giao đồ") {
      if (curStatus !== "Đang cho thuê") {
        item.status = "Đang cho thuê";
        changed = true;
      }
      if (Array.isArray(appt.laundryDoneCodes)) {
        appt.laundryDoneCodes = appt.laundryDoneCodes.filter((c) => c !== code);
      }
    } else if (norm === "Đã trả đồ (Chuyển giặt)") {
      if (!appt.laundryStartDate) appt.laundryStartDate = todayISO;
      if (curStatus !== "Đang giặt ủi") {
        item.status = "Đang giặt ủi";
        changed = true;
      }
      if (Array.isArray(appt.laundryDoneCodes)) {
        appt.laundryDoneCodes = appt.laundryDoneCodes.filter((c) => c !== code);
      }
    } else if (norm === "Hoàn tất") {
      appt.laundryDoneCodes = Array.from(new Set([...(appt.laundryDoneCodes || []), code]));
      if (curStatus !== "Sẵn sàng") {
        item.status = "Sẵn sàng";
        changed = true;
      }
    }
  });
  if (changed) saveState();
}

function autoSyncWardrobeForToday() {
  const todayISO = new Date().toISOString().slice(0, 10);
  let changed = false;

  state.wardrobe.forEach((w) => {
    const normW = normalizeWardrobeStatus(w.status);
    if (w.status !== normW) {
      w.status = normW;
      changed = true;
    }
  });

  state.appointments.forEach((a) => {
    const normA = normalizeApptStatus(a.status);
    if (a.status !== normA) {
      a.status = normA;
      changed = true;
    }
    if (!isRentalLockingAppt(a) || isApptCompleted(a)) return;

    const diff = dateDiffDays(todayISO, a.date);
    const codes = getApptDressCodes(a);

    if (diff >= 3) {
      // Sau hết ngày thứ 3 (N+2), tự động kết thúc khóa nếu chưa hoàn tất
      a.status = "Hoàn tất";
      a.laundryDoneCodes = [...codes];
      codes.forEach((code) => {
        const item = state.wardrobe.find((w) => w.code === code);
        if (item && item.status !== "Sẵn sàng") {
          item.status = "Sẵn sàng";
        }
      });
      changed = true;
    } else if (diff === 1 || diff === 2) {
      // Ngày 2 (N+1) và Ngày 3 (N+2): tự động chuyển sang Đang giặt ủi nếu chưa đánh dấu xong
      if (normA === "Chờ xác nhận" || normA === "Đã giao đồ") {
        a.status = "Đã trả đồ (Chuyển giặt)";
        if (!a.laundryStartDate) a.laundryStartDate = addDaysISO(a.date, 1);
        changed = true;
      }
      codes.forEach((code) => {
        if ((a.laundryDoneCodes || []).includes(code)) return;
        const item = state.wardrobe.find((w) => w.code === code);
        if (item && item.status !== "Đang giặt ủi") {
          item.status = "Đang giặt ủi";
          changed = true;
        }
      });
    } else if (diff === 0) {
      // Ngày 1 (N): Đang cho thuê (trừ khi đã trả sớm chuyển giặt hoặc đã xong)
      codes.forEach((code) => {
        if ((a.laundryDoneCodes || []).includes(code)) return;
        const item = state.wardrobe.find((w) => w.code === code);
        const targetSt = normA === "Đã trả đồ (Chuyển giặt)" ? "Đang giặt ủi" : "Đang cho thuê";
        if (item && item.status !== targetSt) {
          item.status = targetSt;
          changed = true;
        }
      });
    }
  });

  if (changed) saveState();
}

function markDressReadyFromLaundry(code) {
  const todayISO = new Date().toISOString().slice(0, 10);
  const item = state.wardrobe.find((w) => w.code === code);
  if (!item) return;

  item.status = "Sẵn sàng";
  state.appointments.forEach((a) => {
    if (isApptCompleted(a) || !isRentalLockingAppt(a)) return;
    const codes = getApptDressCodes(a);
    if (!codes.includes(code)) return;
    const diff = dateDiffDays(todayISO, a.date);
    if ((diff >= 0 && diff <= 2) || normalizeApptStatus(a.status) === "Đã trả đồ (Chuyển giặt)") {
      a.laundryDoneCodes = Array.from(new Set([...(a.laundryDoneCodes || []), code]));
      if (codes.every((c) => a.laundryDoneCodes.includes(c))) {
        a.status = "Hoàn tất";
      }
    }
  });
  saveState();
  renderAll();
  postToSheets({ action: "updateWardrobeStatus", code: item.code, status: "Sẵn sàng" });
  showToast(`${code} đã giặt xong → Lên kệ (Sẵn sàng)`);
}

/* ---------------- WARDROBE TAB ---------------- */
function renderWardrobe() {
  const tbody = document.getElementById("wardrobeTableBody");
  const todayISO = new Date().toISOString().slice(0, 10);

  const cleaningCount = state.wardrobe.filter(
    (w) => normalizeWardrobeStatus(w.status) === "Đang giặt ủi"
  ).length;
  const cleaningBtn = document.getElementById("filterCleaningBtn");
  if (cleaningBtn) {
    cleaningBtn.textContent = `Đang giặt ủi (${cleaningCount})`;
  }

  const wdQuery = document.getElementById("wdSearchInput")?.value || "";
  const items = state.wardrobe.filter((w) => {
    const wStatus = normalizeWardrobeStatus(w.status);
    const matchFilter = wardrobeFilter === "ALL" || wStatus === wardrobeFilter;
    if (!matchFilter) return false;
    return matchesSearch(wdQuery, [w.code, w.name, w.category, wStatus, w.status]);
  });

  if (items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="11" class="search-empty-cell">Không tìm thấy kết quả phù hợp</td></tr>`;
    return;
  }

  tbody.innerHTML = items
    .map((w) => {
      const wStatus = normalizeWardrobeStatus(w.status);
      const rentals = state.incomes.filter((i) => i.dressCode === w.code);
      const rentCount = rentals.length;
      const totalRev = rentals.reduce(
        (s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)),
        0
      );
      const lastDate = rentals.reduce((max, i) => (i.date > max ? i.date : max), "");
      const readyDate = lastDate ? addDaysISO(lastDate, 3) : "";

      const activeRentalToday = state.appointments.find((a) => {
        if (isApptCompleted(a) || !isRentalLockingAppt(a)) return false;
        if (!getApptDressCodes(a).includes(w.code)) return false;
        if ((a.laundryDoneCodes || []).includes(w.code)) return false;
        const diff = dateDiffDays(todayISO, a.date);
        return (diff >= 0 && diff <= 2) || normalizeApptStatus(a.status) === "Đã trả đồ (Chuyển giặt)";
      });

      const upcoming = state.appointments
        .filter((a) => a.date >= todayISO && !isApptCompleted(a) && getApptDressCodes(a).includes(w.code))
        .sort((a, b) => a.date.localeCompare(b.date));

      const nextFutureRental = upcoming.find((a) => isRentalLockingAppt(a) && a.date > todayISO);
      let badgeHtml = "";
      if (wStatus === "Đang cho thuê" && activeRentalToday) {
        badgeHtml = `<span class="badge badge-rented">Đang cho thuê • ${esc(activeRentalToday.customer)}</span>`;
      } else if (wStatus === "Đang giặt ủi") {
        const expReady = activeRentalToday ? addDaysISO(activeRentalToday.date, 2) : addDaysISO(todayISO, 1);
        badgeHtml = `<span class="badge badge-cleaning">Đang giặt ủi • Lên kệ ${esc(formatDateVN(expReady).slice(0, 5))}</span>`;
      } else if (nextFutureRental) {
        badgeHtml = `<span class="badge">Đã đặt ${esc(formatDateVN(nextFutureRental.date).slice(0, 5))} • ${esc(nextFutureRental.customer)}</span>`;
      } else if (upcoming.length) {
        badgeHtml = `<span class="badge">Hẹn thử ${esc(formatDateVN(upcoming[0].date).slice(0, 5))}</span>`;
      }

      const schedHtml = (badgeHtml || upcoming.length)
        ? `<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start;">
            ${badgeHtml}
            <button type="button" class="btn-view-sched" data-view-sched="${esc(w.code)}">Xem lịch (${upcoming.length})</button>
          </div>`
        : `<button type="button" class="btn-view-sched" data-view-sched="${esc(w.code)}">Trống</button>`;

      const statusCls =
        wStatus === "Sẵn sàng"
          ? "status-ready"
          : wStatus === "Đang cho thuê"
          ? "status-rented"
          : "status-cleaning";

      let laundryMetaHtml = "";
      if (wStatus === "Đang giặt ủi") {
        const laundryStart = activeRentalToday?.laundryStartDate || (activeRentalToday ? addDaysISO(activeRentalToday.date, 1) : todayISO);
        const expectedReady = activeRentalToday ? addDaysISO(activeRentalToday.date, 2) : addDaysISO(todayISO, 1);
        const lastCust = activeRentalToday?.customer || rentals[rentals.length - 1]?.customer || "—";
        laundryMetaHtml = `
          <div class="laundry-meta">
            <div>Ngày đưa giặt: <strong>${esc(formatDateVN(laundryStart))}</strong></div>
            <div>Dự kiến lên kệ: <strong>${esc(formatDateVN(expectedReady))}</strong></div>
            <div>Khách vừa thuê: <strong>${esc(lastCust)}</strong></div>
          </div>
          <button type="button" class="btn-quick-ready" data-quick-ready="${esc(w.code)}">Đã giặt xong → Lên kệ</button>
        `;
      }

      return `<tr>
        <td><strong>${esc(w.code)}</strong></td>
        <td>${esc(w.name)}</td>
        <td>${esc(w.category)}</td>
        <td class="num">${formatVND(w.cost)}</td>
        <td class="num">${formatVND(w.price)}</td>
        <td class="num">${rentCount}</td>
        <td class="num">${formatVND(totalRev)}</td>
        <td>${lastDate ? esc(formatDateVN(lastDate)) : "—"}</td>
        <td>${readyDate ? esc(formatDateVN(readyDate)) : "—"}</td>
        <td>${schedHtml}</td>
        <td>
          <select class="status-select ${statusCls}" data-wardrobe-status="${esc(w.code)}">
            ${["Sẵn sàng", "Đang cho thuê", "Đang giặt ủi"]
              .map((st) => `<option value="${st}" ${wStatus === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
          ${laundryMetaHtml}
        </td>
      </tr>`;
    })
    .join("");
}

/* ---------------- FORECAST TAB ---------------- */
function renderForecast() {
  const fc = state.forecast;

  const totalCapex = fc.capex.reduce((s, r) => s + r.qty * r.unitPrice, 0);
  document.getElementById("fcCapexBody").innerHTML =
    fc.capex
      .map(
        (r) => `<tr>
        <td>${esc(r.name)}</td>
        <td class="num"><input type="number" class="inline-input inline-input-sm" min="0" value="${r.qty}" data-fc-group="capex" data-fc-id="${r.id}" data-fc-field="qty" /></td>
        <td class="num"><input type="text" inputmode="numeric" class="inline-input money-input" value="${formatMoneyInput(r.unitPrice)}" data-fc-group="capex" data-fc-id="${r.id}" data-fc-field="unitPrice" /></td>
        <td class="num"><strong>${formatVND(r.qty * r.unitPrice)}</strong></td>
      </tr>`
      )
      .join("") +
    `<tr class="row-total"><td colspan="3">TỔNG VỐN ĐẦU TƯ BAN ĐẦU</td><td class="num">${formatVND(totalCapex)}</td></tr>`;

  const totalRev = fc.revenue.reduce((s, r) => s + r.qty * r.unitPrice, 0);
  const totalRentalUnits = fc.revenue
    .filter((r) => r.isRental)
    .reduce((s, r) => s + Number(r.qty || 0), 0);

  document.getElementById("fcRevBody").innerHTML =
    fc.revenue
      .map(
        (r) => `<tr>
        <td>${esc(r.name)}</td>
        <td class="num"><input type="number" class="inline-input inline-input-sm" min="0" value="${r.qty}" data-fc-group="revenue" data-fc-id="${r.id}" data-fc-field="qty" /></td>
        <td class="num"><input type="text" inputmode="numeric" class="inline-input money-input" value="${formatMoneyInput(r.unitPrice)}" data-fc-group="revenue" data-fc-id="${r.id}" data-fc-field="unitPrice" /></td>
        <td class="num"><strong>${formatVND(r.qty * r.unitPrice)}</strong></td>
      </tr>`
      )
      .join("") +
    `<tr class="row-total"><td colspan="3">TỔNG DOANH THU / THÁNG</td><td class="num">${formatVND(totalRev)}</td></tr>`;

  const laundryCost = totalRentalUnits * (Number(fc.laundryUnitPrice) || 0);
  const otherOpex = fc.opex.reduce((s, r) => s + r.qty * r.unitPrice, 0);
  const totalOpex = laundryCost + otherOpex;

  document.getElementById("fcOpexBody").innerHTML =
    `<tr>
      <td>Giặt ủi / Hấp đồ (tự nhân tổng lượt thuê)</td>
      <td class="num">${totalRentalUnits} lượt</td>
      <td class="num"><input type="text" inputmode="numeric" class="inline-input money-input" value="${formatMoneyInput(fc.laundryUnitPrice)}" id="fcLaundryPrice" /></td>
      <td class="num"><strong>${formatVND(laundryCost)}</strong></td>
    </tr>` +
    fc.opex
      .map(
        (r) => `<tr>
        <td>${esc(r.name)}</td>
        <td class="num"><input type="number" class="inline-input inline-input-sm" min="0" value="${r.qty}" data-fc-group="opex" data-fc-id="${r.id}" data-fc-field="qty" /></td>
        <td class="num"><input type="text" inputmode="numeric" class="inline-input money-input" value="${formatMoneyInput(r.unitPrice)}" data-fc-group="opex" data-fc-id="${r.id}" data-fc-field="unitPrice" /></td>
        <td class="num"><strong>${formatVND(r.qty * r.unitPrice)}</strong></td>
      </tr>`
      )
      .join("") +
    `<tr class="row-total"><td colspan="3">TỔNG CHI PHÍ VẬN HÀNH / THÁNG</td><td class="num">${formatVND(totalOpex)}</td></tr>`;

  const monthlyProfit = totalRev - totalOpex;
  const paybackMonths = monthlyProfit > 0 ? (totalCapex / monthlyProfit).toFixed(2) : "∞";

  let cumProfit = 0;
  const timelineRows = [];
  for (let m = 1; m <= 6; m++) {
    cumProfit += monthlyProfit;
    const remainingCap = Math.max(0, totalCapex - cumProfit);
    const netAfterCap = Math.max(0, cumProfit - totalCapex);
    timelineRows.push(
      `<tr>
        <td>Tháng ${m}</td>
        <td class="num">${formatVND(totalRev)}</td>
        <td class="num">${formatVND(totalOpex)}</td>
        <td class="num">${formatVND(monthlyProfit)}</td>
        <td class="num"><strong>${formatVND(cumProfit)}</strong></td>
        <td class="num">${formatVND(remainingCap)}</td>
        <td class="num"><strong>${formatVND(netAfterCap)}</strong></td>
      </tr>`
    );
  }
  const sixMonthNet = Math.max(0, cumProfit - totalCapex);
  timelineRows.push(
    `<tr class="row-total">
      <td>TỔNG 6 THÁNG</td>
      <td class="num">${formatVND(totalRev * 6)}</td>
      <td class="num">${formatVND(totalOpex * 6)}</td>
      <td class="num">${formatVND(cumProfit)}</td>
      <td class="num">${formatVND(cumProfit)}</td>
      <td class="num">${formatVND(Math.max(0, totalCapex - cumProfit))}</td>
      <td class="num">${formatVND(sixMonthNet)}</td>
    </tr>`
  );
  document.getElementById("fcTimelineBody").innerHTML = timelineRows.join("");

  document.getElementById("fcTotalCapex").textContent = formatVND(totalCapex);
  document.getElementById("fcEachCapex").textContent = `Mỗi người (50/50): ${formatVND(totalCapex / 2)}`;
  document.getElementById("fcMonthlyRev").textContent = formatVND(totalRev);
  document.getElementById("fcMonthlyCost").textContent = `Chi phí tháng: ${formatVND(totalOpex)}`;
  document.getElementById("fcMonthlyProfit").textContent = formatVND(monthlyProfit);
  document.getElementById("fcEachProfit").textContent = `Mỗi người (50/50): ${formatVND(monthlyProfit / 2)}/tháng`;
  document.getElementById("fcPaybackMonths").textContent = `${paybackMonths} tháng`;
  document.getElementById("fcSixMonthNet").textContent = `Dư lãi sau 6 tháng (toàn tiệm): ${formatVND(sixMonthNet)}`;
}

/* ---------------- CSV EXPORT ---------------- */
function downloadCSV(filename, headers, rows) {
  const escapeCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------------- CALENDAR (APPLE CALENDAR STYLE) & .ICS ---------------- */
let calViewYear = 2026;
let calViewMonth = 11; // 0-indexed (11 = Dec)
let calSelectedDate = "2026-12-08";

function dotClassForType(type) {
  if (type === "Makeup") return "dot-makeup";
  if (type === "Thử đồ") return "dot-fitting";
  if (type === "Dạy học") return "dot-teach";
  return "dot-return";
}

function renderCalendar() {
  document.getElementById("calMonthTitle").textContent = `Tháng ${calViewMonth + 1}, ${calViewYear}`;
  const grid = document.getElementById("calDaysGrid");
  const firstDay = new Date(calViewYear, calViewMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(calViewYear, calViewMonth, 0).getDate();
  const todayISO = new Date().toISOString().slice(0, 10);

  const cells = [];
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const m = calViewMonth === 0 ? 12 : calViewMonth;
    const y = calViewMonth === 0 ? calViewYear - 1 : calViewYear;
    const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ day: d, iso, other: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${calViewYear}-${String(calViewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ day: d, iso, other: false });
  }
  const remainder = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= remainder; d++) {
    const m = calViewMonth === 11 ? 1 : calViewMonth + 2;
    const y = calViewMonth === 11 ? calViewYear + 1 : calViewYear;
    const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ day: d, iso, other: true });
  }

  grid.innerHTML = cells
    .map((c) => {
      const dayEvents = state.appointments.filter((a) => a.date === c.iso);
      const hasTask = state.dailyTasks.some((t) => t.date === c.iso);
      const dots = dayEvents
        .slice(0, 4)
        .map((a) => `<i class="dot ${dotClassForType(a.type)}"></i>`)
        .join("") + (hasTask ? `<i class="dot dot-task" title="Có ghi chú công việc"></i>` : "");
      const cls = [
        "cal-day",
        c.other ? "other-month" : "",
        c.iso === todayISO ? "is-today" : "",
        c.iso === calSelectedDate ? "is-selected" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `<button type="button" class="${cls}" data-cal-date="${c.iso}">
        <span class="cal-day-num">${c.day}</span>
        <span class="cal-dots">${dots}</span>
      </button>`;
    })
    .join("");

  document.getElementById("calSelectedDateTitle").textContent = `Lịch ngày ${formatDateVN(calSelectedDate)}`;
  document.getElementById("calDate").value = calSelectedDate;

  const dayList = state.appointments
    .filter((a) => a.date === calSelectedDate)
    .sort((a, b) => (a.startTime || "").localeCompare(b.startTime || ""));

  const listEl = document.getElementById("calDayEvents");
  if (dayList.length === 0) {
    listEl.innerHTML = `<p class="muted">Chưa có lịch hẹn nào trong ngày này.</p>`;
  } else {
    listEl.innerHTML = dayList
      .map((a) => {
        const typeCls = `type-${String(a.type).replace(/[\s/]+/g, "-")}`;
        const codes = getApptDressCodes(a);
        const st = normalizeApptStatus(a.status);
        const stCls = apptStatusClass(st);
        return `<div class="cal-event-card ${typeCls}">
          <div class="cal-event-top">
            <span class="cal-event-time">${esc(a.startTime)} – ${esc(a.endTime)}</span>
            <span class="badge">${esc(a.type)}${codes.length ? ` • ${esc(codes.join(", "))}` : ""}</span>
          </div>
          <div><strong>${esc(a.customer)}</strong> <span class="muted">(${esc(normalizeStaffName(a.staff))})</span></div>
          ${a.note ? `<div class="muted">${esc(a.note)}</div>` : ""}
          <div class="cal-event-actions">
            <select class="status-select ${stCls}" data-cal-appt-status="${esc(a.id)}">
              ${APPT_STATUSES
                .map((opt) => `<option value="${opt}" ${st === opt ? "selected" : ""}>${opt}</option>`)
                .join("")}
            </select>
            <button type="button" class="btn-ics" data-ics-id="${esc(a.id)}">+ Apple Calendar (.ics)</button>
            <button type="button" class="btn-icon-del" data-del-appt="${esc(a.id)}">Xóa</button>
          </div>
        </div>`;
      })
      .join("");
  }
  renderDressPicker();
  renderDailyTasks();
}

function renderDailyTasks() {
  const titleEl = document.getElementById("calTasksDateTitle");
  const countEl = document.getElementById("calTasksCount");
  const listEl = document.getElementById("calDailyTasksList");
  if (!titleEl || !countEl || !listEl) return;

  titleEl.textContent = `Ghi chú công việc ngày ${formatDateVN(calSelectedDate)}`;
  const tasks = state.dailyTasks.filter((t) => t.date === calSelectedDate);
  const doneCount = tasks.filter((t) => t.done).length;
  countEl.textContent = `${doneCount}/${tasks.length} việc`;

  if (tasks.length === 0) {
    listEl.innerHTML = `<p class="muted">Chưa có ghi chú công việc nào trong ngày ${esc(formatDateVN(calSelectedDate))}.</p>`;
    return;
  }

  listEl.innerHTML = tasks.map((t) => `
    <div class="task-item ${t.done ? "is-done" : ""}">
      <label class="task-left">
        <input type="checkbox" class="task-checkbox" data-toggle-task-id="${esc(t.id)}" ${t.done ? "checked" : ""} />
        <div>
          <div class="task-title">${esc(t.title)}</div>
          <div class="task-meta">
            <span class="badge">${esc(t.assignee || "Double 2T")}</span>
            <span class="badge ${t.priority === "Gấp" ? "badge-rented" : ""}">${esc(t.priority || "Thường")}</span>
          </div>
        </div>
      </label>
      <div class="task-actions">
        <button type="button" class="btn-icon-edit" data-edit-task-id="${esc(t.id)}">Sửa</button>
        <button type="button" class="btn-icon-del" data-del-task-id="${esc(t.id)}">Xóa</button>
      </div>
    </div>
  `).join("");
}

/* ---------------- SOCIAL MEDIA SCHEDULE ---------------- */
let socialViewMode = "list";
let socCalYear = new Date().getFullYear();
let socCalMonth = new Date().getMonth();
let socCalSelectedDate = new Date().toISOString().slice(0, 10);

function openSocialScriptModal(id) {
  const post = state.socialPosts.find((p) => p.id === id);
  if (!post) return;
  document.getElementById("socModalTitle").textContent = post.title;
  const platBadges = (post.platforms || []).map((pl) => `<span class="badge">${esc(pl)}</span>`).join(" ");
  document.getElementById("socModalBody").innerHTML = `
    <div style="display:flex;flex-direction:column;gap:10px;">
      <div class="social-dates-row">
        ${platBadges}
        <span class="badge">${esc(post.assignee || "Double 2T")}</span>
        <span class="badge ${socialStatusClass(post.status)}">${esc(post.status || "Lên ý tưởng")}</span>
      </div>
      <div class="muted" style="font-size:13px;">
        ${post.shootDate ? `<div>Quay / Chụp: <strong>${esc(formatDateVN(post.shootDate))} ${esc(post.shootTime || "")}</strong></div>` : ""}
        ${post.postDate ? `<div>Đăng bài: <strong>${esc(formatDateVN(post.postDate))} ${esc(post.postTime || "")}</strong></div>` : ""}
      </div>
      <div>
        <div style="font-weight:700;margin-bottom:6px;font-size:13px;">Cách thức quay &amp; Kịch bản chi tiết:</div>
        <div class="social-script-box">${esc(post.script || "Chưa có ghi chú kịch bản.")}</div>
      </div>
    </div>
  `;
  document.getElementById("socialScriptModal").classList.remove("hidden");
}

function renderSocial() {
  const listEl = document.getElementById("socialListView");
  const calEl = document.getElementById("socialCalendarView");
  if (!listEl || !calEl) return;

  const platFilter = document.getElementById("socFilterPlatform")?.value || "ALL";
  const statusFilter = document.getElementById("socFilterStatus")?.value || "ALL";

  const filtered = state.socialPosts.filter((p) => {
    const matchPlat = platFilter === "ALL" || (p.platforms || []).includes(platFilter);
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchPlat && matchStatus;
  });

  listEl.classList.toggle("hidden", socialViewMode !== "list");
  calEl.classList.toggle("hidden", socialViewMode !== "calendar");

  if (socialViewMode === "list") {
    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="muted">Chưa có lịch nội dung Social Media nào phù hợp bộ lọc.</p>`;
    } else {
      listEl.innerHTML = filtered.map((p) => {
        const st = p.status || "Lên ý tưởng";
        const platBadges = (p.platforms || []).map((pl) => `<span class="badge">${esc(pl)}</span>`).join(" ");
        return `
          <div class="social-card">
            <div class="social-card-head">
              <div>
                <div class="social-card-title">${esc(p.title)}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">${platBadges} <span class="badge">${esc(p.assignee || "Double 2T")}</span></div>
              </div>
              <select class="status-select ${socialStatusClass(st)}" data-social-status-id="${esc(p.id)}">
                ${SOCIAL_STATUSES.map((opt) => `<option value="${opt}" ${st === opt ? "selected" : ""}>${opt}</option>`).join("")}
              </select>
            </div>
            <div class="social-dates-row">
              ${p.shootDate ? `<span class="badge" style="background:#E0F2FE;color:#0369A1;">Quay/Chụp: ${esc(formatDateVN(p.shootDate))} ${esc(p.shootTime || "")}</span>` : ""}
              ${p.postDate ? `<span class="badge" style="background:#F3E8FF;color:#7E22CE;">Đăng bài: ${esc(formatDateVN(p.postDate))} ${esc(p.postTime || "")}</span>` : ""}
            </div>
            ${p.script ? `<div class="social-script-box">${esc(p.script)}</div>` : ""}
            <div class="social-card-footer">
              <span class="muted" style="font-size:12px;">Phụ trách: <strong>${esc(p.assignee || "Double 2T")}</strong></span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-icon-edit" data-edit-social="${esc(p.id)}">Sửa</button>
                <button type="button" class="btn-icon-del" data-del-social="${esc(p.id)}">Xóa</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }
  } else {
    renderSocialCalendar(filtered);
  }
}

function renderSocialCalendar(filtered) {
  const titleEl = document.getElementById("socCalMonthTitle");
  const grid = document.getElementById("socCalDaysGrid");
  const detailEl = document.getElementById("socCalDayDetail");
  if (!titleEl || !grid || !detailEl) return;

  titleEl.textContent = `Tháng ${socCalMonth + 1}, ${socCalYear}`;
  const firstDay = new Date(socCalYear, socCalMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(socCalYear, socCalMonth + 1, 0).getDate();
  const prevMonthDays = new Date(socCalYear, socCalMonth, 0).getDate();
  const todayISO = new Date().toISOString().slice(0, 10);

  const cells = [];
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const m = socCalMonth === 0 ? 12 : socCalMonth;
    const y = socCalMonth === 0 ? socCalYear - 1 : socCalYear;
    cells.push({ day: d, iso: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, other: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, iso: `${socCalYear}-${String(socCalMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`, other: false });
  }
  const remainder = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= remainder; d++) {
    const m = socCalMonth === 11 ? 1 : socCalMonth + 2;
    const y = socCalMonth === 11 ? socCalYear + 1 : socCalYear;
    cells.push({ day: d, iso: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, other: true });
  }

  grid.innerHTML = cells.map((c) => {
    const shoots = filtered.filter((p) => p.shootDate === c.iso);
    const posts = filtered.filter((p) => p.postDate === c.iso);
    const dots = shoots.map(() => `<i class="dot dot-shoot" title="Quay / Chụp"></i>`).join("")
      + posts.map(() => `<i class="dot dot-post" title="Đăng bài"></i>`).join("");
    const cls = ["cal-day", c.other ? "other-month" : "", c.iso === todayISO ? "is-today" : "", c.iso === socCalSelectedDate ? "is-selected" : ""].filter(Boolean).join(" ");
    return `<button type="button" class="${cls}" data-soc-cal-date="${c.iso}">
      <span class="cal-day-num">${c.day}</span>
      <span class="cal-dots">${dots}</span>
    </button>`;
  }).join("");

  const dayItems = filtered.filter((p) => p.shootDate === socCalSelectedDate || p.postDate === socCalSelectedDate);
  if (dayItems.length === 0) {
    detailEl.innerHTML = `<p class="muted">Ngày ${esc(formatDateVN(socCalSelectedDate))} chưa có lịch Quay / Chụp hoặc Đăng bài.</p>`;
  } else {
    detailEl.innerHTML = `<h3>Nội dung ngày ${esc(formatDateVN(socCalSelectedDate))}</h3>` + dayItems.map((p) => {
      const st = p.status || "Lên ý tưởng";
      return `<div class="social-card">
        <div class="social-card-head">
          <div>
            <div class="social-card-title">${esc(p.title)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              ${p.shootDate === socCalSelectedDate ? `<span class="badge" style="background:#E0F2FE;color:#0369A1;">Quay/Chụp ${esc(p.shootTime || "")}</span>` : ""}
              ${p.postDate === socCalSelectedDate ? `<span class="badge" style="background:#F3E8FF;color:#7E22CE;">Đăng bài ${esc(p.postTime || "")}</span>` : ""}
              ${(p.platforms || []).map((pl) => `<span class="badge">${esc(pl)}</span>`).join("")}
            </div>
          </div>
          <select class="status-select ${socialStatusClass(st)}" data-social-status-id="${esc(p.id)}">
            ${SOCIAL_STATUSES.map((opt) => `<option value="${opt}" ${st === opt ? "selected" : ""}>${opt}</option>`).join("")}
          </select>
        </div>
        ${p.script ? `<div class="social-script-box">${esc(p.script)}</div>` : ""}
      </div>`;
    }).join("");
  }
}

function renderDressPicker() {
  const chipsEl = document.getElementById("calDressChips");
  const dropdownEl = document.getElementById("calDressDropdown");
  const searchEl = document.getElementById("calDressSearch");
  const alertEl = document.getElementById("calConflictAlert");
  if (!chipsEl || !dropdownEl) return;

  const targetDate = document.getElementById("calDate").value || calSelectedDate;
  const bookingType = document.getElementById("calType").value || "Thuê/Trả đồ";
  const query = (searchEl?.value || "").trim().toLowerCase();

  chipsEl.innerHTML = selectedCalDresses.map((code) =>
    `<span class="dress-chip">${esc(code)} <button type="button" data-remove-dress="${esc(code)}" title="Bỏ chọn">✕</button></span>`
  ).join("");

  const filtered = state.wardrobe.filter((w) => {
    if (!query) return true;
    return w.code.toLowerCase().includes(query) || w.name.toLowerCase().includes(query) || w.category.toLowerCase().includes(query);
  });

  dropdownEl.innerHTML = filtered.map((w) => {
    const conflict = checkDressConflict(w.code, targetDate, bookingType);
    const isSelected = selectedCalDresses.includes(w.code);
    const catSlug = w.category === "Áo dài" ? "cat-ao-dai" : w.category === "Váy thường" ? "cat-vay-thuong" : "cat-vay-cao-cap";
    let badgeHtml = `<span class="status-select status-ready">Sẵn sàng</span>`;
    let disabledAttr = "";
    if (conflict) {
      if (conflict.phase === "rented") {
        badgeHtml = `<span class="status-select status-rented">Đang cho thuê (${esc(conflict.rentShort)})</span>`;
      } else if (conflict.phase === "cleaning") {
        badgeHtml = `<span class="status-select status-cleaning">Đang giặt ủi (Dự kiến lên kệ ${esc(conflict.readyShort)})</span>`;
      } else {
        badgeHtml = `<span class="status-select status-cleaning">Sắp có lịch thuê (${esc(conflict.rentShort)})</span>`;
      }
      if (conflict.level === "error") {
        disabledAttr = "disabled";
      }
    }

    return `<button type="button" class="dress-option ${isSelected ? "is-selected" : ""}" data-pick-dress="${esc(w.code)}" ${disabledAttr}>
      <span class="dress-opt-left">
        <span class="dress-thumb ${catSlug}">${esc(w.code)}</span>
        <span>
          <div class="dress-opt-title">${esc(w.code)} – ${esc(w.name)}</div>
          <div class="dress-opt-sub">${esc(w.category)} • ${formatVND(w.price)}</div>
        </span>
      </span>
      ${badgeHtml}
    </button>`;
  }).join("") || `<div class="muted" style="padding:8px;">Không tìm thấy mẫu đồ phù hợp</div>`;

  // Live conflict banner for selected dresses
  const errors = [];
  const warns = [];
  selectedCalDresses.forEach((code) => {
    const c = checkDressConflict(code, targetDate, bookingType);
    if (c?.level === "error") errors.push(c.msg);
    else if (c?.level === "warn") warns.push(c.msg);
  });

  if (errors.length) {
    alertEl.className = "conflict-alert conflict-error";
    alertEl.textContent = errors.join(" • ");
    alertEl.classList.remove("hidden");
  } else if (warns.length) {
    alertEl.className = "conflict-alert conflict-warn";
    alertEl.textContent = warns.join(" • ");
    alertEl.classList.remove("hidden");
  } else {
    alertEl.classList.add("hidden");
  }
}

function downloadICS(appt) {
  const dt = appt.date.replace(/-/g, "");
  const start = (appt.startTime || "09:00").replace(":", "") + "00";
  const end = (appt.endTime || "10:00").replace(":", "") + "00";
  const summary = `[${appt.type}] ${appt.customer}${appt.dressCode ? ` (${appt.dressCode})` : ""}`;
  const desc = appt.note || "Lịch hẹn tại Studio Makeup & Cho thuê đồ";
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Studio Makeup Rental//VN",
    "BEGIN:VEVENT",
    `UID:${appt.id}@studio-makeup`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${dt}T${start}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${dt}T${end}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${desc}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `lich-hen-${dt}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------------- GOOGLE SHEETS SYNC ---------------- */
function getApiUrl() {
  return state.apiUrl || localStorage.getItem(API_URL_KEY) || "";
}

function updateSyncUI(syncing = false) {
  const btn = document.getElementById("btnOpenSync");
  const label = document.getElementById("syncLabel");
  const url = getApiUrl();
  btn.classList.toggle("connected", Boolean(url) && !syncing);
  btn.classList.toggle("syncing", syncing);
  if (syncing) label.textContent = "Đang đồng bộ...";
  else label.textContent = url ? "Đã nối Sheets" : "Offline";
}

function applyRemoteData(data) {
  if (data.settings) state.settings = data.settings;
  if (Array.isArray(data.wardrobe) && data.wardrobe.length) state.wardrobe = data.wardrobe;
  if (Array.isArray(data.incomes)) {
    state.incomes = data.incomes.map((i) => ({ ...i, date: normalizeDate(i.date) }));
  }
  if (Array.isArray(data.expenses)) {
    state.expenses = data.expenses.map((e) => ({ ...e, date: normalizeDate(e.date) }));
  }
  if (Array.isArray(data.appointments)) {
    state.appointments = data.appointments.map((a) => ({
      ...a,
      date: normalizeDate(a.date),
      startTime: normalizeTime(a.startTime),
      endTime: normalizeTime(a.endTime)
    }));
  }
  if (Array.isArray(data.accounts) && data.accounts.length) {
    state.accounts = data.accounts;
  }
  if (Array.isArray(data.dailyTasks)) {
    state.dailyTasks = data.dailyTasks.map((t) => ({
      ...t,
      date: normalizeDate(t.date),
      done: Boolean(t.done)
    }));
  }
  if (Array.isArray(data.socialPosts)) {
    state.socialPosts = data.socialPosts.map((p) => ({
      ...p,
      shootDate: normalizeDate(p.shootDate),
      postDate: normalizeDate(p.postDate),
      shootTime: p.shootTime ? normalizeTime(p.shootTime) : "",
      postTime: p.postTime ? normalizeTime(p.postTime) : ""
    }));
  }
  if (Array.isArray(data.makeupPrices) && data.makeupPrices.length) {
    state.makeupPrices = data.makeupPrices;
  }
  if (Array.isArray(data.students)) {
    state.students = data.students.map((s) => ({
      ...s,
      startDate: normalizeDate(s.startDate),
      sessions: Array.isArray(s.sessions) ? s.sessions : []
    }));
  }
}

async function syncFromSheets() {
  const url = getApiUrl();
  if (!url) return;
  if (url.includes("docs.google.com/spreadsheets")) {
    showToast("Lỗi: Bạn đang dán link Google Sheet! Cần dán link Web App (script.google.com/macros/s/.../exec)");
    return;
  }
  updateSyncUI(true);
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.ok) {
      applyRemoteData(data);
      saveState();
      renderAll();
      showToast("Đã đồng bộ dữ liệu từ Google Sheets");
    } else {
      showToast(`Sheets trả về lỗi: ${data?.error || "không xác định"}`);
    }
  } catch (err) {
    console.error("Sync error:", err);
    showToast("Không tải được từ Sheets — kiểm tra lại URL Web App & quyền 'Bất kỳ ai'");
  } finally {
    updateSyncUI(false);
  }
}

async function postToSheets(payload) {
  const url = getApiUrl();
  if (!url) return false;
  if (url.includes("docs.google.com/spreadsheets")) {
    showToast("Lỗi: Bạn đang dán link Google Sheet! Cần dán link Web App (script.google.com/macros/s/.../exec)");
    return false;
  }
  updateSyncUI(true);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data && data.ok) {
      applyRemoteData(data);
      saveState();
      renderAll();
      return true;
    }
    showToast(`Lỗi từ Google Sheets: ${data?.error || "không xác định"}`);
    return false;
  } catch (err) {
    console.error("Post sync error:", err);
    showToast("Lỗi đồng bộ lên Sheets (đã lưu tạm trên máy)");
    return false;
  } finally {
    updateSyncUI(false);
  }
}

/* ---------------- CHART TAB (REVENUE VS EXPENSE) ---------------- */
function formatCompactVND(num) {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, "")}tr`;
  if (num >= 1000) return `${Math.round(num / 1000)}k`;
  return String(num);
}

function renderChart() {
  const yearSelect = document.getElementById("chartYear");
  const yearsSet = new Set(["2026"]);
  state.incomes.forEach((i) => { if (i.date && i.date.length >= 4) yearsSet.add(i.date.slice(0, 4)); });
  state.expenses.forEach((e) => { if (e.date && e.date.length >= 4) yearsSet.add(e.date.slice(0, 4)); });
  const years = [...yearsSet].sort();

  const currentYear = yearSelect.value && yearsSet.has(yearSelect.value)
    ? yearSelect.value
    : (state.selectedMonth?.slice(0, 4) || "2026");

  yearSelect.innerHTML = years.map((y) => `<option value="${y}" ${y === currentYear ? "selected" : ""}>${y}</option>`).join("");

  const months = Array.from({ length: 12 }, (_, idx) => {
    const mm = String(idx + 1).padStart(2, "0");
    const ym = `${currentYear}-${mm}`;
    const rev = state.incomes
      .filter((i) => i.date.startsWith(ym))
      .reduce((s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)), 0);
    const exp = state.expenses
      .filter((e) => e.date.startsWith(ym))
      .reduce((s, e) => s + (Number(e.amount) || 0), 0);
    return { label: `T${idx + 1}`, ym, rev, exp, profit: rev - exp };
  });

  const maxVal = Math.max(1000000, ...months.map((m) => Math.max(m.rev, m.exp)));
  const W = 760;
  const H = 290;
  const padL = 56;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const groupW = plotW / 12;
  const barW = Math.min(18, (groupW - 12) / 2);

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const y = padT + plotH * (1 - t);
    const val = Math.round(maxVal * t);
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#EFF1F3" stroke-dasharray="4,4" />
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#737791">${formatCompactVND(val)}</text>`;
  }).join("");

  const bars = months.map((m, idx) => {
    const cx = padL + idx * groupW + groupW / 2;
    const revH = (m.rev / maxVal) * plotH;
    const expH = (m.exp / maxVal) * plotH;
    const revY = padT + plotH - revH;
    const expY = padT + plotH - expH;
    return `
      <rect x="${cx - barW - 2}" y="${revY}" width="${barW}" height="${Math.max(0, revH)}" rx="6" fill="#00E096">
        <title>${m.label}/${currentYear} - Doanh thu: ${formatVND(m.rev)}</title>
      </rect>
      <rect x="${cx + 2}" y="${expY}" width="${barW}" height="${Math.max(0, expH)}" rx="6" fill="#FA5A7D">
        <title>${m.label}/${currentYear} - Chi phí: ${formatVND(m.exp)}</title>
      </rect>
      <text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="600" fill="#737791">${m.label}</text>
    `;
  }).join("");

  document.getElementById("chartSvgWrap").innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ so sánh doanh thu và chi phí từng tháng">
      ${gridLines}
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#E2E8F0" />
      ${bars}
    </svg>
  `;

  const totalRev = months.reduce((s, m) => s + m.rev, 0);
  const totalExp = months.reduce((s, m) => s + m.exp, 0);
  const rowsHtml = months
    .map((m) => `<tr>
      <td>Tháng ${m.ym.slice(5)}/${currentYear}</td>
      <td class="num" style="color:var(--green)">${formatVND(m.rev)}</td>
      <td class="num" style="color:var(--red)">${formatVND(m.exp)}</td>
      <td class="num"><strong>${formatVND(m.profit)}</strong></td>
    </tr>`)
    .join("") +
    `<tr class="row-total">
      <td>TỔNG NĂM ${currentYear}</td>
      <td class="num">${formatVND(totalRev)}</td>
      <td class="num">${formatVND(totalExp)}</td>
      <td class="num">${formatVND(totalRev - totalExp)}</td>
    </tr>`;
  document.getElementById("chartTableBody").innerHTML = rowsHtml;
}

/* ---------------- ACCOUNTS TAB (QUẢN LÝ TÀI KHOẢN) ---------------- */
function computeAccountStats(acc) {
  const totalIn = state.incomes
    .filter((i) => inferAccountId(i) === acc.id)
    .reduce((s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)), 0);
  const totalOut = state.expenses
    .filter((e) => inferAccountId(e) === acc.id)
    .reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const initial = Number(acc.initialBalance) || 0;
  return {
    initial,
    totalIn,
    totalOut,
    balance: initial + totalIn - totalOut
  };
}

function renderAccounts() {
  const grid = document.getElementById("accountsCardGrid");
  const tbody = document.getElementById("accountsTableBody");

  grid.innerHTML = state.accounts.map((acc) => {
    const st = computeAccountStats(acc);
    return `<div class="kpi-card">
      <div class="acc-card-head">
        <div class="kpi-icon-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
        </div>
        <button type="button" class="acc-edit-btn" data-edit-acc="${esc(acc.id)}">Sửa</button>
      </div>
      <strong class="kpi-value">${formatVND(st.balance)}</strong>
      <span class="kpi-label">${esc(acc.name)}</span>
      <div class="kpi-breakdown">
        Tiền vào: <span style="color:var(--green)">+${formatVND(st.totalIn)}</span><br>
        Tiền ra: <span style="color:var(--red)">-${formatVND(st.totalOut)}</span>
      </div>
    </div>`;
  }).join("");

  let sumInit = 0, sumIn = 0, sumOut = 0, sumBal = 0;
  const rows = state.accounts.map((acc) => {
    const st = computeAccountStats(acc);
    sumInit += st.initial;
    sumIn += st.totalIn;
    sumOut += st.totalOut;
    sumBal += st.balance;
    const canDel = !["acc-cash", "acc-mb", "acc-momo"].includes(acc.id);
    return `<tr>
      <td><strong>${esc(acc.name)}</strong></td>
      <td class="num">${formatVND(st.initial)}</td>
      <td class="num" style="color:var(--green)">${formatVND(st.totalIn)}</td>
      <td class="num" style="color:var(--red)">${formatVND(st.totalOut)}</td>
      <td class="num"><strong>${formatVND(st.balance)}</strong></td>
      <td>${esc(acc.note || "")}</td>
      <td>
        <button type="button" class="acc-edit-btn" data-edit-acc="${esc(acc.id)}">Sửa</button>
        ${canDel ? `<button type="button" class="btn-icon-del" data-del-acc="${esc(acc.id)}" title="Xóa">✕</button>` : ""}
      </td>
    </tr>`;
  }).join("");

  tbody.innerHTML = rows + `<tr class="row-total">
    <td>TỔNG CỘNG</td>
    <td class="num">${formatVND(sumInit)}</td>
    <td class="num">${formatVND(sumIn)}</td>
    <td class="num">${formatVND(sumOut)}</td>
    <td class="num">${formatVND(sumBal)}</td>
    <td colspan="2"></td>
  </tr>`;
}

/* ---------------- REPORTS -> CASHFLOW (DÒNG TIỀN TÀI KHOẢN) ---------------- */
function getCashflowPeriodRange() {
  const type = document.getElementById("cfPeriodType").value;
  if (type === "month") {
    const ym = document.getElementById("cfMonth").value || state.selectedMonth || "2026-12";
    const [y, m] = ym.split("-").map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    return { start: `${ym}-01`, end: `${ym}-${String(lastDay).padStart(2, "0")}`, label: `Tháng ${String(m).padStart(2, "0")}/${y}` };
  }
  if (type === "quarter") {
    const qVal = document.getElementById("cfQuarter").value || "2026-Q4";
    const [y, qStr] = qVal.split("-Q");
    const q = Number(qStr);
    const startM = (q - 1) * 3 + 1;
    const endM = q * 3;
    const lastDay = new Date(Number(y), endM, 0).getDate();
    return {
      start: `${y}-${String(startM).padStart(2, "0")}-01`,
      end: `${y}-${String(endM).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`,
      label: `Quý ${q}/${y}`
    };
  }
  const start = document.getElementById("cfStartDate").value || "2026-12-01";
  const end = document.getElementById("cfEndDate").value || "2026-12-31";
  return { start, end, label: `${formatDateVN(start)} – ${formatDateVN(end)}` };
}

function renderReportsCashflow() {
  const range = getCashflowPeriodRange();
  const accFilter = document.getElementById("cfAccountFilter").value || "ALL";
  document.getElementById("cfPeriodLabel").textContent = range.label;

  const targetAccounts = accFilter === "ALL"
    ? state.accounts
    : state.accounts.filter((a) => a.id === accFilter);

  const accountRows = targetAccounts.map((acc) => {
    const preIn = state.incomes
      .filter((i) => inferAccountId(i) === acc.id && i.date < range.start)
      .reduce((s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)), 0);
    const preOut = state.expenses
      .filter((e) => inferAccountId(e) === acc.id && e.date < range.start)
      .reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const opening = (Number(acc.initialBalance) || 0) + preIn - preOut;

    const periodIn = state.incomes
      .filter((i) => inferAccountId(i) === acc.id && i.date >= range.start && i.date <= range.end)
      .reduce((s, i) => s + Math.max(0, (Number(i.listPrice) || 0) - (Number(i.discount) || 0)), 0);
    const periodOut = state.expenses
      .filter((e) => inferAccountId(e) === acc.id && e.date >= range.start && e.date <= range.end)
      .reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const closing = opening + periodIn - periodOut;

    return { name: acc.name, opening, periodIn, periodOut, closing };
  });

  const totOpen = accountRows.reduce((s, r) => s + r.opening, 0);
  const totIn = accountRows.reduce((s, r) => s + r.periodIn, 0);
  const totOut = accountRows.reduce((s, r) => s + r.periodOut, 0);
  const totClose = accountRows.reduce((s, r) => s + r.closing, 0);

  document.getElementById("cfTableBody").innerHTML =
    accountRows.map((r) => `<tr>
      <td><strong>${esc(r.name)}</strong></td>
      <td class="num">${formatVND(r.opening)}</td>
      <td class="num" style="color:var(--green)">${formatVND(r.periodIn)}</td>
      <td class="num" style="color:var(--red)">${formatVND(r.periodOut)}</td>
      <td class="num"><strong>${formatVND(r.closing)}</strong></td>
    </tr>`).join("") +
    `<tr class="row-total">
      <td>TỔNG CỘNG</td>
      <td class="num">${formatVND(totOpen)}</td>
      <td class="num">${formatVND(totIn)}</td>
      <td class="num">${formatVND(totOut)}</td>
      <td class="num">${formatVND(totClose)}</td>
    </tr>`;

  // Grouped Bar + Line Chart (Tiền vào - Tiền ra - Số dư cuối kỳ)
  const W = 720, H = 280, padL = 62, padR = 24, padT = 24, padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const n = Math.max(1, accountRows.length);
  const groupW = plotW / n;
  const barW = Math.min(28, (groupW - 24) / 2);

  const maxVal = Math.max(
    100000,
    ...accountRows.map((r) => Math.max(r.periodIn, r.periodOut, Math.abs(r.closing)))
  );

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const y = padT + plotH * (1 - t);
    const val = Math.round(maxVal * t);
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#EFF1F3" stroke-dasharray="4,4" />
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#737791">${formatCompactVND(val)}</text>`;
  }).join("");

  const linePts = [];
  const barsHtml = accountRows.map((r, idx) => {
    const cx = padL + idx * groupW + groupW / 2;
    const inH = (r.periodIn / maxVal) * plotH;
    const outH = (r.periodOut / maxVal) * plotH;
    const closeY = padT + plotH - (Math.max(0, r.closing) / maxVal) * plotH;
    linePts.push({ x: cx, y: closeY, val: r.closing, name: r.name });

    return `
      <rect x="${cx - barW - 3}" y="${padT + plotH - inH}" width="${barW}" height="${Math.max(0, inH)}" rx="6" fill="#00E096">
        <title>${r.name} - Tiền vào: ${formatVND(r.periodIn)}</title>
      </rect>
      <rect x="${cx + 3}" y="${padT + plotH - outH}" width="${barW}" height="${Math.max(0, outH)}" rx="6" fill="#FA5A7D">
        <title>${r.name} - Tiền ra: ${formatVND(r.periodOut)}</title>
      </rect>
      <text x="${cx}" y="${H - 14}" text-anchor="middle" font-size="12" font-weight="600" fill="#151D48">${esc(r.name)}</text>
    `;
  }).join("");

  const smoothLine = linePts.length > 1
    ? `<path fill="none" stroke="#5D5FEF" stroke-width="3" stroke-linecap="round" d="${buildSmoothPath(linePts)}" />`
    : "";
  const dots = linePts.map((p) =>
    `<circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#5D5FEF" stroke="#FFFFFF" stroke-width="2.5">
      <title>${p.name} - Số dư cuối kỳ: ${formatVND(p.val)}</title>
    </circle>`
  ).join("");

  document.getElementById("cfChartWrap").innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ dòng tiền tài khoản">
      ${gridLines}
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#E2E8F0" />
      ${barsHtml}
      ${smoothLine}
      ${dots}
    </svg>
  `;

  const detailHtml = accountRows.map((r) => `
    <div class="chart-summary-row">
      <strong>${esc(r.name)}:</strong>
      <span>Tiền vào: <b style="color:#00B87C">${formatVND(r.periodIn)}</b></span>
      <span>•</span>
      <span>Tiền ra: <b style="color:#FA5A7D">${formatVND(r.periodOut)}</b></span>
      <span>•</span>
      <span>Số dư cuối kỳ: <b style="color:#5D5FEF">${formatVND(r.closing)}</b></span>
    </div>
  `).join("");

  document.getElementById("cfChartSummary").innerHTML = `
    <div class="chart-summary-totals">
      <div class="chart-summary-pill">
        <i class="dot" style="background:#00E096"></i>
        <span>Tổng Tiền vào:</span>
        <strong>${formatVND(totIn)}</strong>
      </div>
      <div class="chart-summary-pill">
        <i class="dot" style="background:#FA5A7D"></i>
        <span>Tổng Tiền ra:</span>
        <strong>${formatVND(totOut)}</strong>
      </div>
      <div class="chart-summary-pill">
        <i class="dot" style="background:#5D5FEF"></i>
        <span>Tổng Số dư cuối kỳ:</span>
        <strong>${formatVND(totClose)}</strong>
      </div>
    </div>
    ${accountRows.length > 1 ? `<div class="chart-summary-details">${detailHtml}</div>` : ""}
  `;
}

/* ---------------- RENDER ALL & EVENTS ---------------- */
function renderAll() {
  autoSyncWardrobeForToday();
  applyRoleUI();
  updateSyncUI();
  populateAccountDropdowns();
  renderDashboard();
  renderOverview();
  renderCalendar();
  renderIncomes();
  renderIncServicePicker();
  renderExpenses();
  renderPriceList();
  populateStudentPackageOptions();
  renderStudents();
  renderWardrobe();
  populateAvailableDressOptions();
  renderAccounts();
  renderSocial();
  renderReportsCashflow();
  renderChart();
  renderForecast();
}

function initEvents() {
  const today = new Date().toISOString().slice(0, 10);
  document.getElementById("incDate").value = today;
  document.getElementById("expDate").value = today;
  if (document.getElementById("stuStartDate")) document.getElementById("stuStartDate").value = today;
  document.getElementById("overviewMonth").value = state.selectedMonth;
  document.getElementById("cfMonth").value = state.selectedMonth;
  document.getElementById("cfStartDate").value = `${state.selectedMonth}-01`;
  document.getElementById("cfEndDate").value = today;

  // Dashboard period filter & Today appointment status
  document.getElementById("dashPeriodFilter").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    dashPeriod = btn.dataset.period;
    document.querySelectorAll("#dashPeriodFilter .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.period === dashPeriod);
    });
    renderDashboard();
  });

  document.getElementById("dashTodayTableBody").addEventListener("change", (e) => {
    const apptId = e.target.dataset.apptStatusId;
    if (!apptId) return;
    const appt = state.appointments.find((a) => a.id === apptId);
    if (appt) {
      appt.status = e.target.value;
      syncWardrobeOnApptStatus(appt, appt.status);
      saveState();
      renderAll();
      postToSheets({
        action: "updateAppointmentStatus",
        id: appt.id,
        status: appt.status,
        laundryStartDate: appt.laundryStartDate || "",
        laundryDoneCodes: appt.laundryDoneCodes || []
      });
      showToast(`Đã cập nhật trạng thái: ${appt.status}`);
    }
  });

  // Accounts Modal & CRUD
  const openAccountModal = (acc = null) => {
    document.getElementById("accountModalTitle").textContent = acc ? "Chỉnh sửa tài khoản" : "Thêm tài khoản mới";
    document.getElementById("accEditId").value = acc ? acc.id : "";
    document.getElementById("accName").value = acc ? acc.name : "";
    document.getElementById("accInitialBalance").value = formatMoneyInput(acc ? acc.initialBalance : 0);
    document.getElementById("accNote").value = acc ? (acc.note || "") : "";
    document.getElementById("accountModal").classList.remove("hidden");
  };

  document.getElementById("btnOpenAddAccount").addEventListener("click", () => openAccountModal(null));
  document.getElementById("btnCloseAccountModal").addEventListener("click", () => {
    document.getElementById("accountModal").classList.add("hidden");
  });

  document.getElementById("accountForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("accEditId").value;
    const name = document.getElementById("accName").value.trim();
    const initialBalance = parseMoneyInput(document.getElementById("accInitialBalance").value);
    const note = document.getElementById("accNote").value.trim();
    if (!name) return;

    let savedAcc = null;
    if (editId) {
      const acc = state.accounts.find((a) => a.id === editId);
      if (acc) {
        acc.name = name;
        acc.initialBalance = initialBalance;
        acc.note = note;
        savedAcc = acc;
      }
      showToast("Đã cập nhật tài khoản");
    } else {
      savedAcc = { id: `acc-${Date.now()}`, name, initialBalance, note };
      state.accounts.push(savedAcc);
      showToast(`Đã thêm tài khoản ${name}`);
    }
    saveState();
    document.getElementById("accountModal").classList.add("hidden");
    renderAll();
    if (savedAcc) postToSheets({ action: "saveAccount", item: savedAcc });
  });

  const handleAccountClick = (e) => {
    const editId = e.target.dataset.editAcc;
    if (editId) {
      const acc = state.accounts.find((a) => a.id === editId);
      if (acc) openAccountModal(acc);
      return;
    }
    const delId = e.target.dataset.delAcc;
    if (delId) {
      state.accounts = state.accounts.filter((a) => a.id !== delId);
      saveState();
      renderAll();
      postToSheets({ action: "deleteAccount", id: delId });
      showToast("Đã xóa tài khoản");
    }
  };
  document.getElementById("accountsCardGrid").addEventListener("click", handleAccountClick);
  document.getElementById("accountsTableBody").addEventListener("click", handleAccountClick);

  // Reports -> Cashflow filters
  const updateCashflowFilterUI = () => {
    const t = document.getElementById("cfPeriodType").value;
    document.getElementById("cfMonthWrap").classList.toggle("hidden", t !== "month");
    document.getElementById("cfQuarterWrap").classList.toggle("hidden", t !== "quarter");
    document.getElementById("cfStartWrap").classList.toggle("hidden", t !== "custom");
    document.getElementById("cfEndWrap").classList.toggle("hidden", t !== "custom");
    renderReportsCashflow();
  };
  document.getElementById("cfPeriodType").addEventListener("change", updateCashflowFilterUI);
  ["cfMonth", "cfQuarter", "cfStartDate", "cfEndDate", "cfAccountFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderReportsCashflow);
  });

  document.querySelectorAll(".role-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.role = btn.dataset.role;
      saveState();
      applyRoleUI();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("overviewMonth").addEventListener("change", (e) => {
    state.selectedMonth = e.target.value;
    saveState();
    renderOverview();
  });

  document.getElementById("chartYear").addEventListener("change", renderChart);

  ["cfgShareYou", "cfgCapitalRecovery", "cfgWardrobeFundPct"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      state.settings.shareYou = Math.min(100, Math.max(0, Number(document.getElementById("cfgShareYou").value) || 0));
      state.settings.capitalRecovery = parseMoneyInput(document.getElementById("cfgCapitalRecovery").value);
      state.settings.wardrobeFundPct = Math.min(100, Math.max(0, Number(document.getElementById("cfgWardrobeFundPct").value) || 0));
      saveState();
      renderOverview();
    });
    document.getElementById(id).addEventListener("change", () => {
      postToSheets({ action: "updateSettings", settings: state.settings });
    });
  });

  // Calendar events (Apple Calendar style)
  document.getElementById("btnCalPrev").addEventListener("click", () => {
    if (calViewMonth === 0) { calViewMonth = 11; calViewYear--; }
    else calViewMonth--;
    renderCalendar();
  });
  document.getElementById("btnCalNext").addEventListener("click", () => {
    if (calViewMonth === 11) { calViewMonth = 0; calViewYear++; }
    else calViewMonth++;
    renderCalendar();
  });
  document.getElementById("btnCalToday").addEventListener("click", () => {
    const now = new Date();
    calViewYear = now.getFullYear();
    calViewMonth = now.getMonth();
    calSelectedDate = now.toISOString().slice(0, 10);
    renderCalendar();
  });
  document.getElementById("calDaysGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cal-date]");
    if (!btn) return;
    calSelectedDate = btn.dataset.calDate;
    renderCalendar();
  });
  // 24h Time Picker Dropdowns
  const setupTimePicker = (inputId, listId) => {
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);
    if (!input || !list) return;

    const renderList = (filter = "") => {
      const q = filter.trim();
      const matched = TIME_SLOTS_24H.filter((t) => !q || t.includes(q));
      list.innerHTML = (matched.length ? matched : TIME_SLOTS_24H)
        .map((t) => `<button type="button" class="time-opt ${input.value === t ? "active" : ""}" data-time-val="${t}">${t}</button>`)
        .join("");
    };

    input.addEventListener("focus", () => {
      renderList("");
      list.classList.remove("hidden");
    });
    input.addEventListener("input", () => {
      renderList(input.value);
      list.classList.remove("hidden");
    });
    list.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-time-val]");
      if (!btn) return;
      input.value = btn.dataset.timeVal;
      list.classList.add("hidden");
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(`#${inputId}`) && !e.target.closest(`#${listId}`)) {
        list.classList.add("hidden");
      }
    });
  };
  setupTimePicker("calStart", "calStartList");
  setupTimePicker("calEnd", "calEndList");
  setupTimePicker("socShootTime", "socShootTimeList");
  setupTimePicker("socPostTime", "socPostTimeList");

  const setupDatePicker = (inputId) => {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.addEventListener("click", () => {
      try {
        el.showPicker?.();
      } catch {}
    });
  };
  setupDatePicker("calDate");
  setupDatePicker("socShootDate");
  setupDatePicker("socPostDate");

  // Smart Multi-Select Dress Picker
  const dressSearch = document.getElementById("calDressSearch");
  const dressDropdown = document.getElementById("calDressDropdown");
  const dressPicker = document.getElementById("calDressPicker");

  dressSearch.addEventListener("focus", () => {
    renderDressPicker();
    dressDropdown.classList.remove("hidden");
  });
  dressSearch.addEventListener("input", () => {
    renderDressPicker();
    dressDropdown.classList.remove("hidden");
  });
  dressPicker.addEventListener("click", (e) => {
    const rmBtn = e.target.closest("[data-remove-dress]");
    if (rmBtn) {
      const code = rmBtn.dataset.removeDress;
      selectedCalDresses = selectedCalDresses.filter((c) => c !== code);
      renderDressPicker();
      return;
    }
    const optBtn = e.target.closest("[data-pick-dress]");
    if (optBtn && !optBtn.disabled) {
      const code = optBtn.dataset.pickDress;
      if (selectedCalDresses.includes(code)) {
        selectedCalDresses = selectedCalDresses.filter((c) => c !== code);
      } else {
        selectedCalDresses.push(code);
      }
      dressSearch.value = "";
      renderDressPicker();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#calDressPicker")) {
      dressDropdown.classList.add("hidden");
    }
  });
  document.getElementById("calDate").addEventListener("change", () => {
    renderDressPicker();
  });
  document.getElementById("calType").addEventListener("change", () => {
    renderDressPicker();
  });

  document.getElementById("calendarForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const targetDate = document.getElementById("calDate").value;
    const bookingType = document.getElementById("calType").value;
    for (const code of selectedCalDresses) {
      const conflict = checkDressConflict(code, targetDate, bookingType);
      if (conflict && conflict.level === "error") {
        showToast(conflict.msg);
        return;
      }
    }

    const appt = {
      id: `a-${Date.now()}`,
      date: targetDate,
      startTime: document.getElementById("calStart").value.trim() || "09:00",
      endTime: document.getElementById("calEnd").value.trim() || "10:30",
      customer: document.getElementById("calCustomer").value.trim(),
      type: document.getElementById("calType").value,
      dressCode: selectedCalDresses.join(", "),
      dressCodes: [...selectedCalDresses],
      staff: document.getElementById("calStaff").value,
      status: document.getElementById("calStatus").value,
      note: document.getElementById("calNote").value.trim()
    };
    state.appointments.push(appt);
    syncWardrobeOnApptStatus(appt, appt.status);
    calSelectedDate = appt.date;
    selectedCalDresses = [];
    saveState();
    e.target.reset();
    document.getElementById("calDate").value = calSelectedDate;
    document.getElementById("calStart").value = "09:00";
    document.getElementById("calEnd").value = "10:30";
    renderAll();
    postToSheets({ action: "addAppointment", item: appt });
    showToast("Đã lưu lịch hẹn");
  });

  document.getElementById("calDayEvents").addEventListener("change", (e) => {
    const apptId = e.target.dataset.calApptStatus;
    if (!apptId) return;
    const appt = state.appointments.find((a) => a.id === apptId);
    if (appt) {
      appt.status = e.target.value;
      syncWardrobeOnApptStatus(appt, appt.status);
      saveState();
      renderAll();
      postToSheets({
        action: "updateAppointmentStatus",
        id: appt.id,
        status: appt.status,
        laundryStartDate: appt.laundryStartDate || "",
        laundryDoneCodes: appt.laundryDoneCodes || []
      });
      showToast(`Đã cập nhật lịch hẹn: ${appt.status}`);
    }
  });

  document.getElementById("calDayEvents").addEventListener("click", (e) => {
    const icsId = e.target.dataset.icsId;
    if (icsId) {
      const appt = state.appointments.find((a) => a.id === icsId);
      if (appt) downloadICS(appt);
      return;
    }
    const delId = e.target.dataset.delAppt;
    if (delId) {
      state.appointments = state.appointments.filter((a) => a.id !== delId);
      saveState();
      renderAll();
      postToSheets({ action: "deleteAppointment", id: delId });
      showToast("Đã xóa lịch hẹn");
    }
  });

  // Sync Modal events
  const openSyncModal = () => {
    const url = getApiUrl();
    document.getElementById("syncApiUrlInput").value = url;
    const shareWrap = document.getElementById("shareLinkWrap");
    if (url) {
      const base = `${window.location.origin}${window.location.pathname}`;
      document.getElementById("shareLinkOutput").value = `${base}?api=${encodeURIComponent(url)}`;
      shareWrap.classList.remove("hidden");
    } else {
      shareWrap.classList.add("hidden");
    }
    document.getElementById("syncModal").classList.remove("hidden");
  };
  document.getElementById("btnOpenSync").addEventListener("click", openSyncModal);
  document.getElementById("btnCloseSync").addEventListener("click", () => {
    document.getElementById("syncModal").classList.add("hidden");
  });
  document.getElementById("btnSaveSync").addEventListener("click", () => {
    const url = document.getElementById("syncApiUrlInput").value.trim();
    state.apiUrl = url;
    localStorage.setItem(API_URL_KEY, url);
    saveState();
    document.getElementById("syncModal").classList.add("hidden");
    updateSyncUI();
    if (url) syncFromSheets();
    else showToast("Đã chuyển sang chế độ Offline");
  });
  document.getElementById("btnSyncRefresh").addEventListener("click", () => {
    document.getElementById("syncModal").classList.add("hidden");
    syncFromSheets();
  });
  document.getElementById("btnPushAllToSheets")?.addEventListener("click", async () => {
    const url = document.getElementById("syncApiUrlInput").value.trim() || getApiUrl();
    if (!url) {
      showToast("Vui lòng dán URL Apps Script Web App trước khi đẩy dữ liệu");
      return;
    }
    state.apiUrl = url;
    localStorage.setItem(API_URL_KEY, url);
    saveState();
    document.getElementById("syncModal").classList.add("hidden");
    const ok = await postToSheets({
      action: "syncAllFromClient",
      settings: state.settings,
      accounts: state.accounts,
      wardrobe: state.wardrobe,
      incomes: state.incomes,
      expenses: state.expenses,
      dailyTasks: state.dailyTasks,
      socialPosts: state.socialPosts,
      makeupPrices: state.makeupPrices,
      students: state.students,
      appointments: state.appointments
    });
    if (ok) {
      showToast("Đã đẩy toàn bộ dữ liệu từ máy lên Google Sheets");
    }
  });

  // Income form interactions
  document.getElementById("incType").addEventListener("change", updateIncomeFormUI);
  ["incMakeupPrice", "incDressPrice", "incAccFee", "incDiscount"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateIncomeLiveTotal);
  });

  document.getElementById("incDressCode").addEventListener("change", (e) => {
    const item = state.wardrobe.find((w) => w.code === e.target.value);
    if (item) {
      document.getElementById("incDressPrice").value = formatMoneyInput(item.price);
      document.getElementById("incDeposit").value = formatMoneyInput(suggestedDeposit(item.category));
      document.getElementById("incDepositStatus").value = "Đang giữ cọc";
    } else {
      document.getElementById("incDressPrice").value = "";
      document.getElementById("incDeposit").value = "0";
    }
    updateIncomeLiveTotal();
  });

  document.getElementById("incomeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const date = document.getElementById("incDate").value;
    const customer = document.getElementById("incCustomer").value.trim();
    const type = document.getElementById("incType").value;
    const makeupPrice = parseMoneyInput(document.getElementById("incMakeupPrice").value);
    const dressCode = document.getElementById("incDressCode").value;
    const dressPrice = parseMoneyInput(document.getElementById("incDressPrice").value);
    const accQty = Math.max(0, Number(document.getElementById("incAccQty")?.value) || 0);
    const accFee = parseMoneyInput(document.getElementById("incAccFee")?.value);
    const accNote = (document.getElementById("incAccNote")?.value || "").trim();
    const discount = parseMoneyInput(document.getElementById("incDiscount").value);
    const deposit = parseMoneyInput(document.getElementById("incDeposit").value);
    const depositStatus = document.getElementById("incDepositStatus").value;
    const accountId = document.getElementById("incAccount").value;
    const note = document.getElementById("incNote").value.trim();

    if ((type === "Thuê đồ" || type === "Combo") && !dressCode) {
      showToast("Vui lòng chọn mã đồ đang Sẵn sàng!");
      return;
    }

    const dressItem = dressCode ? state.wardrobe.find((w) => w.code === dressCode) : null;
    if (dressItem && dressItem.status !== "Sẵn sàng") {
      showToast(`Mã ${dressCode} đang bị khóa (${dressItem.status})!`);
      return;
    }

    const accSummary = (accQty > 0 || accNote)
      ? `PK (${accQty}): ${accNote || "Đi kèm"}`
      : "";
    const dressRowNote = [note, accSummary].filter(Boolean).join(" • ");

    const nowId = Date.now();
    if (type === "Combo") {
      state.incomes.push(
        {
          id: `i-${nowId}-1`,
          date,
          customer,
          dressCode: "",
          category: "Makeup",
          listPrice: makeupPrice,
          discount: 0,
          deposit: 0,
          depositStatus: "Không có",
          accountId,
          note: note ? `${note} (Combo - Makeup)` : "Combo - Makeup"
        },
        {
          id: `i-${nowId}-2`,
          date,
          customer,
          dressCode,
          category: "Thuê đồ",
          listPrice: dressPrice + accFee,
          accessoryQty: accQty,
          accessoryFee: accFee,
          accessoryNote: accNote,
          discount,
          deposit,
          depositStatus,
          accountId,
          note: dressRowNote ? `${dressRowNote} (Combo - Thuê đồ)` : "Combo - Thuê đồ"
        }
      );
    } else {
      state.incomes.push({
        id: `i-${nowId}`,
        date,
        customer,
        dressCode: type === "Thuê đồ" ? dressCode : "",
        category: type,
        listPrice: type === "Thuê đồ" ? (dressPrice + accFee) : makeupPrice,
        accessoryQty: type === "Thuê đồ" ? accQty : 0,
        accessoryFee: type === "Thuê đồ" ? accFee : 0,
        accessoryNote: type === "Thuê đồ" ? accNote : "",
        discount,
        deposit: type === "Thuê đồ" ? deposit : 0,
        depositStatus: type === "Thuê đồ" ? depositStatus : "Không có",
        accountId,
        note: type === "Thuê đồ" ? dressRowNote : note
      });
    }

    if (dressItem) {
      dressItem.status = "Đang cho thuê";
    }

    const newEntries = state.incomes.slice(type === "Combo" ? -2 : -1);
    selectedIncServices = [];
    saveState();
    e.target.reset();
    document.getElementById("incDate").value = date;
    document.getElementById("incMakeupPrice").value = formatMoneyInput(400000);
    if (document.getElementById("incAccQty")) document.getElementById("incAccQty").value = 0;
    if (document.getElementById("incAccFee")) document.getElementById("incAccFee").value = "0";
    if (document.getElementById("incAccNote")) document.getElementById("incAccNote").value = "";
    document.getElementById("incDiscount").value = "0";
    document.getElementById("incDeposit").value = "0";
    updateIncomeFormUI();
    renderAll();
    postToSheets({ action: "addIncome", items: newEntries });
    showToast(dressItem ? `Đã lưu & tự khóa mã ${dressItem.code} (Đang cho thuê)` : "Đã lưu giao dịch Thu");
  });

  // Income table deposit status & delete
  document.getElementById("incomeTableBody").addEventListener("change", (e) => {
    const id = e.target.dataset.depositId;
    if (!id) return;
    const row = state.incomes.find((i) => i.id === id);
    if (row) {
      row.depositStatus = e.target.value;
      saveState();
      renderOverview();
      postToSheets({ action: "updateDepositStatus", rowIndex: row.rowIndex, depositStatus: row.depositStatus });
      showToast("Đã cập nhật trạng thái cọc");
    }
  });

  document.getElementById("incomeTableBody").addEventListener("click", (e) => {
    const id = e.target.dataset.delIncome;
    if (!id) return;
    const row = state.incomes.find((i) => i.id === id);
    state.incomes = state.incomes.filter((i) => i.id !== id);
    saveState();
    renderAll();
    if (row && row.rowIndex) postToSheets({ action: "deleteIncome", rowIndex: row.rowIndex });
    showToast("Đã xóa dòng Thu");
  });

  // Expense form
  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const date = document.getElementById("expDate").value;
    const newExp = {
      id: `e-${Date.now()}`,
      date,
      desc: document.getElementById("expDesc").value.trim(),
      category: document.getElementById("expCategory").value,
      payer: document.getElementById("expPayer").value,
      accountId: document.getElementById("expAccount").value,
      amount: parseMoneyInput(document.getElementById("expAmount").value),
      note: document.getElementById("expNote").value.trim()
    };
    state.expenses.push(newExp);
    saveState();
    e.target.reset();
    document.getElementById("expDate").value = date;
    renderAll();
    postToSheets({ action: "addExpense", item: newExp });
    showToast("Đã lưu khoản Chi");
  });

  document.getElementById("expenseTableBody").addEventListener("click", (e) => {
    const id = e.target.dataset.delExpense;
    if (!id) return;
    const row = state.expenses.find((ex) => ex.id === id);
    state.expenses = state.expenses.filter((ex) => ex.id !== id);
    saveState();
    renderAll();
    if (row && row.rowIndex) postToSheets({ action: "deleteExpense", rowIndex: row.rowIndex });
    showToast("Đã xóa khoản Chi");
  });

  // Wardrobe form & status changes
  document.getElementById("wardrobeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("wdCode").value.trim().toUpperCase();
    if (state.wardrobe.some((w) => w.code === code)) {
      showToast(`Mã ${code} đã tồn tại!`);
      return;
    }
    const newItem = {
      code,
      name: document.getElementById("wdName").value.trim(),
      category: document.getElementById("wdCategory").value,
      cost: parseMoneyInput(document.getElementById("wdCost").value),
      price: parseMoneyInput(document.getElementById("wdPrice").value),
      status: "Sẵn sàng"
    };
    state.wardrobe.push(newItem);
    saveState();
    e.target.reset();
    renderAll();
    postToSheets({ action: "addWardrobe", item: newItem });
    showToast(`Đã thêm ${code} vào tủ đồ`);
  });

  document.getElementById("wardrobeTableBody").addEventListener("change", (e) => {
    const code = e.target.dataset.wardrobeStatus;
    if (!code) return;
    const item = state.wardrobe.find((w) => w.code === code);
    if (item) {
      item.status = e.target.value;
      saveState();
      renderAll();
      postToSheets({ action: "updateWardrobeStatus", code: item.code, status: item.status });
      showToast(
        item.status === "Sẵn sàng"
          ? `${code} đã mở khóa (Sẵn sàng cho thuê)`
          : `${code} đã chuyển sang ${item.status}`
      );
    }
  });

  document.getElementById("wardrobeTableBody").addEventListener("click", (e) => {
    const quickCode = e.target.dataset.quickReady;
    if (quickCode) {
      markDressReadyFromLaundry(quickCode);
      return;
    }
    const schedCode = e.target.dataset.viewSched;
    if (schedCode) {
      const todayISO = new Date().toISOString().slice(0, 10);
      const item = state.wardrobe.find((w) => w.code === schedCode);
      const upcoming = state.appointments
        .filter((a) => a.date >= todayISO && !isApptCompleted(a) && getApptDressCodes(a).includes(schedCode))
        .sort((a, b) => a.date.localeCompare(b.date));
      document.getElementById("wsModalTitle").textContent = `Lịch đặt trước: ${schedCode}${item ? ` – ${item.name}` : ""}`;
      document.getElementById("wsModalBody").innerHTML = upcoming.length
        ? `<div class="cal-events-list">${upcoming.map((a) => `
            <div class="cal-event-card">
              <div class="cal-event-top">
                <span class="cal-event-time">${esc(formatDateVN(a.date))} • ${esc(a.startTime)}–${esc(a.endTime)}</span>
                <span class="badge">${esc(a.status || "Chờ xác nhận")}</span>
              </div>
              <div><strong>${esc(a.customer)}</strong> (${esc(a.type)})</div>
              ${a.note ? `<div class="muted">${esc(a.note)}</div>` : ""}
            </div>`).join("")}</div>`
        : `<p class="muted">Hiện chưa có lịch đặt trước nào sắp tới cho mẫu ${esc(schedCode)}.</p>`;
      document.getElementById("wardrobeScheduleModal").classList.remove("hidden");
    }
  });

  document.getElementById("btnCloseWsModal").addEventListener("click", () => {
    document.getElementById("wardrobeScheduleModal").classList.add("hidden");
  });

  document.getElementById("wardrobeFilter").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    wardrobeFilter = btn.dataset.filter;
    document.querySelectorAll("#wardrobeFilter .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === wardrobeFilter);
    });
    renderWardrobe();
  });

  // Today's Operations (Dashboard sync for Tasks & Social Media)
  document.getElementById("dashTodayTasksList")?.addEventListener("change", (e) => {
    const taskId = e.target.dataset.dashToggleTask;
    if (!taskId) return;
    const task = state.dailyTasks.find((t) => t.id === taskId);
    if (task) {
      task.done = Boolean(e.target.checked);
      saveState();
      renderDashboard();
      renderCalendar();
      postToSheets({ action: "saveDailyTask", item: task });
      showToast(task.done ? "Đã hoàn thành công việc" : "Đã mở lại công việc");
    }
  });

  document.getElementById("dashTodaySocialList")?.addEventListener("change", (e) => {
    const socId = e.target.dataset.dashSocialStatus;
    if (!socId) return;
    const post = state.socialPosts.find((p) => p.id === socId);
    if (post) {
      post.status = e.target.value;
      saveState();
      renderDashboard();
      renderSocial();
      postToSheets({ action: "saveSocialPost", item: post });
      showToast(`Đã cập nhật trạng thái Social: ${post.status}`);
    }
  });

  document.getElementById("dashTodaySocialList")?.addEventListener("click", (e) => {
    const socId = e.target.dataset.viewSocialScript;
    if (socId) openSocialScriptModal(socId);
  });

  document.getElementById("btnCloseSocModal")?.addEventListener("click", () => {
    document.getElementById("socialScriptModal").classList.add("hidden");
  });

  // Daily Tasks in Calendar
  document.getElementById("dailyTaskForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("taskTitle").value.trim();
    if (!title) return;
    const editId = document.getElementById("taskEditId").value;
    const assignee = document.getElementById("taskAssignee").value;
    const priority = document.getElementById("taskPriority").value;

    let savedTask = null;
    if (editId) {
      const task = state.dailyTasks.find((t) => t.id === editId);
      if (task) {
        task.title = title;
        task.assignee = assignee;
        task.priority = priority;
        savedTask = task;
      }
      document.getElementById("taskEditId").value = "";
      document.getElementById("btnAddDailyTask").textContent = "+ Thêm việc";
      showToast("Đã cập nhật công việc");
    } else {
      savedTask = {
        id: `t-${Date.now()}`,
        date: calSelectedDate,
        title,
        assignee,
        priority,
        done: false
      };
      state.dailyTasks.push(savedTask);
      showToast("Đã thêm ghi chú công việc");
    }
    document.getElementById("taskTitle").value = "";
    saveState();
    renderCalendar();
    renderDashboard();
    if (savedTask) postToSheets({ action: "saveDailyTask", item: savedTask });
  });

  document.getElementById("calDailyTasksList")?.addEventListener("change", (e) => {
    const taskId = e.target.dataset.toggleTaskId;
    if (!taskId) return;
    const task = state.dailyTasks.find((t) => t.id === taskId);
    if (task) {
      task.done = Boolean(e.target.checked);
      saveState();
      renderCalendar();
      renderDashboard();
      postToSheets({ action: "saveDailyTask", item: task });
      showToast(task.done ? "Đã hoàn thành công việc" : "Đã mở lại công việc");
    }
  });

  document.getElementById("calDailyTasksList")?.addEventListener("click", (e) => {
    const editId = e.target.dataset.editTaskId;
    if (editId) {
      const task = state.dailyTasks.find((t) => t.id === editId);
      if (task) {
        document.getElementById("taskEditId").value = task.id;
        document.getElementById("taskTitle").value = task.title;
        document.getElementById("taskAssignee").value = task.assignee || "Double 2T";
        document.getElementById("taskPriority").value = task.priority || "Thường";
        document.getElementById("btnAddDailyTask").textContent = "Lưu sửa";
        document.getElementById("taskTitle").focus();
      }
      return;
    }
    const delId = e.target.dataset.delTaskId;
    if (delId) {
      state.dailyTasks = state.dailyTasks.filter((t) => t.id !== delId);
      saveState();
      renderCalendar();
      renderDashboard();
      postToSheets({ action: "deleteDailyTask", id: delId });
      showToast("Đã xóa ghi chú công việc");
    }
  });

  // Social Media Schedule
  const resetSocialForm = () => {
    document.getElementById("socialForm").reset();
    document.getElementById("socEditId").value = "";
    document.getElementById("socialFormTitle").textContent = "Tạo lịch nội dung Social Media mới";
    document.getElementById("btnSaveSocial").textContent = "Lưu lịch Social Media";
    document.getElementById("btnCancelSocialEdit").classList.add("hidden");
    document.getElementById("socShootTime").value = "10:00";
    document.getElementById("socPostTime").value = "19:30";
  };

  document.getElementById("socialViewToggle")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-social-view]");
    if (!btn) return;
    socialViewMode = btn.dataset.socialView;
    document.querySelectorAll("#socialViewToggle .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.socialView === socialViewMode);
    });
    renderSocial();
  });

  document.getElementById("socFilterPlatform")?.addEventListener("change", renderSocial);
  document.getElementById("socFilterStatus")?.addEventListener("change", renderSocial);
  document.getElementById("btnCancelSocialEdit")?.addEventListener("click", resetSocialForm);

  document.getElementById("socialForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("socTitle").value.trim();
    if (!title) return;
    const platforms = Array.from(document.querySelectorAll('input[name="socPlatform"]:checked')).map((el) => el.value);
    if (!platforms.length) {
      showToast("Vui lòng chọn ít nhất 1 nền tảng");
      return;
    }
    const shootDate = document.getElementById("socShootDate").value;
    const shootTime = document.getElementById("socShootTime").value;
    const postDate = document.getElementById("socPostDate").value;
    const postTime = document.getElementById("socPostTime").value;
    const assignee = document.getElementById("socAssignee").value;
    const status = document.getElementById("socStatus").value;
    const script = document.getElementById("socScript").value.trim();
    const editId = document.getElementById("socEditId").value;

    let savedPost = null;
    if (editId) {
      const post = state.socialPosts.find((p) => p.id === editId);
      if (post) {
        Object.assign(post, { title, platforms, shootDate, shootTime, postDate, postTime, assignee, status, script });
        savedPost = post;
      }
      showToast("Đã cập nhật lịch Social Media");
    } else {
      savedPost = {
        id: `soc-${Date.now()}`,
        title,
        platforms,
        shootDate,
        shootTime,
        postDate,
        postTime,
        assignee,
        status,
        script
      };
      state.socialPosts.unshift(savedPost);
      showToast("Đã thêm lịch Social Media mới");
    }
    saveState();
    resetSocialForm();
    renderSocial();
    renderDashboard();
    if (savedPost) postToSheets({ action: "saveSocialPost", item: savedPost });
  });

  const handleSocialChange = (e) => {
    const socId = e.target.dataset.socialStatusId;
    if (!socId) return;
    const post = state.socialPosts.find((p) => p.id === socId);
    if (post) {
      post.status = e.target.value;
      saveState();
      renderSocial();
      renderDashboard();
      postToSheets({ action: "saveSocialPost", item: post });
      showToast(`Đã cập nhật trạng thái: ${post.status}`);
    }
  };

  const handleSocialClick = (e) => {
    const editId = e.target.dataset.editSocial;
    if (editId) {
      const post = state.socialPosts.find((p) => p.id === editId);
      if (post) {
        document.getElementById("socEditId").value = post.id;
        document.getElementById("socTitle").value = post.title;
        document.querySelectorAll('input[name="socPlatform"]').forEach((cb) => {
          cb.checked = (post.platforms || []).includes(cb.value);
        });
        document.getElementById("socShootDate").value = post.shootDate || "";
        document.getElementById("socShootTime").value = post.shootTime || "10:00";
        document.getElementById("socPostDate").value = post.postDate || "";
        document.getElementById("socPostTime").value = post.postTime || "19:30";
        document.getElementById("socAssignee").value = post.assignee || "Double 2T";
        document.getElementById("socStatus").value = post.status || "Lên ý tưởng";
        document.getElementById("socScript").value = post.script || "";
        document.getElementById("socialFormTitle").textContent = `Chỉnh sửa: ${post.title}`;
        document.getElementById("btnSaveSocial").textContent = "Cập nhật nội dung";
        document.getElementById("btnCancelSocialEdit").classList.remove("hidden");
        document.getElementById("socTitle").focus();
      }
      return;
    }
    const delId = e.target.dataset.delSocial;
    if (delId) {
      state.socialPosts = state.socialPosts.filter((p) => p.id !== delId);
      saveState();
      renderSocial();
      renderDashboard();
      postToSheets({ action: "deleteSocialPost", id: delId });
      showToast("Đã xóa lịch Social Media");
    }
  };

  document.getElementById("socialListView")?.addEventListener("change", handleSocialChange);
  document.getElementById("socialListView")?.addEventListener("click", handleSocialClick);
  document.getElementById("socCalDayDetail")?.addEventListener("change", handleSocialChange);

  document.getElementById("btnSocCalPrev")?.addEventListener("click", () => {
    if (socCalMonth === 0) { socCalMonth = 11; socCalYear--; } else socCalMonth--;
    renderSocial();
  });
  document.getElementById("btnSocCalNext")?.addEventListener("click", () => {
    if (socCalMonth === 11) { socCalMonth = 0; socCalYear++; } else socCalMonth++;
    renderSocial();
  });
  document.getElementById("btnSocCalToday")?.addEventListener("click", () => {
    const now = new Date();
    socCalYear = now.getFullYear();
    socCalMonth = now.getMonth();
    socCalSelectedDate = now.toISOString().slice(0, 10);
    renderSocial();
  });
  document.getElementById("socCalDaysGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-soc-cal-date]");
    if (!btn) return;
    socCalSelectedDate = btn.dataset.socCalDate;
    renderSocial();
  });

  // Global live comma formatting for all .money-input fields
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.classList || !el.classList.contains("money-input") || el.readOnly) return;
    const raw = el.value;
    const selStart = el.selectionStart || 0;
    const digitsBefore = raw.slice(0, selStart).replace(/[^\d]/g, "").length;
    const digitsOnly = raw.replace(/[^\d]/g, "");
    const formatted = digitsOnly ? Number(digitsOnly).toLocaleString("en-US") : "";
    if (el.value !== formatted) {
      el.value = formatted;
      let pos = 0;
      let seen = 0;
      while (pos < formatted.length && seen < digitsBefore) {
        if (/\d/.test(formatted[pos])) seen++;
        pos++;
      }
      try { el.setSelectionRange(pos, pos); } catch {}
    }
  });

  // Forecast inline editing
  document.getElementById("tab-forecast").addEventListener("input", (e) => {
    if (e.target.id === "fcLaundryPrice") {
      state.forecast.laundryUnitPrice = parseMoneyInput(e.target.value);
      saveState();
      renderForecast();
      const ref = document.getElementById("fcLaundryPrice");
      if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
      return;
    }
    const { fcGroup, fcId, fcField } = e.target.dataset;
    if (!fcGroup || !fcId || !fcField) return;
    const row = state.forecast[fcGroup]?.find((r) => r.id === fcId);
    if (row) {
      row[fcField] = fcField === "unitPrice" ? parseMoneyInput(e.target.value) : Math.max(0, Number(e.target.value) || 0);
      saveState();
      renderForecast();
      const ref = document.querySelector(`[data-fc-group="${fcGroup}"][data-fc-id="${fcId}"][data-fc-field="${fcField}"]`);
      if (ref) {
        ref.focus();
        try { ref.setSelectionRange(ref.value.length, ref.value.length); } catch {}
      }
    }
  });

  document.getElementById("btnResetForecast").addEventListener("click", () => {
    state.forecast = structuredClone(DEFAULT_STATE.forecast);
    saveState();
    renderForecast();
    showToast("Đã khôi phục số dự kiến mặc định");
  });

  // Income Service Picker (from Bảng giá Makeup)
  const incSvcSearch = document.getElementById("incServiceSearch");
  const incSvcDropdown = document.getElementById("incServiceDropdown");
  const incSvcPicker = document.getElementById("incServicePicker");
  if (incSvcSearch && incSvcDropdown && incSvcPicker) {
    incSvcSearch.addEventListener("focus", () => {
      renderIncServicePicker();
      incSvcDropdown.classList.remove("hidden");
    });
    incSvcSearch.addEventListener("input", () => {
      renderIncServicePicker();
      incSvcDropdown.classList.remove("hidden");
    });
    incSvcPicker.addEventListener("click", (e) => {
      const remBtn = e.target.closest("[data-remove-inc-service]");
      if (remBtn) {
        const id = remBtn.dataset.removeIncService;
        selectedIncServices = selectedIncServices.filter((x) => x !== id);
        renderIncServicePicker();
        applySelectedServicesToIncomeForm();
        return;
      }
      const optBtn = e.target.closest("[data-pick-inc-service]");
      if (optBtn) {
        const id = optBtn.dataset.pickIncService;
        if (selectedIncServices.includes(id)) {
          selectedIncServices = selectedIncServices.filter((x) => x !== id);
        } else {
          selectedIncServices.push(id);
        }
        incSvcSearch.value = "";
        renderIncServicePicker();
        applySelectedServicesToIncomeForm();
      }
    });
    document.addEventListener("click", (e) => {
      if (!incSvcPicker.contains(e.target)) {
        incSvcDropdown.classList.add("hidden");
      }
    });
  }

  // Bảng giá Makeup CRUD + Quick Bill
  const resetPriceForm = () => {
    document.getElementById("priceForm")?.reset();
    document.getElementById("plEditId").value = "";
    document.getElementById("priceFormTitle").textContent = "Thêm / Cập nhật gói dịch vụ";
    document.getElementById("btnSavePrice").textContent = "Lưu gói dịch vụ";
    document.getElementById("btnCancelPriceEdit").classList.add("hidden");
  };

  document.getElementById("btnCancelPriceEdit")?.addEventListener("click", resetPriceForm);

  document.getElementById("priceForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("plEditId").value;
    const group = document.getElementById("plGroup").value;
    const name = document.getElementById("plName").value.trim();
    const price = parseMoneyInput(document.getElementById("plPrice").value);
    const active = document.getElementById("plActive").value === "true";
    const note = document.getElementById("plNote").value.trim();
    if (!name) return;

    let savedPkg = null;
    if (editId) {
      const pkg = state.makeupPrices.find((p) => p.id === editId);
      if (pkg) {
        Object.assign(pkg, { group, name, price, active, note });
        savedPkg = pkg;
      }
      showToast(`Đã cập nhật gói "${name}"`);
    } else {
      savedPkg = { id: `pl-${Date.now()}`, group, name, price, active, note };
      state.makeupPrices.push(savedPkg);
      showToast(`Đã thêm gói "${name}"`);
    }
    saveState();
    resetPriceForm();
    renderPriceList();
    renderIncServicePicker();
    if (savedPkg) postToSheets({ action: "saveMakeupPrice", item: savedPkg });
  });

  document.getElementById("priceListGroups")?.addEventListener("click", (e) => {
    const billId = e.target.dataset.plBill;
    if (billId) {
      const pkg = state.makeupPrices.find((p) => p.id === billId);
      if (!pkg) return;
      switchTab("income");
      document.getElementById("incType").value = pkg.group === "KHOÁ DẠY MAKEUP CÁ NHÂN" ? "Dạy học" : "Makeup";
      updateIncomeFormUI();
      selectedIncServices = [pkg.id];
      renderIncServicePicker();
      applySelectedServicesToIncomeForm();
      document.getElementById("incCustomer")?.focus();
      showToast(`Đã chọn "${pkg.name}" — vui lòng nhập tên khách để lưu`);
      return;
    }

    const toggleId = e.target.dataset.plToggle;
    if (toggleId) {
      const pkg = state.makeupPrices.find((p) => p.id === toggleId);
      if (pkg) {
        pkg.active = pkg.active === false;
        saveState();
        renderPriceList();
        renderIncServicePicker();
        postToSheets({ action: "saveMakeupPrice", item: pkg });
        showToast(pkg.active ? `Đã bật "${pkg.name}"` : `Đã tạm ẩn "${pkg.name}"`);
      }
      return;
    }

    const editId = e.target.dataset.plEdit;
    if (editId) {
      const pkg = state.makeupPrices.find((p) => p.id === editId);
      if (pkg) {
        document.getElementById("plEditId").value = pkg.id;
        document.getElementById("plGroup").value = pkg.group;
        document.getElementById("plName").value = pkg.name;
        document.getElementById("plPrice").value = formatMoneyInput(pkg.price);
        document.getElementById("plActive").value = pkg.active === false ? "false" : "true";
        document.getElementById("plNote").value = pkg.note || "";
        document.getElementById("priceFormTitle").textContent = `Chỉnh sửa: ${pkg.name}`;
        document.getElementById("btnSavePrice").textContent = "Cập nhật gói dịch vụ";
        document.getElementById("btnCancelPriceEdit").classList.remove("hidden");
        document.getElementById("plName").focus();
      }
      return;
    }

    const delId = e.target.dataset.delPl || e.target.dataset.plDel;
    if (delId) {
      state.makeupPrices = state.makeupPrices.filter((p) => p.id !== delId);
      selectedIncServices = selectedIncServices.filter((id) => id !== delId);
      saveState();
      renderPriceList();
      renderIncServicePicker();
      postToSheets({ action: "deleteMakeupPrice", id: delId });
      showToast("Đã xóa gói dịch vụ");
    }
  });

  // Real-time Search Bars (Thu, Chi, Tủ đồ)
  const setupSearchBar = (inputId, clearId, renderFn) => {
    const input = document.getElementById(inputId);
    const clearBtn = document.getElementById(clearId);
    if (!input || !clearBtn) return;
    input.addEventListener("input", () => {
      clearBtn.classList.toggle("hidden", !input.value.trim());
      renderFn();
    });
    clearBtn.addEventListener("click", () => {
      input.value = "";
      clearBtn.classList.add("hidden");
      input.focus();
      renderFn();
    });
  };
  setupSearchBar("incSearchInput", "incSearchClear", renderIncomes);
  setupSearchBar("expSearchInput", "expSearchClear", renderExpenses);
  setupSearchBar("wdSearchInput", "wdSearchClear", renderWardrobe);
  setupSearchBar("stuSearchInput", "stuSearchClear", renderStudents);

  // Học viên & Điểm danh
  setupDatePicker("stuStartDate");
  setupDatePicker("attDate");
  setupDatePicker("payDate");

  document.getElementById("stuPackageId")?.addEventListener("change", (e) => {
    const pkg = state.makeupPrices.find((p) => p.id === e.target.value);
    if (pkg) {
      document.getElementById("stuTotalSessions").value = parseSessionsFromPackageName(pkg.name);
      document.getElementById("stuTuitionFee").value = formatMoneyInput(pkg.price);
    }
  });

  const resetStudentForm = () => {
    document.getElementById("studentForm")?.reset();
    document.getElementById("stuEditId").value = "";
    document.getElementById("stuStartDate").value = new Date().toISOString().slice(0, 10);
    document.getElementById("studentFormTitle").textContent = "Thêm học viên mới";
    document.getElementById("btnSaveStudent").textContent = "Lưu học viên";
    document.getElementById("btnCancelStuEdit").classList.add("hidden");
    populateStudentPackageOptions();
  };

  document.getElementById("btnCancelStuEdit")?.addEventListener("click", resetStudentForm);

  document.getElementById("studentForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("stuEditId").value;
    const name = document.getElementById("stuName").value.trim();
    const phone = document.getElementById("stuPhone").value.trim();
    const startDate = document.getElementById("stuStartDate").value;
    const packageId = document.getElementById("stuPackageId").value;
    const pkg = state.makeupPrices.find((p) => p.id === packageId);
    const packageName = pkg ? pkg.name : "Khoá cá nhân";
    const totalSessions = Math.max(1, Number(document.getElementById("stuTotalSessions").value) || 1);
    const tuitionFee = parseMoneyInput(document.getElementById("stuTuitionFee").value);
    if (!name) return;

    let savedStu = null;
    if (editId) {
      const stu = state.students.find((s) => s.id === editId);
      if (stu) {
        Object.assign(stu, { name, phone, startDate, packageId, packageName, totalSessions, tuitionFee });
        savedStu = stu;
      }
      showToast(`Đã cập nhật học viên "${name}"`);
    } else {
      savedStu = {
        id: `stu-${Date.now()}`,
        name,
        phone,
        startDate,
        packageId,
        packageName,
        totalSessions,
        tuitionFee,
        sessions: []
      };
      state.students.unshift(savedStu);
      showToast(`Đã thêm học viên "${name}"`);
    }
    saveState();
    resetStudentForm();
    renderStudents();
    if (savedStu) postToSheets({ action: "saveStudent", item: savedStu });
  });

  document.getElementById("stuFilterPills")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-stu-filter]");
    if (!btn) return;
    studentFilter = btn.dataset.stuFilter;
    document.querySelectorAll("#stuFilterPills .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.stuFilter === studentFilter);
    });
    renderStudents();
  });

  document.getElementById("studentsTableBody")?.addEventListener("click", (e) => {
    const attendId = e.target.dataset.stuAttend;
    if (attendId) {
      openAttendanceModal(attendId);
      return;
    }
    const payId = e.target.dataset.stuPay;
    if (payId) {
      openTuitionPayModal(payId);
      return;
    }
    const editId = e.target.dataset.stuEdit;
    if (editId) {
      const stu = state.students.find((s) => s.id === editId);
      if (stu) {
        document.getElementById("stuEditId").value = stu.id;
        document.getElementById("stuName").value = stu.name;
        document.getElementById("stuPhone").value = stu.phone || "";
        document.getElementById("stuStartDate").value = stu.startDate || "";
        populateStudentPackageOptions();
        if (stu.packageId && Array.from(document.getElementById("stuPackageId").options).some((o) => o.value === stu.packageId)) {
          document.getElementById("stuPackageId").value = stu.packageId;
        }
        document.getElementById("stuTotalSessions").value = stu.totalSessions || 5;
        document.getElementById("stuTuitionFee").value = formatMoneyInput(stu.tuitionFee);
        document.getElementById("studentFormTitle").textContent = `Chỉnh sửa: ${stu.name}`;
        document.getElementById("btnSaveStudent").textContent = "Cập nhật học viên";
        document.getElementById("btnCancelStuEdit").classList.remove("hidden");
        document.getElementById("stuName").focus();
      }
      return;
    }
    const delId = e.target.dataset.stuDel;
    if (delId) {
      state.students = state.students.filter((s) => s.id !== delId);
      saveState();
      renderStudents();
      postToSheets({ action: "deleteStudent", id: delId });
      showToast("Đã xóa học viên");
    }
  });

  // Attendance Modal
  const resetAttEdit = () => {
    document.getElementById("attEditSessionId").value = "";
    document.getElementById("btnSaveAtt").textContent = "+ Ghi nhận buổi học";
    document.getElementById("btnCancelAttEdit").classList.add("hidden");
  };

  document.getElementById("btnCloseAttModal")?.addEventListener("click", () => {
    document.getElementById("attendanceModal").classList.add("hidden");
  });
  document.getElementById("btnCancelAttEdit")?.addEventListener("click", () => {
    const stuId = document.getElementById("attStudentId").value;
    const stu = state.students.find((s) => s.id === stuId);
    resetAttEdit();
    document.getElementById("attDate").value = new Date().toISOString().slice(0, 10);
    document.getElementById("attNote").value = `Buổi ${(stu?.sessions?.length || 0) + 1}: `;
  });

  document.getElementById("attendanceForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const stuId = document.getElementById("attStudentId").value;
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    if (!Array.isArray(stu.sessions)) stu.sessions = [];
    const editSesId = document.getElementById("attEditSessionId").value;
    const date = document.getElementById("attDate").value;
    const note = document.getElementById("attNote").value.trim();

    if (editSesId) {
      const ses = stu.sessions.find((s) => s.id === editSesId);
      if (ses) {
        ses.date = date;
        ses.note = note;
      }
      resetAttEdit();
      showToast("Đã cập nhật buổi học");
    } else {
      stu.sessions.push({ id: `ses-${Date.now()}`, date, note });
      showToast(`Đã điểm danh +1 buổi cho ${stu.name}`);
    }
    saveState();
    document.getElementById("attModalTitle").textContent = `Điểm danh: ${stu.name} (${stu.sessions.length}/${stu.totalSessions} buổi)`;
    document.getElementById("attNote").value = `Buổi ${stu.sessions.length + 1}: `;
    renderAttendanceHistory(stu.id);
    renderStudents();
    postToSheets({ action: "saveStudent", item: stu });
  });

  document.getElementById("attHistoryList")?.addEventListener("click", (e) => {
    const stuId = document.getElementById("attStudentId").value;
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    const editSesId = e.target.dataset.attEdit;
    if (editSesId) {
      const ses = (stu.sessions || []).find((s) => s.id === editSesId);
      if (ses) {
        document.getElementById("attEditSessionId").value = ses.id;
        document.getElementById("attDate").value = ses.date;
        document.getElementById("attNote").value = ses.note;
        document.getElementById("btnSaveAtt").textContent = "Lưu sửa buổi";
        document.getElementById("btnCancelAttEdit").classList.remove("hidden");
        document.getElementById("attNote").focus();
      }
      return;
    }
    const delSesId = e.target.dataset.attDel;
    if (delSesId) {
      stu.sessions = (stu.sessions || []).filter((s) => s.id !== delSesId);
      saveState();
      document.getElementById("attModalTitle").textContent = `Điểm danh: ${stu.name} (${stu.sessions.length}/${stu.totalSessions} buổi)`;
      renderAttendanceHistory(stu.id);
      renderStudents();
      postToSheets({ action: "saveStudent", item: stu });
      showToast("Đã xóa buổi học");
    }
  });

  // Tuition Quick Pay Modal (creates real Nhật ký Thu row)
  document.getElementById("btnClosePayModal")?.addEventListener("click", () => {
    document.getElementById("tuitionPayModal").classList.add("hidden");
  });

  document.getElementById("tuitionPayForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const stuId = document.getElementById("payStudentId").value;
    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;
    const date = document.getElementById("payDate").value;
    const amount = parseMoneyInput(document.getElementById("payAmount").value);
    const accountId = document.getElementById("payAccountId").value;
    const noteText = document.getElementById("payNote").value.trim();
    if (amount <= 0) {
      showToast("Vui lòng nhập số tiền lớn hơn 0");
      return;
    }

    const newInc = {
      id: `i-${Date.now()}`,
      date,
      customer: `${stu.name}${stu.phone ? ` - ${stu.phone}` : ""}`,
      dressCode: "",
      category: "Dạy học",
      studentId: stu.id,
      listPrice: amount,
      discount: 0,
      deposit: 0,
      depositStatus: "Không có",
      accountId,
      note: `Học phí ${stu.packageName}${noteText ? ` • ${noteText}` : ""}`
    };
    state.incomes.push(newInc);
    saveState();
    document.getElementById("tuitionPayModal").classList.add("hidden");
    renderAll();
    postToSheets({ action: "addIncome", items: [newInc] });
    showToast(`Đã thu ${formatVND(amount)} học phí của ${stu.name} & ghi vào Nhật ký Thu`);
  });

  // CSV Exports
  document.getElementById("btnExportIncome").addEventListener("click", () => {
    downloadCSV(
      "nhat_ky_thu.csv",
      ["Ngày", "Khách hàng", "Mã đồ", "Nhóm", "Giá niêm yết", "Giảm giá", "Thực thu", "Tiền cọc", "Trạng thái cọc", "Ghi chú"],
      state.incomes.map((i) => [
        formatDateVN(i.date),
        i.customer,
        i.dressCode,
        i.category,
        i.listPrice,
        i.discount,
        Math.max(0, (i.listPrice || 0) - (i.discount || 0)),
        i.deposit,
        i.depositStatus,
        i.note
      ])
    );
  });

  document.getElementById("btnExportExpense").addEventListener("click", () => {
    downloadCSV(
      "nhat_ky_chi.csv",
      ["Ngày", "Nội dung", "Nhóm chi phí", "Người ứng", "Số tiền", "Ghi chú"],
      state.expenses.map((e) => [formatDateVN(e.date), e.desc, e.category, e.payer, e.amount, e.note])
    );
  });

  document.getElementById("btnExportWardrobe").addEventListener("click", () => {
    downloadCSV(
      "quan_ly_tu_do.csv",
      ["Mã đồ", "Tên", "Phân loại", "Giá nhập", "Giá thuê", "Trạng thái"],
      state.wardrobe.map((w) => [w.code, w.name, w.category, w.cost, w.price, w.status])
    );
  });
}

const urlApiParam = new URLSearchParams(window.location.search).get("api");
if (urlApiParam) {
  state.apiUrl = urlApiParam.trim();
  localStorage.setItem(API_URL_KEY, state.apiUrl);
  saveState();
}

initEvents();
updateIncomeFormUI();
renderAll();
if (getApiUrl()) {
  syncFromSheets();
}
