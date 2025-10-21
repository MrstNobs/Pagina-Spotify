const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoVoltarCapitulo = document.getElementById("anterior");
const audioCapitulo = document.getElementById("audio-capitulo");
const NumCapitulo = document.getElementById("capitulo");
const qtdTotalCapitulos = 10;

let Tocando = false;
let capituloAtual = 1;

function TocarFaixa() {
  Tocando = true;
  audioCapitulo.play();
  botaoPlayPause.classList.add("tocando");
}
function PausarFaixa() {
  Tocando = false;
  audioCapitulo.pause();
  botaoPlayPause.classList.remove("tocando");
}
function TocarOuPausar() {
  if (Tocando === true) {
    PausarFaixa();
  } else {
    TocarFaixa();
  }
}

function ProximoCapitulo() {
  PausarFaixa();
  if (capituloAtual < qtdTotalCapitulos) {
    capituloAtual += 1;
  } else {
    capituloAtual = 1;
  }
  NumCapitulo.innerText = "Capitulo" + " " + capituloAtual;
  audioCapitulo.src = "./assets/audios/" + capituloAtual + ".mp3";
}
function VoltarCapitulo() {
  PausarFaixa();
  if (capituloAtual === 1) {
    capituloAtual = qtdTotalCapitulos;
  } else {
    capituloAtual -= 1;
  }
  NumCapitulo.innerText = "Capitulo" + " " + capituloAtual;
  audioCapitulo.src = "./assets/audios/" + capituloAtual + ".mp3";
}

botaoPlayPause.addEventListener("click", TocarOuPausar);
botaoProximoCapitulo.addEventListener("click", ProximoCapitulo);
botaoVoltarCapitulo.addEventListener("click", VoltarCapitulo);
