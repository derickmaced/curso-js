const frutas = ['uva', 'Banana', 'Kiwi', 'Maça','Morango']
//uva = 0
//moranfo = 4

console.log(frutas)

console.log('Primeira fruta', frutas[0])
console.log('Última fruta:', frutas[4])

console.log('Total de frutas', frutas.length)

frutas.push('Melancia')

console.log('Total de frutas depois de adiconar a melancia', frutas.length)

console.log('Última fruta:', frutas(frutas.length - 1)) 

// frutas.splice(2, 1)

// console.log('Depois de remover:', frutas)

const frutas = ['Maçã', 'Banana', 'Laranja', 'Uva'];

// Usando o for tradicional
for (let i = 0; i < frutas.length; i++) {
    console.log('Índice:', i);
    console.log(frutas[i]);
}

console.log('Usando forEach:');

// Usando o forEach
frutas.forEach((valor, indice) => {
    console.log('Índice:', indice, 'Valor:', valor);
});

console.log('Usando for...of:');

// Usando o for...of
for (const fruta of frutas) {
    console.log('Fruta da vez:', fruta);
}