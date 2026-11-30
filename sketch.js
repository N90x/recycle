let cnv;
let centre;
let margin = 20

let gameTime = 0

let colours = {
  bg: '#898e8e'
}

function preload() {
  loadItems()
}

function setup() {


  cnv = createCanvas(windowWidth - margin, windowHeight - margin);
  cnv.position(margin / 2, margin / 2, 'fixed');
  loadPhysics()
  textSize(24)
  imageMode(CENTER)
  rectMode(CENTER)
  textAlign(CENTER, CENTER)
  centre = { x: width / 2, y: height / 2 }
  setupItems()
  spawnBins()

  /*new Robot('glass')
  new Robot('plastic')
  new Robot('metal')
  new Robot('misc')
  new Robot('card')*/

}

function windowResized() {
  resizeCanvas(windowWidth - margin, windowHeight - margin);
  centre = { x: width / 2, y: height / 2 }
}

let clock = {
  h: 0, m: 0
}

let pauseTime = false

function keyPressed() {
  if (key == " ") {
    //pauseTime = !pauseTime
    //console.log(clock.m)
    //collectBins()
  }
}

function draw() {
  image(bgImg, centre.x, centre.y, width, height)


  if (!pauseTime) {
    gameTime+=deltaTime/1000 // Seconds i.e mintues
    generateItems()
  }
  
 
  let lastH = clock.h
  clock.m = Math.floor(gameTime) % 60
  clock.h = 6+(Math.floor(gameTime/60) % 24)
  let newHour = clock.h != lastH

  if (newHour) {
    //console.log('new hour')
    collectBins()
  }

  drawHUD()

  fill(0)
  noStroke()
  circle(itemSpawnPos.x, itemSpawnPos.y, 30)

  for (let item of items) {
    item.draw()
  }
  for (let bin of bins) {
    bin.draw()
  }

  for (let robot of robots) {
    robot.draw()
  }
  doDragging()
}
