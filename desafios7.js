let totalNumerosPares = 0;
let totalNumerosImpares = 0;

for(let contador = 0; contador <=100; contador++){
    if(contador % 2 == 0){
       totalNumerosPares++
} else{
    totalNumerosImpares++
}}
console.log('Total numeros pares:', totalNumerosPares)
console.log('Total numeros impares:', totalNumerosImpares)

let soma = 0
for(let contador = 0; contador <=100; contador++){
    soma += contador;
}
console.log(+soma)