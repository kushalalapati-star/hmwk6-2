/*
 * Title: HMWK!
 * Author: Kushal Alapati
 * Date:  AU 2025
 * Simple Description:A landscape of New York City at Night
 * Instructions: none
 */
function setup() {
  createCanvas(400, 400);
  frameRate(11);
}

function draw() {
  background("rgb(92,4,115)");
  //moon
  fill(235);
  ellipse(390, 25, 145);
  fill(200);
  ellipse(355, 65, 30);
  ellipse(370, 30, 30);
  ellipse(400, 70, 30);
  ellipse(400, 10, 30);
  ellipse(340, 1, 30);
  ellipse(335, 35, 25);
  //stars
  fill("white");
  var d = int(random(1, 10));
  ellipse(20, 30, d);
  ellipse(60, 50, d);
  ellipse(200, 40, d);
  ellipse(300, 105, d);
  ellipse(95, 75, d);
  ellipse(15, 90, d);
  ellipse(100, 120, d);
  ellipse(190, 155, d);
  ellipse(145, 170, d);
  ellipse(135, 105, d);
  ellipse(300, 65, d);
  ellipse(250, 30, d);
  var e = int(random(1, 8));
  ellipse(150, 30, e);
  ellipse(245, 76, e);
  ellipse(200, 300,e);
  ellipse(130, 60, e);
  ellipse(200, 10, e);
  ellipse(100, 200, e);
  ellipse(46, 92, e);
  ellipse(50, 20,e);
  ellipse(120, 12, e);
  ellipse(170, 90, e);
  ellipse(210, 78, e);
  ellipse(35, 120, e);
  ellipse(20, 62, e);
  ellipse(300, 20,e);
  ellipse(100, 45, e);
  ellipse(165, 60, e);
  ellipse(157, 130, e);
  ellipse(255, 153, e);
  ellipse(370, 120, e);
  ellipse(345, 100, e);
  //buildings
  fill(230);
  rect(20, 385, 100, -250);
  line(70, 20, 70, 135);
  rect(285, 135, 100, 250);
  line(200, 100, 200, 200);
  rect(155, 185, 100, 200);
  line(335, 135, 335, 80);
  //windows
  fill(205);
  rect(30, 143, 30, 30);
  rect(30, 185, 30, 30);
  rect(30, 225, 30, 30);
  rect(30, 265, 30, 30);
  rect(30, 305, 30, 30);
  rect(80, 143, 30, 30);
  rect(80, 185, 30, 30);
  rect(80, 225, 30, 30);
  rect(80, 265, 30, 30);
  rect(80, 305, 30, 30);
  rect(345, 143, 30, 30);
  rect(345, 185, 30, 30);
  rect(345, 225, 30, 30);
  rect(345, 265, 30, 30);
  rect(345, 305, 30, 30);
  rect(295, 143, 30, 30);
  rect(295, 185, 30, 30);
  rect(295, 225, 30, 30);
  rect(295, 265, 30, 30);
  rect(295, 305, 30, 30);
  rect(165, 195, 30, 30);
  rect(165, 240, 30, 30);
  rect(215, 195, 30, 30);
  rect(215, 240, 30, 30);
  //door
  fill(30);
  rect(185, 300, 40, 75);
  fill("yellow");
  ellipse(220, 340, 10, 10);
  //flag
  fill(255, 0, 0);
  rect(200, 110, 60, 30);
}
