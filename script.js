const entrar = document.getElementById("entrar");
const intro = document.getElementById("intro");
const musica = document.getElementById("musica");

// volume levemente reduzido
musica.volume = 0.4;

// ENTRAR
entrar.addEventListener("click", () => {
    musica.play();
    intro.style.opacity = "0";
    setTimeout(() => {
        intro.style.display = "none";
        document.getElementById("timeline").classList.remove("escondido");
    }, 800);
});

// ABRIR MOMENTO
function abrirMomento(id) {
    document.getElementById("timeline").classList.add("escondido");
    document.getElementById(id).classList.remove("escondido");
}

// VOLTAR
function voltar() {
    document.querySelectorAll(".tela").forEach(sec => {
        if (sec.id !== "timeline") {
            sec.classList.add("escondido");
        }
    });
    document.getElementById("timeline").classList.remove("escondido");
}
/* ===== SOLZINHOS FUNCIONANDO ===== */

function criarSol() {
    const sol = document.createElement("div");
    sol.className = "sol";

    // posição horizontal aleatória
    sol.style.left = Math.random() * window.innerWidth + "px";

    // tamanho levemente variado
    const tamanho = 8 + Math.random() * 10;
    sol.style.width = tamanho + "px";
    sol.style.height = tamanho + "px";

    // duração aleatória
    const duracao = 4 + Math.random() * 4;
    sol.style.animationDuration = duracao + "s";

    document.body.appendChild(sol);

    setTimeout(() => {
        sol.remove();
    }, duracao * 1000);
}

// inicia após carregar a página
window.addEventListener("load", () => {
    setInterval(criarSol, 400);
});
