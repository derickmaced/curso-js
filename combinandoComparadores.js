const idade = 18;
const maiorDeIdade = idade >= 18;
const possuiCNH = false;

const podeDirigir = maiorDeIdade && possuiCNH; //and

console.log('Pode dirigir?', podeDirigir);

const podeViajarSozinha = maiorDeIdade||possuiCNH; //or
console.log('Pode viajar sozinha?', podeViajarSozinha);

const precisaDeAcompanhante = !maiorDeIdade; //not
console.log('Precisa de acompanhante?', precisaDeAcompanhante);

