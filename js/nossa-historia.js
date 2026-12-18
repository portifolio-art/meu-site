
/* ==========================================
   FAQ - NOSSA HISTÓRIA
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    const perguntas = document.querySelectorAll(
        ".historia-faq details"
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
