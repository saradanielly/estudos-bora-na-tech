/*
const precos = [100, 200, 50, 80];

const precosComDesconto = precos.map((preco) => preco * 0.9);

console.log(precos);
console.log(precosComDesconto);
*/

/*
const precos = [15, 50, 120, 35, 200, 80]

const precosAltos = precos.filter((preco) => preco > 50);

console.log(precosAltos);
console.log(precos);
*/

/*
const precos = [100, 200, 50, 80];

const total = precos.reduce((soma, preco) => {
    return soma + preco;
}, 0);

console.log(total);
*/

const produtos = [
    {nome: "Arroz", preco: 25},
    {nome: "Feijão", preco:8},
    {nome: "Òleo", preco: 7},
    {nome: "Café", preco: 18}
];

const produtoEncontrado = produtos.find((produto) => produto.nome === Óleo);

console.log(produtoEncontrado);