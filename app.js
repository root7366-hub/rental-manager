const TENANTS_KEY = 'rental-tenants';

// 세입자 데이터 로드/저장
function loadTenants() {
  try { const d = JSON.parse(localStorage.getItem(TENANTS_KEY)); return d && d.length ? d : null; }
  catch { return null; }
}
function saveTenants(data) { localStorage.setItem(TENANTS_KEY, JSON.stringify(data)); }

let tenants = loadTenants() || [...sampleTenants];
if (!loadTenants()) saveTenants(tenants);

// 페이지 전환
function switchPage(page) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById('page-' + page).style.display = '';
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === page));
}

// ===== 임대료 페이지 =====
function initRentFilters() {
  const gus = [...new Set(rentData.map(r => r.gu))].sort();
  const sel = document.getElementById('rentGu');
  gus.forEach(g => { const o = document.createElement('option'); o.value = g; o.textContent = g; sel.appendChild(o); });
}

function renderRent() {
  const type = document.getElementById('rentType').value;
  const gu = document.getElementById('rentGu').value;
  const sort = document.getElementById('rentSort').value;

  let data = rentData.filter(r => {
    if (type !== 'all' && r.type !== type) return false;
    if (gu !== 'all' && r.gu !== gu) return false;
    return true;
  });

  if (sort === 'monthly-desc') data.sort((a, b) => b.monthly - a.monthly);
  else if (sort === 'monthly-asc') data.sort((a, b) => a.monthly - b.monthly);
  else if (sort === 'deposit-desc') data.sort((a, b) => b.deposit - a.deposit);
  else data.sort((a, b) => a.gu.localeCompare(b.gu));

  // 요약
  const avgMonthly = data.length ? Math.round(data.reduce((s, r) => s + r.monthly, 0) / data.length) : 0;
  const avgDeposit = data.length ? Math.round(data.reduce((s, r) => s + r.deposit, 0) / data.length) : 0;
  const avgMaint = data.length ? Math.round(data.reduce((s, r) => s + r.maintenance, 0) / data.length) : 0;
  document.getElementById('rentSummary').innerHTML = `
    <div class="summary-card"><div class="label">평균 보증금</div><div class="value">${avgDeposit.toLocaleString()}만</div></div>
    <div class="summary-card"><div class="label">평균 월세</div><div class="value">${avgMonthly}만</div></div>
    <div class="summary-card"><div class="label">평균 관리비</div><div class="value">${avgMaint}만</div></div>
    <div class="summary-card"><div class="label">검색 결과</div><div class="value">${data.length}건</div></div>`;

  // 카드
  const colors = { '원룸': '#3b82f6', '다중주택': '#8b5cf6', '다가구': '#f59e0b' };
  document.getElementById('rentGrid').innerHTML = data.map(r => `
    <div class="rent-card" style="border-left-color:${colors[r.type] || '#3b82f6'}">
      <div class="rc-header">
        <span class="rc-gu">${r.gu}</span>
        <span class="rc-type" style="background:${colors[r.type]}22;color:${colors[r.type]}">${r.type}</span>
      </div>
      <div class="rc-row"><span class="rc-label">보증금</span><span class="rc-value">${r.deposit.toLocaleString()}만원</span></div>
      <div class="rc-row"><span class="rc-label">월세</span><span class="rc-value highlight">${r.monthly}만원</span></div>
      <div class="rc-row"><span class="rc-label">관리비</span><span class="rc-value">${r.maintenance}만원</span></div>
      <div class="rc-row"><span class="rc-label">면적</span><span class="rc-value">${r.area}</span></div>
    </div>`).join('');
}

// ===== 세입자 관리 페이지 =====
function getTenantStatus(t) {
  const today = new Date();
  const end = new Date(t.end);
  const diff = (end - today) / (1000 * 60 * 60 * 24);
  if (end < today) return 'ended';
  if (t.payStatus === 'overdue') return 'overdue';
  if (diff <= 30) return 'expiring';
  return 'active';
}

const statusLabels = { active: '계약중', expiring: '만료임박', overdue: '연체', ended: '계약종료' };
const badgeClass = { active: 'badge-active', expiring: 'badge-expiring', overdue: 'badge-overdue', ended: 'badge-ended' };

function initTenantFilters() {
  const buildings = [...new Set(tenants.map(t => t.building))].sort();
  const sel = document.getElementById('tenantBuilding');
  sel.innerHTML = '<option value="all">전체 건물</option>';
  buildings.forEach(b => { const o = document.createElement('option'); o.value = b; o.textContent = b; sel.appendChild(o); });
}

