// ==================== THAM CHIẾU PHẦN TỬ DOM ====================

const videoEl = document.getElementById('webcam');
const canvasEl = document.getElementById('output');
const ctx = canvasEl.getContext('2d');

const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const warningBanner = document.getElementById('warningBanner');

const resultEl = document.getElementById('result');
const confValueEl = document.getElementById('confValue');
const confBarEl = document.getElementById('confBar');
const holdFillEl = document.getElementById('holdFill');
const top3El = document.getElementById('top3');
const startBtn = document.getElementById('startBtn');
const autoTypeToggleEl = document.getElementById('autoTypeToggle');
const placeholderEl = document.getElementById('placeholder');
const sentenceBoxEl = document.getElementById('sentenceBox');

const camStatusEl = document.getElementById('camStatus');
const camIcoEl = document.getElementById('camIco');
const camMsgEl = document.getElementById('camMsg');
