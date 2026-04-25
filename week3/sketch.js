let shapes = [];
let song;
let amplitude;
let points = [
  [-3, 5],
  [5, 6],
  [6, -2],
  [2, -5],
  [-4, -3],
  [-6, 1]
];

function preload() {
  // 請把音檔放在同一資料夾 (midnight-quirk-255361.mp3)
  song = loadSound('midnight-quirk-255361.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  amplitude = new p5.Amplitude();
  amplitude.smooth(0.9);

  shapes = [];
  for (let i = 0; i < 10; i++) {
    const shapePoints = points.map(p => [p[0] * random(10, 30), p[1] * random(10, 30)]);
    let dx = random(-3, 3);
    let dy = random(-3, 3);
    if (abs(dx) < 0.5) dx = dx < 0 ? -1 : 1;
    if (abs(dy) < 0.5) dy = dy < 0 ? -1 : 1;

    shapes.push({
      x: random(0, windowWidth),
      y: random(0, windowHeight),
      dx: dx,
      dy: dy,
      scale: random(1, 10),
      color: color(random(255), random(255), random(255)),
      points: shapePoints
    });
  }
}

function draw() {
  background('#ffcdb2');
  strokeWeight(2);

  const level = amplitude.getLevel();
  const sizeFactor = map(level, 0, 1, 0.5, 2);

  for (const shape of shapes) {
    // 更新位置
    shape.x += shape.dx;
    shape.y += shape.dy;

    // 邊界反彈
    if (shape.x < 0 || shape.x > windowWidth) shape.dx *= -1;
    if (shape.y < 0 || shape.y > windowHeight) shape.dy *= -1;

    fill(shape.color);
    stroke(shape.color);

    push();
    translate(shape.x, shape.y);
    // 綜合每個 shape 的初始 scale 與音量縮放
    scale(shape.scale * sizeFactor);

    beginShape();
    for (const p of shape.points) {
      vertex(p[0], p[1]);
    }
    endShape(CLOSE);
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mousePressed() {
  if (!song || !song.isLoaded()) return;
  if (song.isPlaying()) {
    song.pause();
  } else {
    song.loop();
  }
}
