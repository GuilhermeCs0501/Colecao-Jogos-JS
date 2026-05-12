function Escopo(){
    this.p = document.createElement('p')
    document.body.appendChild(this.p)

    this.jogoAtivo = true
    this.jogador = 'X'
    
    this.tabuleiro = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']
    ];

    this.mapear = (linha, coluna, jogador) => {
        this.tabuleiro[linha][coluna] = jogador;
    };

    this.clicabotao = () =>{
        document.addEventListener('click', e => {
            if(!this.jogoAtivo) return

            const el = e.target
           
            if(el.classList.contains('btn') && el.innerHTML === ''){
               
                const linha = Number(el.dataset.linha);
                const coluna = Number(el.dataset.coluna);
               
                el.innerHTML = this.jogador;
                
                this.mapear(linha,coluna , this.jogador)

                this.verificarVitoria()
                
                
                if (!this.jogoAtivo) return;

                this.jogador = this.jogador === 'X' ? 'O' : 'X'
                
            }

        });
    };
    this.verificarVitoria = () => {
    const t = this.tabuleiro;

    for (let i = 0; i < 3; i++) {
        if (t[i][0] && t[i][0] === t[i][1] && t[i][1] === t[i][2]) {
            alert(`Jogador ${t[i][0]} ganhou!`);
            this.jogoAtivo = false;
            return;
        }
    }

    for (let i = 0; i < 3; i++) {
        if (t[0][i] && t[0][i] === t[1][i] && t[1][i] === t[2][i]) {
            alert(`Jogador ${t[0][i]} ganhou!`);
            this.jogoAtivo = false;
            return;
        }
    }

    if (t[0][0] && t[0][0] === t[1][1] && t[1][1] === t[2][2]) {
        alert(`Jogador ${t[0][0]} ganhou!`);
        this.jogoAtivo = false;
        return;
    }

    if (t[0][2] && t[0][2] === t[1][1] && t[1][1] === t[2][0]) {
        alert(`Jogador ${t[0][2]} ganhou!`);
        this.jogoAtivo = false;
        return;
    }
    };

    this.resetarJogo = () => {
        this.tabuleiro = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
        ];

        this.jogoAtivo = true;
        this.jogador = 'X';

        document.querySelectorAll('.btn').forEach(btn => {
            btn.innerHTML = '';
        });
    };

    this.botaoReset = () => {
        document.getElementById('btnReset').addEventListener('click', () => {
            this.resetarJogo();
        });
    };

    this.iniciar = () => {
        this.clicabotao();
        this.botaoReset();
    };
   
}

const jogoVelha = new Escopo()
jogoVelha.iniciar()