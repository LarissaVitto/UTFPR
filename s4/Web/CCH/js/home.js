// Renderiza o catálogo da Home a partir do array "catalogo" (js/catalogo.js)

const ITENS_POR_SLIDE = 3;

// HTML de um card (imagem com link para a página de detalhes)
function criarCard(item) {
    return `
        <div class="col-4">
            <a href="MidiaHome.html?id=${item.id}">
                <img src="${item.imagem}" class="d-block w-100 img-cover" alt="${item.titulo}">
            </a>
        </div>`;
}

// Monta os slides de um carrossel com os itens do tipo informado
function renderizarCarrossel(idContainer, tipo) {
    const container = document.getElementById(idContainer);
    const itens = catalogo.filter(function (item) {
        return item.tipo === tipo;
    });

    let html = "";

    for (let i = 0; i < itens.length; i += ITENS_POR_SLIDE) {
        const grupo = itens.slice(i, i + ITENS_POR_SLIDE);
        const ativo = i === 0 ? " active" : "";

        html += `
            <div class="carousel-item${ativo}">
                <div class="row g-4">
                    ${grupo.map(criarCard).join("")}
                </div>
            </div>`;
    }

    container.innerHTML = html;
}

renderizarCarrossel("lista-jogos", "jogos");
renderizarCarrossel("lista-animes", "animes");
renderizarCarrossel("lista-mangas", "mangas");


//  CATÁLOGO (grade com todos os itens)
// HTML de um card do catálogo
function criarCardCatalogo(item) {
    return `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="card-midia">
                <a href="MidiaHome.html?id=${item.id}">
                    <img src="${item.imagem}" alt="${item.titulo}">
                </a>
                <div class="card-midia-corpo">
                    <h5>${item.titulo}</h5>
                    <div class="d-flex flex-wrap gap-1 mb-3">
                        ${renderizarTagsCategoria(item.categoria)}
                    </div>
                    <a href="MidiaHome.html?id=${item.id}" class="btn-detalhes">Ver detalhes</a>
                </div>
            </div>
        </div>`;
}

function renderizarCatalogo(termoBusca = "") {
    const lista = document.getElementById("catalogo-lista");
    const termo = termoBusca.toLowerCase().trim();

    const filtrados = catalogo.filter(function (item) {
        if (!termo) return true;
        return (
            item.titulo.toLowerCase().includes(termo) ||
            item.categoria.toLowerCase().includes(termo) ||
            item.tipo.toLowerCase().includes(termo)
        );
    });

    if (filtrados.length === 0) {
        lista.innerHTML = '<p class="text-center opacity-75 my-4">Nenhuma mídia encontrada para "' + termoBusca + '".</p>';
        return;
    }

    lista.innerHTML = filtrados.map(criarCardCatalogo).join("");
}

renderizarCatalogo();

const campoBuscaHome = document.getElementById("busca-home");
if (campoBuscaHome !== null) {
    campoBuscaHome.addEventListener("input", function () {
        renderizarCatalogo(campoBuscaHome.value);
    });
}

renderizarCatalogo();
