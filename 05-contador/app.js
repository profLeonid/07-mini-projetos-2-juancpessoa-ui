"use strict"

function criarlistaNumero(quantidade){
   let listadenumero = []

   for (let i= 1;i <= quantidade; i++){
    listadenumero.push(i)
   }
   return listadenumero
}

function criarlistaPar(quantidade){
    let listaPar = []
    for(let i = 2; i <= quantidade; i+=2){
        listaPar.push(i)
    }

    return listaPar
}

function criarListaImpar(quantidade) {
    let listaImpar = []

    for (let i = 1; i <= quantidade; i += 2) {
        listaImpar.push(i)
    }

    return listaImpar
}

function criarListaMultiplos(quantidade) {
    let listaMult = []

    for (let i = 1; i <= quantidade; i++) {
        if (i % quantidade === 0) {
            listaMult.push(i)
        }
    }

    return listaMult
}

function criarlistaPotencia(quantidade){
    let listaPot = []

    for(let i = 1;i <= quantidade;i++){
       listaPot.push(quantidade ** i)
       }

       return listaPot
}

 function criarLinha(numero,impar,par,multiplo,potencia){
    //Ela cria uma nova linha de tabela (<tr>) na memória, mas ainda não aparece na tela.
    
    const tr = document.createElement("tr")
    const tabela = document.createElement("tabela")


    const tdnum = document.createElement("td")
    tdnum.textContent = numero

    const tdpar = document.createElement("td")
    tdpar.textContent = par

    const tdimpar = document.createElement("td")
    tdimpar.textContent = impar

    const tdmultiplo = document.createElement("td")
    tdmultiplo.textContent = multiplo

    const tdpotencia = document.createElement("td")
    tdpotencia.textContent = potencia
   

    tr.replaceChild(tdnum,tdpar,tdimpar,tdmultiplo,tdpotencia)
    tabela.appendChild(tr)
 }

 function handleClick(){
    const quantidade = Number(document.getElementById('valor').value)
    const listanumero = criarlistaNumero(quantidade)
    const listapar = criarlistaPar(quantidade)
    const listaImpar = criarListaImpar(quantidade)
    const listaMult = criarListaMultiplos(quantidade)
    const listapotencia = criarlistaPotencia(quantidade)

    for(let i = 0; i< quantidade;i++){
        criarLinha(listanumero[i],listapar[i],listaImpar[i],listaMult[i],listapotencia[i]
        )
    }
 }