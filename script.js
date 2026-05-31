
// const IMAGE_LINKS = ["link1", "link2", "link3"...]; // tạo folder ảnh rồi dán link từng ảnh vào đây 
const IMAGE_LINKS = [
  "anh/z7886930470641_e0ad4280365a6212c2ade3e2ab412ec9.jpg",
  "anh/z7886930471391_fb86c2c2299086d3d07eb186dba2e406.jpg",
  "anh/z7886930471803_01db2aef4b54c1ecbeca65f71b572204.jpg",
  "anh/z7886930475635_71f1bade05681491107b77abc9859dad.jpg",
  "anh/z7886930476803_ef664dfe982342a3cd4d7295d3ab9b69.jpg",
  "anh/z7886930489341_0d028aa3af84cee28e5ccd71790a20da.jpg",
  "anh/z7886930493851_ef3bf29b94dd1064919e97dc439b1580.jpg",
  "anh/z7886930494278_a97a7e6418897f9bea2765fe5a6a6a6d.jpg",
  "anh/z7886930494953_8099e3295f84a676547988fa727de739.jpg",
  "anh/z7886930495147_f82e8e169716fefeef7ea24e6093750c.jpg",
  "anh/z7886930496200_3368efd546c1e699505970215429864c.jpg",
  "anh/z7886930516564_9b33ea184db8d91b83a5d4bdc9408f55.jpg",
  "anh/z7886930517108_a67d6a637816a9e40595a2bcabe04f13.jpg",
  "anh/z7886930519937_87cc1f8983e2e187437cd6fda22ed798.jpg",
  "anh/z7886930523591_cbd18e4da04c85fce3a39efb77ac7a72.jpg",
  "anh/z7886930524582_ee95c8afa536dd3d731a8d59f0965ac2.jpg",
  "anh/z7886930525084_687525d2cc0eee3e92f31dc068e552ff.jpg",
  "anh/z7886930527385_772794b4add27661438638eaf01a0366.jpg",
  "anh/z7886930545252_8e7325675da9a2981d96a71653af48bd.jpg",
  "anh/z7886930549307_b51ac001ef26c8f41c689c6fbdd78a0a.jpg",
  "anh/z7886930550319_c78a0858291d45ce65853d207eb69edc.jpg",
  "anh/z7886930553131_fa91f4ca025e086e0f99f58c7732b2e9.jpg",
  "anh/z7886930555845_e5a4f9aba9821a5120515b25ced83383.jpg",
  "anh/z7886930578296_8758eccbef7390b2a23733ec31647c08.jpg",
  "anh/z7886930580557_a12e7a1d3cfee375310e1e80a7e089fe.jpg",
  "anh/z7886930581200_16ea2455fd13218f4a20c31df21b73c3.jpg",
  "anh/z7886930581869_62c11228db70ce4639fe3039966fc935.jpg",
  "anh/z7886930585264_2703c24352cba1b7810d67793064af8e.jpg",
  "anh/z7886930585858_4ec120379408fb3e9f841d16e10fc7b3.jpg",
  "anh/z7886930587342_8a0c1cdd885b481587a5f33014b3a392.jpg",
  "anh/z7886930591150_68bb5d098c88a13ac48c864672b2a14e.jpg",
  "anh/z7886930611429_39bb9acfae7dab2bc6bc4cf9c137a16e.jpg",
  "anh/z7886930616740_773a581d491d1f85f908fc8f7fe63bfa.jpg",
  "anh/z7886930616853_2e49d4835f10a5e3cc24a6cffa195f2e.jpg",
  "anh/z7886930617262_336c9875401ce6e977776dbc9f1e78bf.jpg",
  "anh/z7886930619917_34531b09cc77033ad94c84d24213e360.jpg",
  "anh/z7886930620733_826cf212b4d1699b9a02c361e41d0995.jpg",
  "anh/z7886930622560_898e4ffe621bb8a22bb7deaba18c18a9.jpg",
  "anh/z7886930622750_0caa681601a422c0ef01d7baf8998f66.jpg",
  "anh/z7886930648588_8db2eaf3fea4a7b1042837f500c5bbb0.jpg",
  "anh/z7886930649768_d9810c8684765a131ecc72e2cf73886d.jpg",
  "anh/z7886930656083_5eeb5834041163fd3a9acd9ad67f28b8.jpg",
  "anh/z7886930656316_96c828fb785e4622a3cc7685a490478b.jpg",
  "anh/z7886930656510_3800c1057bf069ee1e22610f5e5702b7.jpg",
  "anh/z7886930656939_d30cc04ef621189ea8449f461fa111d0.jpg",
  "anh/z7886930657838_c21c48e94386f04c31848c6cb0f0a315.jpg",
  "anh/z7886930658057_68745160361808899abe29ac42a960a1.jpg",
  "anh/z7886930658986_ae4e096f3a2e5825208d4a0063beedb6.jpg",
  "anh/z7886930662727_ef94498fb9889fb21d2215977263e86c.jpg"
];



