function testarCalculadora() {
  // Função auxiliar para simular clique
  function clicarSequencia(seq) {
    display.value = "";
    seq.forEach(simbolo => {
      if (simbolo === "=") {
        try {
          let resultado = eval(display.value);
          if (resultado === Infinity || resultado === -Infinity) {
            display.value = "Erro!";
          } else {
            display.value = resultado;
          }
        } catch {
          display.value = "Erro!";
        }
      } else {
        display.value += simbolo;
      }
    });
    return display.value;
  }

  // Testes básicos
  console.log("Teste 1 (2+3):", clicarSequencia(["2", "+", "3", "="])); // Esperado: 5
  console.log("Teste 2 (7*8):", clicarSequencia(["7", "*", "8", "="])); // Esperado: 56
  console.log("Teste 3 (10/2):", clicarSequencia(["1","0","/","2","="])); // Esperado: 5
  console.log("Teste 4 (5-9):", clicarSequencia(["5","-","9","="])); // Esperado: -4
  console.log("Teste 5 (Divisão por 0):", clicarSequencia(["5","/","0","="])); // Esperado: Erro!
  console.log("Teste 6 (Erro sintaxe):", clicarSequencia(["5","+","*","2","="])); // Esperado: Erro!

  // Teste de limpar
  clicarSequencia(["1","2","3"]);
  clearDisplay();
  console.log("Teste 7 (Limpar):", display.value === "" ? "OK (vazio)" : "Falhou -> " + display.value);
}

// Rodar os testes quando a página carregar
window.onload = testarCalculadora;