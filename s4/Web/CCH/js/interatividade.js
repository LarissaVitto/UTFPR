
//  PESQUISAR MÍDIAS 

const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function () {

    const texto = pesquisa.value.toLowerCase();

    const categorias = document.querySelectorAll(".titulo-categoria");

    categorias.forEach(function (titulo) {

        // Pega a lista de mídias da categoria
        const lista = titulo.nextElementSibling;

        const itens = lista.querySelectorAll(".item-lista");

        let encontrou = false;

        itens.forEach(function (item) {

            const nome = item.querySelector("h5").innerText.toLowerCase();
            const categoria = item.querySelector(".informacoes p").innerText.toLowerCase();

            if (nome.includes(texto) || categoria.includes(texto)) {
                item.style.display = "flex";
                encontrou = true;
            } else {
                item.style.display = "none";
            }

        });

        // Esconde o título e a lista se não houver resultados
        titulo.style.display = encontrou ? "" : "none";
        lista.style.display = encontrou ? "" : "none";

    });

});

// MARCAR COMO CONCLUÍDO 

function marcarConcluido(botao) {

    const status = botao.parentElement.querySelector(".status");

    // Guarda o status original
    if (!status.dataset.originalStatus) {
        status.dataset.originalStatus = status.innerText;
    }

    if (status.classList.contains("concluido")) {

        status.classList.remove("concluido");

        status.innerText = status.dataset.originalStatus;

        botao.innerText = "Concluído";

    } else {

        status.classList.add("concluido");

        status.innerText = "Concluído";

        botao.innerText = "Desmarcar";

    }

}
