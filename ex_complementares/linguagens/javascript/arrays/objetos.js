/*
const cliente = {
    nome: "Carlos",
    idade: 35,
    telefone: "64999999999",
    cidade: "Mineiros"
}

const campo = "cidade";

cliente.email = "carlos@email.com"

console.log(cliente.nome);
console.log(cliente[campo]);
console.log(cliente);
*/

/*
const produto = {
    nome: "Arroz",
    preco: 25,
    categoria: "Alimentos",
    estoque: 50
};

const informacoes = Object.keys(produto);

console.log(informacoes);
console.log(Object.values(produto));
*/

/*
const funcionario = {
    nome: "Carlos",
    cargo: "Gerente",
    salario: 3500,
    setor: "Vendas"
};

const dadosFuncionarios = Object.entries(funcionario);

console.log(dadosFuncionarios)
*/

const produto = {
    nome: "Café",
    preco: 18,
    categoria: "Alimentos",
    estoque: 30
};

const chaves = Object.keys(produto);

for (const chave of chaves) {
    console.log(chave, produto[chave]);
}