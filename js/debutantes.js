
document.addEventListener("DOMContentLoaded", () => {

    const trilho = document.querySelector(".deb-carrossel-trilho");
    const cards = [...document.querySelectorAll(".deb-vestido-card")];

    const anterior = document.querySelector(".deb-seta-anterior");
    const proxima = document.querySelector(".deb-seta-proxima");

    if (!trilho || !cards.length) return;

    let posicao = 0;

   
function quantidadeVisivel() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 1050) return 3;
    return 3;
}


    function atualizarCarrossel() {
        const visiveis = quantidadeVisivel();
        const maximo = Math.max(0, cards.length - visiveis);

        posicao = Math.min(Math.max(posicao, 0), maximo);

        const largura = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(trilho).gap) || 0;

        trilho.style.transform =
            `translateX(-${posicao * (largura + gap)}px)`;

        anterior.disabled = posicao === 0;
        proxima.disabled = posicao === maximo;
    }

    anterior.addEventListener("click", () => {
        posicao--;
        atualizarCarrossel();
    });

    proxima.addEventListener("click", () => {
        posicao++;
        atualizarCarrossel();
    });

    window.addEventListener("resize", atualizarCarrossel);

    atualizarCarrossel();


    
    // ==========================================
    // GALERIA AMPLIADA: FOTOS E VÍDEOS
    // ==========================================

    const nomes = {
        "prata": "Prata",
        "rosa": "Rosa",
        "rosa-claro": "Rosa Claro",
        "rosa-cristais": "Rosa Cristais",
        "roxo": "Roxo",
        "verde": "Verde"
    };

    const quantidades = {
        "prata": 7,
        "rosa": 5,
        "rosa-claro": 8,
        "rosa-cristais": 6,
        "roxo": 5,
        "verde": 5
    };

    const videos = {
        "rosa-cristais": "vestido-debutante-rosa-cristais-video-01.mp4",
        "roxo": "vestido-debutante-roxo-video-01.mp4",
        "verde": "vestido-debutante-verde-videos-01.mp4"
    };

    const pastaMidia = "../assents/images/";

    const modal = document.getElementById("deb-modal");
    const imagem = document.getElementById("deb-modal-imagem");
    const video = document.getElementById("deb-modal-video");

    const fechar = document.querySelector(".deb-modal-fechar");
    const anteriorFoto = document.querySelector(".deb-modal-anterior");
    const proximaFoto = document.querySelector(".deb-modal-proxima");
    const whatsapp = document.getElementById("deb-modal-whatsapp");

    if (!modal || !imagem || !video || !fechar ||
        !anteriorFoto || !proximaFoto) {
        return;
    }

    let modeloAtual = "prata";
    let indiceAtual = 0;
    let ultimoBotao = null;

    function criarGaleria(modelo) {
        const arquivos = [];

        for (let i = 1; i <= quantidades[modelo]; i++) {
            const numero = String(i).padStart(2, "0");

            arquivos.push({
                tipo: "imagem",
                arquivo: `vestido-debutante-${modelo}-${numero}.webp`
            });
        }

        if (videos[modelo]) {
            arquivos.push({
                tipo: "video",
                arquivo: videos[modelo]
            });
        }

        return arquivos;
    }

    function mostrarMidia() {
        const galeria = criarGaleria(modeloAtual);
        const item = galeria[indiceAtual];

        video.pause();
        video.removeAttribute("src");
        video.load();

        imagem.style.display = "none";
        video.style.display = "none";

      /* VÍDEO COM REPRODUÇÃO AUTOMÁTICA */
if (item.tipo === "video") {
    imagem.removeAttribute("src");

    video.src = pastaMidia + item.arquivo;
    video.style.display = "block";

    video.autoplay = true;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;

    video.load();

    video.play().catch(() => {
        // Alguns navegadores podem bloquear o autoplay.
    });
}
        else {
            imagem.src = pastaMidia + item.arquivo;
            imagem.alt =
                `Vestido ${nomes[modeloAtual]} - foto ${indiceAtual + 1}`;

            imagem.style.display = "block";
        }
    }

    function abrirModal(modelo, botao) {
        if (!quantidades[modelo]) return;

        modeloAtual = modelo;
        indiceAtual = 0;
        ultimoBotao = botao;

        mostrarMidia();

        const mensagem = encodeURIComponent(
            `Olá! Gostaria de experimentar o vestido de debutante ${nomes[modeloAtual]}.`
        );

        if (whatsapp) {
            whatsapp.href =
                `https://wa.me/5532999993092?text=${mensagem}`;

            whatsapp.textContent =
                `Experimentar Vestido ${nomes[modeloAtual]}`;
        }

        modal.classList.add("ativo");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
        fechar.focus();
    }

    function fecharModal() {
        video.pause();
        video.removeAttribute("src");
        video.load();

        imagem.removeAttribute("src");

        modal.classList.remove("ativo");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (ultimoBotao) {
            ultimoBotao.focus();
        }
    }

    function trocarMidia(direcao) {
        const galeria = criarGaleria(modeloAtual);

        indiceAtual =
            (indiceAtual + direcao + galeria.length) % galeria.length;

        mostrarMidia();
    }

    document.querySelectorAll(".deb-ver-mais").forEach(botao => {
        botao.addEventListener("click", () => {
            abrirModal(botao.dataset.modelo, botao);
        });
    });

    fechar.addEventListener("click", fecharModal);

    anteriorFoto.addEventListener("click", () => {
        trocarMidia(-1);
    });

    proximaFoto.addEventListener("click", () => {
        trocarMidia(1);
    });

    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            fecharModal();
        }
    });

    document.addEventListener("keydown", evento => {
        if (!modal.classList.contains("ativo")) return;

        if (evento.key === "Escape") {
            fecharModal();
        }

        if (evento.key === "ArrowLeft") {
            trocarMidia(-1);
        }

        if (evento.key === "ArrowRight") {
            trocarMidia(1);
        }
    });

});

