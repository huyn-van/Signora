// ==================== GIAO DIỆN: trạng thái, thông báo camera, top-3 ====================

// Vệt sáng đi theo con trỏ chuột
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// Viên thuốc trạng thái trên thanh điều hướng
function setStatus(type, text) {
  statusDot.className = 'status-dot ' + type;
  statusText.innerText = text;
}

// ----- Thanh thông báo ngay trên khung camera -----
const ICONS = { info: '✋', warn: '⚠️', bad: '🚫', ok: '✅' };
let lastCamKey = '';
let lastCamChange = 0;

function setCam(type, title, detail) {
  const key = type + title + (detail || '');
  if (key === lastCamKey) return;
  const now = Date.now();
  // tắt camera (type rỗng) thì đổi ngay; còn lại giãn tối thiểu 300ms giữa 2 lần đổi
  if (type && now - lastCamChange < 300) return;
  lastCamChange = now;
  lastCamKey = key;
  if (!type) { camStatusEl.className = 'cam-status'; return; }
  camStatusEl.className = 'cam-status show ' + type;
  camIcoEl.textContent = ICONS[type];
  camMsgEl.innerHTML = title + (detail ? '<small>' + detail + '</small>' : '');
}

// Đưa khung kết quả về trạng thái chờ
function showIdle() {
  resultEl.innerText = '--';
  confValueEl.innerText = '0.0%';
  confBarEl.style.width = '0%';
  holdFillEl.style.width = '0%';
  top3El.innerHTML = '';
}

// Hiển thị 3 dự đoán có xác suất cao nhất
function renderTop3(probs) {
  const top = Array.from(probs)
    .map((p, i) => ({ p, label: CLASSES[i] || ('#' + i) }))
    .sort((a, b) => b.p - a.p)
    .slice(0, 3);
  top3El.innerHTML = top.map(t => {
    const pct = (t.p * 100).toFixed(1);
    return `<div class="top3-row"><span>${t.label}</span><div class="bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div>`;
  }).join('');
}
