// 26127329
// Ha Thien Nhan
// 26C10

// ==================== GIAO DIỆN SÁNG / TỐI ====================
// Việc đặt data-theme lúc tải trang nằm trong <head> của index.html (để không bị nháy màu).
// File này lo nút chuyển, ghi nhớ lựa chọn và theo dõi cài đặt của hệ điều hành.

const THEME_KEY = 'signora-theme';
const THEME_COLORS = { light: '#f5f8fc', dark: '#07101f' };

function getSavedTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch (e) {
    return null; // trình duyệt chặn localStorage
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[theme]);

  const btn = document.getElementById('themeToggle');
  if (btn) {
    const next = theme === 'dark' ? 'sáng' : 'tối';
    btn.setAttribute('aria-label', 'Chuyển sang giao diện ' + next);
    btn.setAttribute('title', 'Chuyển sang giao diện ' + next);
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';

  const root = document.documentElement;
  root.classList.add('theme-anim');
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* bỏ qua */ }
  setTimeout(() => root.classList.remove('theme-anim'), 450);
}

function initTheme() {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', toggleTheme);

  // Đồng bộ nhãn nút với trạng thái đã đặt trong <head>
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  // Nếu người dùng chưa tự chọn, theo cài đặt sáng/tối của hệ điều hành
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  if (mq) {
    const onChange = (e) => { if (!getSavedTheme()) applyTheme(e.matches ? 'dark' : 'light'); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
}
