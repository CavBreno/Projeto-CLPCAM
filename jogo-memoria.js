// Brincando com a história — Jogo da Memória

// ---------- Configuração ----------
const TEMPO_TOTAL = 120; // segundos (02:00)

// Os 6 pares do jogo. Por enquanto cada carta mostra um ícone e um nome.
// Quando tiver as fotos, coloque o caminho em "imagem" (ex.: "Assets/igreja.jpg")
// e troque os nomes pelos patrimônios reais da região.
const PARES = [
  { id: "igreja",  nome: "Igreja",   imagem: null },
  { id: "casarao", nome: "Casarão",  imagem: null },
  { id: "coreto",  nome: "Coreto",   imagem: null },
  { id: "estacao", nome: "Estação",  imagem: null },
  { id: "sino",    nome: "Sino",     imagem: null },
  { id: "relogio", nome: "Relógio",  imagem: null },
];

// Ícones provisórios da frente das cartas (traço verde).
const ICONES = {
  igreja: '<path d="M40 8v10M35 13h10M40 18l-14 14v36h28V32z"/><path d="M26 44H12v24h14M54 44h14v24H54"/><path d="M34 68V54a6 6 0 0 1 12 0v14"/><circle cx="40" cy="36" r="5"/>',
  casarao: '<path d="M6 34L40 12l34 22"/><path d="M12 30v38h56V30"/><path d="M34 68V50h12v18"/><path d="M18 40h10v10H18zM52 40h10v10H52z"/>',
  coreto: '<path d="M40 10L8 30h64z"/><path d="M14 30v28M30 30v28M50 30v28M66 30v28"/><path d="M6 58h68v10H6z"/>',
  estacao: '<path d="M10 28L40 12l30 16"/><path d="M14 28v36h52V28"/><circle cx="40" cy="38" r="7"/><path d="M40 34v4l3 2"/><path d="M24 64V50h12v14M44 50h12v8H44z"/>',
  sino: '<path d="M40 8v6"/><path d="M22 54c4-4 4-10 4-20a14 14 0 0 1 28 0c0 10 0 16 4 20z"/><path d="M16 54h48"/><path d="M34 62a6 6 0 0 0 12 0"/>',
  relogio: '<path d="M36 72V40h8v32"/><circle cx="40" cy="24" r="16"/><path d="M40 14v10l7 5"/><path d="M28 72h24"/>',
};

// ---------- Elementos ----------
const tabuleiro = document.getElementById("tabuleiro");
const visorTempo = document.getElementById("tempo");
const visorPares = document.getElementById("pares");
const aviso = document.getElementById("aviso");
const avisoTitulo = document.getElementById("aviso-titulo");
const avisoTexto = document.getElementById("aviso-texto");
const botaoDeNovo = document.getElementById("jogar-de-novo");

// ---------- Estado ----------
let viradas = [];
let paresEncontrados = 0;
let tempoRestante = TEMPO_TOTAL;
let cronometro = null;
let bloqueado = false;

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function formatarTempo(segundos) {
  const m = String(Math.floor(segundos / 60)).padStart(2, "0");
  const s = String(segundos % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function criarCarta(par) {
  const carta = document.createElement("button");
  carta.type = "button";
  carta.className = "jm-carta";
  carta.dataset.par = par.id;
  carta.setAttribute("aria-label", "Carta virada para baixo");

  const frente = par.imagem
    ? `<img class="jm-carta__foto" src="${par.imagem}" alt="">`
    : `<svg class="jm-carta__icone" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[par.id] || ""}</svg>`;

  carta.innerHTML = `
    <span class="jm-carta__interior">
      <span class="jm-carta__face jm-carta__face--verso"></span>
      <span class="jm-carta__face jm-carta__face--frente">
        ${frente}
        <span class="jm-carta__nome">${par.nome}</span>
      </span>
    </span>`;

  carta.addEventListener("click", () => virarCarta(carta, par));
  return carta;
}

function montarTabuleiro() {
  tabuleiro.innerHTML = "";
  embaralhar([...PARES, ...PARES]).forEach((par) => tabuleiro.appendChild(criarCarta(par)));
}

function iniciarCronometro() {
  if (cronometro) return;
  cronometro = setInterval(() => {
    tempoRestante--;
    visorTempo.textContent = formatarTempo(tempoRestante);
    visorTempo.classList.toggle("jm-visor__valor--alerta", tempoRestante <= 15);
    if (tempoRestante <= 0) terminar(false);
  }, 1000);
}

function virarCarta(carta, par) {
  if (bloqueado || carta.classList.contains("is-virada")) return;

  iniciarCronometro();
  carta.classList.add("is-virada");
  carta.setAttribute("aria-label", par.nome);
  viradas.push(carta);

  if (viradas.length < 2) return;

  const [primeira, segunda] = viradas;
  viradas = [];

  if (primeira.dataset.par === segunda.dataset.par) {
    primeira.classList.add("is-par");
    segunda.classList.add("is-par");
    primeira.disabled = segunda.disabled = true;
    paresEncontrados++;
    visorPares.textContent = `${paresEncontrados} / ${PARES.length}`;
    if (paresEncontrados === PARES.length) setTimeout(() => terminar(true), 600);
  } else {
    bloqueado = true;
    setTimeout(() => {
      primeira.classList.remove("is-virada");
      segunda.classList.remove("is-virada");
      primeira.setAttribute("aria-label", "Carta virada para baixo");
      segunda.setAttribute("aria-label", "Carta virada para baixo");
      bloqueado = false;
    }, 900);
  }
}

function terminar(venceu) {
  clearInterval(cronometro);
  cronometro = null;
  bloqueado = true;

  // Guarda o resultado para a futura "4. Tela de conclusão".
  const resultado = {
    venceu,
    pares: paresEncontrados,
    total: PARES.length,
    tempoGasto: TEMPO_TOTAL - tempoRestante,
  };
  try {
    sessionStorage.setItem("resultadoMemoria", JSON.stringify(resultado));
  } catch (erro) {
    /* navegação privada: segue sem salvar */
  }

  // TODO: quando a tela de conclusão existir, troque o aviso abaixo por:
  // window.location.href = "conclusao-memoria.html";
  avisoTitulo.textContent = venceu ? "Parabéns!" : "O tempo acabou!";
  avisoTexto.textContent = venceu
    ? `Você encontrou todos os pares em ${formatarTempo(resultado.tempoGasto)}.`
    : `Você encontrou ${paresEncontrados} de ${PARES.length} pares.`;
  aviso.hidden = false;
  botaoDeNovo.focus();
}

function reiniciar() {
  clearInterval(cronometro);
  cronometro = null;
  viradas = [];
  paresEncontrados = 0;
  tempoRestante = TEMPO_TOTAL;
  bloqueado = false;
  visorTempo.textContent = formatarTempo(TEMPO_TOTAL);
  visorTempo.classList.remove("jm-visor__valor--alerta");
  visorPares.textContent = `0 / ${PARES.length}`;
  aviso.hidden = true;
  montarTabuleiro();
}

botaoDeNovo.addEventListener("click", reiniciar);
reiniciar();
