function calcular (x, y, operacao) {
return operacao(x, y)
}

function subtracao(x, y){
    return x - y
}

function soma (x, y){
    return x + y
}

function divisao (x, y){
    return x / y
}

function multiplicacao (x,y){
    return x * y
}

const valorDaSoma = calcular (3, 2, soma)
console.log('Valor da soma é', valorDaSoma)

const valorDasubtracao = calcular (3, 2, subtracao)
console.log('Valor da subtarção é', valorDasubtracao)

const valorDaMultiplicacao = calcular (3, 2, multiplicacao)
console.log('Valor da multiplicação é', valorDaMultiplicacao)

const valorDaDivisao = calcular (3, 2, divisao)
console.log('Valor da divisão é', valorDaDivisao)
