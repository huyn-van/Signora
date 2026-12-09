// ==================== VĂN BẢN ĐÃ NHẬN DIỆN ====================

let sentence = "";

function updateSentenceUI() {
  if (sentence.length === 0) {
    sentenceBoxEl.className = 'sentence-box empty';
    sentenceBoxEl.innerText = 'Các chữ cái sẽ xuất hiện ở đây khi bạn giữ ký hiệu...';
  } else {
    sentenceBoxEl.className = 'sentence-box';
    sentenceBoxEl.innerText = sentence;
  }
}

// Thêm một nhãn dự đoán vào văn bản (space = dấu cách, del = xóa 1 ký tự)
function appendLabel(label) {
  if (label === 'space') {
    sentence += ' ';
  } else if (label === 'del') {
    sentence = sentence.slice(0, -1);
  } else {
    sentence += label;
  }
  updateSentenceUI();
}

// Các hàm dưới đây được gọi trực tiếp từ onclick trong index.html
function clearSentence() {
  sentence = "";
  updateSentenceUI();
}

function copySentence() {
  if (!sentence) return;
  if (navigator.clipboard) navigator.clipboard.writeText(sentence).catch(() => {});
  setStatus('active', 'Đã sao chép!');
  setTimeout(() => setStatus('active', 'Đang nhận diện'), 1500);
}

function speakSentence() {
  if (!sentence) return;
  const utter = new SpeechSynthesisUtterance(sentence);
  utter.lang = 'en-US';
  window.speechSynthesis.speak(utter);
}
