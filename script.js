// Quantidade de almas do jogador
let almas = 0;
let obolos = 0;

// Peda os elementos da página pelo id
const textoAlmas = document.getElementById("almas");
const textoObolos = document.getElementById("obolos");
const botaoRemar = document.getElementById("remar");

// O que acontece a cada clique no botão "Remar!"
function remar() {
    almas = almas + 1;
    textoAlmas.textContent = almas;
    obolos = obolos + 1;
    textoObolos.textContent = obolos;
}

// Liga o clique do botão à função remar
botaoRemar.addEventListener("click", remar);