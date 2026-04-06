"use strict"



function criarlistaNumero(quantidade){
   let lista = []

   for (let i = 1; i <= quantidade; i++){
      lista.push(i)
   }
   return lista
}

function criarlistaPar(quantidade){
    let lista = []

    for(let i = 1; i <= quantidade; i++){
        lista.push(i * 2)
    }

    return lista
}

function criarListaImpar(quantidade){
    let lista = []

    for(let i = 1; i <= quantidade; i++){
        lista.push((i * 2) - 1)
    }

    return lista
}

function criarListaMultiplos(quantidade){
    let lista = []

    for(let i = 1; i <= quantidade; i++){
        lista.push(i * 5)
    }

    return lista
}

function criarlistaPotencia(quantidade){
    let lista = []

    for(let i = 1; i <= quantidade; i++){
        lista.push(2 ** (i - 1))
    }

    return lista
}
// Para funcionar o codigo precisa ser alinhado por indices


 function criarLinha(numero, par, impar, multiplo, potencia){
    //Ela cria uma nova linha de tabela (<tr>) na memória, mas ainda não aparece na tela.
    
    const tr = document.createElement("tr")
    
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
   

    tr.appendChild(tdnum)
    tr.appendChild(tdpar)
    tr.appendChild(tdimpar)
    tr.appendChild(tdmultiplo)
    tr.appendChild(tdpotencia)
    
    return tr
 }

//  function handleClick(){
//     const quantidade = Number(document.getElementById('valor').value)
//     const listanumero = criarlistaNumero(quantidade)
//     const listapar = criarlistaPar(quantidade)
//     const listaImpar = criarListaImpar(quantidade)
//     const listaMult = criarListaMultiplos(quantidade)
//     const listapotencia = criarlistaPotencia(quantidade)

//     for(let i = 0; i< quantidade;i++){
//         criarLinha(listanumero[i],listapar[i],listaImpar[i],listaMult[i],listapotencia[i]
//         )
//     }
//  }

function handleClick(){
    // Pega o Valor digitado e converte para numero
    const quantidade = Number(document.getElementById('valor').value) 
    // Aponta para o lugar onde os dados vão aparecer -DOM
    const tbody = document.getElementById("tabela")

    // limpar tabela
    tbody.innerHTML = ""

    // transforma a entrada em dados organizados
    const listanumero = criarlistaNumero(quantidade)
    const listapar = criarlistaPar(quantidade)
    const listaImpar = criarListaImpar(quantidade)
    const listaMult = criarListaMultiplos(quantidade)
    const listapotencia = criarlistaPotencia(quantidade)

    // define quantas linhas a tabela terá
    for(let i = 0; i < quantidade; i++){
        const linha = criarLinha(
            listanumero[i],
            listapar[i],
            listaImpar[i],
            listaMult[i],
            listapotencia[i]
        )

        tbody.appendChild(linha)
    }
}