/* ==========================================
   CARROSSEL DOS DEPOIMENTOS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const janela = document.querySelector(".deb-historias-janela");
    const trilho = document.querySelector(".deb-historias-trilho");

    const cards = [
        ...document.querySelectorAll(
            ".deb-historias-trilho .deb-depoimento"
        )
    ];

    const anterior = document.querySelector(".deb-historias-prev");
    const proxima = document.querySelector(".deb-historias-next");

    if (!janela || !trilho || !cards.length ||
        !anterior || !proxima) {
        return;
    }

    let posicao = 0;

    function atualizarDepoimentos() {

        const larguraCard = cards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(trilho).gap
        ) || 0;

        const passo = larguraCard + gap;

        const larguraJanela = janela.clientWidth;

        const quantidadeVisivel = Math.max(
            1,
            Math.floor((larguraJanela + gap + 1) / passo)
        );

        const maximo = Math.max(
            0,
            cards.length - quantidadeVisivel
        );

        posicao = Math.max(0, Math.min(posicao, maximo));

        trilho.style.transform =
            `translateX(-${posicao * passo}px)`;

        anterior.disabled = posicao === 0;
        proxima.disabled = posicao === maximo;
    }

    anterior.addEventListener("click", () => {
        posicao--;
        atualizarDepoimentos();
    });

    proxima.addEventListener("click", () => {
        posicao++;
        atualizarDepoimentos();
    });

    window.addEventListener("resize", atualizarDepoimentos);

    atualizarDepoimentos();

});

/* ==========================================
   SETINHAS DOS DIFERENCIAIS - DEBUTANTES
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const carrossel = document.querySelector(
        ".deb-experiencia-cards"
    );

    if (!carrossel) return;

    if (carrossel.closest(".deb-experiencia-carrossel-mobile")) {
        return;
    }

    // Cria uma área para posicionar as setas
    const wrapper = document.createElement("div");
    wrapper.className = "deb-experiencia-carrossel-mobile";

    carrossel.parentNode.insertBefore(wrapper, carrossel);
    wrapper.appendChild(carrossel);

    // Seta anterior
    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className =
        "deb-experiencia-carrossel-seta deb-experiencia-carrossel-prev";
    anterior.innerHTML = "&#10094;";
    anterior.setAttribute("aria-label", "Cartão anterior");

    // Próxima seta
    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className =
        "deb-experiencia-carrossel-seta deb-experiencia-carrossel-next";
    proximo.innerHTML = "&#10095;";
    proximo.setAttribute("aria-label", "Próximo cartão");

    wrapper.appendChild(anterior);
    wrapper.appendChild(proximo);

    function mover(direcao) {
        const cartao = carrossel.querySelector(
            ".deb-experiencia-card"
        );

        if (!cartao) return;

        const largura = cartao.getBoundingClientRect().width;
        const gap = parseFloat(
            getComputedStyle(carrossel).gap
        ) || 0;

        carrossel.scrollBy({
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
