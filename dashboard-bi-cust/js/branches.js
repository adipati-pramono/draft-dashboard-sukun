/* =========================================================
   Sukun Group — canonical branch master
   Source: sukun-branches.md (C01–C66, C43 tidak terdaftar).
   Nilai omzet, qty, dan piutang dalam juta rupiah (jt).
   ========================================================= */

const SUKUN_BRANCH_MASTER = [
  ['C01', 'Semarang', 'Kota Semarang'],
  ['C02', 'Agn Tan Tjwan Hoo/Kds', 'Kab. Kudus'],
  ['C03', 'Agn Tan Kian Hoo/Jwn', 'Kab. Pati'],
  ['C04', 'Kelilingan Blora', 'Kab. Blora'],
  ['C05', 'Pati', 'Kab. Pati'],
  ['C06', 'Jepara', 'Kab. Jepara'],
  ['C07', 'Stockis Masnu Rohanto', 'Kab. Kudus'],
  ['C08', 'Kelilingan Purwodadi', 'Kab. Grobogan'],
  ['C09', 'Agen Ho Tiek Djan/Pkl', 'Kab. Pekalongan'],
  ['C10', 'Pekalongan', 'Kab. Pekalongan'],
  ['C11', 'Tegal', 'Kab. Tegal'],
  ['C12', 'Purwokerto', 'Kab. Banyumas'],
  ['C13', 'Magelang', 'Kab. Magelang'],
  ['C14', 'Yogja', 'Kab. Sleman'],
  ['C15', 'Solo', 'Kota Surakarta'],
  ['C16', 'Lamongan', 'Kab. Lamongan'],
  ['C17', 'Surabaya', 'Kab. Sidoarjo'],
  ['C18', 'Malang', 'Kab. Malang'],
  ['C19', 'Bali', 'Kota Denpasar'],
  ['C20', 'Madura', 'Kab. Pamekasan'],
  ['C21', 'Ngawi', 'Kab. Ngawi'],
  ['C22', 'Madiun', 'Kota Madiun'],
  ['C23', 'Nganjuk', 'Kab. Nganjuk'],
  ['C24', 'Jombang', 'Kab. Jombang'],
  ['C25', 'Lombok', 'Kab. Lombok Timur'],
  ['C26', 'Banjarmasin', 'Kota Banjarmasin'],
  ['C27', 'Agen Makassar', 'Kota Makassar'],
  ['C28', 'Pangkalanbun', 'Kotawaringin Barat'],
  ['C29', 'Tulungagung', 'Kab. Tulungagung'],
  ['C30', 'Bekasi', 'Kab. Bekasi'],
  ['C31', 'Pekanbaru', 'Kota Pekanbaru'],
  ['C32', 'Jambi', 'Kota Jambi'],
  ['C33', 'Sarolangun', 'Kab. Sarolangun'],
  ['C34', 'Kota Bumi', 'Kab. Lampung Utara'],
  ['C35', 'EX.Lampung', 'Kab. Lampung Barat'],
  ['C36', 'Cirebon', 'Kab. Cirebon'],
  ['C37', 'Subang', 'Kab. Subang'],
  ['C38', 'Tasikmalaya', 'Kab. Tasikmalaya'],
  ['C39', 'Sukabumi', 'Kab. Sukabumi'],
  ['C40', 'Jakarta', 'Kota Jakarta Pusat'],
  ['C41', 'Tangerang', 'Kab. Tangerang'],
  ['C42', 'Serang', 'Kab. Serang'],
  ['C44', 'Lain - Lain', 'Kab. Kudus'],
  ['C45', 'D S', 'Kab. Kudus'],
  ['C46', 'Promosi', 'Kab. Kudus'],
  ['C47', 'Lampung Bangkit', 'Kab. Lampung Barat'],
  ['C48', 'Promosi Sugiyono', 'Kab. Kudus'],
  ['C49', 'Promosi 200', 'Kab. Kudus'],
  ['C50', 'Bandung', 'Kota Bandung'],
  ['C51', 'Paket Lebaran', 'Kab. Kudus'],
  ['C52', 'Stockis Heru Fathoni', 'Kab. Kudus'],
  ['C53', 'Indragiri Hulu', 'Kab. Indragiri Hulu'],
  ['C54', 'Regional', 'Kota Jakarta Pusat'],
  ['C55', 'Jember', 'Kab. Jember'],
  ['C56', 'Training', 'Kab. Kudus'],
  ['C57', 'LN Export', 'Kab. Kudus'],
  ['C58', 'Banyuwangi', 'Kab. Banyuwangi'],
  ['C59', 'Bogor', 'Kab. Bogor'],
  ['C60', 'Wonosobo', 'Kab. Wonosobo'],
  ['C61', 'BLTI Kudus', 'Kab. Kudus'],
  ['C62', 'Cilacap', 'Kab. Cilacap'],
  ['C63', 'Wonogiri', 'Kab. Wonogiri'],
  ['C64', 'Probolinggo', 'Kab. Probolinggo'],
  ['C65', 'Demak', 'Kab. Demak'],
  ['C66', 'Sumedang', 'Kab. Sumedang']
];

