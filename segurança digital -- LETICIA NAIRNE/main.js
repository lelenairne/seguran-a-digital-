const campoSenha = document.querySelector("#campo-senha");
const botaoMenos = document.querySelector("#btn-menos");
const botaoMais = document.querySelector("#btn-mais");
const quantidadeTexto = document.querySelector("#quantidade");
const barraForca = document.querySelector("#barra-forca");

const opcoes = [
    document.querySelector("#maiusculas"),
    document.querySelector("#minusculas"),
    document.querySelector("#numeros"),
    document.querySelector("#simbolos")
];

const caracteres = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "0123456789",
    "!@#$%&*()-_=+[]{}<>?"
];

let tamanhoSenha = 12;

function gerarSenha() {
    let conjunto = "";

    opcoes.forEach((opcao, i) => {
        if (opcao.checked) conjunto += caracteres[i];
    });

    // Evita erro quando nenhuma opção estiver marcada
    if (!conjunto) {
        campoSenha.value = "";
        barraForca.className = "forca";
        return;
    }

    let senha = "";

    for (let i = 0; i < tamanhoSenha; i++) {
        const indice = Math.floor(Math.random() * conjunto.length);
        senha += conjunto[indice];
    }

    campoSenha.value = senha;
    atualizarForca(conjunto.length);
}

function atualizarForca(total) {
    const forca = tamanhoSenha * Math.log2(total);

    barraForca.className = "forca";

    if (forca < 40) {
        barraForca.classList.add("fraca");
    } else if (forca < 70) {
        barraForca.classList.add("media");
    } else {
        barraForca.classList.add("forte");
    }
}

botaoMais.onclick = () => {
    if (tamanhoSenha < 30) {
        tamanhoSenha++;
        quantidadeTexto.textContent = tamanhoSenha;
        gerarSenha();
    }
};

botaoMenos.onclick = () => {
    if (tamanhoSenha > 4) {
        tamanhoSenha--;
        quantidadeTexto.textContent = tamanhoSenha;
        gerarSenha();
    }
};

opcoes.forEach(opcao => {
    opcao.onchange = gerarSenha;
});

quantidadeTexto.textContent = tamanhoSenha;
gerarSenha();