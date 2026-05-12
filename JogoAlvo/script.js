let alvo = document.getElementById("alvo");
    let pontuacao = document.getElementById("pontuacao");

    let pontos = 0;

    function moverAlvo() {

      let larguraTela = window.innerWidth - 80;
      let alturaTela = window.innerHeight - 80;

      let x = Math.random() * larguraTela;
      let y = Math.random() * alturaTela;

      alvo.style.left = x + "px";
      alvo.style.top = y + "px";
    }

    alvo.onclick = function() {

      pontos++;

      pontuacao.innerHTML = "Pontos: " + pontos;

      moverAlvo();
    }

    setInterval(moverAlvo, 1000);

    moverAlvo();
