// Brincando com a história — script compartilhado pelas telas

const palco = document.getElementById("palco");
const LARGURA = 1440;
const ALTURA = 1024;
const LIMITE_CELULAR = 760;

// Escala o palco 1440×1024 para caber na janela, mantendo a proporção do Figma.
function ajustarEscala() {
  if (window.innerWidth <= LIMITE_CELULAR) {
    palco.style.removeProperty("--escala");
    return;
  }
  const escala = Math.min(window.innerWidth / LARGURA, window.innerHeight / ALTURA);
  palco.style.setProperty("--escala", escala);
}

window.addEventListener("resize", ajustarEscala);
ajustarEscala();

// Navegação dos botões. As próximas telas ainda não existem;
// quando existirem, troque o href no HTML (ex.: "menu-jogos.html").
document.querySelectorAll("a[data-destino]").forEach((botao) => {
  botao.addEventListener("click", (evento) => {
    if (botao.getAttribute("href").startsWith("#")) {
      evento.preventDefault();
      console.log(`Abrir tela: ${botao.dataset.destino}`);
    }
  });
});

// Grade ilustrativa do card "Caça-palavras" (2. Menu de jogos).
// Cada linha: [letras, coluna inicial do destaque, coluna final] (contando de 0).
const grade = document.getElementById("grade-palavras");
if (grade) {
  const linhas = [
    ["PATRIMÔNIO", 0, 9],
    ["GARANHUNSQ", 1, 1],
    ["HISTÓRIAXZ", 0, 6],
    ["CULTURAFDK", 0, 6],
    ["IDENTIDADE", 0, 9],
    ["MEMÓRIABVC", 0, 6],
    ["PERNAMBUCO", -1, -1],
  ];

  linhas.forEach(([letras, inicio, fim], linha) => {
    if (inicio >= 0) {
      const destaque = document.createElement("span");
      destaque.className = "grade-palavras__destaque";
      destaque.style.gridRow = linha + 1;
      destaque.style.gridColumn = `${inicio + 1} / ${fim + 2}`;
      grade.appendChild(destaque);
    }
    [...letras].forEach((letra, coluna) => {
      const celula = document.createElement("span");
      celula.className = "grade-palavras__letra";
      celula.style.gridRow = linha + 1;
      celula.style.gridColumn = coluna + 1;
      celula.textContent = letra;
      grade.appendChild(celula);
    });
  });
}
