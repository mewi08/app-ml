let faceMesh;
let video;
let lienzo;
let faces = [];
let options = {
  maxFaces: 1,
  refineLandmarks: false,
  flipHorizontal: false,
};

let color;
let selectPart;

async function setup() {
  lienzo = createCanvas(640, 480);
  lienzo.parent("result");

  document.getElementById("selectorColor").addEventListener("input", (e) => {
    color = e.target.value;
  });

  document.getElementById("selectPart").addEventListener("change", (e) => {
    selectPart = e.target.value;
  })

  faceMesh = await ml5.faceMesh(options);
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  faceMesh.detectStart(video, gotFaces);
}

function draw() {
  image(video, 0, 0, width, height);

  if (faces.length > 0) {
    renderdrawFacePart(selectPart);
  }
}

function renderdrawFacePart(part) {
  if (!part) return;
  switch (part) {
    case "faceOval":
      drawRect("faceOval");
      break;
    case "eyes":
      drawRect("rightEye");
      drawRect("leftEye");
      break;

    case "eyebrows":
      drawRect("rightEyebrow");
      drawRect("leftEyebrow");
      break;
    case "lips":
      drawRect("lips");
      break;
    case "nose":
      let nariz = faces[0].keypoints[1];
      noFill();
      stroke(color);
      strokeWeight(3);
      circle(nariz.x, nariz.y - 12, 45);
      break;
  }
}

function drawRect(part) {
  let region = faces[0][part];
  if (!region) return;

  noFill();
  stroke(color);
  strokeWeight(3);
  rect(region.x, region.y, region.width, region.height);
}

function gotFaces(results) {
  faces = results;
}
