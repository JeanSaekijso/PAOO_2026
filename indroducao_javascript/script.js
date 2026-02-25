// comparação por igualde
// java: ==, python: ==
// javascript: == e ===
// console.log([] === [])
// console.log([] == [])
// console.log(null == undefined)
// console.log(null == null)
// console.log(1 === [1])
// console.log(1 == [1])
// console.log(true == 1)
// console.log(1 === '1')//tipos diferentes, resultado false
// console.log(1 == '1')
// console.log(1 === 1)
// console.log(1 == 1) 

// coeção explicita
// const n1 = 2
// const n2 = '3'
// const n3 = n1 + Number(n2)
// console.log(`${n1} + ${n2} = ${n3}`)


// coerção implicita
// const n1 = 2
// const n2 = '3'
// const n3 = n1 + n2
// console.log(`${n1} + ${n2} = ${n3}`)


// tipos
// js é dinamicamente tipa
// let a = 2
// console.log(typeof(a) + " " + a)
// a = true
// console.log(typeof(a) + " " + a)


//console.log('Hello, JS')
//declaração de variavel
//const, let e var

// let nome = 'Maria'
// console.log(nome)
// nome = `meu nome é ${nome}.`
// console.log(nome)

//const nome = 'Jean'
//console.log(nome)
//nome = 'Jean Saeki'
//console.log(nome)


// var linguagem = 'javascript'
// console.log(`aprendnendo ${linguagem}`)
// var linguagem = 'python'
// console.log('aprendendo ' + linguagem)

// var idade = 18
// console.log(`oi, ${nome}`)// na segunsa passagem o nome ainda esta undefined, so vai ser definido depois do if
// if(idade >=18){
//     var nome = 'maria'
//     console.log(`parabens , ${nome}. voce pode dirigir`)
// }
// console.log("ate mais, " + nome + '.')

//içamento(hoisting) de variaveis
// primeira passagem
// idade = undefined
// nome = undefined
// segunda passagem
// idade = 18
// nome = maria

// usando let no lugar de var
// 1 passagem
// idade = undefined
// nome (somente dentro do if)= undefined
// 2 passagem
// idade = 18
// nome (somente dentro do if) = maria