const SUKUN_BRANCH_WEIGHTS = {
  C40: 10, C01: 9, C17: 8, C50: 7, C15: 6, C18: 5.5, C14: 5, C11: 4.5,
  C36: 4.2, C30: 4, C12: 3.8, C13: 3.6, C41: 3.4, C10: 3.2, C19: 3,
  C59: 2.8, C27: 2.6, C06: 2.4, C05: 2.3, C02: 2.2, C03: 2.1, C16: 2,
  C55: 1.9, C58: 1.8, C64: 1.7, C29: 1.6, C24: 1.55, C23: 1.5, C22: 1.45,
  C21: 1.4, C65: 1.35, C63: 1.3, C60: 1.25, C62: 1.2, C04: 1.15,
  C08: 1.1, C07: 1.05, C38: 1, C39: 0.95, C37: 0.9, C42: 0.85,
  C61: 0.8, C52: 0.75, C09: 0.7, C25: 0.65, C26: 0.6, C20: 0.55,
  C28: 0.5, C31: 0.45, C32: 0.4, C33: 0.35, C34: 0.3, C35: 0.28,
  C47: 0.26, C53: 0.24, C66: 0.22, C54: 0.2, C57: 0.18, C44: 0.16,
  C45: 0.14, C46: 0.12, C48: 0.1, C49: 0.08, C51: 0.06, C56: 0.04
};

const SUKUN_BRANCH_COLORS = [
  '#1f173e', '#2c2456', '#3d327a', '#4b3f9a', '#564aa3', '#6a5aae',
  '#7c70c9', '#9489d2', '#a79ce6', '#2f5d8a', '#376fa1', '#9b4b70'
];

const SUKUN_BRANCH_TOTALS = {
  omzet: 4621,
  target: 4620,
  qty: 1284500,
  lancar: 480,
  b30: 210,
  b60: 112,
  b90: 60.4,
  kasMasuk: 4661,
  kasKeluar: 3575,
  visitsTarget: 600,
  visitsReal: 601,
  transaksi: 5979,
  customersAktif: 343,
  customersBaru: 714
};

const splitBranchTotal = (total, weights) => {
  const sumWeight = weights.reduce((sum, weight) => sum + weight, 0) || 1;
  const raw = weights.map(weight => total * weight / sumWeight);
  const parts = raw.map(value => Math.floor(value));
  let remainder = Math.round(total - parts.reduce((sum, value) => sum + value, 0));
  const order = raw
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction);

  let cursor = 0;
  while (remainder > 0) {
    parts[order[cursor % order.length].index] += 1;
    cursor += 1;
    remainder -= 1;
  }
  return parts;
};

