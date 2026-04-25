let capture;

function setup() {
  createCanvas(windowWidth, windowHeight);
  capture = createCapture(VIDEO);
  capture.size(windowWidth * 0.6, windowHeight * 0.6);
  capture.hide(); // 隱藏原始的video元素，只在畫布上顯示
}

function draw() {
  background('#e7c6ff');
  let imgWidth = windowWidth * 0.6;
  let imgHeight = windowHeight * 0.6;
  let x = (windowWidth - imgWidth) / 2;
  let y = (windowHeight - imgHeight) / 2;
  
  push();
  translate(x + imgWidth / 2, y + imgHeight / 2);
  scale(-1, 1);
  image(capture, -imgWidth / 2, -imgHeight / 2, imgWidth, imgHeight);
  pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  capture.size(windowWidth * 0.6, windowHeight * 0.6);
}
