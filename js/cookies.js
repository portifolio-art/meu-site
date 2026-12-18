
/* =====================================
   COOKIES - CLASS BARBACENA
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "class_cookie_consent_v1";

    const estaEmPages = location.pathname
        .split("/")
        .includes("pages");

    const caminhoPolitica = estaEmPages
        ? "politica-de-privacidade.html"
        : "pages/politica-de-privacidade.html";

    const html = `
        <div class="class-cookies" id="classCookies" hidden>
            <h2>Sua privacidade importa!</h2>

            <p>
                Utilizamos cookies necessários para o
                funcionamento do site e, com sua autorização,
                cookies de análise e publicidade.
                Saiba mais em nossa
                <a href="${caminhoPolitica}">
                    Política de Privacidade
                </a>.
            </p>

            <div class="class-cookies-botoes">
                <button type="button"
                        class="class-cookies-aceitar"
                        id="cookiesAceitar">
                    Aceitar todos
                </button>

                <button type="button"
                        class="class-cookies-rejeitar"
                        id="cookiesRejeitar">
                    Rejeitar
                </button>

                <button type="button"
                        class="class-cookies-personalizar"
                        id="cookiesPersonalizar">
                    Personalizar
                </button>
            </div>
        </div>

        <div class="class-cookies-modal"
             id="cookiesModal"
             role="dialog"
             aria-modal="true"
             aria-labelledby="cookiesModalTitulo"
             hidden>

            <div class="class-cookies-painel">

                <button type="button"
                        class="class-cookies-fechar"
                        id="cookiesFechar"
                        aria-label="Fechar preferências">
                    &times;
                </button>

                <h2 id="cookiesModalTitulo">
                    Preferências de Cookies
                </h2>

                <p>
                    Escolha quais categorias de cookies
                    você deseja permitir.
                </p>

                <label class="class-cookies-opcao">
                    <span>
                        <strong>Cookies necessários</strong>
                        <small>
                            Essenciais para guardar suas
                            preferências e o funcionamento do site.
                        </small>
                    </span>
                    <input type="checkbox" checked disabled>
                </label>

                <label class="class-cookies-opcao">
                    <span>
                        <strong>Cookies de análise</strong>
                        <small>
                            Ajudam a entender como os
                            visitantes utilizam o site.
                        </small>
                    </span>
                    <input type="checkbox" id="cookiesAnalise">
                </label>

                <label class="class-cookies-opcao">
                    <span>
                        <strong>Cookies de publicidade</strong>
                        <small>
                            Podem ser usados para medir
                            e personalizar campanhas.
                        </small>
                    </span>
                    <input type="checkbox" id="cookiesPublicidade">
                </label>

                <button type="button"
                        class="class-cookies-salvar"
                        id="cookiesSalvar">
                    Salvar minhas preferências
                </button>

            </div>
        </div>

        <button type="button"
                class="class-cookies-reabrir"
                id="cookiesReabrir"
                hidden>
            <span aria-hidden="true">⚙</span>
            Cookies
        </button>
    `;

    document.body.insertAdjacentHTML("beforeend", html);

    const banner = document.getElementById("classCookies");
    const modal = document.getElementById("cookiesModal");
    const reabrir = document.getElementById("cookiesReabrir");

    const analise = document.getElementById("cookiesAnalise");
    const publicidade = document.getElementById("cookiesPublicidade");

    const aceitar = document.getElementById("cookiesAceitar");
    const rejeitar = document.getElementById("cookiesRejeitar");
    const personalizar = document.getElementById("cookiesPersonalizar");
    const salvar = document.getElementById("cookiesSalvar");
    const fechar = document.getElementById("cookiesFechar");

    let botaoAnterior = null;

    function lerConsentimento() {
        try {
            const valor = localStorage.getItem(STORAGE_KEY);
            if (!valor) return null;

            const dados = JSON.parse(valor);

            if (
                typeof dados.analise !== "boolean" ||
                typeof dados.publicidade !== "boolean"
            ) {
                return null;
            }

            return dados;
        } catch (erro) {
            return null;
        }
    }

    function aplicarConsentimento(dados) {
        /*
         * Esta função comunica as preferências
         * para integrações futuras.
         *
         * IMPORTANTE:
         * Google Analytics, Meta Pixel e outros
         * rastreadores NÃO devem ser inseridos
         * diretamente no HTML antes do consentimento.
         */

        window.classCookieConsent = dados;

        window.dispatchEvent(
            new CustomEvent("class:cookie-consent", {
                detail: dados
            })
        );
    }

    function guardarConsentimento(dados) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(dados)
            );
        } catch (erro) {
            // O navegador pode bloquear o armazenamento.
        }

        aplicarConsentimento(dados);

        banner.hidden = true;
        modal.hidden = true;
        reabrir.hidden = false;
    }

    function abrirPreferencias() {
        const dados = lerConsentimento();

        analise.checked = dados ? dados.analise : false;
        publicidade.checked = dados ? dados.publicidade : false;

        botaoAnterior = document.activeElement;

        banner.hidden = true;
        modal.hidden = false;

        fechar.focus();
    }

    function fecharPreferencias() {
        modal.hidden = true;

        const dados = lerConsentimento();

        banner.hidden = !!dados;
        reabrir.hidden = !dados;

        if (botaoAnterior && botaoAnterior.focus) {
            botaoAnterior.focus();
        }
    }

    aceitar.addEventListener("click", function () {
        guardarConsentimento({
            necessarios: true,
            analise: true,
            publicidade: true
        });
    });

    rejeitar.addEventListener("click", function () {
        guardarConsentimento({
            necessarios: true,
            analise: false,
            publicidade: false
        });
    });

    personalizar.addEventListener("click", abrirPreferencias);
    reabrir.addEventListener("click", abrirPreferencias);

    fechar.addEventListener("click", fecharPreferencias);

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !modal.hidden) {
            fecharPreferencias();
        }
    });

    salvar.addEventListener("click", function () {
        guardarConsentimento({
            necessarios: true,
            analise: analise.checked,
            publicidade: publicidade.checked
        });
    });

    const consentimentoSalvo = lerConsentimento();

    if (consentimentoSalvo) {
        banner.hidden = true;
        reabrir.hidden = false;
        aplicarConsentimento(consentimentoSalvo);
    } else {
        banner.hidden = false;
        reabrir.hidden = true;
    }

});