const allocateBranchTotal = (total, seed, min = 0) => {
  const weights = SUKUN_BRANCH_MASTER.map(([code], index) => {
    const base = SUKUN_BRANCH_WEIGHTS[code] || 0.1;
    const jitter = 0.85 + (((index * 37 + seed * 19) % 31) / 100);
    return base * jitter;
  });
  const remaining = total - min * SUKUN_BRANCH_MASTER.length;
  return splitBranchTotal(remaining, weights).map(value => value + min);
};

const allocateBranchTenths = (total, seed) => {
  const weights = SUKUN_BRANCH_MASTER.map(([code], index) => {
    const base = SUKUN_BRANCH_WEIGHTS[code] || 0.1;
    const jitter = 0.85 + (((index * 41 + seed * 23) % 29) / 100);
    return base * jitter;
  });
  return splitBranchTotal(Math.round(total * 10), weights).map(value => value / 10);
};

const branchGrowth = index => {
  const code = SUKUN_BRANCH_MASTER[index][0];
  const base = SUKUN_BRANCH_WEIGHTS[code] || 0.1;
  const wave = ((index * 17 + 5) % 23) - 4;
  return Math.round((wave + (base >= 2 ? 4 : base >= 1 ? 2 : 0)) * 10) / 10;
};

const SUKUN_BRANCHES = (() => {
  const omzet = allocateBranchTotal(SUKUN_BRANCH_TOTALS.omzet, 1);
  const target = allocateBranchTotal(SUKUN_BRANCH_TOTALS.target, 2, 1);
  const qty = allocateBranchTotal(SUKUN_BRANCH_TOTALS.qty, 3);
  const lancar = allocateBranchTenths(SUKUN_BRANCH_TOTALS.lancar, 4);
  const b30 = allocateBranchTenths(SUKUN_BRANCH_TOTALS.b30, 5);
  const b60 = allocateBranchTenths(SUKUN_BRANCH_TOTALS.b60, 6);
  const b90 = allocateBranchTenths(SUKUN_BRANCH_TOTALS.b90, 7);
  const kasMasuk = allocateBranchTotal(SUKUN_BRANCH_TOTALS.kasMasuk, 8);
  const kasKeluar = allocateBranchTotal(SUKUN_BRANCH_TOTALS.kasKeluar, 9);
  const visitsTarget = allocateBranchTotal(SUKUN_BRANCH_TOTALS.visitsTarget, 10, 1);
  const visitsReal = allocateBranchTotal(SUKUN_BRANCH_TOTALS.visitsReal, 11);
  const transaksi = allocateBranchTotal(SUKUN_BRANCH_TOTALS.transaksi, 12);
  const customersAktif = allocateBranchTotal(SUKUN_BRANCH_TOTALS.customersAktif, 13);
  const customersBaru = allocateBranchTotal(SUKUN_BRANCH_TOTALS.customersBaru, 14);

  return SUKUN_BRANCH_MASTER.map(([code, branchName, city], index) => ({
    code,
    branch_name: branchName,
    city,
    district: city.replace(/^(Kab\.|Kota)\s+/i, ''),
    name: code + ' ' + branchName,
    short: code + ' ' + branchName,
    color: SUKUN_BRANCH_COLORS[index % SUKUN_BRANCH_COLORS.length],
    omzet: omzet[index],
    target: target[index],
    qty: qty[index],
    growth: branchGrowth(index),
    lancar: lancar[index],
    b30: b30[index],
    b60: b60[index],
    b90: b90[index],
    kasMasuk: kasMasuk[index],
    kasKeluar: kasKeluar[index],
    visitsTarget: visitsTarget[index],
    visitsReal: visitsReal[index],
    transaksi: transaksi[index],
    customersAktif: customersAktif[index],
    customersBaru: customersBaru[index]
  }));
})();

const SUKUN_BRANCH_BY_CODE = new Map(SUKUN_BRANCHES.map(branch => [branch.code, branch]));
const SUKUN_BRANCH_BY_NAME = new Map(SUKUN_BRANCHES.map(branch => [branch.name, branch]));