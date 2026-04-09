function saudacao() {
    console.log('Olá, seja bem-vindo(a)!');
}

function apresentarPessoa(nome, idade) {
    console.log('Olá, meu nome é ' + nome + ' e tenho ' + idade + ' anos');
}

function calcularIMC(peso, altura){
    let IMC = peso / (altura*altura);
    return IMC;
}
let resultadoIMC = calcularIMC(70, 173);
 console.log('Seu IMC é:', + resultadoIMC);
 