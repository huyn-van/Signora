// ==================== MÔ HÌNH MLP (TensorFlow.js) ====================

let mlpModel = null;

async function loadModel() {
  if (!mlpModel) mlpModel = await tf.loadLayersModel(MODEL_URL);
  return mlpModel;
}

// Nhận vector 63 số, trả về xác suất từng lớp + lớp tốt nhất
function predictSign(features) {
  const probs = tf.tidy(() => {
    const input = tf.tensor2d([features], [1, 63]);
    return mlpModel.predict(input).dataSync();
  });

  let maxIdx = 0;
  for (let i = 1; i < probs.length; i++) {
    if (probs[i] > probs[maxIdx]) maxIdx = i;
  }

  return {
    probs,
    label: CLASSES[maxIdx] || `Class ${maxIdx}`,
    conf: probs[maxIdx] * 100
  };
}
