// Tudo que o jogo precisa lembrar fica neste objeto
const estado = {
    almas: 0,
    obolos: 0,
    barqueiros: 0,
    ultimoSave: Date.now(),
};

// Regras do jogo (valores fixos)
const CUSTO_BASE_BARQUEIRO = 10;
const CRESCIMENTO_CUSTO = 1.15;
const ALMAS_POR_BARQUEIRO = 2;
const CHAVE_SAVE = "submundo-save";
const SEGUNDOS_ENTRE_SAVES = 5;
const LIMITE_OFFLINE_HORAS = 8;

// Elementos da página
const tela = {
almas: document.getElementById("almas"),
obolos: document.getElementById("obolos"),
barqueiros: document.getElementById("barqueiros"),
porSegundo: document.getElementById("porSegundo"),
custoBarqueiro: document.getElementById("custoBarqueiro"),
botaoRemar: document.getElementById("remar"),
botaoContratar: document.getElementById("contratar"),
relatorio: document.getElementById("relatorio"),
};

// Preço do próximo barqueiro: sobe 15% a cada compra
function custoBarqueiro() {
    return Math.floor(CUSTO_BASE_BARQUEIRO * CRESCIMENTO_CUSTO ** estado.barqueiros);
}

function remar() {
    estado.almas += 1;
    estado.obolos += 1;
    atualizarTela();
}

function contratarBarqueiro() {
    const custo = custoBarqueiro();
    if (estado.obolos >= custo) {
        estado.obolos -= custo;
        estado.barqueiros += 1;
        atualizarTela();
    }
}

// Copia os valores do estado para a página
function atualizarTela() {
    tela.almas.textContent = Math.floor(estado.almas);
    tela.obolos.textContent = Math.floor(estado.obolos);
    tela.barqueiros.textContent = estado.barqueiros;
    tela.porSegundo.textContent = estado.barqueiros * ALMAS_POR_BARQUEIRO;
    tela.custoBarqueiro.textContent = custoBarqueiro();
    tela.botaoContratar.disabled = estado.obolos < custoBarqueiro();
}

function produzir(segundos) {
    const producao = estado.barqueiros * ALMAS_POR_BARQUEIRO * segundos;
    estado.almas += producao;
    estado.obolos += producao;
    return producao
}

// O "tick": mede quanto tempo passou e produz de acordo
let ultimoTick = Date.now();

function tick() {
    const agora = Date.now();
    const segundos = (agora - ultimoTick) / 1000;
    ultimoTick = agora;

    produzir(segundos);

    atualizarTela();
}

// Salva o estado no navegador
function salvar() {
    estado.ultimoSave = Date.now();
    const texto = JSON.stringify(estado);
    localStorage.setItem(CHAVE_SAVE, texto);
}

// Carrega o save, se existir
function carregar() {
    const texto = localStorage.getItem(CHAVE_SAVE);
    if (texto === null) {
        return; // primeira vez jogando, não há save
    }
    const salvo = JSON.parse(texto);
    Object.assign(estado, salvo);
    calcularOffline();
}

// Produz o que os barqueiros fizeram com o jogo fechado
function calcularOffline() {
    const limite = LIMITE_OFFLINE_HORAS * 60 * 60;
    const segundosFora = Math.min((Date.now() - estado.ultimoSave) / 1000, limite);

    const producao = produzir(segundosFora);

    const minutos = Math.floor(segundosFora / 60);
    tela. relatorio.textContent = `Relatório de Ausência: Enquando você estava fora por ${minutos} minutos, seus barqueiros trouxeram ${Math.floor(producao)} almas.`;
}

tela.botaoRemar.addEventListener("click", remar);
tela.botaoContratar.addEventListener("click", contratarBarqueiro);

carregar();
setInterval(tick, 100);
setInterval(salvar, SEGUNDOS_ENTRE_SAVES * 1000);
atualizarTela();