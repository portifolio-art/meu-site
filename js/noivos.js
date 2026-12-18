
document.addEventListener("DOMContentLoaded", function () {

    const pasta = "../assents/images/";

    const ternos = [
        {
            nome: "Terno Azul",
            base: "terno-noivo-azul",
            fotos: [1, 2, 3, 4],
            videos: []
        },
        {
            nome: "Terno Cinza",
            base: "terno-noivo-cinza",
            fotos: [1, 2, 3],
            videos: ["terno-noivo-cinza-video-01.mp4"]
        },
        {
            nome: "Terno Preto",
            base: "terno-noivo-preto",
            fotos: [1, 2, 3, 4],
            videos: ["terno-noivo-preto-video-01.mp4"]
        },
        {
            nome: "Terno Bege",
            base: "ternos-noivo-bege",
            fotos: [1, 2, 3, 4],
            videos: ["ternos-noivo-bege-videos-01.mp4"]
        },
        {
            nome: "Terno Marrom",
            base: "ternos-noivo-marrom",
            fotos: [1, 2, 3],
            videos: ["ternos-noivo-marrom-video-01.mp4"]
        }
    ];

    const trilho = document.getElementById("noivos-trilho");
    const anterior = document.querySelector(".noivos-carrossel-anterior");
    const proximo = document.querySelector(".noivos-carrossel-proximo");

    const modal = document.getElementById("noivos-modal");
    const modalMidia = document.querySelector(".noivos-modal-midia");
    const modalTitulo = document.querySelector(".noivos-modal-titulo");
    const modalContador = document.querySelector(".noivos-modal-contador");
    const modalFechar = document.querySelector(".noivos-modal-fechar");
    const modalAnterior = document.querySelector(".noivos-modal-anterior");
    const modalProximo = document.querySelector(".noivos-modal-proximo");
    const modalWhatsapp = document.querySelector(".noivos-modal-whatsapp");

    if (!trilho || !modal || !modalMidia) return;

    let ternoAtual = null;
    let indiceAtual = 0;
    let botaoOrigem = null;

    function caminhoFoto(terno, numero) {
        return pasta + terno.base + "-" +
            String(numero).padStart(2, "0") + ".webp";
    }

    function criarCarrossel() {
        ternos.forEach(function (terno) {

            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "noivos-terno";
            botao.setAttribute("aria-label", "Ver " + terno.nome);

            const imagem = document.createElement("img");
            imagem.src = caminhoFoto(terno, terno.fotos[0]);
            imagem.alt = terno.nome;
            imagem.loading = "lazy";

            const etiqueta = document.createElement("span");
            etiqueta.className = "noivos-terno-etiqueta";
            etiqueta.textContent = terno.nome + " - Ver mais";

            botao.append(imagem, etiqueta);

            botao.addEventListener("click", function () {
                abrirGaleria(terno, botao);
            });

            trilho.appendChild(botao);
        });
    }

    function moverCarrossel(direcao) {
        const item = trilho.querySelector(".noivos-terno");
        if (!item) return;

        const gap = parseFloat(
            getComputedStyle(trilho).columnGap
        ) || 0;

        trilho.scrollBy({
            left: direcao * (item.getBoundingClientRect().width + gap),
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
        if (!ternoAtual) return [];

        const fotos = ternoAtual.fotos.map(function (numero) {
            return {
                tipo: "foto",
                src: caminhoFoto(ternoAtual, numero)
            };
        });

        const videos = ternoAtual.videos.map(function (arquivo) {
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
            imagem.alt = ternoAtual.nome;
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
                // Os controles permitem iniciar manualmente.
            });
        }

        modalContador.textContent =
            (indiceAtual + 1) + " de " + midias.length;
    }

    function abrirGaleria(terno, botao) {
        ternoAtual = terno;
        indiceAtual = 0;
        botaoOrigem = botao;

      
modalTitulo.textContent = terno.nome;

// Texto do botão igual ao site original
modalWhatsapp.replaceChildren();
modalWhatsapp.textContent = "Experimentar " + terno.nome;

//  direcionamento para o WhatsApp
modalWhatsapp.href =
    "https://wa.me/5532999993092?text=" +
    encodeURIComponent(
        "Olá! Gostaria de experimentar o " +
        terno.nome + " da coleção de noivos."
    );


        mostrarMidia();

        modal.classList.add("ativo");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("noivos-modal-aberto");
        modalFechar.focus();
    }

    function fecharGaleria() {
        const video = modalMidia.querySelector("video");
        if (video) video.pause();

        modal.classList.remove("ativo");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("noivos-modal-aberto");

        modalMidia.replaceChildren();
        ternoAtual = null;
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
        }
    });

    criarCarrossel();
});

/* ==========================================
   FAQ - NOIVOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const perguntas = document.querySelectorAll(
        ".noivos-faq details"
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
   CARROSSEL DIFERENCIAIS - NOIVOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(
        ".noivos-diferenciais-grid"
    );

    if (!trilho) return;

    // Evita criar o carrossel duas vezes
    if (trilho.closest(".noivos-diferenciais-carrossel")) {
        return;
    }

    // Cria a área do carrossel
    const wrapper = document.createElement("div");
    wrapper.className = "noivos-diferenciais-carrossel";

    trilho.parentNode.insertBefore(wrapper, trilho);
    wrapper.appendChild(trilho);

    // Seta esquerda
    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className =
        "noivos-diferenciais-seta noivos-diferenciais-anterior";
    anterior.innerHTML = "&#10094;";
    anterior.setAttribute("aria-label", "Cartão anterior");

    // Seta direita
    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className =
        "noivos-diferenciais-seta noivos-diferenciais-proximo";
    proximo.innerHTML = "&#10095;";
    proximo.setAttribute("aria-label", "Próximo cartão");

    wrapper.appendChild(anterior);
    wrapper.appendChild(proximo);

    function mover(direcao) {
        const cartao = trilho.querySelector(
            ".noivos-diferencial-card"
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
