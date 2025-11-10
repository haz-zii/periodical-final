// Animated favicon - 10 second looping animation
(function() {
  const MAX_SAG = 20;
  const ANIMATION_DURATION = 10.0; // 10 seconds total
  const STROKE_OFFSET = 0.7;
  const STROKE_DURATION = 4.0;
  const FAVICON_SIZE = 32; // Standard favicon size
  
  const strokes = [
    { col: '#e98400', w: 3, verts: [{x:0,y:1.5},{x:5.5,y:1.5},{x:11,y:1.5},{x:16.5,y:1.5},{x:22,y:1.5}] },
    { col: '#e98400', w: 3, verts: [{x:95,y:1.5},{x:89.5,y:1.5},{x:84,y:1.5},{x:78.5,y:1.5},{x:73,y:1.5}] },
    { col: '#e98400', w: 3, verts: [{x:37,y:1.5},{x:58,y:1.5}] },
    { col: '#e98400', w: 3, verts: [{x:2,y:14.5},{x:25,y:14.5}] },
    { col: '#e98400', w: 3, verts: [{x:93,y:14.5},{x:70,y:14.5}] },
    { col: '#e98400', w: 3, verts: [{x:5,y:27.5},{x:10.5,y:27.5},{x:16,y:27.5},{x:21.5,y:27.5},{x:27,y:27.5}] },
    { col: '#e98400', w: 3, verts: [{x:90,y:27.5},{x:84.5,y:27.5},{x:79,y:27.5},{x:73.5,y:27.5},{x:68,y:27.5}] },
    { col: '#e98400', w: 3, verts: [{x:34,y:14.5},{x:46,y:14.5}] },
    { col: '#e98400', w: 3, verts: [{x:32,y:27.5},{x:42,y:27.5}] },
    { col: '#e98400', w: 3, verts: [{x:61,y:14.5},{x:49,y:14.5}] },
    { col: '#e98400', w: 3, verts: [{x:63,y:27.5},{x:53,y:27.5}] },
    { col: '#e98400', w: 3, verts: [{x:8,y:40.5},{x:39,y:40.5}] },
    { col: '#e98400', w: 3, verts: [{x:87,y:40.5},{x:56,y:40.5}] },
    { col: '#e98400', w: 3, verts: [{x:12,y:53.5},{x:35,y:53.5}] },
    { col: '#e98400', w: 3, verts: [{x:83,y:53.5},{x:60,y:53.5}] }
  ];

  const ORIGINAL_WIDTH = 95;
  const ORIGINAL_HEIGHT = 55;
  
  // Calculate the total time needed for all strokes
  const lastStrokeStart = (strokes.length - 1) * STROKE_OFFSET;
  const totalTimeNeeded = lastStrokeStart + STROKE_DURATION;
  const timeScale = ANIMATION_DURATION / totalTimeNeeded;

  // Create hidden canvas for favicon
  const canvas = document.createElement('canvas');
  canvas.width = FAVICON_SIZE;
  canvas.height = FAVICON_SIZE;
  const ctx = canvas.getContext('2d');
  
  // Scale factor to fit logo in favicon
  const scale = Math.min(FAVICON_SIZE / ORIGINAL_WIDTH, FAVICON_SIZE / ORIGINAL_HEIGHT) * 0.9; // 90% to add padding
  const offsetX = (FAVICON_SIZE - ORIGINAL_WIDTH * scale) / 2;
  const offsetY = (FAVICON_SIZE - ORIGINAL_HEIGHT * scale) / 2;

  function drawStrokeWithSag(stroke, tSag, maxSag) {
    const verts = stroke.verts;
    const anchors = [];
    const N = 5;
    
    if (verts.length >= 2) {
      const lastIndex = verts.length - 1;
      for (let k = 0; k < N; k++) {
        const pos = (lastIndex) * (k / (N - 1));
        const i0 = Math.floor(pos);
        const i1 = Math.min(lastIndex, i0 + 1);
        const f = pos - i0;
        const v0 = verts[i0];
        const v1 = verts[i1];
        const x = v0.x + (v1.x - v0.x) * f;
        const y = v0.y + (v1.y - v0.y) * f;
        anchors.push({ x, y });
      }
    } else return;

    const sag = maxSag * tSag;
    anchors[2].y += sag;
    anchors[1].y += sag * 0.4;
    anchors[3].y += sag * 0.4;

    ctx.strokeStyle = stroke.col;
    ctx.lineWidth = stroke.w * scale;
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    ctx.beginPath();
    
    for (let i = 0; i < anchors.length; i++) {
      const pt = anchors[i];
      const x = offsetX + pt.x * scale;
      const y = offsetY + pt.y * scale;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  function drawLogo(globalDay) {
    // Clear canvas with black background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, FAVICON_SIZE, FAVICON_SIZE);

    for (let i = 0; i < strokes.length; i++) {
      const s = strokes[i];
      const startDay = i * STROKE_OFFSET;
      const local = (globalDay - startDay) / STROKE_DURATION;
      const tSag = Math.max(0, Math.min(1, local));
      drawStrokeWithSag(s, tSag, MAX_SAG);
    }
  }

  function updateFavicon() {
    const startTime = performance.now();
    const FPS = 12; // Update favicon 12 times per second for smooth animation
    const frameInterval = 1000 / FPS;
    let lastFrameTime = startTime;
    
    function animate(currentTime) {
      const elapsed = (currentTime - startTime) / 1000.0;
      const currentAnimationTime = elapsed % ANIMATION_DURATION; // Loop every 10 seconds
      
      // Throttle updates to avoid performance issues
      if (currentTime - lastFrameTime >= frameInterval) {
        const globalDay = (currentAnimationTime / timeScale);
        drawLogo(globalDay);
        
        // Update favicon
        const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
        link.type = 'image/png';
        link.rel = 'shortcut icon';
        link.href = canvas.toDataURL('image/png');
        
        if (!document.querySelector("link[rel*='icon']")) {
          document.getElementsByTagName('head')[0].appendChild(link);
        } else {
          document.querySelector("link[rel*='icon']").href = link.href;
        }
        
        lastFrameTime = currentTime;
      }
      
      requestAnimationFrame(animate);
    }
    
    requestAnimationFrame(animate);
  }

  // Start animation when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateFavicon);
  } else {
    updateFavicon();
  }
})();

