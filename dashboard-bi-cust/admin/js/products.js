/* =========================================================
   Admin panel — master data produk
   CRUD nama, kode, dan quantity pcs/bungkus/bos/dus.
   ========================================================= */
(() => {
  'use strict';

  const STORAGE_KEY = 'sukun-admin-products-v1';
  const CONVERSION = { bungkus: 12, bos: 120, dus: 2400 };
  const PRODUCT_SEED = [
    { id: 'PRD-001', code: 'SKN-SPC-01', name: 'Sukun Special', pcs: 2400, bungkus: 840, bos: 96, dus: 24, status: 'Aktif', updated: '22 Nov 2026' },
    { id: 'PRD-002', code: 'SKN-EXE-01', name: 'Sukun Executive', pcs: 1800, bungkus: 720, bos: 72, dus: 18, status: 'Aktif', updated: '22 Nov 2026' },
    { id: 'PRD-003', code: 'SKN-PRM-01', name: 'Sukun Premiere', pcs: 960, bungkus: 360, bos: 36, dus: 9, status: 'Aktif', updated: '20 Nov 2026' },
    { id: 'PRD-004', code: 'SKN-KSF-01', name: 'Sukun Kingsize Filter', pcs: 1440, bungkus: 480, bos: 48, dus: 12, status: 'Aktif', updated: '19 Nov 2026' },
    { id: 'PRD-005', code: 'SKN-2000-01', name: 'Sukun 2000', pcs: 600, bungkus: 240, bos: 24, dus: 6, status: 'Nonaktif', updated: '18 Nov 2026' }
  ];
  const AVATAR_COLORS = ['#2c2456', '#3d327a', '#564aa3', '#7c70c9', '#2f5d8a', '#4b3f9a', '#9b4b70', '#6a5aae'];

  const state = { query: '', status: 'all' };
  let products = loadProducts();
  let editId = null;
  let confirmHandler = null;
  let lastFocus = null;

  const $ = selector => document.querySelector(selector);

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function toQty(value) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
  }

  function today() {
    return new Date().toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }

  function normalize(product) {
    return {
      id: String(product.id),
      code: String(product.code || '').trim().toUpperCase(),
      name: String(product.name || '').trim(),
      pcs: toQty(product.pcs),
      bungkus: toQty(product.bungkus),
      bos: toQty(product.bos),
      dus: toQty(product.dus),
      status: product.status === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
      updated: product.updated || today()
    };
  }

  function loadProducts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.every(item => item && item.id && item.name && item.code)) {
          return parsed.map(normalize);
        }
      }
    } catch (error) {
      /* fall back to seed data */
    }
    return clone(PRODUCT_SEED).map(normalize);
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      return true;
    } catch (error) {
      toast('Perubahan tidak dapat disimpan di browser ini.', 'bad');
      return false;
    }
  }

  const equivalentPcs = product =>
    product.pcs +
    (product.bungkus * CONVERSION.bungkus) +
    (product.bos * CONVERSION.bos) +
    (product.dus * CONVERSION.dus);

  const filteredProducts = () => {
    const needle = state.query.toLowerCase();
    return products
      .filter(product => {
        if (state.status !== 'all' && product.status !== state.status) return false;
        if (!needle) return true;
        return [product.code, product.name, product.status, product.updated]
          .join(' ')
          .toLowerCase()
          .includes(needle);
      })
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name, 'id'));
  };

  const initials = name => {
    const words = name
      .replace(/^Sukun\s+/i, '')
      .split(/\s+/)
      .filter(Boolean);

    if (words.length > 1) {
      return words.slice(0, 2).map(word => word.charAt(0)).join('').toUpperCase();
    }
    return (words[0] || 'P').slice(0, 2).toUpperCase();
  };

  const colorFor = product => {
    let hash = 0;
    for (let index = 0; index < product.name.length; index += 1) {
      hash = ((hash << 5) - hash) + product.name.charCodeAt(index);
      hash |= 0;
    }
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
  };

  const sumField = (rows, key) => rows.reduce((total, product) => total + product[key], 0);

  /* ---------- Rendering ---------- */

  function render() {
    const rows = filteredProducts();
    renderKpis();
    renderRows(rows);
    renderTotals(rows);
    renderMeta(rows);
  }

  function renderKpis() {
    const active = products.filter(product => product.status === 'Aktif').length;
    const equivalent = products.reduce((total, product) => total + equivalentPcs(product), 0);

    $('#kpiProducts').textContent = idr.format(products.length);
    $('#kpiProductsNote').textContent = `${active} aktif · ${products.length - active} nonaktif`;
    $('#kpiPcs').textContent = idr.format(sumField(products, 'pcs'));
    $('#kpiBungkus').textContent = idr.format(sumField(products, 'bungkus'));
    $('#kpiBos').textContent = idr.format(sumField(products, 'bos'));
    $('#kpiDus').textContent = idr.format(sumField(products, 'dus'));
    $('#kpiEquivalent').textContent = idr.format(equivalent) + ' pcs';
  }

  function renderRows(rows) {
    const tbody = $('#productRows');

    if (!rows.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="9">
            <div class="empty-state">
              <svg class="icon" aria-hidden="true"><use href="#i-inbox"/></svg>
              <b>Tidak ada produk</b>
              <p>Tidak ada produk yang cocok dengan pencarian atau filter status.</p>
              <button type="button" class="btn ghost sm" data-act="clear-filters">Bersihkan filter</button>
            </div>
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = rows.map(product => {
      const color = colorFor(product);
      const statusCell = product.status === 'Aktif'
        ? '<span class="badge ok">Aktif</span>'
        : '<span class="badge neutral">Nonaktif</span>';

      return `
        <tr data-id="${escapeHtml(product.id)}">
          <td><span class="code">${escapeHtml(product.code)}</span></td>
          <td>
            <div class="cell-store">
              <span class="product-avatar" style="background:${color}1f;color:${color}">${escapeHtml(initials(product.name))}</span>
              <div>
                <b>${escapeHtml(product.name)}</b>
                <small>Diperbarui ${escapeHtml(product.updated)}</small>
              </div>
            </div>
          </td>
          <td class="num">${idr.format(product.pcs)}</td>
          <td class="num">${idr.format(product.bungkus)}</td>
          <td class="num">${idr.format(product.bos)}</td>
          <td class="num">${idr.format(product.dus)}</td>
          <td class="num"><span class="eq-pill">${idr.format(equivalentPcs(product))}</span></td>
          <td>${statusCell}</td>
          <td>
            <div class="row-actions">
              <button type="button" class="icon-btn xs accent" data-act="edit" data-id="${escapeHtml(product.id)}"
                title="Edit produk" aria-label="Edit ${escapeHtml(product.name)}">
                <svg class="icon" aria-hidden="true"><use href="#i-edit"/></svg>
              </button>
              <button type="button" class="icon-btn xs danger" data-act="delete" data-id="${escapeHtml(product.id)}"
                title="Hapus produk" aria-label="Hapus ${escapeHtml(product.name)}">
                <svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>
              </button>
            </div>
          </td>
        </tr>`;
    }).join('');
  }

  function renderTotals(rows) {
    const tfoot = $('#productTotals');
    if (!rows.length) {
      tfoot.innerHTML = '';
      return;
    }

    const equivalent = rows.reduce((total, product) => total + equivalentPcs(product), 0);
    tfoot.innerHTML = `
      <tr class="total-row">
        <td colspan="2">Total ${rows.length} produk</td>
        <td class="num">${idr.format(sumField(rows, 'pcs'))}</td>
        <td class="num">${idr.format(sumField(rows, 'bungkus'))}</td>
        <td class="num">${idr.format(sumField(rows, 'bos'))}</td>
        <td class="num">${idr.format(sumField(rows, 'dus'))}</td>
        <td class="num">${idr.format(equivalent)}</td>
        <td colspan="2"></td>
      </tr>`;
  }

  function renderMeta(rows) {
    $('#tableRange').textContent = rows.length
      ? `Menampilkan ${rows.length} dari ${products.length} produk`
      : 'Tidak ada produk pada filter ini';
    $('#tableCountBadge').textContent = rows.length === products.length
      ? `${products.length} produk`
      : `${rows.length} dari ${products.length} produk`;
  }

  /* ---------- Form ---------- */

  function openForm(product = null) {
    editId = product ? product.id : null;
    $('#productModalTitle').textContent = product ? 'Edit Produk' : 'Tambah Produk';
    $('#productModalSubtitle').textContent = product
      ? 'Perbarui nama, kode, status, atau quantity produk.'
      : 'Lengkapi nama, kode, dan quantity produk.';
    $('#fieldName').value = product ? product.name : '';
    $('#fieldCode').value = product ? product.code : '';
    $('#fieldPcs').value = product ? product.pcs : 0;
    $('#fieldBungkus').value = product ? product.bungkus : 0;
    $('#fieldBos').value = product ? product.bos : 0;
    $('#fieldDus').value = product ? product.dus : 0;
    $('#fieldStatus').value = product ? product.status : 'Aktif';
    $('#productError').hidden = true;
    $('#productError').textContent = '';

    openModal($('#productModal'));
    requestAnimationFrame(() => $('#fieldName').focus());
  }

  function showFormError(message) {
    const box = $('#productError');
    box.textContent = message;
    box.hidden = false;
  }

  function submitForm(event) {
    event.preventDefault();

    const name = $('#fieldName').value.trim();
    const code = $('#fieldCode').value.trim().toUpperCase();
    const quantities = {
      pcs: Number($('#fieldPcs').value),
      bungkus: Number($('#fieldBungkus').value),
      bos: Number($('#fieldBos').value),
      dus: Number($('#fieldDus').value)
    };

    if (!name || !code) {
      showFormError('Nama dan kode produk wajib diisi.');
      return;
    }
    if (!/^[A-Z0-9-]+$/.test(code)) {
      showFormError('Kode hanya boleh berisi huruf, angka, dan tanda minus.');
      return;
    }
    if (products.some(product => product.code === code && product.id !== editId)) {
      showFormError('Kode produk sudah digunakan. Gunakan kode lain.');
      return;
    }
    if (Object.values(quantities).some(value => !Number.isFinite(value) || value < 0)) {
      showFormError('Quantity harus berupa angka 0 atau lebih.');
      return;
    }

    const payload = normalize({
      id: editId || nextId(),
      code,
      name,
      pcs: quantities.pcs,
      bungkus: quantities.bungkus,
      bos: quantities.bos,
      dus: quantities.dus,
      status: $('#fieldStatus').value,
      updated: today()
    });

    if (editId) {
      products = products.map(product => product.id === editId ? payload : product);
    } else {
      products.push(payload);
    }

    persist();
    closeModal($('#productModal'));
    render();
    toast(editId ? 'Produk diperbarui.' : 'Produk baru ditambahkan.', 'ok');
  }

  function nextId() {
    const highest = products.reduce((max, product) => {
      const number = Number(String(product.id).replace(/\D/g, ''));
      return Number.isFinite(number) ? Math.max(max, number) : max;
    }, 0);
    return 'PRD-' + String(highest + 1).padStart(3, '0');
  }

  /* ---------- Delete & reset ---------- */

  function openDelete(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    openConfirm({
      title: 'Hapus produk?',
      message: `“${product.name}” (${product.code}) akan dihapus dari master data. Tindakan ini tidak dapat dibatalkan.`,
      label: 'Hapus',
      danger: true,
      onConfirm: () => {
        products = products.filter(item => item.id !== id);
        persist();
        render();
        toast('Produk dihapus.', 'ok');
      }
    });
  }

  function openReset() {
    openConfirm({
      title: 'Reset data produk?',
      message: 'Semua perubahan produk akan dikembalikan ke data awal.',
      label: 'Reset Data',
      danger: false,
      onConfirm: () => {
        try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
        products = clone(PRODUCT_SEED).map(normalize);
        state.query = '';
        state.status = 'all';
        $('#tableSearch').value = '';
        $('#statusFilter').value = 'all';
        render();
        toast('Data produk dikembalikan ke kondisi awal.', 'ok');
      }
    });
  }

  function openConfirm({ title, message, label, danger, onConfirm }) {
    $('#confirmTitle').textContent = title;
    $('#confirmMessage').textContent = message;
    const action = $('#confirmAction');
    action.textContent = label;
    action.className = 'btn ' + (danger ? 'danger' : '');
    confirmHandler = onConfirm;
    openModal($('#confirmModal'));
    requestAnimationFrame(() => action.focus());
  }

  /* ---------- Modals & toast ---------- */

  function openModal(modal) {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (!document.querySelector('.modal-backdrop:not([hidden])')) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function toast(message, tone = 'ok') {
    const region = $('#toasts');
    const item = document.createElement('div');
    item.className = `toast ${tone}`;
    item.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#i-${tone === 'bad' ? 'alert' : 'check'}"/></svg><span></span>`;
    item.querySelector('span').textContent = message;
    region.appendChild(item);
    requestAnimationFrame(() => item.classList.add('show'));
    setTimeout(() => {
      item.classList.remove('show');
      setTimeout(() => item.remove(), 250);
    }, 3200);
  }

  /* ---------- Events ---------- */

  $('#btnAddProduct').addEventListener('click', () => openForm());

  $('#productRows').addEventListener('click', event => {
    if (event.target.closest('[data-act="clear-filters"]')) {
      state.query = '';
      state.status = 'all';
      $('#tableSearch').value = '';
      $('#statusFilter').value = 'all';
      render();
      return;
    }

    const button = event.target.closest('button[data-act]');
    if (!button) return;
    if (button.dataset.act === 'edit') openForm(products.find(product => product.id === button.dataset.id));
    if (button.dataset.act === 'delete') openDelete(button.dataset.id);
  });

  $('#tableSearch').addEventListener('input', event => {
    state.query = event.target.value.trim();
    render();
  });

  $('#statusFilter').addEventListener('change', event => {
    state.status = event.target.value;
    render();
  });

  $('#productForm').addEventListener('submit', submitForm);
  $('#btnReset').addEventListener('click', openReset);

  $('#confirmAction').addEventListener('click', () => {
    const handler = confirmHandler;
    confirmHandler = null;
    closeModal($('#confirmModal'));
    if (handler) handler();
  });

  document.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => closeModal(document.getElementById(button.dataset.close)));
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', event => {
      if (event.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = [...document.querySelectorAll('.modal-backdrop')].find(modal => !modal.hidden);
    if (open) closeModal(open);
  });

  render();
})();