const STAR_COLORS = [
  [255, 107, 157], [255, 179, 209], [255, 204, 229], [255, 255, 255], [255, 230, 240] 
];

const canvas = document.getElementById('galaxy');
const ctx    = canvas.getContext('2d');
let W, H, stars = [], nebulae = [], shoots = [];
let mouse = { x: 0, y: 0 };
let t = 0;

let isFormingText = false;
let warpSpeed = false; 
const textSequence = ["Chúc Mừng", " bé nhà anh", "1-6", "tết thiếu nhi", "vui vẻ nha"];

// Nội dung bức thư HTML (Bạn có thể tự do chỉnh sửa)
const letterContent = ` Chúc em một ngày Quốc tế Thiếu nhi 1/6 thật vui vẻ nhé, cô bé đáng yêu của anh. Dù em đã lớn đến đâu thì trong mắt anh vẫn luôn là người anh muốn yêu thương, che chở và chiều chuộng mỗi ngày.Cảm ơn em đã xuất hiện và mang đến cho anh thật nhiều niềm vui, những nụ cười và những khoảnh khắc hạnh phúc. Anh mong rằng hôm nay và cả những ngày sau này, em sẽ luôn được yêu thương, bình an và hạnh phúc.Chúc bảo bối của anh 1/6 vui vẻ. Anh yêu em rất nhiều 💖`;

function rand(a, b) { return a + Math.random() * (b - a); }
function randInt(a, b) { return Math.floor(rand(a, b + 1)); }

function resizeCanvas() {
   W = canvas.width = window.innerWidth; 
   H = canvas.height = window.innerHeight; 
  buildScene();
  }
  window.addEventListener('resize', () => {
  resizeCanvas();
});

function buildScene() {
  stars = []; nebulae = []; shoots = []; warpSpeed = false; 
  const count = Math.min(10000, Math.max(6000, Math.floor(W * H / 100)));
  
  for (let i = 0; i < count; i++) {
    const col = STAR_COLORS[randInt(0, STAR_COLORS.length - 1)];
    const r = Math.random() < 0.05 ? rand(1.5, 2.5) : Math.random() < 0.4 ? rand(0.6, 1.2) : rand(0.2, 0.5);
    let sx, sy;
    if (Math.random() < 0.8) { 
      let angle = Math.random() * Math.PI * 2;
      let radius = Math.pow(Math.random(), 2.5) * (Math.min(W, H) * 0.8);
      sx = W / 2 + Math.cos(angle) * radius * 1.5; sy = H / 2 + Math.sin(angle) * radius;
    } else {
      sx = rand(0, W); sy = rand(0, H);
    }
    stars.push({
      x: sx, y: sy, vx: 0, vy: 0, tx: 0, ty: 0, isText: false, 
      renderAlpha: rand(0.1, 0.8), origAlpha: rand(0.1, 0.8),
      origCol: col, currentCol: col, r, baseR: r,
      twOff: rand(0, Math.PI * 2), twSpd: rand(0.005, 0.03), depth: rand(0.2, 1.0),
      hasCross: r > 1.8 && Math.random() < 0.3,
    });
  }

  const nebColors = [ [255, 107, 157], [200, 50, 100], [150, 20, 60] ];
  for (let i = 0; i < 4; i++) {
    nebulae.push({
      x: rand(W * 0.3, W * 0.7), y: rand(H * 0.3, H * 0.7),
      rx: rand(W * 0.2, W * 0.4), ry: rand(H * 0.2, H * 0.3),
      angle: rand(0, Math.PI), alpha: rand(0.02, 0.06), col: nebColors[randInt(0, 2)],
    });
  }
}

