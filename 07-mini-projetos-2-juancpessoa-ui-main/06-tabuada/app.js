'use strick'

function adicao(numero){
    let lista = []

   for (let i = 1; i <= 10 ; i++){
      lista.push(i + numero)
   }
   return lista
}
function subtracao(numero){
    let lista = []

   for (let i = 1; i <= 10 ; i++){
      lista.push( numero - i )
   }
   return lista
}
function multiplicacao(numero){
    let lista = []

   for (let i = 1; i <= 10 ; i++){
      lista.push( numero * i )
   }
   return lista
}

function divisao(numero){
    let lista = []

   for (let i = 1; i <= 10 ; i++){
      lista.push(( numero / i ).toFixed(2))
   }
   return lista
}

function criarTabela(adicao,subtracao,multiplicacao,divisao){
    
    const tr = document.createElement("tr")

    const tdadicao = document.createElement("td")
    tdadicao.textContent = adicao

    const tdsubtracao= document.createElement("td")
    tdsubtracao.textContent = subtracao

    const tdmultiplicacao = document.createElement("td")
    tdmultiplicacao.textContent = multiplicacao

    const tddivisao = document.createElement("td")
    tddivisao.textContent = divisao

    tr.appendChild(tdadicao)
    tr.appendChild(tdsubtracao)
    tr.appendChild(tdmultiplicacao)
    tr.appendChild(tddivisao)

    return tr 

}

function handleClick(){
    const numero = Number(document.getElementById("valor").value)
    const tbody = document.getElementById("tabela")

    tbody.innerHTML = ""

    const linhaadicao = adicao(numero)
    const linhasubt = subtracao(numero)
    const linhamult = multiplicacao(numero)
    const linhadivs = divisao(numero)

    for(let i = 0; i <= 10 ; i++){
        const linha = criarTabela(
            linhaadicao[i],
            linhasubt[i],
            linhamult[i],
            linhadivs[i]
        )
        tbody.appendChild(linha)
    }
}