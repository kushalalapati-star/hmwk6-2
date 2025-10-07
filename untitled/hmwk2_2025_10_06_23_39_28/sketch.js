function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(0, 255, 0);
  let x = random(500);
  let y = random(500);
  let value = "yellow";
  ellipse(x, 400, 30);
  ellipse(x, 250, 60);
  ellipse(x, 105, 50);
  ellipse(y, 300, 20);
  ellipse(y, 125, 70);
  ellipse(y, 350, 45);
  ellipse(x, 55, 25);
  ellipse(y, 550, 65);
  ellipse(x, 425, 45);
  ellipse(y, 345, 55);
  if (mouseIsPressed) {
    fill("yellow");
  } else {
    fill("orange");
    map(mouseX )
  }
  circle(650, 50, 100);
  circle(655, 365, 100);
  circle(260, 180, 100);
  circle(365, 343, 100);
  circle(445, 255, 100);
  circle(235, 562, 100);
  circle(100, 455, 100);
  circle(100, 100, 100);
  circle(200, 355, 100);
  circle(300, 650, 100);
  x = x + 2;
  if (mouseIsPressed) {
    fill("magenta");
  } else {
    fill("blue");
  } 
}


