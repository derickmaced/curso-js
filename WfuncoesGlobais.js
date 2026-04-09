function saudacao (){
    console.log('Olá,, tudo bem?')
}

//setTimeout (saudacao, 2000);


let contador = 0;

const id = setInterval( () => {
    contador++
    console.log('Tempo decorrido (segundos):', contador)
    if (contador == 5){
        clearInterval(id)
    }
}, 1000)