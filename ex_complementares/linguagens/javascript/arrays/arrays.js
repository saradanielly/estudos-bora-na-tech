/*
const tarefas = ["estudar javaScript", "fazer exercícios", "Organizar o quarto"]

console.log(tarefas[0]);
console.log(tarefas.at(-1));
console.log(tarefas.length);

tarefas.push("estudar CSS")
console.log(tarefas);
*/

/*
const frutas = ["Maçã", "Banana", "Uva", "Morango"]

frutas.pop();
console.log(frutas);

frutas.shift();
console.log(frutas);

frutas.unshift("abacaxi");
console.log(frutas);
*/

/*
const linguagens = ["HTML", "CSS", "JavaScript", "Python", "PHP"]

console.log(linguagens.indexOf("JavaScript"));
console.log(linguagens.includes("Python"));
console.log(linguagens.includes("Java"));
*/

/*
const numeros = [10, 20, 30, 40, 50];

const copia = numeros.slice(1, 3);

console.log(copia);
console.log(numeros);
*/

const compras = ["Arroz", "Feijão", "Leite", "Pão", "Café"]

compras.push("Açucar");
compras.shift();

console.log(compras.includes("Leite"));
console.log(compras.indexOf("Café"));

const copia = compras.slice(0, 3);

console.log(compras);
console.log(copia);