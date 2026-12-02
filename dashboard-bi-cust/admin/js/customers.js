/* =========================================================
   Sukun Group — Master data customer (toko)
   Sumber: sukun-customers.md melalui js/customers.js.
   Nilai omzet & piutang dalam juta rupiah (jt).
   ========================================================= */

const BRANCHES = SUKUN_BRANCHES;

const SEGMENTS = [
  { name: 'Toko Ritel', color: '#564aa3' },
  { name: 'Grosir', color: '#2f5d8a' },
  { name: 'Ritel Modern', color: '#4b3f9a' },
  { name: 'Horeka', color: '#9b4b70' }
];

const CUSTOMER_SEED = SUKUN_CUSTOMERS
  .filter(customer => !customer.synthetic)
  .map(customer => ({
    id: customer.code,
    name: customer.name,
    city: customer.city || 'Belum ter-mapping',
    branch: customer.branch,
    segment: customer.segmen,
    phone: customer.phone,
    joined: customer.joined,
    omzet: customer.omzet,
    piutang: customer.piutang,
    status: customer.status
  }));