function getTextPoints(text) {
  const tCanvas = document.createElement('canvas'); 
  const tCtx = tCanvas.getContext('2d', { willReadFrequently: true });
  tCanvas.width = W; tCanvas.height = H;
  
  // LOGIC RESPONSIVE MỚI
  const isMobile = W < 768;
  
  // Nếu là mobile, ta dùng font size cố định hoặc to hơn để không bị tràn
  // Công thức: Chiều ngang chia cho số ký tự, nhưng có giới hạn tối thiểu
  let fontSize = isMobile ? Math.min(W / (text.length * 0.35), 60) : Math.min(W / (text.length * 0.4), 120);
  
  // Ép font-weight 900 cho chữ siêu dày
  tCtx.fillStyle = 'white'; 
  tCtx.font = `900 ${fontSize}px 'Dancing Script', cursive`;
  tCtx.textAlign = 'center'; 
  tCtx.textBaseline = 'middle'; 
  tCtx.fillText(text, W / 2, H / 2);

  const imgData = tCtx.getImageData(0, 0, W, H).data; 
  const points = [];
  
  // Tăng mật độ hạt (step nhỏ hơn = hạt dày hơn)
  const step = isMobile ? 2 : Math.max(2, Math.floor(W / 450)); 
  
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) { 
      if (imgData[(y * W + x) * 4 + 3] > 128) points.push({ x, y }); 
    }
  }
  return points;
}

function playTextSequence() {
  isFormingText = true; let step = 0;
  function nextText() {
    if (step < textSequence.length) {
      const points = getTextPoints(textSequence[step]);
      const shuffledStars = stars.sort(() => Math.random() - 0.5);
      shuffledStars.forEach((s, i) => {
        if (i < points.length) { s.isText = true; s.tx = points[i].x; s.ty = points[i].y; } else { s.isText = false; }
      });
      step++; setTimeout(nextText, 5500); 
    } else {
      document.getElementById('continue-wrap').classList.add('visible');
    }
  }
  nextText();
}

