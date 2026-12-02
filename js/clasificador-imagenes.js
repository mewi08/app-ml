let classifier;
let img;
let label;
let confidence;

let lienzo;

const miniaturas = document.querySelectorAll("main img");

async function setup() {
  lienzo = createCanvas(640, 480);
  lienzo.parent("result");
  
  classifier = await ml5.imageClassifier("MobileNet");
  miniaturas.forEach((imagen) => {
    imagen.addEventListener("click", () => {
      processImage(imagen.src);
    });
  });
}

async function processImage(src) {
  if(!src) return;
  img = await loadImage(src);
  image(img, 0, 0, width, height);
  classifier.classify(img, gotResults);
}

function gotResults(results) {
  image(img, 0, 0, width, height);
  
  fill(0);
  textSize(18);
  label = results[0].label;
  confidence = nf(results[0].confidence * 100, 2, 2);
  text(label, 5, 20);
  text(`${confidence}%`, 5, 45);
}
