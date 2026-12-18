
document.addEventListener("DOMContentLoaded", function () {

    const pasta = "../assents/images/";

    // Modelos e arquivos originais do WordPress.
    const vestidos = [
        {
            nome: "Amarelo",
            base: "vestido-madrinha-amarelo",
            fotos: [1, 2],
            videos: ["vestido-madrinha-amarelo-video-01.mp4"]
        },
        {
            nome: "Azul",
            base: "vestido-formanda-flores-azul",
            fotos: [1, 2, 3],
            videos: ["vestido-formanda-flores-azul-video-01.mp4"]
        },
        {
            nome: "Azul Marinho",
            base: "vestido-madrinha-azul-marinho",
            fotos: [1, 2, 3, 4],
            videos: ["vestido-madrinha-azul-marinho-video-01.mp4"]
        },
        {
            nome: "Bordeaux Flores",
            base: "vestido-madrinha-bordeaux-mangas-flores",
            fotos: [1, 2],
            videos: ["vestido-madrinha-bordeaux-mangas-flores-video-01.mp4"]
        },
        {
            nome: "Lilás",
            base: "vestido-madrinha-lilas",
            fotos: [1, 2, 3],
            videos: ["vestido-madrinha-lilas-video-01.mp4"]
        },
        {
            nome: "Rosa",
            base: "vestido-madrinha-rosa",
            fotos: [1, 2, 3],
            videos: ["vestido-madrinha-rosa-video-01.mp4"]
        },
        {
            nome: "Rosa Nude",
            base: "vestido-madrinha-rosa-nude",
            fotos: [1, 2],
            videos: ["vestido-madrinha-rosa-nude-video-01.mp4"]
        },
        {
            nome: "Terracota",
            base: "vestido-madrinha-terracota",
            fotos: [1, 2, 3, 4],
            videos: ["vestido-madrinha-terracotavideo-01.mp4"]
        },
        {
            nome: "Verde",
            base: "vestido-madrinha-verde",
            fotos: [1, 2, 3],
            videos: ["vestido-madrinha-verde-video-01.mp4"]
        },
        {
            nome: "Verde Assimétrico",
            base: "vestido-madrinha-verde-escuro-decote-assimetrico",
            fotos: [1, 2],
            videos: [
                "vestido-madrinha-verde-escuro-decote-assimetrico-video.mp4"
            ]
        },
        {
            nome: "Verde Plissado",
            base: "vestido-madrinha-verde-escuro-plissado",
            fotos: [1, 2, 3],
            videos: [
                "vestido-madrinha-verde-escuro-plissado-video-01.mp4"
            ]
        },
        {
            nome: "Verde Esmeralda",
            base: "vestido-madrinha-verde-esmeralda",
            fotos: [1, 2],
            videos: [
                "vestido-madrinha-verde-esmeralda-video-01.mp4",
                "vestido-madrinha-verde-esmeralda-video-02.mp4"
            ]
        },
        {
            nome: "Verde Oliva",
            base: "vestido-madrinha-verde-oliva",
            fotos: [1, 2, 3],
            videos: ["vestido-madrinha-verde-oliva-video-01.mp4"]
        },
        {
            nome: "Verde Oliva Fenda",
            base: "vestido-madrinha-verde-oliva-fenda",
            fotos: [1, 2],
            videos: ["vestido-madrinha-verde-oliva-fenda-video-01.mp4"]
        }
    ];

    const trilho = document.getElementById("madrinhas-trilho");
    const anterior = document.querySelector(".madrinhas-anterior");
    const proximo = document.querySelector(".madrinhas-proximo");

    const modal = document.getElementById("madrinhas-modal");
    const modalMidia = document.querySelector(".madrinhas-modal-midia");
    const modalFechar = document.querySelector(".madrinhas-modal-fechar");
    const modalAnterior = document.querySelector(".madrinhas-modal-anterior");
    const modalProximo = document.querySelector(".madrinhas-modal-proximo");
    const modalWhatsapp = document.querySelector(".madrinhas-modal-whatsapp");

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
            botao.className = "madrinhas-vestido";
            botao.setAttribute(
                "aria-label",
                "Ver galeria do vestido " + vestido.nome
            );

            const imagem = document.createElement("img");
            imagem.src = caminhoFoto(vestido, vestido.fotos[0]);
            imagem.alt = "Vestido de madrinha " + vestido.nome;
            imagem.loading = "lazy";

            const etiqueta = document.createElement("span");
            etiqueta.className = "madrinhas-vestido-etiqueta";
            etiqueta.textContent = vestido.nome + " - Ver mais";

            botao.append(imagem, etiqueta);

            botao.addEventListener("click", function () {
                abrirGaleria(vestido, botao);
            });

            trilho.appendChild(botao);
        });
    }

    function moverCarrossel(direcao) {
        const item = trilho.querySelector(".madrinhas-vestido");
        if (!item) return;

        const gap = parseFloat(
            getComputedStyle(trilho).columnGap
        ) || 0;

        const distancia = item.getBoundingClientRect().width + gap;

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
            imagem.alt = "Vestido " + vestidoAtual.nome;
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
                // O usuário pode iniciar manualmente se o
                // navegador bloquear a reprodução automática.
            });
        }
    }

    function abrirGaleria(vestido, botao) {
        vestidoAtual = vestido;
        indiceAtual = 0;
        botaoOrigem = botao;

        const mensagem =
            "Olá! Gostaria de experimentar o Vestido " +
            vestido.nome + ".";

        modalWhatsapp.href =
            "https://wa.me/5532999993092?text=" +
            encodeURIComponent(mensagem);

        mostrarMidia();

        modal.classList.add("ativo");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("madrinhas-modal-aberto");

        modalFechar.focus();
    }

    function fecharGaleria() {
        const video = modalMidia.querySelector("video");
        if (video) video.pause();

        modal.classList.remove("ativo");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("madrinhas-modal-aberto");

        modalMidia.replaceChildren();
        vestidoAtual = null;
        indiceAtual = 0;

        if (botaoOrigem) botaoOrigem.focus();
        botaoOrigem = null;
    }

    function navegarGaleria(direcao) {
        const total = obterMidias().length;
        if (!total) return;

        indiceAtual = (indiceAtual + direcao + total) % total;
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

            const primeiro = elementos[0];
            const ultimo = elementos[elementos.length - 1];

            if (evento.shiftKey &&
                document.activeElement === primeiro) {
                evento.preventDefault();
                ultimo.focus();
            } else if (!evento.shiftKey &&
                       document.activeElement === ultimo) {
                evento.preventDefault();
                primeiro.focus();
            }
        }
    });

    criarCarrossel();
});

