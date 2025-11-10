// Animated WIRED logo - 10 second animation
const logoSketch = (p) => {
  const MAX_SAG = 20;
  const ANIMATION_DURATION = 10.0; // 10 seconds total
  const STROKE_OFFSET = 0.7;
  const STROKE_DURATION = 4.0;
  const ORIGINAL_CANVAS_WIDTH = 420;
  const ORIGINAL_CANVAS_HEIGHT = 80;
  let startTime;
  let scaleFactor = 1.0; // Store the scale factor for drawing

  const strokes = [
    { col: '#e98400', w: 3, verts: [{x:138.0, y:1.59375}, {x:134.75, y:1.59375}, {x:131.5, y:1.59375}, {x:128.25, y:1.59375}, {x:125.0, y:1.59375}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:7.5625}, {x:134.75, y:7.5625}, {x:131.5, y:7.5625}, {x:128.25, y:7.5625}, {x:125.0, y:7.5625}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:47.5938}, {x:134.75, y:47.5938}, {x:131.5, y:47.5938}, {x:128.25, y:47.5938}, {x:125.0, y:47.5938}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:40.5938}, {x:134.75, y:40.5938}, {x:131.5, y:40.5938}, {x:128.25, y:40.5938}, {x:125.0, y:40.5938}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:28.5938}, {x:134.75, y:28.5938}, {x:131.5, y:28.5938}, {x:128.25, y:28.5938}, {x:125.0, y:28.5938}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:35.5938}, {x:134.75, y:35.5938}, {x:131.5, y:35.5938}, {x:128.25, y:35.5938}, {x:125.0, y:35.5938}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:22.5938}, {x:134.75, y:22.5938}, {x:131.5, y:22.5938}, {x:128.25, y:22.5938}, {x:125.0, y:22.5938}] },
    { col: '#e98400', w: 3, verts: [{x:138.0, y:53.5938}, {x:134.75, y:53.5938}, {x:131.5, y:53.5938}, {x:128.25, y:53.5938}, {x:125.0, y:53.5938}] },
    { col: '#e98400', w: 3, verts: [{x:301.0, y:1.59375}, {x:288.75, y:1.59375}, {x:276.5, y:1.59375}, {x:264.25, y:1.59375}, {x:252.0, y:1.59375}] },
    { col: '#e98400', w: 3, verts: [{x:301.0, y:53.5938}, {x:288.75, y:53.5938}, {x:276.5, y:53.5938}, {x:264.25, y:53.5938}, {x:252.0, y:53.5938}] },
    { col: '#e98400', w: 3, verts: [{x:301.0, y:47.625}, {x:288.75, y:47.625}, {x:276.5, y:47.625}, {x:264.25, y:47.625}, {x:252.0, y:47.625}] },
    { col: '#e98400', w: 3, verts: [{x:273.0, y:36.5938}, {x:267.75, y:36.5938}, {x:262.5, y:36.5938}, {x:257.25, y:36.5938}, {x:252.0, y:36.5938}] },
    { col: '#e98400', w: 3, verts: [{x:273.0, y:41.5938}, {x:267.75, y:41.5938}, {x:262.5, y:41.5938}, {x:257.25, y:41.5938}, {x:252.0, y:41.5938}] },
    { col: '#e98400', w: 3, verts: [{x:273.0, y:13.5938}, {x:267.75, y:13.5938}, {x:262.5, y:13.5938}, {x:257.25, y:13.5938}, {x:252.0, y:13.5938}] },
    { col: '#e98400', w: 3, verts: [{x:273.0, y:18.5938}, {x:267.75, y:18.5938}, {x:262.5, y:18.5938}, {x:257.25, y:18.5938}, {x:252.0, y:18.5938}] },
    { col: '#e98400', w: 3, verts: [{x:294.0, y:24.5938}, {x:283.5, y:24.5938}, {x:273.0, y:24.5938}, {x:262.5, y:24.5938}, {x:252.0, y:24.5938}] },
    { col: '#e98400', w: 3, verts: [{x:294.0, y:30.5938}, {x:283.5, y:30.5938}, {x:273.0, y:30.5938}, {x:262.5, y:30.5938}, {x:252.0, y:30.5938}] },
    { col: '#e98400', w: 3, verts: [{x:301.0, y:7.625}, {x:288.75, y:7.625}, {x:276.5, y:7.625}, {x:264.25, y:7.625}, {x:252.0, y:7.625}] },
    { col: '#000000', w: 3, verts: [{x:374.0, y:44.625}, {x:363.25, y:44.625}, {x:352.5, y:44.625}, {x:341.75, y:44.625}, {x:331.0, y:44.625}] },
    { col: '#000000', w: 3, verts: [{x:367.0, y:53.625}, {x:358.0, y:53.625}, {x:349.0, y:53.625}, {x:340.0, y:53.625}, {x:331.0, y:53.625}] },
    { col: '#000000', w: 3, verts: [{x:367.0, y:1.625}, {x:358.0, y:1.625}, {x:349.0, y:1.625}, {x:340.0, y:1.625}, {x:331.0, y:1.625}] },
    { col: '#000000', w: 3, verts: [{x:379.0, y:36.625}, {x:367.0, y:36.625}, {x:355.0, y:36.625}, {x:343.0, y:36.625}, {x:331.0, y:36.625}] },
    { col: '#000000', w: 3, verts: [{x:374.0, y:10.625}, {x:363.25, y:10.625}, {x:352.5, y:10.625}, {x:341.75, y:10.625}, {x:331.0, y:10.625}] },
    { col: '#000000', w: 3, verts: [{x:379.0, y:18.625}, {x:367.0, y:18.625}, {x:355.0, y:18.625}, {x:343.0, y:18.625}, {x:331.0, y:18.625}] },
    { col: '#000000', w: 3, verts: [{x:382.0, y:27.625}, {x:369.25, y:27.625}, {x:356.5, y:27.625}, {x:343.75, y:27.625}, {x:331.0, y:27.625}] },
    { col: '#000000', w: 3, verts: [{x:214.0, y:1.625}, {x:202.5, y:1.625}, {x:191.0, y:1.625}, {x:179.5, y:1.625}, {x:168.0, y:1.625}] },
    { col: '#000000', w: 3, verts: [{x:219.0, y:22.625}, {x:206.25, y:22.625}, {x:193.5, y:22.625}, {x:180.75, y:22.625}, {x:168.0, y:22.625}] },
    { col: '#000000', w: 3, verts: [{x:214.0, y:29.625}, {x:202.5, y:29.625}, {x:191.0, y:29.625}, {x:179.5, y:29.625}, {x:168.0, y:29.625}] },
    { col: '#000000', w: 3, verts: [{x:222.0, y:15.625}, {x:208.5, y:15.625}, {x:195.0, y:15.625}, {x:181.5, y:15.625}, {x:168.0, y:15.625}] },
    { col: '#000000', w: 3, verts: [{x:219.0, y:8.625}, {x:206.25, y:8.625}, {x:193.5, y:8.625}, {x:180.75, y:8.625}, {x:168.0, y:8.625}] },
    { col: '#000000', w: 3, verts: [{x:219.0, y:53.625}, {x:215.75, y:53.625}, {x:212.5, y:53.625}, {x:209.25, y:53.625}, {x:206.0, y:53.625}] },
    { col: '#000000', w: 3, verts: [{x:214.0, y:45.6917}, {x:210.75, y:45.6917}, {x:207.5, y:45.6917}, {x:204.25, y:45.6917}, {x:201.0, y:45.6917}] },
    { col: '#000000', w: 3, verts: [{x:209.0, y:36.625}, {x:205.75, y:36.625}, {x:202.5, y:36.625}, {x:199.25, y:36.625}, {x:196.0, y:36.625}] },
    { col: '#000000', w: 3, verts: [{x:181.0, y:45.6917}, {x:177.75, y:45.6917}, {x:174.5, y:45.6917}, {x:171.25, y:45.6917}, {x:168.0, y:45.6917}] },
    { col: '#000000', w: 3, verts: [{x:181.0, y:36.625}, {x:177.75, y:36.625}, {x:174.5, y:36.625}, {x:171.25, y:36.625}, {x:168.0, y:36.625}] },
    { col: '#000000', w: 3, verts: [{x:181.0, y:53.625}, {x:177.75, y:53.625}, {x:174.5, y:53.625}, {x:171.25, y:53.625}, {x:168.0, y:53.625}] },
    { col: '#000000', w: 3, verts: [{x:0.0, y:1.5}, {x:5.5, y:1.5}, {x:11.0, y:1.5}, {x:16.5, y:1.5}, {x:22.0, y:1.5}] },
    { col: '#000000', w: 3, verts: [{x:95.0, y:1.5}, {x:89.5, y:1.5}, {x:84.0, y:1.5}, {x:78.5, y:1.5}, {x:73.0, y:1.5}] },
    { col: '#000000', w: 3, verts: [{x:37.0, y:1.5}, {x:58.0, y:1.5}] },
    { col: '#000000', w: 3, verts: [{x:2.0, y:14.5}, {x:25.0, y:14.5}] },
    { col: '#000000', w: 3, verts: [{x:93.0, y:14.5}, {x:70.0, y:14.5}] },
    { col: '#000000', w: 3, verts: [{x:5.0, y:27.5}, {x:10.5, y:27.5}, {x:16.0, y:27.5}, {x:21.5, y:27.5}, {x:27.0, y:27.5}] },
    { col: '#000000', w: 3, verts: [{x:90.0, y:27.5}, {x:84.5, y:27.5}, {x:79.0, y:27.5}, {x:73.5, y:27.5}, {x:68.0, y:27.5}] },
    { col: '#000000', w: 3, verts: [{x:34.0, y:14.5}, {x:46.0, y:14.5}] },
    { col: '#000000', w: 3, verts: [{x:32.0, y:27.5}, {x:42.0, y:27.5}] },
    { col: '#000000', w: 3, verts: [{x:61.0, y:14.5}, {x:49.0, y:14.5}] },
    { col: '#000000', w: 3, verts: [{x:63.0, y:27.5}, {x:53.0, y:27.5}] },
    { col: '#000000', w: 3, verts: [{x:8.0, y:40.5}, {x:39.0, y:40.5}] },
    { col: '#000000', w: 3, verts: [{x:87.0, y:40.5}, {x:56.0, y:40.5}] },
    { col: '#000000', w: 3, verts: [{x:8.0, y:40.5}, {x:39.0, y:40.5}] },
    { col: '#000000', w: 3, verts: [{x:87.0, y:40.5}, {x:56.0, y:40.5}] },
    { col: '#000000', w: 3, verts: [{x:12.0, y:53.5}, {x:35.0, y:53.5}] },
    { col: '#000000', w: 3, verts: [{x:83.0, y:53.5}, {x:60.0, y:53.5}] },
  ];

  // Calculate the total time needed for all strokes
  const lastStrokeStart = (strokes.length - 1) * STROKE_OFFSET;
  const totalTimeNeeded = lastStrokeStart + STROKE_DURATION;
  // Scale factor to fit into 10 seconds
  const timeScale = ANIMATION_DURATION / totalTimeNeeded;

  p.setup = () => {
    // Find the logo image element
    const logoImg = document.querySelector('img[src*="/verso/static/wired-us/assets/logo.svg"]') || 
                    document.querySelector('img[src*="logo.svg"]');
    
    let logoContainer;
    let canvasWidth = ORIGINAL_CANVAS_WIDTH;
    let canvasHeight = ORIGINAL_CANVAS_HEIGHT;
    
    if (logoImg) {
      // Get the logo's displayed dimensions
      const logoWidth = logoImg.offsetWidth || logoImg.naturalWidth || logoImg.width || ORIGINAL_CANVAS_WIDTH;
      const logoHeight = logoImg.offsetHeight || logoImg.naturalHeight || logoImg.height || ORIGINAL_CANVAS_HEIGHT;
      
      // Calculate scale factor to fit canvas to logo size while maintaining aspect ratio
      const scaleX = logoWidth / ORIGINAL_CANVAS_WIDTH;
      const scaleY = logoHeight / ORIGINAL_CANVAS_HEIGHT;
      scaleFactor = Math.min(scaleX, scaleY); // Use the smaller scale to ensure it fits
      
      // Scale it 5% bigger, then another 5% (total ~10.25% bigger)
      scaleFactor = scaleFactor * 1.05 * 1.05;
      
      // Scale the canvas dimensions
      canvasWidth = ORIGINAL_CANVAS_WIDTH * scaleFactor;
      canvasHeight = ORIGINAL_CANVAS_HEIGHT * scaleFactor;
      
      // Hide the original logo image
      logoImg.style.display = 'none';
      // Use the parent element as container (could be a link or div)
      logoContainer = logoImg.parentElement;
    } else {
      // Fallback to data-testid or wired-logo-animation
      logoContainer = document.querySelector('[data-testid="one-nav-clickable"]') || 
                     document.getElementById('wired-logo-animation');
    }
    
    if (!logoContainer) return;

    const c = p.createCanvas(canvasWidth, canvasHeight);
    c.parent(logoContainer);
    p.strokeCap(p.PROJECT);
    p.strokeJoin(p.MITER);
    startTime = p.millis();
  };

  p.draw = () => {
    if (!startTime) return;

    p.background(255);

    const elapsed = (p.millis() - startTime) / 1000.0; // Convert to seconds
    
    // Loop the animation continuously
    const loopedTime = elapsed % ANIMATION_DURATION;
    const globalDay = (loopedTime / timeScale);
    drawLogo(globalDay);
  };

  function drawLogo(globalDay) {
    p.push();
    p.translate(0, 0);
    // Scale the drawing to match the scaled canvas size
    p.scale(scaleFactor);

    for (let i = 0; i < strokes.length; i++) {
      const s = strokes[i];
      const startDay = i * STROKE_OFFSET;
      const local = (globalDay - startDay) / STROKE_DURATION;
      const tSag = p.constrain(local, 0, 1);
      drawStrokeWithSag(p, s, tSag, MAX_SAG);
    }
    p.pop();
  }

  function drawStrokeWithSag(p, stroke, tSag, maxSag) {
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
        const x = p.lerp(v0.x, v1.x, f);
        const y = p.lerp(v0.y, v1.y, f);
        anchors.push({ x, y });
      }
    } else if (verts.length === 1) {
      const v0 = verts[0];
      for (let k = 0; k < N; k++) anchors.push({ x: v0.x, y: v0.y });
    } else return;

    const sag = maxSag * tSag;
    const mid = 2;
    anchors[mid].y += sag;
    anchors[1].y += sag * 0.4;
    anchors[3].y += sag * 0.4;

    p.stroke(stroke.col);
    p.strokeWeight(stroke.w);
    p.noFill();
    p.beginShape();
    for (const pt of anchors) p.vertex(pt.x, pt.y);
    p.endShape();
  }
};

// Initialize when DOM is ready
function initAnimation() {
  // Check if logo image exists or fallback containers exist
  const logoImg = document.querySelector('img[src*="/verso/static/wired-us/assets/logo.svg"]') || 
                  document.querySelector('img[src*="logo.svg"]');
  const hasContainer = logoImg || 
                      document.querySelector('[data-testid="one-nav-clickable"]') || 
                      document.getElementById('wired-logo-animation');
  
  if (hasContainer) {
    // If logo image exists, wait for it to load to get accurate dimensions
    if (logoImg && (!logoImg.complete || logoImg.naturalWidth === 0)) {
      logoImg.addEventListener('load', () => {
        new p5(logoSketch);
      });
      // Fallback: if image doesn't load within 2 seconds, proceed anyway
      setTimeout(() => {
        if (!document.querySelector('canvas')) {
          new p5(logoSketch);
        }
      }, 2000);
    } else {
      new p5(logoSketch);
    }
  } else {
    // If not found, try again after a short delay (for dynamically loaded content)
    setTimeout(initAnimation, 100);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimation);
} else {
  initAnimation();
}
