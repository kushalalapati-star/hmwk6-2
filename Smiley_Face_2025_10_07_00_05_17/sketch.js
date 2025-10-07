/*
 * Title: Smiley Face!
 * Author: Kushal Alapati
 * Date:  AU 2025
 * Simple Description: A smiley face you can move around
 * Instructions: move the mouse around.
 */
let scale = 100;
let scaleGuyX = 1;
let scaleGuyY = 1;
let eyeBall = 25;
let faceColor;

//let radCorner = scale/4

function setup() {
  createCanvas(700, 700);
}

function draw() {
  background(220);
  scaleGuyX = map(mouseX, 0, width, 0.25, 2.5, true);
  scaleGuyY = map(mouseY, 0, height, 0.25, 2.5, true);
  eyeBall = map(scaleGuyX, 0.25, 2.5, 10, 50);
  littleGuy(width / 2, height / 2);
}
function smileyFace(x, y) {
  strokeWeight(13);
  stroke(255, 0, 255);
  fill(0, 0, 255);
  rectMode(CENTER);
  rect(x, y, scale * scaleGuyX, scale * scaleGuyY, scale / 2);
}
function draw() {
  scaleGuyX = map(mouseX, 0, width, 0.25, 2.5, true);
  scaleGuyY = map(mouseY, 0, height, 0.25, 2.5, true);
  eyeBall = map(scaleGuyX, 0.25, 2.5, 10, 50);
  smileyFace(width / 2, height / 2);

  function smileyFace(x, y) {
    strokeWeight(3);
    stroke(255, 0, 255);
    fill(0, 0, 255);
    rectMode(CENTER);
    rect(x, y, scale * scaleGuyX, scale * scaleGuyY, scale / 2);

    strokeWeight(13);
    stroke("white");
    fill("pink");
    circle(x - eyeBall, y, eyeBall);
    circle(x + eyeBall, y, eyeBall);

    if (mouseX < width / 4 && mouseY < height / 4) {
      fill(0);
      noStroke();
      circle(x, y + eyeBall, eyeBall / 2);
    } else {
      stroke(0);
      strokeWeight(4);
      noFill();
      arc(x, y + eyeBall, eyeBall, eyeBall, 0, PI);
    }
  }
}
