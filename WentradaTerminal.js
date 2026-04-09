const readline = require('readline')

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

leitor.question('Qual é o seu nome?', (nome) => {
    console.log('Olá', nome)
    console.log('Boas vindas ao meu curso de JS')    

    leitor.question('Qual é a sua idade?', (idade)=> {
        if (idade >= 18){
            console.log('Você pode tirar sau CNH')
        } else{
            console.log('Você não pode tirar sau CNH')
        }
            leitor.close
    })

    
})