function drawMilkyWay() {
  ctx.save(); ctx.translate(W / 2, H / 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.35);
  
  g.addColorStop(0, 'rgba(255, 107, 157, 0.25)'); 
  g.addColorStop(0.4, 'rgba(255, 107, 157, 0.08)'); 
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.scale(1, (H * 1.6) / (W * 0.55));
  ctx.beginPath(); ctx.arc(0, 0, W * 0.35, 0, Math.PI * 2);
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
}
// ════ VÒNG LẶP VẼ BACKGROUND (CÓ SAO CHỔI) ════
function galaxyDraw() {
  ctx.fillStyle = warpSpeed ? 'rgba(0, 0, 8, 0.6)' : '#000008';
  ctx.fillRect(0, 0, W, H);
  if (!warpSpeed) drawMilkyWay(); 

  // --- VẼ SAO BĂNG / SAO CHỔI ---
  if (!warpSpeed) {
    for (let i = shoots.length - 1; i >= 0; i--) {
      const s = shoots[i];
      s.life -= s.dec;
      if (s.life <= 0) { shoots.splice(i, 1); continue; }
      s.x += s.vx; s.y += s.vy;
      
      const grd = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * s.len / 12, s.y - s.vy * s.len / 12);
      grd.addColorStop(0,   `rgba(255, 255, 255, ${s.life})`);
      grd.addColorStop(0.3, `rgba(255, 179, 209, ${s.life * 0.5})`);
      grd.addColorStop(1,   'rgba(255, 179, 209, 0)');
      
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * s.len / 12, s.y - s.vy * s.len / 12);
      ctx.strokeStyle = grd;
      ctx.lineWidth = 2.5; 
      ctx.stroke();
    }
    
    // Tỉ lệ xuất hiện sao chổi mới
    if (Math.random() < 0.03) { 
      shoots.push({
        x: rand(0, W), y: rand(0, H * 0.4), 
        vx: rand(15, 25), vy: rand(4, 10),  
        len: rand(150, 400),                
        life: 1.0, dec: rand(0.015, 0.03),  
      });
    }
  }

  for (const s of stars) {
    if (warpSpeed) {
      s.cx += s.cx * s.warpSpeedMultiplier; s.cy += s.cy * s.warpSpeedMultiplier;
      s.x = W / 2 + s.cx; s.y = H / 2 + s.cy;
      s.r += s.baseR * s.warpSpeedMultiplier * 0.6;

      if (s.x < -50 || s.x > W + 50 || s.y < -50 || s.y > H + 50) {
        let angle = Math.random() * Math.PI * 2; let dist = Math.random() * 80; 
        s.cx = Math.cos(angle) * dist; s.cy = Math.sin(angle) * dist;
        s.x = W / 2 + s.cx; s.y = H / 2 + s.cy; s.r = rand(0.2, 1.0); s.baseR = s.r;
        s.warpSpeedMultiplier = rand(0.008, 0.035); s.currentCol = s.origCol;
      }
    } 
    else if (isFormingText) {
      if (s.isText) {
        s.vx += (s.tx - s.x) * 0.006;
         s.vy += (s.ty - s.y) * 0.006;
         s.vx *= 0.90; s.vy *= 0.90;
        s.currentCol = [255, 255, 255]; s.renderAlpha = Math.min(1, s.renderAlpha + 0.1); 
      } else {
        s.vx += (Math.random() - 0.5) * 0.1; s.vy += (Math.random() - 0.5) * 0.1;
         s.vx *= 0.85; s.vy *= 0.85;
        s.currentCol = s.origCol; s.renderAlpha = s.origAlpha * 0.3 * (0.5 + 0.5 * Math.sin(t * s.twSpd + s.twOff));
      }
      s.x += s.vx; s.y += s.vy;
    } else {
      s.vx += (Math.random() - 0.5) * 0.02; s.vy += (Math.random() - 0.5) * 0.02; s.vx *= 0.95; s.vy *= 0.95;
      s.currentCol = s.origCol; s.renderAlpha = s.origAlpha * (0.5 + 0.5 * Math.sin(t * s.twSpd + s.twOff));
      s.x += s.vx; s.y += s.vy;
    }

    const ox = (mouse.x - W / 2) * s.depth * 0.015 * -1;
    const oy = (mouse.y - H / 2) * s.depth * 0.015 * -1;
    const px = s.x + ox; const py = s.y + oy;
    if (s.renderAlpha <= 0.01) continue; 
    const [r, g, b] = s.currentCol;
const glow = (isFormingText && s.isText) ? s.r * 8 : s.r * 4;
    if (s.r > 1.2 && (!isFormingText || s.isText)) {
      const grd = ctx.createRadialGradient(px, py, 0, px, py, s.r * 4);
      grd.addColorStop(0, `rgba(${r},${g},${b},${s.renderAlpha * 0.35})`); grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.beginPath(); ctx.arc(px, py, s.r * 4, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
    }
    const size = (isFormingText && s.isText) ? s.r * 1.5 : s.r;
    ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${r},${g},${b},${s.renderAlpha})`; ctx.fill();
  }
  t++; requestAnimationFrame(galaxyDraw);
}

resizeCanvas(); buildScene(); galaxyDraw();
window.addEventListener('resize', () => { resizeCanvas(); buildScene(); });

// ═══════════════════════════════════════
//  EVENTS, MODAL & INTERACTIVE CYLINDER
// ═══════════════════════════════════════
const holdBtn      = document.getElementById('holdBtn');
const progressRing = document.getElementById('progressRing');
const intro        = document.getElementById('intro');
const msgScreen    = document.getElementById('message-screen');
const continueBtn  = document.getElementById('continueBtn');
const continueWrap = document.getElementById('continue-wrap');
const sphereZone   = document.getElementById('sphere-zone');
const sphereScene  = document.getElementById('sphere-scene');
const openCardBtn  = document.getElementById('openCardBtn');

const imageModal   = document.getElementById('image-modal');
const zoomedImg    = document.getElementById('zoomedImg');
const closeModal   = document.getElementById('closeModal');
let isModalOpen    = false; 
let hasDragged     = false;

let holdInterval = null; 
let progress = 0; 
let holding = false;

function startHold() {
  if (holding) return; holding = true;
  progressRing.style.opacity = '1';
  
const bgMusic = document.getElementById('bgMusic');
  if (bgMusic) {
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(_ => {
        // Nhạc đã bắt đầu phát thành công!
      }).catch(error => {
        // Nếu vẫn lỗi, trình duyệt chặn, không làm gì cả để tránh báo đỏ console
        console.log("Trình duyệt chặn phát nhạc tự động");
      });
    }
  }

  holdInterval = setInterval(() => {
    progress += 2; if (progress > 100) progress = 100;
    progressRing.style.background = `conic-gradient(var(--pink) ${progress * 3.6}deg, transparent ${progress * 3.6}deg)`;
    if (progress >= 100) {
       clearInterval(holdInterval);
      holding = false;
      
      revealMessage();
     }
  }, 30);
}

function stopHold() {
  if (!holding) return; holding = false; clearInterval(holdInterval);
  if (progress < 100) {
    const decay = setInterval(() => {
      progress -= 3; if (progress <= 0) { progress = 0; progressRing.style.opacity = '0'; clearInterval(decay); }
      progressRing.style.background = `conic-gradient(var(--pink) ${progress * 3.6}deg, transparent ${progress * 3.6}deg)`;
    }, 20);
  }
}

holdBtn.addEventListener('mousedown', startHold);
holdBtn.addEventListener('touchstart', e => { e.preventDefault(); startHold(); }, { passive: false });
holdBtn.addEventListener('mouseup', stopHold); holdBtn.addEventListener('mouseleave', stopHold);
holdBtn.addEventListener('touchend', stopHold); holdBtn.addEventListener('touchcancel', stopHold);

function revealMessage() {
  intro.style.transition = 'opacity 1s ease'; intro.style.opacity = '0';
  setTimeout(() => intro.style.display = 'none', 1000);
  setTimeout(playTextSequence, 500); 
}

// KHAI BÁO BIẾN CHO TƯƠNG TÁC TRỤ 3D
let sphereRotX = -10; let sphereRotY = 0;
let isDraggingSphere = false;
let startMouseX = 0, startMouseY = 0;
let currentRotX = -10, currentRotY = 0;
let sphereAnimId = null;

function renderSphere() {
  if (!isDraggingSphere && !isModalOpen) {
    sphereRotY -= 0.15; 
  }
  sphereScene.style.transform = `rotateX(${sphereRotX}deg) rotateY(${sphereRotY}deg)`;
  sphereAnimId = requestAnimationFrame(renderSphere);
}

continueBtn.addEventListener('click', () => {
  continueWrap.classList.remove('visible'); isFormingText = false; warpSpeed = true; 
  stars.forEach(s => { s.cx = s.x - W / 2; s.cy = s.y - H / 2; s.warpSpeedMultiplier = rand(0.005, 0.025); s.baseR = s.r; });
  setTimeout(() => { canvas.style.opacity = '0'; }, 2500);

  setTimeout(() => {
    warpSpeed = false;
    stars.forEach(s => { s.x = rand(0, W); s.y = rand(0, H); s.vx = 0; s.vy = 0; });
    canvas.style.opacity = '1'; 
    sphereZone.classList.add('visible'); 
    buildImageCylinder(); 
    if(!sphereAnimId) renderSphere();
  }, 4000); 
});

function buildImageCylinder() {
  sphereScene.innerHTML = ''; 
  const rows = 3; const cols = 20; const totalImages = rows * cols;
  const radius = Math.min(window.innerWidth, window.innerHeight) * 0.75;
  const ySpacing = window.innerWidth < 768 ? 120 : 190; 
  const startY = -((rows - 1) * ySpacing) / 2; 
  
  let imgIndex = 0;

  for (let r = 0; r < rows; r++) {
    let yOffset = startY + r * ySpacing;
    for (let c = 0; c < cols; c++) {
      let angle = (360 / cols) * c + (r % 2 !== 0 ? (360 / cols) / 2 : 0);

      const img = document.createElement('img');
      img.src = IMAGE_LINKS[imgIndex % IMAGE_LINKS.length];
      img.className = 'sphere-img';
      img.draggable = false; 

      // DÙNG CÁCH NÀY ĐỂ TRÁNH BUG:
      // Gán trực tiếp onclick thay vì addEventListener
      img.onclick = (e) => {
        if (hasDragged) return; // Nếu đang xoay thì không mở
        // Kiểm tra chắc chắn chỉ mở khi sphere đang visible
        if (sphereZone.classList.contains('visible')) {
           openImageModal(img.src);
        }
      };

      img.style.transform = `translate3d(150vw, ${rand(-300, 300)}px, ${rand(-500, 500)}px)`;
      sphereScene.appendChild(img);
      void img.offsetWidth; 

      setTimeout(() => {
        img.style.transform = `translateY(${yOffset}px) rotateY(${angle}deg) translateZ(${radius}px)`;
        img.style.opacity = '1';
      }, 100 + (imgIndex * 35)); 

      imgIndex++;
    }
  }
  setTimeout(() => { openCardBtn.classList.add('show'); }, totalImages * 35 + 2000);
}
// LOGIC MODAL PHÓNG TO ẢNH
function openImageModal(src) {
  isModalOpen = true;
  zoomedImg.src = src;
  imageModal.classList.add('visible');
}

function closeImageModalFunc() {
  isModalOpen = false;
  imageModal.classList.remove('visible');
  setTimeout(() => { zoomedImg.src = ""; }, 500);
}

closeModal.addEventListener('click', closeImageModalFunc);
imageModal.addEventListener('click', (e) => { if (e.target === imageModal) closeImageModalFunc(); });

// LOGIC KÉO THẢ TRỤ XOAY VÀ PHÂN BIỆT VỚI CLICK
const startDrag = (e) => {
  isDraggingSphere = true; hasDragged = false; 
  startMouseX = e.touches ? e.touches[0].clientX : e.clientX;
  startMouseY = e.touches ? e.touches[0].clientY : e.clientY;
  currentRotX = sphereRotX; currentRotY = sphereRotY;
};

const moveDrag = (e) => {
  if (!isDraggingSphere) return;
  let clientX = e.touches ? e.touches[0].clientX : e.clientX;
  let clientY = e.touches ? e.touches[0].clientY : e.clientY;
  
  let deltaX = clientX - startMouseX; let deltaY = clientY - startMouseY;
  if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) { hasDragged = true; }
  
  sphereRotY = currentRotY + deltaX * 0.4;
  sphereRotX = currentRotX - deltaY * 0.2; 
  sphereRotX = Math.max(-25, Math.min(25, sphereRotX));
};

const endDrag = () => { 
  isDraggingSphere = false; 
  setTimeout(() => { hasDragged = false; }, 50);
};

sphereZone.addEventListener('mousedown', startDrag); sphereZone.addEventListener('touchstart', startDrag, {passive: true});
window.addEventListener('mousemove', moveDrag); window.addEventListener('touchmove', moveDrag, {passive: true});
window.addEventListener('mouseup', endDrag); window.addEventListener('touchend', endDrag);

// MỞ THƯ THEO HIỆU ỨNG ĐÁNH MÁY
function typeWriterHTML(element, fullHTML, speed, callback) {
  element.innerHTML = ''; let i = 0; let currentString = '';
  function type() {
    if (i < fullHTML.length) {
      if (fullHTML.charAt(i) === '<') {
        let tag = '';
        while (fullHTML.charAt(i) !== '>' && i < fullHTML.length) { tag += fullHTML.charAt(i); i++; }
        tag += '>'; currentString += tag; i++; element.innerHTML = currentString; type(); 
      } else {
        currentString += fullHTML.charAt(i); element.innerHTML = currentString; i++; setTimeout(type, speed); 
      }
    } else { if (callback) callback(); }
  }
  type();
}

openCardBtn.addEventListener('click', () => {
  sphereZone.classList.remove('visible'); 
  setTimeout(() => {
    msgScreen.classList.add('visible'); startHeartsRain();
    setTimeout(() => {
      typeWriterHTML(document.getElementById('msgBody'), letterContent, 40, () => {
        document.getElementById('msgSign').classList.add('show');
      });
    }, 500);
  }, 1000);
});

function startHeartsRain() {
  const emojis = ['🩷','💕','✨','🌸','💖','💗']; let count = 0;
  const interval = setInterval(() => {
    const h = document.createElement('div'); h.className = 'falling-heart';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = rand(0, 95) + 'vw'; h.style.fontSize = rand(12, 24) + 'px';
    const dur = rand(3, 6); h.style.animation = `fall ${dur}s linear forwards`;
    document.getElementById('heartsRain').appendChild(h);
    setTimeout(() => h.remove(), dur * 1000 + 100);
    count++; if (count > 40) clearInterval(interval);
  }, 80);
}

document.getElementById('backBtn').addEventListener('click', () => {
  msgScreen.classList.remove('visible');
  imageModal.classList.remove('visible');
  document.getElementById('msgBody').innerHTML = '';
  document.getElementById('msgSign').classList.remove('show');
  canvas.style.opacity = '1'; progress = 0; progressRing.style.opacity = '0';
  progressRing.style.background = 'conic-gradient(var(--pink) 0%, transparent 0%)';
  buildScene(); 
  setTimeout(() => {
    intro.style.display = 'flex';
    setTimeout(() => { intro.style.opacity = '1'; }, 10);
  }, 500);
});