function renderTenants() {
  const q = document.getElementById('tenantSearch').value.toLowerCase();
  const status = document.getElementById('tenantStatus').value;
  const building = document.getElementById('tenantBuilding').value;

  let data = tenants.filter(t => {
    const s = getTenantStatus(t);
    if (q && !t.name.includes(q) && !t.room.includes(q) && !t.phone.includes(q) && !t.building.toLowerCase().includes(q)) return false;
    if (status !== 'all' && s !== status) return false;
    if (building !== 'all' && t.building !== building) return false;
    return true;
  });

  // 통계
  const all = tenants.map(t => ({ ...t, status: getTenantStatus(t) }));
  const active = all.filter(t => t.status === 'active').length;
  const expiring = all.filter(t => t.status === 'expiring').length;
  const overdue = all.filter(t => t.status === 'overdue').length;
  const totalMonthly = all.filter(t => t.status !== 'ended').reduce((s, t) => s + t.monthly, 0);

  document.getElementById('tenantStats').innerHTML = `
    <div class="stat-card ok"><div class="s-num">${active}</div><div class="s-label">계약중</div></div>
    <div class="stat-card warn"><div class="s-num">${expiring}</div><div class="s-label">만료임박</div></div>
    <div class="stat-card danger"><div class="s-num">${overdue}</div><div class="s-label">연체</div></div>
    <div class="stat-card"><div class="s-num">${totalMonthly.toLocaleString()}만</div><div class="s-label">월 임대수입</div></div>`;

  // 테이블
  const tbody = document.getElementById('tenantBody');
  document.getElementById('tenantEmpty').style.display = data.length ? 'none' : '';
  document.querySelector('.tenant-table-wrap').style.display = data.length ? '' : 'none';

  tbody.innerHTML = data.map(t => {
    const s = getTenantStatus(t);
    return `<tr>
      <td><div class="t-name">${t.name}</div><div class="t-phone">${t.phone}</div></td>
      <td>${t.building} ${t.room}</td>
      <td>${t.type}</td>
      <td>${t.deposit.toLocaleString()}만</td>
      <td style="font-weight:600;color:#e11d48;">${t.monthly}만</td>
      <td>${t.maintenance}만</td>
      <td style="font-size:0.8rem;">${t.start} ~ ${t.end}</td>
      <td><span class="badge ${badgeClass[s]}">${statusLabels[s]}</span></td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="editTenant('${t.id}')">수정</button>
        <button class="btn btn-sm btn-danger" onclick="deleteTenant('${t.id}')">삭제</button>
        ${s === 'overdue' ? `<button class="btn btn-sm btn-success" onclick="markPaid('${t.id}')">납부</button>` : ''}
      </td>
    </tr>`;
  }).join('');
}

// 모달
function openTenantModal(id) {
  document.getElementById('tenantOverlay').classList.add('open');
  document.getElementById('modalTitle').textContent = id ? '세입자 수정' : '세입자 등록';
  document.getElementById('formSubmitBtn').textContent = id ? '수정' : '등록';
  if (id) {
    const t = tenants.find(x => x.id === id);
    if (!t) return;
    document.getElementById('tf-id').value = t.id;
    document.getElementById('tf-name').value = t.name;
    document.getElementById('tf-phone').value = t.phone;
    document.getElementById('tf-building').value = t.building;
    document.getElementById('tf-room').value = t.room;
    document.getElementById('tf-type').value = t.type;
    document.getElementById('tf-deposit').value = t.deposit;
    document.getElementById('tf-monthly').value = t.monthly;
    document.getElementById('tf-maintenance').value = t.maintenance;
    document.getElementById('tf-start').value = t.start;
    document.getElementById('tf-end').value = t.end;
    document.getElementById('tf-memo').value = t.memo || '';
  } else {
    document.getElementById('tenantForm').reset();
    document.getElementById('tf-id').value = '';
    document.getElementById('tf-maintenance').value = 0;
  }
}

function closeTenantModal() { document.getElementById('tenantOverlay').classList.remove('open'); }

function saveTenant(e) {
  e.preventDefault();
  const id = document.getElementById('tf-id').value;
  const data = {
    id: id || 't' + Date.now(),
    name: document.getElementById('tf-name').value.trim(),
    phone: document.getElementById('tf-phone').value.trim(),
    building: document.getElementById('tf-building').value.trim(),
    room: document.getElementById('tf-room').value.trim(),
    type: document.getElementById('tf-type').value,
    deposit: +document.getElementById('tf-deposit').value,
    monthly: +document.getElementById('tf-monthly').value,
    maintenance: +document.getElementById('tf-maintenance').value,
    start: document.getElementById('tf-start').value,
    end: document.getElementById('tf-end').value,
    memo: document.getElementById('tf-memo').value.trim(),
    payStatus: 'paid'
  };
  if (id) {
    const idx = tenants.findIndex(t => t.id === id);
    if (idx >= 0) { data.payStatus = tenants[idx].payStatus; tenants[idx] = data; }
  } else {
    tenants.push(data);
  }
  saveTenants(tenants);
  closeTenantModal();
  initTenantFilters();
  renderTenants();
}

function editTenant(id) { openTenantModal(id); }

function deleteTenant(id) {
  if (!confirm('정말 삭제하시겠습니까?')) return;
  tenants = tenants.filter(t => t.id !== id);
  saveTenants(tenants);
  initTenantFilters();
  renderTenants();
}

function markPaid(id) {
  const t = tenants.find(x => x.id === id);
  if (t) { t.payStatus = 'paid'; saveTenants(tenants); renderTenants(); }
}

// 초기화
initRentFilters();
renderRent();
initTenantFilters();
renderTenants();
