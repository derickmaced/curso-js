const pessoa = {
    nome: 'Derick',
    idade: 17,
    profissão: 'Desenvolvedor de apps'
}

console.log("Nome:", pessoa.nome)

const info = {
    nome: 'Pedro',
    idade: 23,
    CNH: true
}

console.log('idade:', info.idade)

delete info.idade

console.log('idade:', info.idade)

info.idade = 9;

console.log('idade:', info.idade)