/* ==========================================
   CARROSSEL DE FOTOS DA LOJA
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(".madrinhas-loja-trilho");
    const anterior = document.querySelector(".madrinhas-loja-anterior");
    const proximo = document.querySelector(".madrinhas-loja-proximo");

    if (!trilho || !anterior || !proximo) return;

    function moverFotos(direcao) {
        const foto = trilho.querySelector(".madrinhas-loja-foto");
        if (!foto) return;

        const estilos = window.getComputedStyle(trilho);
        const gap = parseFloat(estilos.columnGap) || 0;
        const distancia = foto.getBoundingClientRect().width + gap;

        trilho.scrollBy({
            left: distancia * direcao,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"
        });
    }

    anterior.addEventListener("click", function () {
        moverFotos(-1);
    });

    proximo.addEventListener("click", function () {
        moverFotos(1);
    });

});


/* ==========================================
   FAQ - MADRINHAS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const perguntas = document.querySelectorAll(
        ".madrinhas-faq details"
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
   CARROSSEL DIFERENCIAIS - MADRINHAS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(
        ".madrinhas-diferenciais-grid"
    );

    if (!trilho) return;

    // Evita criar setas duplicadas
    if (trilho.closest(".madrinhas-diferenciais-carrossel")) {
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "madrinhas-diferenciais-carrossel";

    trilho.parentNode.insertBefore(wrapper, trilho);
    wrapper.appendChild(trilho);

    // Seta esquerda
    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className =
        "madrinhas-diferenciais-seta madrinhas-diferenciais-anterior";
    anterior.innerHTML = "&#10094;";
    anterior.setAttribute("aria-label", "Cartão anterior");

    // Seta direita
    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className =
        "madrinhas-diferenciais-seta madrinhas-diferenciais-proximo";
    proximo.innerHTML = "&#10095;";
    proximo.setAttribute("aria-label", "Próximo cartão");

    wrapper.appendChild(anterior);
    wrapper.appendChild(proximo);

    function mover(direcao) {
        const cartao = trilho.querySelector(
            ".madrinhas-diferencial-card"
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
