function adicionarContato() {
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("tel").value.trim();
    const categoria = document.getElementById("combobox").value;

    if (telefone === "") {
        alert("O telefone é obrigatório, preencha o campo de telefone.");
        return;
    } else if (nome === "") {
        const novoContato = document.createElement("li");
        novoContato.textContent = " Nome: Não informado - Telefone: " + telefone + " - Categoria: " + categoria;
        document.getElementById("ListaContatos").appendChild(novoContato);
    } else if (categoria === "") {
        const novoContato = document.createElement("li");
        novoContato.textContent = " Nome: " + nome + " - Telefone: " + telefone + " - Categoria: Não informada";
        document.getElementById("ListaContatos").appendChild(novoContato);
    } else {
        const novoContato = document.createElement("li");
        novoContato.textContent = " Nome: " + nome + " - Telefone: " + telefone + " - Categoria: " + categoria;
        document.getElementById("ListaContatos").appendChild(novoContato);
    }
}