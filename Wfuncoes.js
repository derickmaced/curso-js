//function  saudacao (nome) {
//    console.log('Olá', nome)
//}

//const saudacao = (nome) =>{
 //   console.log('Tenha um otimo dia', nome)
//}

const saudacao = nome => console.log('olá', nome)

saudacao('Derick')
saudacao('Vitor')

//function calcularDobro (x){
 //   return x*2
//}

//const calcularDobro = (x) => {
 //   return x*2
//}

const calcularDobro = x => x*2

const numeroDobrado = calcularDobro(4)
console.log('O dobro de 4 é', numeroDobrado)