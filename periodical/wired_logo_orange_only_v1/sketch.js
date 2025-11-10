// Orange strokes only on black background
const logoSketch = (p) => {
  let daySlider;
  const MAX_SAG = 20;
  const STROKE_DURATION = 4.0;
  const STROKE_OFFSET = 0.7;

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

  const LOGO_HEIGHT = 80;
  const EXTRA_SPACE = 120;

  p.setup = () => {
    const c = p.createCanvas(420, LOGO_HEIGHT + EXTRA_SPACE);
    c.parent(document.body);
    p.strokeCap(p.PROJECT);
    p.strokeJoin(p.MITER);
    daySlider = p.createSlider(0, 60, 0, 1);
    daySlider.position(70, 12);
    daySlider.style('width', '220px');
  };

  p.draw = () => {
    p.background(0);
    const globalDay = daySlider.value();
    const label = document.getElementById('dayVal');
    if (label) label.textContent = globalDay;

    p.push();
    p.translate(0, EXTRA_SPACE / 2);

    for (let i = 0; i < strokes.length; i++) {
      const s = strokes[i];
      const startDay = i * STROKE_OFFSET;
      const local = (globalDay - startDay) / STROKE_DURATION;
      const tSag = p.constrain(local, 0, 1);
      drawStrokeWithSag(p, s, tSag, MAX_SAG);
    }
    p.pop();
  };
};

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
  } else return;

  const sag = maxSag * tSag;
  anchors[2].y += sag;
  anchors[1].y += sag * 0.4;
  anchors[3].y += sag * 0.4;

  p.stroke(stroke.col);
  p.strokeWeight(stroke.w);
  p.noFill();
  p.beginShape();
  for (const pt of anchors) p.vertex(pt.x, pt.y);
  p.endShape();
}

new p5(logoSketch);
