function Escopo(){
    this.display = document.querySelector('#display') 
    this.botao = document.querySelector('#btn')
    this.p = document.createElement('p')
    this.p2 = document.createElement('p')
    
    
    
    this.geraNumero = () => {
        return Math.floor((Math.random()) * 10);
    }
    this.numeroSecreto = this.geraNumero()

    this.iniciar = () => {
        document.body.appendChild(this.p)
        document.body.appendChild(this.p2)
    }

    this.adivinha = () => {
        this.botao.addEventListener('click' , () => {
            const valor =  Number(this.display.value)
            if(this.display.value === ''){
                this.p.innerHTML = 'Digite um numero valido'
                return
            }
            
            if(valor === this.numeroSecreto){
                this.p.innerHTML = 'Acertou'
                this.p2.innerHTML = ''
            } else {
                this.p.innerHTML = 'Errou'
            }

            if(valor < this.numeroSecreto){
                this.p2.innerHTML = 'Dica: Maior'
            } else {
                this.p2.innerHTML = 'Dica: Menor'
            }
    
      });
    }
   
}

const adivinha = new Escopo()
adivinha.iniciar()
adivinha.adivinha()

