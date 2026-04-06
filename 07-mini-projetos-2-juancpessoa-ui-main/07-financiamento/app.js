'use strict'
function handleClick(){

    const inputs = document.querySelectorAll("input")

    // 📌 MAPEAMENTO DOS INPUTS
    const valorTotal = Number(inputs[0].value)   // valor
    const taxa = Number(inputs[1].value)         // taxa
    const numeroParcelas = Number(inputs[2].value) // parcelas

    const tbody = document.getElementById("tabela")
    tbody.innerHTML = ""

    if(valorTotal <= 0 || taxa <= 0 || numeroParcelas <= 0){
        alert("Preencha todos os campos corretamente!")
        return
    }

    const parcela = valorTotal / numeroParcelas
    let saldo = valorTotal

    for(let i = 1; i <= numeroParcelas; i++){

        const juros = saldo * (taxa / 100)
        const total = parcela + juros

        const linha = criarTabela(
            i,
            parcela,
            juros,
            total,
            saldo
        )

        tbody.appendChild(linha)

        saldo = saldo - parcela
    }
}
function criarTabela(mes, parcela, juros, total, saldo){

    const tr = document.createElement("tr")

    const tdMes = document.createElement("td")
    tdMes.textContent = mes

    const tdParcela = document.createElement("td")
    tdParcela.textContent = `R$ ${parcela.toFixed(2)}`

    const tdJuros = document.createElement("td")
    tdJuros.textContent = `R$ ${juros.toFixed(2)}`

    const tdTotal = document.createElement("td")
    tdTotal.textContent = `R$ ${total.toFixed(2)}`

    const tdSaldo = document.createElement("td")
    tdSaldo.textContent = `R$ ${saldo.toFixed(2)}`

    tr.appendChild(tdMes)
    tr.appendChild(tdParcela)
    tr.appendChild(tdJuros)
    tr.appendChild(tdTotal)
    tr.appendChild(tdSaldo)

    return tr
}