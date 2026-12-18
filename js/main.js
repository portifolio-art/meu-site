
// ====================================
// CLASS BARBACENA
// MENU RESPONSIVO
// ====================================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    // Abrir e fechar menu principal

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const aberto = mainNav.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(aberto)
            );

            menuToggle.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

            if (!aberto) {
                fecharSubmenus();
            }

        });

    }

    
    // ====================================
    // SUBMENUS: HOVER NO DESKTOP
    // CLIQUE NO CELULAR
    // ====================================

    dropdowns.forEach((dropdown) => {
        const botao = dropdown.querySelector(".dropdown-toggle");

        if (!botao) return;

        // Desktop: abrir ao passar o mouse
        dropdown.addEventListener("mouseenter", () => {
            if (window.innerWidth <= 1050) return;

            fecharSubmenus();
            dropdown.classList.add("open");
            botao.setAttribute("aria-expanded", "true");
        });

        // Desktop: fechar quando o mouse sair
        dropdown.addEventListener("mouseleave", () => {
            if (window.innerWidth <= 1050) return;

            dropdown.classList.remove("open");
            botao.setAttribute("aria-expanded", "false");
        });

        // Celular: abrir e fechar com clique
        botao.addEventListener("click", () => {
            if (window.innerWidth > 1050) return;

            const estavaAberto = dropdown.classList.contains("open");

            fecharSubmenus();

            if (!estavaAberto) {
                dropdown.classList.add("open");
                botao.setAttribute("aria-expanded", "true");
            }
        });
    });

    function fecharSubmenus() {

        dropdowns.forEach((dropdown) => {

            dropdown.classList.remove("open");

            const botao = dropdown.querySelector(".dropdown-toggle");

            if (botao) {
                botao.setAttribute("aria-expanded", "false");
            }

        });

    }

    // Fechar ao clicar fora

    document.addEventListener("click", (event) => {

        const clicouNoMenu = event.target.closest(".main-nav");
        const clicouNoBotao = event.target.closest(".menu-toggle");

        if (!clicouNoMenu && !clicouNoBotao) {

            fecharSubmenus();

            if (mainNav && menuToggle) {

                mainNav.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Abrir menu"
                );

            }

        }

    });

    // Fechar com Escape

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            fecharSubmenus();

            if (mainNav && menuToggle) {

                mainNav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");

            }

        }

    });

});



document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".class-carousel").forEach(function (carousel) {
        const track = carousel.querySelector(".class-carousel-track");
        const slides = Array.from(carousel.querySelectorAll(".class-slide"));
        const prev = carousel.querySelector(".class-carousel-arrow.prev");
        const next = carousel.querySelector(".class-carousel-arrow.next");

        if (!track || !slides.length || !prev || !next) return;

        let current = 0;

        function goToSlide(index) {
            current = (index + slides.length) % slides.length;

            track.scrollTo({
                left: slides[current].offsetLeft - track.offsetLeft,
                behavior: "smooth"
            });
        }

        prev.addEventListener("click", () => goToSlide(current - 1));
        next.addEventListener("click", () => goToSlide(current + 1));

        let isDragging = false;
        let startX = 0;
        let startScroll = 0;

        track.addEventListener("pointerdown", (event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            isDragging = true;
            startX = event.clientX;
            startScroll = track.scrollLeft;
            track.style.scrollSnapType = "none";
        });

        track.addEventListener("pointermove", (event) => {
            if (!isDragging) return;
            track.scrollLeft = startScroll - (event.clientX - startX);
        });

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            track.style.scrollSnapType = "x mandatory";

            const width = slides[0].getBoundingClientRect().width;
            const index = Math.round(track.scrollLeft / width);
            goToSlide(Math.max(0, Math.min(index, slides.length - 1)));
        }

        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);

        track.addEventListener("scroll", () => {
            if (isDragging) return;
            const width = slides[0].getBoundingClientRect().width;
            if (width > 0) {
                current = Math.max(0, Math.min(
                    Math.round(track.scrollLeft / width),
                    slides.length - 1
                ));
            }
        }, { passive: true });
    });
});



/* SETAS DO CARROSSEL DE DEPOIMENTOS */

document.addEventListener("DOMContentLoaded", function () {
    const carrossel = document.querySelector(".depoimentos-class-premium");

    if (!carrossel) return;

    const track = carrossel.querySelector(".dep-track");
    const anterior = carrossel.querySelector(".dep-prev");
    const proximo = carrossel.querySelector(".dep-next");

    if (!track || !anterior || !proximo) return;

    function moverCarrossel(direcao) {
        const primeiroCard = track.querySelector(".dep-slide");
        if (!primeiroCard) return;

        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const distancia = primeiroCard.getBoundingClientRect().width + gap;

        track.scrollBy({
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
});

/* NAVEGAÇÃO DOS DIFERENCIAIS */

document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(
        ".class-carrossel-container-diferenciais"
    );

    const prev = document.querySelector(
        ".seta-esq-diferenciais"
    );

    const next = document.querySelector(
        ".seta-dir-diferenciais"
    );

    if (!slider || !prev || !next) return;

    function mover(direcao) {
        const card = slider.querySelector(
            ".class-carrossel-card-diferenciais"
        );

        if (!card) return;

        const gap = parseFloat(getComputedStyle(slider).gap) || 20;
        const distancia = card.offsetWidth + gap;

        slider.scrollBy({
            left: distancia * direcao,
            behavior: "smooth"
        });
    }

    prev.addEventListener("click", () => mover(-1));
    next.addEventListener("click", () => mover(1));
});

/* CARROSSEL DE FOTOS DA LOJA */

document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".class-carrossel-container-loja");
    const prev = document.querySelector(".seta-esq-loja");
    const next = document.querySelector(".seta-dir-loja");

    if (!slider || !prev || !next) return;

    function mover(direcao) {
        const foto = slider.querySelector(".class-carrossel-card-loja");
        if (!foto) return;

        const gap = parseFloat(getComputedStyle(slider).gap) || 20;

        slider.scrollBy({
            left: direcao * (foto.offsetWidth + gap),
            behavior: "smooth"
        });
    }

    prev.addEventListener("click", () => mover(-1));
    next.addEventListener("click", () => mover(1));
});

/* MENU MOBILE DO RODAPÉ CLASS */
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".class-footer").forEach(function (footer) {
        const logo = footer.querySelector(".class-footer-logo");
        const menu = footer.querySelector(".class-footer-menu");

        if (!logo || !menu || footer.querySelector(".footer-mobile-toggle")) {
            return;
        }

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "footer-mobile-toggle";
        botao.innerHTML = "☰";
        botao.setAttribute("aria-label", "Abrir menu do rodapé");
        botao.setAttribute("aria-expanded", "false");

        logo.insertAdjacentElement("afterend", botao);

        botao.addEventListener("click", function () {
            const aberto = menu.classList.toggle("footer-menu-open");

            botao.innerHTML = aberto ? "✕" : "☰";
            botao.setAttribute("aria-expanded", String(aberto));
            botao.setAttribute(
                "aria-label",
                aberto ? "Fechar menu do rodapé" : "Abrir menu do rodapé"
            );
        });
    });

});
