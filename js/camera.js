// ==================== CAMERA & MEDIAPIPE HANDS ====================

let hands = null;
let camera = null;
let running = false;

function friendlyError(err) {
  const name = err && err.name;
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') return 'Bạn chưa cho phép dùng camera';
  if (name === 'NotFoundError') return 'Không tìm thấy camera';
  if (name === 'NotReadableError') return 'Camera đang được app khác sử dụng';
  if (!window.isSecureContext) return 'Cần mở trang bằng https hoặc localhost';
  return err && err.message ? err.message : 'Lỗi: ' + err;
}

// Được gọi từ nút "Bật Webcam & Bắt đầu" trong index.html
async function toggleCamera() {
  if (running) { stopCamera(); return; }
  await init();
}

function stopCamera() {
  if (camera) camera.stop();
  const stream = videoEl.srcObject;
  if (stream) stream.getTracks().forEach(t => t.stop());
  videoEl.srcObject = null;
  running = false;
  stableLabel = "";
  stableCount = 0;
  ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
  placeholderEl.style.display = '';
  warningBanner.style.display = 'none';
  showIdle();
  startBtn.innerText = 'Bật Webcam & Bắt đầu';
  setCam(null);
  setStatus('', 'Đã tắt camera');
}

function createHands() {
  const h = new Hands({
    locateFile: (file) => `${MEDIAPIPE_CDN}${file}`
  });
  h.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7,
    selfieMode: true
  });
  h.onResults(onResults);
  return h;
}

async function init() {
  startBtn.disabled = true;
  setStatus('loading', 'Đang tải model AI...');

  try {
    try {
      await loadModel();
    } catch (modelErr) {
      console.error(modelErr);
      throw new Error('Không tải được model AI (kiểm tra thư mục mlp_web_model/ có model.json và file .bin)');
    }

    if (!hands) hands = createHands();

    camera = new Camera(videoEl, {
      onFrame: async () => { if (running) await hands.send({ image: videoEl }); },
      facingMode: 'user',
      width: 640,
      height: 480
    });

    running = true;
    setCam('info', 'Đang mở camera…', 'Hãy bấm Cho phép nếu trình duyệt hỏi');
    lastHandTime = Date.now();
    await camera.start();
    placeholderEl.style.display = 'none';
    startBtn.innerText = 'Tắt Webcam';
    setStatus('active', 'Đang nhận diện');
    setCam('info', 'Hãy giơ một bàn tay vào khung hình', 'Cách camera khoảng 40–60 cm');
  } catch (err) {
    running = false;
    setStatus('error', friendlyError(err));
    setCam('bad', friendlyError(err), 'Kiểm tra quyền camera trong thanh địa chỉ của trình duyệt rồi thử lại');
    console.error(err);
  } finally {
    startBtn.disabled = false;
  }
}
