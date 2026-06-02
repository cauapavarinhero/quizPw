let respostasUsuario = JSON.parse(sessionStorage.getItem('quiz_completo_json')) || {};

document.addEventListener("DOMContentLoaded", function() {
    const botoesOpcao = document.querySelectorAll('.botao-opcao');

    botoesOpcao.forEach(botao => {
        botao.addEventListener('click', function(event) {
            event.preventDefault();
            const idPergunta = this.getAttribute('data-pergunta');
            const grupoBotoes = document.querySelectorAll(`.botao-opcao[data-pergunta="${idPergunta}"]`);
            
            grupoBotoes.forEach(btn => btn.style.pointerEvents = 'none');

            const eCorreto = this.getAttribute('data-correta') === 'true';
            
            if (eCorreto) {
                this.classList.add('correta');
            } else {
                this.classList.add('errada');
                grupoBotoes.forEach(btn => {
                    if (btn.getAttribute('data-correta') === 'true') {
                        btn.classList.add('correta');
                    }
                });
            }

            respostasUsuario[idPergunta] = {
                resposta: this.getAttribute('data-resposta'),
                status: eCorreto ? "Acertou" : "Errou"
            };

            sessionStorage.setItem('quiz_completo_json', JSON.stringify(respostasUsuario));
        });
    });
});

function mudarDePagina(proximaPagina) {
    window.location.href = proximaPagina;
}

function mostrarResultadoFinal() {
    const dadosAcumulados = sessionStorage.getItem('quiz_completo_json');
    const blocoJson = document.querySelector('#bloco-json');
    if (blocoJson && dadosAcumulados) {
        blocoJson.innerHTML = `<pre style="white-space: pre-wrap; margin: 0; color: #32cd32; font-family: monospace;">${JSON.stringify(JSON.parse(dadosAcumulados), null, 2)}</pre>`;
    }
}