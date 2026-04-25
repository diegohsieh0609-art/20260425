// global variables as described in the JSON structure
let shapes = [];
let song;
let amplitude;
// example base points for polygons
let points = [[-3, 5], [3, 7], [1, 5],[2,4],[4,3],[5,2],[6,2],[8,4],[8,-1],[6,0],[0,-3],[2,-6],[-2,-3],[-4,-2],[-5,-1],[-6,1],[-6,2]];

function preload() {
  // preload an audio file before setup runs
  // make sure the mp3 file is placed in the project folder or adjust the path accordingly
  song = loadSound('sunset-beach-259654.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  // initialize amplitude analyzer
  amplitude = new p5.Amplitude();
  // start playing music in a loop
  if (song) {
    song.loop();
  }
  // create 10 random shape objects
  for (let i = 0; i < 10; i++) {
    let shape = {
      x: random(0, windowWidth),
      y: random(0, windowHeight),
      dx: random(-3, 3),
      dy: random(-3, 3),
      scale: random(1, 10),
      color: color(random(255), random(255), random(255)),
      points: points.map(p => {
        return [p[0] * random(10, 30), p[1] * random(10, 30)];
      })
    };
    shapes.push(shape);
  }
}

function draw() {
  background('#ffcdb2');
  strokeWeight(2);

  // get the current amplitude / level (0..1)
  let level = amplitude.getLevel();
  // map to a size factor
  let sizeFactor = map(level, 0, 1, 0.5, 2);

  // update and render each shape
  for (let shape of shapes) {
    // move
    shape.x += shape.dx;
    shape.y += shape.dy;

    // bounce on edges
    if (shape.x < 0 || shape.x > windowWidth) {
      shape.dx *= -1;
    }
    if (shape.y < 0 || shape.y > windowHeight) {
      shape.dy *= -1;
    }

    // appearance
    fill(shape.color);
    stroke(shape.color);

    push();
    translate(shape.x, shape.y);
    scale(sizeFactor);
    beginShape();
    for (let pt of shape.points) {
      vertex(pt[0], pt[1]);
    }
    endShape(CLOSE);
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}