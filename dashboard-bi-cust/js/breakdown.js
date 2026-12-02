/* =========================================================
   Hierarchical breakdown:
   Cabang > DJO > Outlet/Customer > Produk > Sales
   Shared by every BI detail page.
   ========================================================= */
(() => {
  'use strict';

  const LEVELS = ['Cabang', 'DJO', 'Outlet/Customer', 'Produk', 'Sales'];
  const LEVEL_CHILD_LABEL = ['Cabang', 'DJO', 'Outlet/Customer', 'Produk', 'Sales'];

  const CUSTOMERS_BY_BRANCH = typeof SUKUN_CUSTOMERS_BY_BRANCH !== 'undefined'
    ? SUKUN_CUSTOMERS_BY_BRANCH
    : new Map();
  const customerKey = typeof sukunCustomerHash === 'function'
    ? sukunCustomerHash
    : value => value.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);

  const BRANCHES = (typeof SUKUN_BRANCHES !== 'undefined' ? SUKUN_BRANCHES : []).map(branch => {
    const customers = (CUSTOMERS_BY_BRANCH.get(branch.code) || []).map(customer => ({
      id: 'cust-' + customer.code.toLowerCase(),
      code: customer.code,
      name: customer.name,
      color: branch.color
    }));
    const djos = customers.length
      ? [{ name: 'DJO ' + branch.district, customers }]
      : [{
        name: 'DJO ' + branch.district,
        customers: [{
          id: branch.code.toLowerCase() + '-outlet',
          code: 'OUT-' + branch.code,
          name: 'Outlet ' + branch.city,
          color: branch.color
        }]
      }];

    return {
      id: branch.code.toLowerCase(),
      code: branch.code,
      name: branch.name,
      color: branch.color,
      values: { omzet: branch.omzet, qty: branch.qty, transaksi: branch.transaksi },
      djos
    };
  });

  const PRODUCTS = [
    { id: 'prod-special', code: 'SKN-SPC-01', name: 'Sukun Special', color: '#2c2456' },
    { id: 'prod-executive', code: 'SKN-EXE-01', name: 'Sukun Executive', color: '#3d327a' },
    { id: 'prod-premiere', code: 'SKN-PRM-01', name: 'Sukun Premiere', color: '#564aa3' },
    { id: 'prod-kingsize', code: 'SKN-KSF-01', name: 'Sukun Kingsize Filter', color: '#7c70c9' },
    { id: 'prod-2000', code: 'SKN-2000-01', name: 'Sukun 2000', color: '#a79ce6' }
  ];

  const SALES = [
    { id: 'sales-citra', code: 'SLS-01', name: 'Citra M.', color: '#3d327a' },
    { id: 'sales-andi', code: 'SLS-02', name: 'Andi P.', color: '#564aa3' },
    { id: 'sales-eka', code: 'SLS-03', name: 'Eka R.', color: '#7c70c9' },
    { id: 'sales-budi', code: 'SLS-04', name: 'Budi S.', color: '#a79ce6' },
    { id: 'sales-dedi', code: 'SLS-05', name: 'Dedi K.', color: '#a9a2c2' }
  ];

  const METRICS = {
    omzet: { label: 'Omzet', short: 'Omzet' },
    qty: { label: 'Quantity', short: 'Qty' },
    transaksi: { label: 'Transaksi', short: 'Trx' }
  };

  const PRODUCT_WEIGHTS = [0.33, 0.25, 0.18, 0.14, 0.10];
  const SALES_WEIGHT_SETS = [
    [0.28, 0.24, 0.20, 0.16, 0.12],
    [0.25, 0.23, 0.21, 0.17, 0.14],
    [0.30, 0.22, 0.19, 0.16, 0.13]
  ];

  const idrFormat = typeof idr !== 'undefined' ? idr : new Intl.NumberFormat('id-ID');
  const escape = typeof escapeHtml === 'function'
    ? escapeHtml
    : value => String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  const pct = typeof pctText === 'function'
    ? pctText
    : (value, digits = 1) => value.toLocaleString('id-ID', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }) + '%';

  const state = {
    metric: 'omzet',
    branchId: null,
    djoId: null,
    outletId: null,
    productId: null
  };
  const nodes = new Map();
  let roots = [];

  const fmtNumber = value => idrFormat.format(Math.round(value));
  const fmtOmzet = value => value >= 1000
    ? 'Rp ' + (value / 1000).toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' M'
    : 'Rp ' + fmtNumber(value) + ' jt';
  const fmtQty = value => fmtNumber(value) + ' btg';
  const fmtTrx = value => fmtNumber(value) + ' trx';

  const fmtMetric = (value, metric = state.metric) => {
    if (metric === 'qty') return fmtQty(value);
    if (metric === 'transaksi') return fmtTrx(value);
    return fmtOmzet(value);
  };

  const rotate = (list, offset) => {
    const index = offset % list.length;
    return list.slice(index).concat(list.slice(0, index));
  };

  const splitValue = (total, weights) => {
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

  const splitMetrics = (values, weights) => {
    const omzet = splitValue(values.omzet, weights);
    const qty = splitValue(values.qty, weights);
    const transaksi = splitValue(values.transaksi, weights);
    return weights.map((weight, index) => ({
      omzet: omzet[index],
      qty: qty[index],
      transaksi: transaksi[index]
    }));
  };

  const sumValues = items => items.reduce((total, item) => ({
    omzet: total.omzet + item.values.omzet,
    qty: total.qty + item.values.qty,
    transaksi: total.transaksi + item.values.transaksi
  }), { omzet: 0, qty: 0, transaksi: 0 });

  const countOutlets = node => node.level === 2
    ? 1
    : (node.children || []).reduce((total, child) => total + countOutlets(child), 0);

  const makeNode = ({ id, code, name, level, color, values, parentId = null }) => {
    const node = {
      id, code, name, level, color, values, parentId, children: []
    };
    nodes.set(id, node);
    return node;
  };

  const buildData = () => {
    nodes.clear();
    let outletCursor = 0;

    roots = BRANCHES.map((branch, branchIndex) => {
      const branchNode = makeNode({
        id: branch.id,
        code: branch.code,
        name: branch.name,
        level: 0,
        color: branch.color,
        values: branch.values
      });

      const djoWeights = branch.djos.map((djo, djoIndex) => {
        const base = 0.35 + djo.customers.length * 0.45;
        const jitter = 0.88 + ((branchIndex * 7 + djoIndex * 11) % 25) / 100;
        return base * jitter;
      });
      const djoValues = splitMetrics(branch.values, djoWeights);

      branchNode.children = branch.djos.map((djo, djoIndex) => {
        const djoNode = makeNode({
          id: branch.id + '-djo-' + (djoIndex + 1),
          code: 'DJO-' + String(djoIndex + 1).padStart(2, '0'),
          name: djo.name,
          level: 1,
          color: branch.color,
          values: djoValues[djoIndex],
          parentId: branchNode.id
        });

        const outletWeights = djo.customers.map(customer =>
          0.8 + (customerKey(customer.code) % 41) / 100);
        const outletValues = splitMetrics(djoNode.values, outletWeights);

        djoNode.children = outletValues.map((values, outletIndex) => {
          outletCursor += 1;
          const customer = djo.customers[outletIndex];
          const outletNode = makeNode({
            id: customer.id,
            code: customer.code,
            name: customer.name,
            level: 2,
            color: branch.color,
            values,
            parentId: djoNode.id
          });

          const productWeights = rotate(PRODUCT_WEIGHTS, outletCursor - 1);
          const productValues = splitMetrics(outletNode.values, productWeights);

          outletNode.children = PRODUCTS.map((product, productIndex) => {
            const productNode = makeNode({
              id: outletNode.id + '-' + product.id,
              code: product.code,
              name: product.name,
              level: 3,
              color: product.color,
              values: productValues[productIndex],
              parentId: outletNode.id
            });

            const salesWeights = rotate(
              SALES_WEIGHT_SETS[(outletCursor + productIndex) % SALES_WEIGHT_SETS.length],
              productIndex
            );
            const salesValues = splitMetrics(productNode.values, salesWeights);

            productNode.children = SALES.map((sales, salesIndex) => makeNode({
              id: productNode.id + '-' + sales.id,
              code: sales.code,
              name: sales.name,
              level: 4,
              color: sales.color,
              values: salesValues[salesIndex],
              parentId: productNode.id
            }));

            return productNode;
          });

          return outletNode;
        });

        return djoNode;
      });

      return branchNode;
    });
  };

  const findBranch = () => roots.find(branch => branch.id === state.branchId) || null;
  const findDjo = () => {
    const branch = findBranch();
    return branch ? branch.children.find(djo => djo.id === state.djoId) || null : null;
  };
  const findOutlet = () => {
    const djo = findDjo();
    return djo ? djo.children.find(outlet => outlet.id === state.outletId) || null : null;
  };
  const findProduct = () => {
    const outlet = findOutlet();
    return outlet ? outlet.children.find(product => product.id === state.productId) || null : null;
  };

  const currentContext = () => {
    const branch = findBranch();
    const djo = findDjo();
    const outlet = findOutlet();
    const product = findProduct();

    if (product) {
      return { node: product, children: product.children, levelIndex: 4 };
    }
    if (outlet) {
      return { node: outlet, children: outlet.children, levelIndex: 3 };
    }
    if (djo) {
      return { node: djo, children: djo.children, levelIndex: 2 };
    }
    if (branch) {
      return { node: branch, children: branch.children, levelIndex: 1 };
    }
    return {
      node: { id: 'root', name: 'Semua Cabang', values: sumValues(roots), level: -1 },
      children: roots,
      levelIndex: 0
    };
  };

  const childDescription = node => {
    if (node.level === 0) {
      return node.children.length + ' DJO · ' + countOutlets(node) + ' outlet';
    }
    if (node.level === 1) return node.children.length + ' outlet';
    if (node.level === 2) return node.children.length + ' produk';
    if (node.level === 3) return node.children.length + ' sales';
    return 'Sales';
  };

  const secondaryText = values => {
    const parts = [];
    if (state.metric !== 'omzet') parts.push(fmtOmzet(values.omzet));
    if (state.metric !== 'qty') parts.push(fmtQty(values.qty));
    if (state.metric !== 'transaksi') parts.push(fmtTrx(values.transaksi));
    return parts.join(' · ');
  };

  const renderMetricButtons = () => {
    document.querySelectorAll('#breakdownCard [data-bmetric]').forEach(button => {
      button.classList.toggle('active', button.dataset.bmetric === state.metric);
      button.setAttribute('aria-pressed', String(button.dataset.bmetric === state.metric));
    });
  };

  const renderTabs = () => {
    const branch = findBranch();
    const djo = findDjo();
    const outlet = findOutlet();
    const product = findProduct();
    const activeIndex = product ? 4 : outlet ? 3 : djo ? 2 : branch ? 1 : 0;
    const steps = [
      {
        label: 'Cabang',
        name: branch ? branch.name : 'Semua Cabang',
        reachable: true
      },
      {
        label: 'DJO',
        name: djo ? djo.name : branch ? 'Pilih DJO' : 'Pilih cabang dulu',
        reachable: Boolean(branch)
      },
      {
        label: 'Outlet/Customer',
        name: outlet ? outlet.name : djo ? 'Pilih outlet' : 'Pilih DJO dulu',
        reachable: Boolean(djo)
      },
      {
        label: 'Produk',
        name: product ? product.name : outlet ? 'Pilih produk' : 'Pilih outlet dulu',
        reachable: Boolean(outlet)
      },
      {
        label: 'Sales',
        name: product ? product.children.length + ' sales' : 'Pilih produk dulu',
        reachable: Boolean(product)
      }
    ];

    document.getElementById('breakdownPath').innerHTML = steps.map((step, index) => {
      const classes = ['breakdown-tab'];
      if (index === activeIndex) classes.push('active');
      if (!step.reachable) classes.push('is-disabled');
      const separator = index
        ? '<span class="breakdown-sep" aria-hidden="true">›</span>'
        : '';

      return separator + `
        <button type="button" class="${classes.join(' ')}" data-tab="${index}"
          ${step.reachable ? '' : 'disabled'} aria-current="${index === activeIndex ? 'step' : 'false'}">
          <span class="breakdown-tab-index" aria-hidden="true">${index + 1}</span>
          <span class="breakdown-tab-copy">
            <b>${escape(step.label)}</b>
            <small>${escape(step.name)}</small>
          </span>
        </button>`;
    }).join('');
  };

  const renderSummary = context => {
    const total = context.node.values;
    const childLabel = LEVEL_CHILD_LABEL[context.levelIndex];
    const stats = [
      { label: 'Omzet', value: fmtOmzet(total.omzet), tone: 'amber' },
      { label: 'Quantity', value: fmtQty(total.qty), tone: 'teal' },
      { label: 'Transaksi', value: fmtTrx(total.transaksi), tone: 'rose' },
      { label: 'Jumlah ' + childLabel, value: fmtNumber(context.children.length), tone: 'indigo' }
    ];

    document.getElementById('breakdownSummary').innerHTML = stats.map(stat => `
      <div class="breakdown-stat ${stat.tone}">
        <span>${stat.label}</span>
        <b>${stat.value}</b>
      </div>`).join('');
  };

  const renderCards = context => {
    const total = context.node.values[state.metric] || 1;
    const rows = context.children
      .slice()
      .sort((a, b) => b.values[state.metric] - a.values[state.metric]);

    if (!rows.length) {
      document.getElementById('breakdownGrid').innerHTML = `
        <div class="breakdown-empty">
          <b>Belum ada data turunan</b>
          <p>Pilih cabang lain atau kembali ke level sebelumnya.</p>
        </div>`;
      return;
    }

    document.getElementById('breakdownGrid').innerHTML = rows.map(node => {
      const share = node.values[state.metric] / total * 100;
      const canDrill = node.level < 4;
      const tag = canDrill ? 'button' : 'span';
      const attrs = canDrill
        ? `type="button" data-breakdown-id="${escape(node.id)}" aria-label="Buka ${escape(node.name)}"`
        : '';
      const levelName = LEVELS[node.level];
      const foot = canDrill
        ? `Drill down <span aria-hidden="true">›</span>`
        : 'Sales';

      return `
        <${tag} class="breakdown-item ${canDrill ? 'is-drill' : 'is-leaf'}" ${attrs} style="--accent:${node.color}">
          <span class="breakdown-item-top">
            <span class="breakdown-code">${escape(node.code)}</span>
            <span class="breakdown-level">${levelName}</span>
          </span>
          <span class="breakdown-name">${escape(node.name)}</span>
          <span class="breakdown-main">${fmtMetric(node.values[state.metric])}</span>
          <span class="breakdown-sub">${secondaryText(node.values)}</span>
          <span class="progress"><i style="width:${Math.min(100, share).toFixed(1)}%;background:${node.color}"></i></span>
          <span class="breakdown-foot">
            <span>${pct(share)} dari ${escape(context.node.name)}</span>
            <span>${foot}</span>
          </span>
          ${canDrill ? `<span class="breakdown-entities">${childDescription(node)}</span>` : ''}
        </${tag}>`;
    }).join('');
  };

  const renderTable = context => {
    const total = context.node.values[state.metric] || 1;
    const childLabel = LEVEL_CHILD_LABEL[context.levelIndex];
    const canDrill = context.children.some(node => node.level < 4);
    const rows = context.children
      .slice()
      .sort((a, b) => b.values[state.metric] - a.values[state.metric]);

    document.getElementById('breakdownTableHead').innerHTML = `
      <tr>
        <th>${childLabel}</th>
        <th class="num ${state.metric === 'omzet' ? 'is-focus' : ''}">Omzet</th>
        <th class="num ${state.metric === 'qty' ? 'is-focus' : ''}">Quantity</th>
        <th class="num ${state.metric === 'transaksi' ? 'is-focus' : ''}">Transaksi</th>
        <th>Share</th>
        ${canDrill ? '<th class="num">Aksi</th>' : ''}
      </tr>`;

    document.getElementById('breakdownTableBody').innerHTML = rows.length
      ? rows.map(node => {
        const share = node.values[state.metric] / total * 100;
        const rowAttrs = node.level < 4
          ? `class="clickable" data-breakdown-id="${escape(node.id)}"`
          : '';
        const action = node.level < 4
          ? `<td class="num"><button type="button" class="btn ghost sm breakdown-view" data-breakdown-id="${escape(node.id)}">Lihat</button></td>`
          : '';

        return `
          <tr ${rowAttrs}>
            <td>
              <span class="breakdown-table-name">
                <i class="breakdown-dot" style="background:${node.color}"></i>
                <span><b>${escape(node.name)}</b><small>${escape(node.code)} · ${childDescription(node)}</small></span>
              </span>
            </td>
            <td class="num ${state.metric === 'omzet' ? 'is-focus' : ''}">${fmtOmzet(node.values.omzet)}</td>
            <td class="num ${state.metric === 'qty' ? 'is-focus' : ''}">${fmtQty(node.values.qty)}</td>
            <td class="num ${state.metric === 'transaksi' ? 'is-focus' : ''}">${fmtTrx(node.values.transaksi)}</td>
            <td>
              <span class="breakdown-share">
                <span class="progress"><i style="width:${Math.min(100, share).toFixed(1)}%;background:${node.color}"></i></span>
                <b>${pct(share)}</b>
              </span>
            </td>
            ${action}
          </tr>`;
      }).join('')
      : `<tr><td colspan="${canDrill ? 6 : 5}"><div class="empty">Belum ada data turunan.</div></td></tr>`;

    const totals = sumValues(rows);
    document.getElementById('breakdownTableFoot').innerHTML = rows.length ? `
      <tr class="total-row">
        <td>Total ${childLabel}</td>
        <td class="num">${fmtOmzet(totals.omzet)}</td>
        <td class="num">${fmtQty(totals.qty)}</td>
        <td class="num">${fmtTrx(totals.transaksi)}</td>
        <td>100,0%</td>
        ${canDrill ? '<td></td>' : ''}
      </tr>` : '';

    document.getElementById('breakdownFoot').textContent =
      'Menampilkan ' + rows.length + ' ' + childLabel.toLowerCase() + ' pada ' + context.node.name;
  };

  const render = () => {
    const context = currentContext();
    renderMetricButtons();
    renderTabs();
    renderSummary(context);
    renderCards(context);
    renderTable(context);
  };

  const drillTo = id => {
    const node = nodes.get(id);
    if (!node || node.level >= 4) return;

    if (node.level === 0) {
      state.branchId = node.id;
      state.djoId = null;
      state.outletId = null;
      state.productId = null;
    } else if (node.level === 1) {
      state.djoId = node.id;
      state.outletId = null;
      state.productId = null;
    } else if (node.level === 2) {
      state.outletId = node.id;
      state.productId = null;
    } else if (node.level === 3) {
      state.productId = node.id;
    }
    render();
  };

  const setTab = tab => {
    if (tab <= 0) {
      state.branchId = null;
      state.djoId = null;
      state.outletId = null;
      state.productId = null;
    } else if (tab === 1) {
      state.djoId = null;
      state.outletId = null;
      state.productId = null;
    } else if (tab === 2) {
      state.outletId = null;
      state.productId = null;
    } else if (tab === 3) {
      state.productId = null;
    }
    render();
  };

  const createSection = () => {
    const content = document.querySelector('.content');
    if (!content || document.getElementById('breakdownCard')) return null;

    const section = document.createElement('section');
    section.className = 'card breakdown-card';
    section.id = 'breakdownCard';
    section.setAttribute('aria-labelledby', 'breakdownTitle');
    section.innerHTML = `
      <div class="card-head">
        <div>
          <h2 id="breakdownTitle">Breakdown Distribusi</h2>
          <p>Telusuri kontribusi Cabang → DJO → Outlet/Customer → Produk → Sales.</p>
        </div>
        <div class="card-tools">
          <div class="segmented breakdown-metric" role="group" aria-label="Metrik breakdown">
            <button type="button" data-bmetric="omzet" class="active" aria-pressed="true">Omzet</button>
            <button type="button" data-bmetric="qty" aria-pressed="false">Quantity</button>
            <button type="button" data-bmetric="transaksi" aria-pressed="false">Transaksi</button>
          </div>
          <a class="btn ghost sm" href="admin/products.html">
            <svg class="icon" aria-hidden="true"><use href="#i-package"/></svg>Kelola Produk
          </a>
        </div>
      </div>
      <div class="breakdown-tabs" id="breakdownPath" aria-label="Tahap breakdown"></div>
      <div class="breakdown-summary" id="breakdownSummary"></div>
      <div class="breakdown-grid" id="breakdownGrid"></div>
      <div class="table-wrap">
        <table class="table detail-table breakdown-table">
          <thead id="breakdownTableHead"></thead>
          <tbody id="breakdownTableBody"></tbody>
          <tfoot id="breakdownTableFoot"></tfoot>
        </table>
      </div>
      <div class="table-foot">
        <span id="breakdownFoot"></span>
        <span>Klik kartu atau baris untuk drill-down</span>
      </div>`;

    section.addEventListener('click', event => {
      const metricButton = event.target.closest('[data-bmetric]');
      if (metricButton) {
        state.metric = metricButton.dataset.bmetric;
        render();
        return;
      }

      const tab = event.target.closest('[data-tab]');
      if (tab) {
        setTab(Number(tab.dataset.tab));
        return;
      }

      const target = event.target.closest('[data-breakdown-id]');
      if (target) drillTo(target.dataset.breakdownId);
    });

    content.appendChild(section);
    return section;
  };

  const init = () => {
    if (!document.querySelector('.content')) return;
    buildData();
    if (!createSection()) return;
    render();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
