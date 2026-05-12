 function jogar(jogador) {

      let computador = Math.floor(Math.random() * 3) + 1;

      let escolhaJogador = converter(jogador);
      let escolhaComputador = converter(computador);

      let resultado = "";

      if (jogador === computador) {
        resultado = "Empate";
      }

      else if (
        (jogador === 1 && computador === 3) || 
        (jogador === 2 && computador === 1) || 
        (jogador === 3 && computador === 2)   
      ) {
        resultado = "Vitoria";
      }

      else {
        resultado = "Perdeu";
      }

      document.getElementById("resultado").innerHTML =
        `
        Você escolheu: ${escolhaJogador} <br>
        Computador escolheu: ${escolhaComputador} <br>
        <strong>${resultado}</strong>
        `;
    }

    function converter(numero) {
      if (numero === 1) return "Pedra";
      if (numero === 2) return "Papel";
      if (numero === 3) return "Tesoura";
    }