let time = 0;
let seaweeds = [];
const seaweedColors = ['#05668d', '#028090', '#00a896'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  initSeaweeds();
}

function draw() {
  clear(); // 使用clear()而不是background，讓canvas透明
  
  for (let s of seaweeds) {
    drawSeaweed(s);
  }

  time += 0.01;
}

function initSeaweeds() {
  const total = 50;
  seaweeds = [];

  for (let i = 0; i < total; i++) {
    const baseX = map(i, 0, total - 1, width * 0.1, width * 0.9);
    const lengthFactor = random(0.35, 0.8); // 長度不一
    const stemHeight = height * lengthFactor * 0.5; // 高度降低一半
    const amplitude = random(20, 60);
    const thickness = random(30, 50);
    const c = random(seaweedColors);
    const phase = random(1000);

    seaweeds.push({
      baseX,
      stemHeight,
      amplitude,
      thickness,
      color: c,
      phase,
    });
  }
}

function drawSeaweed(s) {
  stroke(s.color);
  strokeWeight(s.thickness);
  noFill();

  const baseY = height;
  const segments = 50;
  beginShape();
  for (let i = 0; i <= segments; i++) {
    const y = baseY - (i / segments) * s.stemHeight;

    const noiseVal = noise(
      s.phase + time * 0.4,
      (i / segments) * 2 + s.phase * 0.001
    );

    const xOffset = map(noiseVal, 0, 1, -s.amplitude, s.amplitude) * (1 - i / segments);
    const x = s.baseX + xOffset;

    vertex(x, y);
  }
  endShape();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  initSeaweeds();
}
