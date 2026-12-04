const lightbox = document.getElementById("lightbox");
const imagemAmpliada = document.getElementById("imagemAmpliada");
const fecharLightbox = document.getElementById("fecharLightbox");
const fotoAnterior = document.getElementById("fotoAnterior");
const proximaFoto = document.getElementById("proximaFoto");

const fotosGaleria = document.querySelectorAll(".galeria-grid .foto img");
let indiceAtual = 0;

// Abrir imagem
fotosGaleria.forEach((foto, indice) => {
    foto.addEventListener("click", () => {
        indiceAtual = indice;

        imagemAmpliada.src = foto.src;
        imagemAmpliada.alt = foto.alt;

        lightbox.classList.add("ativo");
        document.body.style.overflow = "hidden";
    });
});
// Fechar pelo botão
fecharLightbox.addEventListener("click", fechar);

// Fechar clicando fora da imagem
lightbox.addEventListener("click", (evento) => {
    if (evento.target === lightbox) {
        fechar();
    }
});

// Fechar com ESC e mudar imagem com setas
document.addEventListener("keydown", (evento) => {
    if (!lightbox.classList.contains("ativo")) return;

    if (evento.key === "Escape") {
        fechar();
    }

    if (evento.key === "ArrowRight") {
        proxima();
    }

    if (evento.key === "ArrowLeft") {
        anterior();
    }
});

function fechar() {
    lightbox.classList.remove("ativo");
    document.body.style.overflow = "";
}

//atualiza imagem exibida
function atualizarImagem() {
    imagemAmpliada.src = fotosGaleria[indiceAtual].src;
    imagemAmpliada.alt = fotosGaleria[indiceAtual].alt;
}

function proxima() {
    indiceAtual++;

    if (indiceAtual >= fotosGaleria.length) {
        indiceAtual = 0;
    }

    atualizarImagem();
}

function anterior() {
    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = fotosGaleria.length - 1;
    }

    atualizarImagem();
}

proximaFoto.addEventListener("click", proxima);
fotoAnterior.addEventListener("click", anterior);


const voltarTopo = document.getElementById("voltarTopo");

// Mostrar botão ao rolar a página
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        voltarTopo.style.display = "block";
    } else {
        voltarTopo.style.display = "none";
    }
});

// Voltar ao topo suavemente
voltarTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    //Remove URL
    history.replaceState(null, "", window.location.pathname + window.location.search);
});