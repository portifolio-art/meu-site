
/* ==========================================
   CLASS BARBACENA - LINHA PLUS SIZE
   CARROSSEL + GALERIAS + VÍDEOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const pasta = "../assents/images/";

    /* ======================================
       ARQUIVOS ORIGINAIS DOS VESTIDOS
    ====================================== */

    const colecao = {

        azul: {
            nome: "Vestido Azul",
            fotos: [
                "vestido-debutante-plus-size-azul-01.webp",
                "vestido-debutante-plus-size-azul-03.webp",
                "vestido-debutante-plus-size-azul-04.webp"
            ],
            video: "vestido-debutante-plus-size-azul-video-01.mp4"
        },

        "azul-claro": {
            nome: "Vestido Azul Claro",
            fotos: [
                "vestido-debutante-plus-size-azul-claro-01.webp",
                "vestido-debutante-plus-size-azul-claro-02.webp",
                "vestido-debutante-plus-size-azul-claro-03.webp"
            ],
            video: "vestido-debutante-plus-size-azul-claro-video-01.mp4"
        },

        "azul-claro-pedraria": {
            nome: "Vestido Azul Claro com Pedraria",
            fotos: [
                "vestido-debutante-plus-size-azul-claro-pedraria-01.webp",
                "vestido-debutante-plus-size-azul-claro-pedraria-02.webp",
                "vestido-debutante-plus-size-azul-claro-pedraria-03.webp"
            ],
            video: "vestido-debutante-plus-size-azul-claro-pedraria-04.mp4"
        },

        "azul-marinho": {
            nome: "Vestido Azul-Marinho",
            fotos: [
                "vestido-debutante-plus-size-azul-marinho-01.webp",
                "vestido-debutante-plus-size-azul-marinho-02.webp",
                "vestido-debutante-plus-size-azul-marinho-03.webp"
            ],
            video: "vestido-debutante-plus-size-azul-marinho-video-01.mp4"
        },

        bordeaux: {
            nome: "Vestido Bordeaux",
            fotos: [
                "vestido-debutante-plus-size-bordeaux-01.webp",
                "vestido-debutante-plus-size-bordeaux-02.webp",
                "vestido-debutante-plus-size-bordeaux-03.webp",
                "vestido-debutante-plus-size-bordeaux-04.webp"
            ],
            video: "vestido-debutante-plus-size-bordeaux-video-01.mp4"
        },

        lilas: {
            nome: "Vestido Lilás",
            fotos: [
                "vestido-debutante-plus-size-lilas-01.webp",
                "vestido-debutante-plus-size-lilas-02.webp",
                "vestido-debutante-plus-size-lilas-03.webp"
            ],
            video: "vestido-debutante-plus-size-lilas-video-01.mp4"
        },

        preto: {
            nome: "Vestido Preto",
            fotos: [
                "vestido-debutante-plus-size-preto-01.webp",
                "vestido-debutante-plus-size-preto-02.webp",
                "vestido-debutante-plus-size-preto-03.webp"
            ],
            video: "vestido-debutante-plus-size-preto-video-01.mp4"
        }

    };

    /* ======================================
       ELEMENTOS DO CARROSSEL
    ====================================== */

    const trilho = document.querySelector(
        ".plus-carrossel-trilho"
    );

    const anterior = document.querySelector(
        ".plus-carrossel-anterior"
    );

    const proximo = document.querySelector(
        ".plus-carrossel-proximo"
    );

    /* ======================================
       ELEMENTOS DO MODAL
    ====================================== */

    const modal = document.getElementById("plus-modal");

    const modalTitulo = document.getElementById(
        "plus-modal-titulo"
    );

    const modalMidia = document.querySelector(
        ".plus-modal-midia"
    );

    const modalIndicador = document.querySelector(
        ".plus-modal-indicador"
    );

    const modalFechar = document.querySelector(
        ".plus-modal-fechar"
    );

    const modalAnterior = document.querySelector(
        ".plus-modal-anterior"
    );

    const modalProximo = document.querySelector(
        ".plus-modal-proximo"
    );

    const modalWhatsapp = document.querySelector(
        ".plus-modal-whatsapp"
    );

    if (
        !trilho ||
        !anterior ||
        !proximo ||
        !modal ||
        !modalTitulo ||
        !modalMidia ||
        !modalIndicador ||
        !modalFechar ||
        !modalAnterior ||
        !modalProximo ||
        !modalWhatsapp
    ) {
        return;
    }

    let modeloAtual = null;
    let indiceAtual = 0;
    let botaoOrigem = null;

    /* ======================================
       MOVIMENTAÇÃO DO CARROSSEL
    ====================================== */

    function distanciaCarrossel() {

        const vestido = trilho.querySelector(".plus-vestido");

        if (!vestido) {
            return 0;
        }

        const estilos = window.getComputedStyle(trilho);

        const gap = parseFloat(estilos.columnGap) || 0;

        return vestido.getBoundingClientRect().width + gap;
    }

    function atualizarSetasCarrossel() {

        const limite =
            trilho.scrollWidth - trilho.clientWidth;

        anterior.disabled = trilho.scrollLeft <= 2;

        proximo.disabled =
            trilho.scrollLeft >= limite - 2;
    }

    function moverCarrossel(direcao) {

        const distancia = distanciaCarrossel();

        const reduzirMovimento = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        trilho.scrollBy({
            left: distancia * direcao,
            behavior: reduzirMovimento ? "auto" : "smooth"
        });
    }

    anterior.addEventListener("click", function () {
        moverCarrossel(-1);
    });

    proximo.addEventListener("click", function () {
        moverCarrossel(1);
    });

    trilho.addEventListener(
        "scroll",
        atualizarSetasCarrossel,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        atualizarSetasCarrossel
    );

    atualizarSetasCarrossel();

    /* ======================================
       ITENS DA GALERIA
    ====================================== */

    function obterMidias() {

        if (!modeloAtual) {
            return [];
        }

        const fotos = modeloAtual.fotos.map(function (foto) {

            return {
                tipo: "imagem",
                arquivo: foto
            };

        });

        if (modeloAtual.video) {

            fotos.push({
                tipo: "video",
                arquivo: modeloAtual.video
            });

        }

        return fotos;
    }

    /* ======================================
       MOSTRAR FOTO OU VÍDEO
    ====================================== */

    function mostrarMidia() {

        const midias = obterMidias();

        if (!midias.length) {
            return;
        }

        // Interrompe e remove o vídeo anterior.
        const videoAnterior = modalMidia.querySelector("video");

        if (videoAnterior) {
            videoAnterior.pause();
        }

        modalMidia.replaceChildren();

        const midia = midias[indiceAtual];

        if (midia.tipo === "imagem") {

            const imagem = document.createElement("img");

            imagem.src = pasta + midia.arquivo;
            imagem.alt =
                modeloAtual.nome +
                " - fotografia " +
                (indiceAtual + 1);

            modalMidia.appendChild(imagem);

        } else {

            const video = document.createElement("video");

            video.src = pasta + midia.arquivo;

           video.controls = true;
video.autoplay = true;
video.muted = true;
video.loop = true;
video.playsInline = true;
video.preload = "auto";

modalMidia.appendChild(video);

video.play().catch(function (erro) {
    console.log("Reprodução automática bloqueada:", erro);
});

            modalMidia.appendChild(video);

        }

        modalIndicador.textContent =
            (indiceAtual + 1) +
            " de " +
            midias.length +
            (midia.tipo === "video" ? " • Vídeo" : "");

    }

    /* ======================================
       ABRIR GALERIA
    ====================================== */

    function abrirGaleria(chave, botao) {

        if (!colecao[chave]) {
            return;
        }

        modeloAtual = colecao[chave];
        indiceAtual = 0;
        botaoOrigem = botao;

        modalTitulo.textContent = modeloAtual.nome;

        const mensagem =
            "Olá! Gostaria de experimentar o " +
            modeloAtual.nome +
            " da Linha Debutante Plus Size.";

        modalWhatsapp.href =
            "https://wa.me/5532999993092?text=" +
            encodeURIComponent(mensagem);

        mostrarMidia();

        modal.classList.add("ativo");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("plus-modal-aberto");

        modalFechar.focus();
    }

    /* ======================================
       FECHAR GALERIA
    ====================================== */

    function fecharGaleria() {

        const video = modalMidia.querySelector("video");

        if (video) {
            video.pause();
        }

        modal.classList.remove("ativo");
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("plus-modal-aberto");

        modalMidia.replaceChildren();

        modeloAtual = null;
        indiceAtual = 0;

        if (botaoOrigem) {
            botaoOrigem.focus();
        }

        botaoOrigem = null;
    }

    /* ======================================
       NAVEGAÇÃO ENTRE FOTOS E VÍDEOS
    ====================================== */

    function navegarGaleria(direcao) {

        const midias = obterMidias();

        if (!midias.length) {
            return;
        }

        indiceAtual =
            (indiceAtual + direcao + midias.length) %
            midias.length;

        mostrarMidia();
    }

    /* ======================================
       CLIQUE NOS VESTIDOS
    ====================================== */

    const vestidos = document.querySelectorAll(
        ".plus-vestido[data-modelo]"
    );

    vestidos.forEach(function (vestido) {

        vestido.addEventListener("click", function () {

            const chave = vestido.dataset.modelo;

            abrirGaleria(chave, vestido);

        });

    });

    /* ======================================
       BOTÕES DO MODAL
    ====================================== */

    modalFechar.addEventListener(
        "click",
        fecharGaleria
    );

    modalAnterior.addEventListener("click", function () {
        navegarGaleria(-1);
    });

    modalProximo.addEventListener("click", function () {
        navegarGaleria(1);
    });

    /* ======================================
       FECHAR AO CLICAR FORA
    ====================================== */

    modal.addEventListener("click", function (evento) {

        if (evento.target === modal) {
            fecharGaleria();
        }

    });

    /* ======================================
       CONTROLE PELO TECLADO
    ====================================== */

    document.addEventListener("keydown", function (evento) {

        if (!modal.classList.contains("ativo")) {
            return;
        }

        if (evento.key === "Escape") {
            fecharGaleria();
        }

        if (evento.key === "ArrowLeft") {
            navegarGaleria(-1);
        }

        if (evento.key === "ArrowRight") {
            navegarGaleria(1);
        }

        // Mantém o foco dentro da galeria.
        if (evento.key === "Tab") {

            const elementos = Array.from(
                modal.querySelectorAll(
                    "button:not([disabled]), a[href], video[controls]"
                )
            ).filter(function (elemento) {
                return elemento.getClientRects().length > 0;
            });

            if (!elementos.length) {
                return;
            }

            const primeiro = elementos[0];
            const ultimo = elementos[elementos.length - 1];

            if (
                evento.shiftKey &&
                document.activeElement === primeiro
            ) {
                evento.preventDefault();
                ultimo.focus();
            } else if (
                !evento.shiftKey &&
                document.activeElement === ultimo
            ) {
                evento.preventDefault();
                primeiro.focus();
            }
        }

    });

});



