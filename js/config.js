// ==================== CẤU HÌNH & HẰNG SỐ ====================

// Thứ tự lớp phải khớp với thứ tự đầu ra của mô hình MLP (28 lớp)
const CLASSES = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  'del', 'space'
];

const MODEL_URL = './mlp_web_model/model.json';
const MEDIAPIPE_CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/';

const STABLE_FRAMES = 15;     // số khung hình giữ yên để ghép chữ
const COOLDOWN_MS = 1800;     // thời gian chờ giữa 2 lần ghép chữ
const CONF_THRESHOLD = 70;    // ngưỡng tự tin (%) tối thiểu

const MIN_HAND_SIZE = 0.17;   // tay nhỏ hơn mức này (so với khung) = quá xa camera
const EDGE_MARGIN = 0.015;    // tay chạm sát mép khung = bị cắt
