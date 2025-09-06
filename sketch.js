let classifier;
let img;
let label = "waiting...";
let explanation = ""; 
let fileInput;

function preload() {
  classifier = ml5.imageClassifier("MobileNet");
}

function setup() {
  // Cria o canvas dentro do container
  let canvas = createCanvas(400, 500);
  canvas.parent('canvas-container');

  // Seleção do input de arquivo
  fileInput = select('#fileInput');
  fileInput.changed(handleFile);
}

// Função chamada quando usuário seleciona arquivo
function handleFile() {
  let file = fileInput.elt.files[0];
  if (file && file.type.startsWith('image')) {
    let reader = new FileReader();
    reader.onload = function(e) {
      img = loadImage(e.target.result, () => {
        classifier.classify(img, gotResults);
      });
    }
    reader.readAsDataURL(file);
    label = "waiting...";
    explanation = "";
  } else {
    console.log("Arquivo não é uma imagem");
  }
}

function gotResults(results) {
  console.log(results);

  let resultLabel = results[0].label.toLowerCase();

  // Substituições e explicações
  if (resultLabel.includes("modem")) {
    label = "Arduino";
    explanation = "O Arduino é uma plataforma de prototipagem eletrônica. Com ele você pode criar projetos como robôs, sensores, automação e dispositivos interativos!";
  } else if (resultLabel.includes("bow")) {
    label = "Jumpers";
    explanation = "Os Jumpers são um material de conexão elétrica. Ele permite ligar componentes facilmente sem solda, facilitando a criação de projetos interativos.";
  } else if (resultLabel.includes("pencil box") || resultLabel.includes("pencil case")) {
    label = "Kit Divertido";
    explanation = "O Kit Divertido contém diversos materiais criativos, incluindo arduínos, papéis coloridos e o jumper, permitindo criar projetos manuais e experiências de eletrônica!";
  } else {
    label = results[0].label;
    explanation = "Nenhum objeto";
  }
}

function draw() {
  background(220);

  if (img) {
    // Desenha a imagem
    image(img, 0, 0, width, height - 150);

    // Retângulo do rótulo
    fill(0, 150);
    rectMode(CENTER);
    rect(width / 2, height - 120, width - 20, 50);

    // Texto do rótulo
    fill(255);
    textSize(24);
    textAlign(CENTER, CENTER);
    noStroke();
    text(label, width / 2, height - 120);

    // Texto da explicação
    if (explanation !== "") {
      fill(0);
      textSize(16);
      textAlign(CENTER, TOP);
      text(explanation, width / 2, height - 80, width - 40);
    }
  }
}
