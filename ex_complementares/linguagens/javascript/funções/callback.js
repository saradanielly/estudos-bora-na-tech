/*
function mostrarMensagem(nome) {
    console.log(`Olá, ${nome}! Seja bem-vinda!`)
}

function executarAcao(acao) {
    acao("Sara");
}

executarAcao(mostrarMensagem);

*/

/*
function repetir(vezes, acao) {
    for (let i = 1; i <= vezes; i++) {
        acao(i);
    }
}

repetir(3, (n) => console.log(`Repetir ${n}`));
*/

/*
function criarSaudacao(mensagem) {
    return (nome) => {
        console.log(`${mensagem}, ${nome}!`)
    };
}

    const saudacaoBomDia = criarSaudacao("Bom dia");
    const saudacaoBoaNoite = criarSaudacao("Boa Noite");

    saudacaoBomDia("Sara")
    saudacaoBoaNoite("Carlos")

*/

function criarMultiplicador (multiplicador) {
    return (numero) => {
        return multiplicador * numero
    };
}

    const dobrar = criarMultiplicador (2);
    const triplicar = criarMultiplicador (3);

    console.log(dobrar(10));
    console.log(triplicar(10));