/* ==========================================
   CARROSSEL DE DEPOIMENTOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(
        ".plus-depoimentos-trilho"
    );

    const anterior = document.querySelector(
        ".plus-depoimentos-anterior"
    );

    const proximo = document.querySelector(
        ".plus-depoimentos-proximo"
    );

    if (!trilho || !anterior || !proximo) return;

    function moverDepoimentos(direcao) {

        const card = trilho.querySelector(
            ".plus-depoimento-card"
        );

        if (!card) return;

        const estilos = window.getComputedStyle(trilho);
        const gap = parseFloat(estilos.columnGap) || 0;

        const distancia =
            card.getBoundingClientRect().width + gap;

        trilho.scrollBy({
            left: distancia * direcao,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"
        });
    }

    anterior.addEventListener("click", function () {
        moverDepoimentos(-1);
    });

    proximo.addEventListener("click", function () {
        moverDepoimentos(1);
    });

});

/* ==========================================
   CARROSSEL DIFERENCIAIS - PLUS SIZE
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(
        ".plus-diferenciais-grid"
    );

    if (!trilho) return;

    // Evita criar setas duplicadas
    if (trilho.closest(".plus-diferenciais-carrossel")) {
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "plus-diferenciais-carrossel";

    trilho.parentNode.insertBefore(wrapper, trilho);
    wrapper.appendChild(trilho);

    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className =
        "plus-diferenciais-seta plus-diferenciais-anterior";
    anterior.innerHTML = "&#10094;";
    anterior.setAttribute("aria-label", "Cartão anterior");

    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className =
        "plus-diferenciais-seta plus-diferenciais-proximo";
    proximo.innerHTML = "&#10095;";
    proximo.setAttribute("aria-label", "Próximo cartão");

    wrapper.appendChild(anterior);
    wrapper.appendChild(proximo);

    function mover(direcao) {
        const cartao = trilho.querySelector(
            ".plus-diferencial-card"
        );

        if (!cartao) return;

        const largura = cartao.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(trilho).gap) || 0;

        trilho.scrollBy({
            left: direcao * (largura + gap),
            behavior: "smooth"
        });
    }

    anterior.addEventListener("click", function () {
        mover(-1);
    });

    proximo.addEventListener("click", function () {
        mover(1);
    });
});
