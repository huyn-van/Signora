// ==================== NHẬN DIỆN: xử lý kết quả MediaPipe mỗi khung hình ====================

// Trạng thái "giữ yên tay để ghép chữ"
let stableLabel = "";
let stableCount = 0;
let lastAddedTime = 0;

// Trạng thái theo dõi bàn tay (được camera.js khởi tạo khi bật camera)
let lastHandTime = 0;
let noHandSince = 0;

// Dừng đếm "giữ yên" và đưa thanh tiến trình về 0
function resetHold() {
  stableCount = 0;
  holdFillEl.style.width = '0%';
}

// Gọi mỗi khi AI đủ tự tin: đếm số khung giữ yên, đủ thì ghép chữ vào văn bản
function handleAutoType(label) {
  if (label === stableLabel) {
    stableCount++;
  } else {
    stableLabel = label;
    stableCount = 1;
  }
  holdFillEl.style.width = Math.min(100, (stableCount / STABLE_FRAMES) * 100) + '%';

  const now = Date.now();
  if (stableCount >= STABLE_FRAMES && (now - lastAddedTime > COOLDOWN_MS)) {
    appendLabel(label);
    lastAddedTime = now;
    resetHold();
  }
}

// Xử lý khi không thấy bàn tay nào
function handleNoHand() {
  warningBanner.style.display = 'none';
  showIdle();
  stableCount = 0;
  const now = Date.now();
  // chờ ~0.6s mới báo để tránh nhấp nháy khi tay mất dấu thoáng qua
  if (now - lastHandTime > 600) {
    if (now - lastHandTime > 6000) {
      setCam('warn', 'Vẫn chưa thấy bàn tay nào', 'Thử bật thêm đèn, tránh ngược sáng, dùng nền đơn giản và đưa tay ra giữa khung');
    } else {
      setCam('info', 'Hãy giơ một bàn tay vào khung hình', 'Cách camera khoảng 40–60 cm');
    }
  }
}

function onResults(results) {
  if (!running) return;

  // Canvas theo đúng kích thước khung hình camera (tránh méo trên điện thoại)
  if (results.image.width && canvasEl.width !== results.image.width) {
    canvasEl.width = results.image.width;
    canvasEl.height = results.image.height;
  }

  ctx.save();
  ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
  ctx.drawImage(results.image, 0, 0, canvasEl.width, canvasEl.height);

  const multiLandmarks = results.multiHandLandmarks;

  // --- Không có tay ---
  if (!multiLandmarks || multiLandmarks.length === 0) {
    handleNoHand();
    ctx.restore();
    return;
  }
  lastHandTime = Date.now();

  // --- Có 2 tay: tạm dừng dự đoán ---
  if (multiLandmarks.length > 1) {
    warningBanner.style.display = 'none';
    resultEl.innerText = '!';
    top3El.innerHTML = '';
    resetHold();
    setCam('bad', 'Phát hiện 2 bàn tay', 'Hạ một tay xuống, chỉ dùng 1 bàn tay để làm ký hiệu');
    ctx.restore();
    return;
  }

  // --- Đúng 1 tay: vẽ khung xương bàn tay ---
  warningBanner.style.display = 'none';
  const landmarks = multiLandmarks[0];
  drawConnectors(ctx, landmarks, HAND_CONNECTIONS, { color: '#8fd0e0', lineWidth: 3 });
  drawLandmarks(ctx, landmarks, { color: '#ff5b3a', lineWidth: 1, radius: 4 });
  ctx.restore();

  // --- Kiểm tra vị trí / kích thước tay ---
  const geo = handGeometry(landmarks);
  if (geo.clipped) {
    resultEl.innerText = '?';
    top3El.innerHTML = '';
    resetHold();
    setCam('warn', 'Bàn tay bị cắt khỏi khung hình', 'Lùi ra xa hơn hoặc dời tay vào giữa để thấy trọn cả bàn tay');
    return;
  }
  if (geo.size < MIN_HAND_SIZE) {
    resultEl.innerText = '?';
    top3El.innerHTML = '';
    resetHold();
    setCam('warn', 'Tay đang quá xa camera', 'Đưa tay lại gần hơn (khoảng 40–60 cm)');
    return;
  }

  // --- Dự đoán ---
  const handedness = results.multiHandedness[0].label;
  const features = buildFeatures(landmarks, handedness);
  const { probs, label, conf } = predictSign(features);

  confValueEl.innerText = conf.toFixed(1) + '%';
  confBarEl.style.width = conf.toFixed(1) + '%';
  renderTop3(probs);

  if (conf >= CONF_THRESHOLD) {
    resultEl.innerText = label;
    const autoOn = autoTypeToggleEl.checked;
    setCam('ok', 'Nhận diện: <b>' + label + '</b>', autoOn ? 'Giữ yên tay để ghép chữ vào văn bản' : null);

    if (autoOn) {
      handleAutoType(label);
    } else {
      holdFillEl.style.width = '0%';
    }
  } else {
    resultEl.innerText = '?';
    resetHold();
    setCam('warn', 'AI chưa chắc đây là ký hiệu nào', 'Chỉnh lại ngón tay cho giống hình ASL chuẩn, giữ tay thẳng về phía camera và đủ sáng');
  }
}
