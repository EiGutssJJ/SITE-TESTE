
/* =================================
   CARRINHO DE COMPRAS
================================= */

let itensCarrinho = [];

// ABRIR CARRINHO
function abrirCarrinho() {
    document.getElementById("aba-carrinho").classList.add("aberto");
}

// FECHAR CARRINHO
function fecharCarrinho() {
    document.getElementById("aba-carrinho").classList.remove("aberto");
}


// ADICIONAR ITENS
function adicionarAoCarrinho(nome, preco) {

    itensCarrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    abrirCarrinho();
}


// REMOVER ITENS
function removerItem(indice) {

    itensCarrinho.splice(indice, 1);

    atualizarCarrinho();
}


// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    const lista = document.getElementById("lista-carrinho");

    const totalTexto = document.getElementById("total-carrinho");

    // LIMPAR LISTA
    lista.innerHTML = "";

    let total = 0;

    // VERIFICAR SE ESTÁ VAZIO
    if (itensCarrinho.length === 0) {

        lista.innerHTML = "<p>Nenhum item adicionado ainda.</p>";

    } else {

        // PERCORRER OS PRODUTOS
        for (let i = 0; i < itensCarrinho.length; i++) {

            let item = itensCarrinho[i];

            total = total + item.preco;

            let produto = document.createElement("div");

            produto.classList.add("item-carrinho");

            produto.innerHTML = `
                <p>${item.nome}</p>

                <p>R$ ${item.preco.toFixed(2).replace(".", ",")}</p>

                <button type="button" onclick="removerItem(${i})">
                    Remover
                </button>
            `;

            lista.appendChild(produto);
        }
    }

    // MOSTRAR TOTAL
    totalTexto.textContent =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}


// FINALIZAR COMPRA
function finalizarCompra() {

    if (itensCarrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }

    let resumo = "Seu pedido:\n\n";

    let total = 0;

    for (let i = 0; i < itensCarrinho.length; i++) {

        resumo += itensCarrinho[i].nome + " - R$ " +
            itensCarrinho[i].preco.toFixed(2).replace(".", ",") + "\n";

        total = total + itensCarrinho[i].preco;
    }

    resumo += "\nTotal: R$ " + total.toFixed(2).replace(".", ",");

    document.getElementById("resumo-final").textContent = resumo;

    document.getElementById("conteudo-carrinho").style.display = "none";

    document.getElementById("pedido-confirmado").style.display = "block";
}


// NOVO PEDIDO
function novoPedido() {

    itensCarrinho = [];

    atualizarCarrinho();

    document.getElementById("conteudo-carrinho").style.display = "block";

    document.getElementById("pedido-confirmado").style.display = "none";
}


/* =================================
   CARROSSEL DE IMAGENS
================================= */

// SELECIONAR IMAGENS
let slides = document.querySelectorAll(".sltrufas img");

// IDENTIFICAR SLIDE ATUAL
let slideAtual = 0;


// MOSTRAR IMAGEM
function mostrarSlide() {

    // ESCONDER TODAS AS IMAGENS
    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }

    // MOSTRAR IMAGEM ATUAL
    if (slides.length > 0) {

        slides[slideAtual].style.display = "block";

    }
}


// MUDAR IMAGEM
function mudarSlide(direcao) {

    slideAtual = slideAtual + direcao;

    // VOLTAR PARA PRIMEIRA IMAGEM
    if (slideAtual >= slides.length) {

        slideAtual = 0;

    }

    // IR PARA ÚLTIMA IMAGEM
    if (slideAtual < 0) {

        slideAtual = slides.length - 1;

    }

    mostrarSlide();

}


// MOSTRAR PRIMEIRO SLIDE
mostrarSlide();


// TROCA AUTOMÁTICA A CADA 4 SEGUNDOS
setInterval(function() {

    mudarSlide(1);

}, 4000);
