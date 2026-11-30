let faceMesh;
let video;
let lienzo;
let faces = [];
let options = {
  maxFaces: 1,
  refineLandmarks: false,
  flipHorizontal: false,
};

let colorFilter;
let button;
let isActive = false;

async function setup() {
  lienzo = createCanvas(640, 480);
  lienzo.parent("result");

  button = document.getElementById("btn");
  button.addEventListener("click", toggleFilter);

  document.getElementById("selectorColor").addEventListener("input", (e) => {
    colorFilter = e.target.value;
  });

  faceMesh = await ml5.faceMesh(options);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  faceMesh.detectStart(video, gotFaces);
}

function draw() {
  image(video, 0, 0, width, height);

  if (isActive && faces.length > 0) {
    renderFilter(faces[0].leftEye);
    renderFilter(faces[0].rightEye);
  }
}

function renderFilter(eye) {
  if (!eye) return;

  let centroX = 0;
  let centroY = 0;
  for (let point of eye.keypoints) {
    centroX += point.x;
    centroY += point.y;
  }
  centroX /= eye.keypoints.length;
  centroY /= eye.keypoints.length;

  let diametro = eye.width * 1.5;

  noFill();
  stroke(colorFilter);
  strokeWeight(3);
  circle(centroX, centroY, diametro);
}

function gotFaces(results) {
  faces = results;
}

function toggleFilter() {
  isActive = !isActive;
  button.textContent = isActive ? "Apagar Filtro" : "Encender Filtro";
}