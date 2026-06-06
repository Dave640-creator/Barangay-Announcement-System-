// ============================================================
// BARANGAY SYSTEM — APP.JS
// ============================================================

function showToast(msg, type='info', duration=3400) {
  const icons={success:'✅',danger:'❌',warning:'⚠️',info:'ℹ️'};
  const c=document.getElementById('toastContainer'); if(!c) return;
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<span class="toast-icon">${icons[type]||'ℹ️'}</span><span class="toast-msg">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
  c.appendChild(t); setTimeout(()=>t.remove(),duration);
}

function openModal(id){ const m=document.getElementById(id); if(m){m.classList.add('open');document.body.style.overflow='hidden';} }
function closeModal(id){ const m=document.getElementById(id); if(m){m.classList.remove('open');document.body.style.overflow='';} }
document.addEventListener('click',e=>{ if(e.target.classList.contains('modal-overlay')){e.target.classList.remove('open');document.body.style.overflow='';} });

function switchTab(groupId, tabId) {
  const g=document.getElementById(groupId); if(!g) return;
  g.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===tabId));
  g.querySelectorAll('.tab-content').forEach(c=>c.classList.toggle('active',c.id===tabId));
}

function buildSidebar(activePage) {
  if (!AppState.loadSession()) { window.location.href='index.html'; return; }
  const user=AppState.currentUser;
  const isAdmin=AppState.isAdmin();
  const unread=AppState.getUnreadCount();

  const allNav=[
    {page:'dashboard',     icon:'⊞', label:'Dashboard',         section:'main'},
    {page:'announcements', icon:'◈', label:'Announcements',      section:'main'},
    {page:'alerts',        icon:'◉', label:'Alert Management',   section:'main', adminOnly:true},
    {page:'notifications', icon:'◎', label:'Notifications',      section:'main', badge:unread},
    {page:'responses',     icon:'◇', label:'Community Responses',section:'engagement'},
    {page:'feedback',      icon:'◻', label:'Feedback',           section:'engagement'},
    {page:'analytics',     icon:'▨', label:'Analytics',          section:'reports', adminOnly:true},
    {page:'reports',       icon:'▤', label:'Reports',            section:'reports', adminOnly:true},
    {page:'users',         icon:'◈', label:'User Management',    section:'admin', adminOnly:true},
  ];
  const sections={main:'Navigation',engagement:'Community',reports:'Data & Reports',admin:'Administration'};
  const filtered=allNav.filter(n=>!n.adminOnly||isAdmin);

  let lastSection='', navHTML='';
  filtered.forEach(n=>{
    if(n.section!==lastSection){ navHTML+=`<div class="nav-section-label">${sections[n.section]}</div>`; lastSection=n.section; }
    const badge=n.badge?`<span class="nav-badge">${n.badge}</span>`:'';
    navHTML+=`<a class="nav-item${activePage===n.page?' active':''}" href="${n.page}.html">
      <span class="nav-icon">${n.icon}</span><span>${n.label}</span>${badge}</a>`;
  });

  const roleMeta=Utils.getRoleMeta(user.role);
  document.getElementById('sidebarNav').innerHTML=navHTML;
  document.getElementById('sidebarUserName').textContent=user.name;
  document.getElementById('sidebarUserRole').textContent=roleMeta.label;
  document.getElementById('sidebarAvatar').textContent=user.avatar;
  if(isAdmin) document.querySelectorAll('.admin-only').forEach(el=>el.style.display='');
}

function buildTopbar(title, subtitle) {
  const t=document.getElementById('topbarTitle');
  const s=document.getElementById('topbarSubtitle');
  if(t) t.textContent=title;
  if(s) s.textContent=subtitle||'';
  const unread=AppState.getUnreadCount();
  const dot=document.getElementById('notifDot');
  if(dot) dot.style.display=unread>0?'block':'none';
}

const SIDEBAR_HTML=`
<aside class="sidebar" id="sidebar">
  <div class="sidebar-header">
    <div class="sidebar-logo">
      <div class="sidebar-logo-icon">🏛️</div>
      <div class="sidebar-logo-text">
        <h2>Brgy. San Jose</h2>
        <span>Information System</span>
      </div>
    </div>
  </div>
  <nav class="sidebar-nav" id="sidebarNav"></nav>
  <div class="sidebar-footer">
    <div class="sidebar-user">
      <div class="sidebar-avatar" id="sidebarAvatar"></div>
      <div class="sidebar-user-info">
        <h4 id="sidebarUserName"></h4>
        <span id="sidebarUserRole"></span>
      </div>
      <button class="sidebar-logout" onclick="AppState.logout()" title="Logout">⏻</button>
    </div>
  </div>
</aside>`;

const TOPBAR_HTML=`
<header class="topbar">
  <div style="flex:1">
    <div class="topbar-title" id="topbarTitle">Dashboard</div>
    <span id="topbarSubtitle" style="font-size:.72rem;color:var(--ink-lt);font-weight:400"></span>
  </div>
  <div class="topbar-actions">
    <button class="topbar-btn" onclick="window.location.href='notifications.html'" title="Notifications">
      🔔<span class="notif-dot" id="notifDot" style="display:none"></span>
    </button>
    <button class="topbar-btn" onclick="window.location.href='dashboard.html'" title="Home">⌂</button>
  </div>
</header>`;

function injectLayout(activePage, title, subtitle) {
  const st=document.getElementById('sidebarMount'); if(st) st.innerHTML=SIDEBAR_HTML;
  const tt=document.getElementById('topbarMount');  if(tt) tt.innerHTML=TOPBAR_HTML;
  document.body.insertAdjacentHTML('beforeend','<div class="toast-container" id="toastContainer"></div>');
  buildSidebar(activePage);
  buildTopbar(title, subtitle);
}

function confirmAction(msg, onConfirm) { if(confirm(msg)) onConfirm(); }
function filterList(items, query, fields) {
  if(!query) return items;
  const q=query.toLowerCase();
  return items.filter(item=>fields.some(f=>(item[f]||'').toString().toLowerCase().includes(q)));
}
