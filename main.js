let nomeVendedor, vendas,
salarioVendedor, comissao,pagamentoTotal;

nomeVendedor = prompt("Digite o nome do vendedor");

vendas = parseFloat(prompt("Digite o valor das vendas "));
salarioVendedor = parseFloat(prompt("Digite o valor do salário do vendedor "));


if (vendas > 5000) {
    comissao = vendas *15/100;

} else if (vendas >= 1500) {
    comissao = vendas * 0.10;

} else {
    comissao = vendas * 0.05;
}

pagamentoTotal = comissao + salarioVendedor;

alert(`Vendedor: ${nomeVendedor}
    ----------------------------
    Valor das vendas:  R$ ${vendas.toFixed(2)}
    Valor da comissão: R$ ${comissao.toFixed(2)}
    Valor do salário:  R$ ${salarioVendedor.toFixed(2)}

    Pagamento Total:   R$ ${pagamentoTotal.toFixed(2)}`);

    