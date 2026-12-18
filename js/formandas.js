
document.addEventListener("DOMContentLoaded", function () {

    const pasta = "../assents/images/";

    const vestidos = [
        {
            nome: "Vestido Azul",
            base: "vestido-formanda-azul",
            fotos: [1, 2, 3, 4],
            videos: []
        },
        {
            nome: "Azul Marinho Folhos",
            base: "vestido-formanda-azul-marinho-folhos",
            fotos: [1, 2],
            videos: [
                "vestido-formanda-azul-marinho-folhos-video-01.mp4"
            ]
        },
        {
            nome: "Vestido Bordeaux",
            base: "vestido-formanda-bordeaux",
            fotos: [1, 2, 3, 4],
            videos: []
        },
        {
            nome: "Flores Azul",
            base: "vestido-formanda-flores-azul",
            fotos: [1, 2, 3],
            videos: [
                "vestido-formanda-flores-azul-video-01.mp4"
            ]
        },
        {
            nome: "Nude Pedra",
            base: "vestido-formanda-nude-pedra",
            fotos: [1, 2, 3, 4],
            videos: []
        },
        {
            nome: "Roxo Drapeado",
            base: "vestido-formanda-roxo-drapeado",
            fotos: [1, 2],
            videos: [
                "vestido-formanda-roxo-drapeado-video-01.mp4"
            ]
        },
        {
            nome: "Vestido Verde",
            base: "vestido-formanda-verde",
            fotos: [1, 2, 3],
            videos: [
                "vestido-formanda-verde-video-01.mp4"
            ]
        },
        {
            nome: "Verde Bordado",
            base: "vestido-formanda-verde-escuro-bordado",
            fotos: [1, 2],
            videos: [
                "vestido-formanda-verde-escuro-bordado-video-01.mp4"
            ]
        },
        {
            nome: "Verde Escuro Capa",
            base: "vestido-formanda-verde-escuro-capa",
            fotos: [1, 2, 3, 4],
            videos: [
                "vestido-formanda-verde-escuro-capa-video-01.mp4"
            ]
        },
        {
            nome: "Verde Sobressaia",
            base: "vestido-formanda-verde-escuro-sobressaia",
            fotos: [1, 2],
            videos: [
                "vestido-formanda-verde-escuro-sobressaia-video-01.mp4"
            ]
        },
        {
            nome: "Verde Oliva",
            base: "vestido-formanda-verde-oliva",
            fotos: [1, 2, 3],
            videos: [
                "vestido-formanda-verde-oliva-04.mp4"
            ]
        }
    ];

    const trilho = document.getElementById("formandas-trilho");
    const anterior = document.querySelector(".formandas-anterior");
    const proximo = document.querySelector(".formandas-proximo");

    const modal = document.getElementById("formandas-modal");
    const modalMidia = document.querySelector(".formandas-modal-midia");
    const modalFechar = document.querySelector(".formandas-modal-fechar");
    const modalAnterior = document.querySelector(".formandas-modal-anterior");
    const modalProximo = document.querySelector(".formandas-modal-proximo");
    const modalWhatsapp = document.querySelector(".formandas-modal-whatsapp");

    if (!trilho || !modal || !modalMidia) return;

    let vestidoAtual = null;
    let indiceAtual = 0;
    let botaoOrigem = null;

    function caminhoFoto(vestido, numero) {
        return pasta + vestido.base + "-" +
            String(numero).padStart(2, "0") + ".webp";
    }

    function criarCarrossel() {
        vestidos.forEach(function (vestido) {
            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "formandas-vestido";
            botao.setAttribute(
                "aria-label",
                "Ver galeria: " + vestido.nome
            );

            const imagem = document.createElement("img");
            imagem.src = caminhoFoto(vestido, vestido.fotos[0]);
            imagem.alt = vestido.nome;
            imagem.loading = "lazy";

            const etiqueta = document.createElement("span");
            etiqueta.className = "formandas-vestido-etiqueta";
            etiqueta.textContent = vestido.nome + " - Ver mais";

            botao.append(imagem, etiqueta);

            botao.addEventListener("click", function () {
                abrirGaleria(vestido, botao);
            });

            trilho.appendChild(botao);
        });
    }

    function moverCarrossel(direcao) {
        const item = trilho.querySelector(".formandas-vestido");
        if (!item) return;

        const gap = parseFloat(
            getComputedStyle(trilho).columnGap
        ) || 0;

        const distancia =
            item.getBoundingClientRect().width + gap;

        trilho.scrollBy({
            left: distancia * direcao,
            behavior: "smooth"
        });
    }

    anterior.addEventListener("click", function () {
        moverCarrossel(-1);
    });

    proximo.addEventListener("click", function () {
        moverCarrossel(1);
    });

    function obterMidias() {
        if (!vestidoAtual) return [];

        const fotos = vestidoAtual.fotos.map(function (numero) {
            return {
                tipo: "foto",
                src: caminhoFoto(vestidoAtual, numero)
            };
        });

        const videos = vestidoAtual.videos.map(function (arquivo) {
            return {
                tipo: "video",
                src: pasta + arquivo
            };
        });

        return fotos.concat(videos);
    }

    function mostrarMidia() {
        const midias = obterMidias();
        if (!midias.length) return;

        const videoAnterior = modalMidia.querySelector("video");
        if (videoAnterior) videoAnterior.pause();

        modalMidia.replaceChildren();

        const atual = midias[indiceAtual];

        if (atual.tipo === "foto") {
            const imagem = document.createElement("img");
            imagem.src = atual.src;
            imagem.alt = vestidoAtual.nome;
            modalMidia.appendChild(imagem);
        } else {
            const video = document.createElement("video");

            video.src = atual.src;
            video.controls = true;
            video.autoplay = true;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.preload = "auto";

            modalMidia.appendChild(video);

            video.play().catch(function () {
                // Caso o navegador bloqueie o autoplay,
                // os controles permitem iniciar manualmente.
            });
        }
    }

    function abrirGaleria(vestido, botao) {
        vestidoAtual = vestido;
        indiceAtual = 0;
        botaoOrigem = botao;

        modalWhatsapp.href =
            "https://wa.me/5532999993092?text=" +
            encodeURIComponent(
                "Olá! Gostaria de experimentar " +
                vestido.nome + "."
            );

        mostrarMidia();

        modal.classList.add("ativo");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("formandas-modal-aberto");

        modalFechar.focus();
    }

    function fecharGaleria() {
        const video = modalMidia.querySelector("video");
        if (video) video.pause();

        modal.classList.remove("ativo");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("formandas-modal-aberto");

        modalMidia.replaceChildren();

        vestidoAtual = null;
        indiceAtual = 0;

        if (botaoOrigem) botaoOrigem.focus();
        botaoOrigem = null;
    }

    function navegarGaleria(direcao) {
        const total = obterMidias().length;
        if (!total) return;

        indiceAtual =
            (indiceAtual + direcao + total) % total;

        mostrarMidia();
    }

    modalFechar.addEventListener("click", fecharGaleria);

    modalAnterior.addEventListener("click", function () {
        navegarGaleria(-1);
    });

    modalProximo.addEventListener("click", function () {
        navegarGaleria(1);
    });

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) fecharGaleria();
    });

    document.addEventListener("keydown", function (evento) {
        if (!modal.classList.contains("ativo")) return;

        if (evento.key === "Escape") {
            fecharGaleria();
        } else if (evento.key === "ArrowLeft") {
            navegarGaleria(-1);
        } else if (evento.key === "ArrowRight") {
            navegarGaleria(1);
        } else if (evento.key === "Tab") {
            const elementos = [
                modalFechar,
                modalAnterior,
                modalProximo,
                modalWhatsapp
            ];

            if (evento.shiftKey &&
                document.activeElement === elementos[0]) {
                evento.preventDefault();
                elementos[elementos.length - 1].focus();
            } else if (
                !evento.shiftKey &&
                document.activeElement === elementos[elementos.length - 1]
            ) {
                evento.preventDefault();
                elementos[0].focus();
            }
        }
    });

    criarCarrossel();
});

