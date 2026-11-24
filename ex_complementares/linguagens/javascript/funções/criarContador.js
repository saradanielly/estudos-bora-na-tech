
function criarContador() {
    let total = 0;

    return () => {
        total ++;      // closure
        return total;
    };
}

const contar = criarContador();  // variável que armazena a função

console.log(contar());
console.log(contar());
console.log(contar());