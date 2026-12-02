let handPose;
let video;
let hands = [];
let distancia;
let lienzo;
let foto;
let fotoTomada = false;

async function setup() {
  handPose = await ml5.handPose();
  lienzo = createCanvas(640, 480);
  lienzo.parent("result");
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  handPose.detectStart(video, gotHands);
}

async function draw() {
  image(video, 0, 0, width, height);
  if (hands.length == 2) {
    let left = hands[0].index_finger_tip;
    let right = hands[1].index_finger_tip;
    
    stroke(0);
    strokeWeight(4);
    line(left.x, left.y, right.x, right.y);

    distancia = dist(left.x, left.y, right.x, right.y);

    if (distancia < 20 && !fotoTomada) {
      takePhoto();
      fotoTomada = true;
    } else if (distancia > 40) {
      fotoTomada = false;
    }
  }
}

function takePhoto() {
  foto = video.get();
  image(foto, 0, 0, width, height);
  noFill();
  stroke(255);
  strokeWeight(50);
  rect(0, 0, width, height);
  saveCanvas("foto", "png");
}

async function gotHands(results) {
  hands = results;
}