/* ==========================================
   CARROSSEL DE FOTOS DA LOJA - FORMANDAS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(".formandas-loja-trilho");
    const anterior = document.querySelector(".formandas-loja-anterior");
    const proximo = document.querySelector(".formandas-loja-proximo");

    if (!trilho || !anterior || !proximo) return;

    function moverGaleria(direcao) {
        const foto = trilho.querySelector(".formandas-loja-foto");

        if (!foto) return;

        const estilos = window.getComputedStyle(trilho);
        const gap = parseFloat(estilos.columnGap) || 0;

        const distancia =
            foto.getBoundingClientRect().width + gap;

        trilho.scrollBy({
            left: distancia * direcao,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"
        });
    }

    anterior.addEventListener("click", function () {
        moverGaleria(-1);
    });

    proximo.addEventListener("click", function () {
        moverGaleria(1);
    });

});


/* ==========================================
   FAQ - FORMANDAS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const perguntas = document.querySelectorAll(
        ".formandas-faq details"
    );

    perguntas.forEach(function (perguntaAtual) {

        perguntaAtual.addEventListener("toggle", function () {

            if (!perguntaAtual.open) return;

            perguntas.forEach(function (outraPergunta) {

                if (outraPergunta !== perguntaAtual) {
                    outraPergunta.open = false;
                }

            });

        });

    });

});

/* ==========================================
   CARROSSEL DIFERENCIAIS - FORMANDAS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(
        ".formandas-diferenciais-grid"
    );

    if (!trilho) return;

    // Evita duplicar o carrossel
    if (trilho.closest(".formandas-diferenciais-carrossel")) {
        return;
    }

    // Cria o container das setas
    const wrapper = document.createElement("div");
    wrapper.className = "formandas-diferenciais-carrossel";

    trilho.parentNode.insertBefore(wrapper, trilho);
    wrapper.appendChild(trilho);

    // Seta esquerda
    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className =
        "formandas-diferenciais-seta formandas-diferenciais-anterior";
    anterior.innerHTML = "&#10094;";
    anterior.setAttribute("aria-label", "Cartão anterior");

    // Seta direita
    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className =
        "formandas-diferenciais-seta formandas-diferenciais-proximo";
    proximo.innerHTML = "&#10095;";
    proximo.setAttribute("aria-label", "Próximo cartão");

    wrapper.appendChild(anterior);
    wrapper.appendChild(proximo);

    function mover(direcao) {
        const cartao = trilho.querySelector(
            ".formandas-diferencial-card"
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
