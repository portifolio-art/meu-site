
document.addEventListener("DOMContentLoaded", function () {

    const ternos = [
        {
            nome: "Terno Azul",
            imagem: "../assents/images/terno-noivo-azul-01.webp"
        },
        {
            nome: "Terno Cinza",
            imagem: "../assents/images/terno-noivo-cinza-01.webp"
        },
        {
            nome: "Terno Preto",
            imagem: "../assents/images/terno-noivo-preto-01.webp"
        },
        {
            nome: "Terno Bege",
            imagem: "../assents/images/ternos-noivo-bege-01.webp"
        },
        {
            nome: "Terno Marrom",
            imagem: "../assents/images/ternos-noivo-marrom-01.webp"
        }
    ];

    const trilho = document.getElementById("formandos-trilho");
    const anterior = document.querySelector(".formandos-carrossel-anterior");
    const proximo = document.querySelector(".formandos-carrossel-proximo");

    if (!trilho || !anterior || !proximo) return;

    ternos.forEach(function (terno) {

        const item = document.createElement("button");
        item.type = "button";
        item.className = "formandos-terno";

        item.innerHTML = `
            <img src="${terno.imagem}"
                 alt="${terno.nome}"
                 loading="lazy">
            <span class="formandos-terno-etiqueta">
                ${terno.nome} - Ver mais
            </span>
        `;

        trilho.appendChild(item);
    });

    function mover(direcao) {
        const item = trilho.querySelector(".formandos-terno");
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
        mover(-1);
    });

    proximo.addEventListener("click", function () {
        mover(1);
    });

});

/* ==========================================
   FAQ - FORMANDOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const perguntas = document.querySelectorAll(
        ".formandos-faq details"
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
   CARROSSEL DIFERENCIAIS - FORMANDOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trilho = document.querySelector(
        ".formandos-diferenciais-grid"
    );

    if (!trilho) return;

    if (trilho.closest(".formandos-diferenciais-carrossel")) {
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "formandos-diferenciais-carrossel";

    trilho.parentNode.insertBefore(wrapper, trilho);
    wrapper.appendChild(trilho);

    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className =
        "formandos-diferenciais-seta formandos-diferenciais-anterior";
    anterior.innerHTML = "&#10094;";
    anterior.setAttribute("aria-label", "Cartão anterior");

    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className =
        "formandos-diferenciais-seta formandos-diferenciais-proximo";
    proximo.innerHTML = "&#10095;";
    proximo.setAttribute("aria-label", "Próximo cartão");

    wrapper.appendChild(anterior);
    wrapper.appendChild(proximo);

    function mover(direcao) {
        const cartao = trilho.querySelector(
            ".formandos-diferencial-card"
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
