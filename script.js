// ── CLEAR NOTIFS ──
function clearNotifs() {
  const list = document.getElementById('notif-list');
  if (!list) return;
  list.innerHTML = '<div style="padding:1rem 0;font-size:13px;color:var(--gray2);text-align:center;font-family:var(--mono);">읽은 알림 없음</div>';
  // remove red badges from nav
  document.querySelectorAll('.nav-badge').forEach(b => b.remove());
  showToast('알림을 모두 읽었습니다.');
}

// ── THEME ──
window.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');

  // 버튼 요소가 정상적으로 로드되었을 때만 트리거 실행 (런타임 에러 가드)
  if (themeBtn) {
    function setTheme(t) {
      html.setAttribute('data-theme', t);
      themeBtn.textContent = t === 'dark' ? '🌙' : '☀️';
      localStorage.setItem('kdar-theme', t);
    }

    themeBtn.addEventListener('click', () => {
      // 데이터 속성이 없거나 light인 경우 dark로, 그렇지 않으면 light로 전환
      const currentTheme = html.getAttribute('data-theme');
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    // 1. 저장된 테마 세션 검사 후 복원
    const saved = localStorage.getItem('kdar-theme');
    if (saved) {
      setTheme(saved);
    } else {
      // 2. 저장된 테마가 없다면 현재 HTML 속성이나 OS 설정을 기반으로 기본값 지정
      const current = html.getAttribute('data-theme') || 'dark';
      setTheme(current);
    }
  }
});
// restore saved theme
const saved = localStorage.getItem('kdar-theme');
if (saved) setTheme(saved);

// ── NAVIGATION ──
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // match nav item by page key
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.getAttribute('onclick') && n.getAttribute('onclick').includes("'" + page + "'")) {
      n.classList.add('active');
    }
  });
  window.scrollTo(0, 0);
  if (window.innerWidth <= 900) closeSidebar();
}

// ── TABS ──
function switchTab(btn, tabId) {
  document.querySelectorAll('.feed-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  ['tab-latest','tab-statement','tab-event'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = (id === tabId) ? 'block' : 'none';
  });
}

// ── COMMUNITY MSG ──
function communityMsg() {
  showToast('커뮤니티 기능 준비 중입니다.');
}

// ── TOAST ──
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  hamburger.classList.remove('open');
}

hamburger.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  overlay.classList.toggle('show', open);
  hamburger.classList.toggle('open', open);
});
overlay.addEventListener('click', closeSidebar);

// ── SEARCH ──
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.value.trim()) {
    showToast('검색: "' + e.target.value + '" — 준비 중입니다.');
  }
});
