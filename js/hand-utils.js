// ==================== TIỆN ÍCH XỬ LÝ BÀN TAY ====================

// Tính kích thước bàn tay (so với khung hình) và kiểm tra có bị cắt khỏi khung không
function handGeometry(lms) {
  let minX = 1, maxX = 0, minY = 1, maxY = 0;
  for (const p of lms) {
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
  }
  const m = EDGE_MARGIN;
  return {
    size: Math.max(maxX - minX, maxY - minY),
    clipped: minX < m || maxX > 1 - m || minY < m || maxY > 1 - m
  };
}

// Biến 21 điểm mốc thành vector 63 số (x, y, z) cho mô hình.
// Tay phải được lật trục x để khớp với dữ liệu huấn luyện.
function buildFeatures(landmarks, handedness) {
  const features = [];
  for (const lm of landmarks) {
    const x = handedness === 'Right' ? (1 - lm.x) : lm.x;
    features.push(x, lm.y, lm.z);
  }
  return features;
}
