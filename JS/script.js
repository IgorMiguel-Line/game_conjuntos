document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos da interface
    const telaInicial = document.getElementById('tela-inicial');
    const telaSelecaoFase = document.getElementById('tela-selecao-fase');
    const btnJogar = document.getElementById('btn-jogar');
    const btnVoltar = document.getElementById('btn-voltar');
    const btnFaseCruzadas = document.getElementById('fase-cruzadas');
    const btnFaseMemoria = document.getElementById('fase-memoria');

    // 2. Função para alternar as telas
    const mostrarTela = (telaParaMostrar, telaParaEsconder) => {
        telaParaMostrar.classList.remove('hidden');
        telaParaEsconder.classList.add('hidden');
    };

    // 3. Evento do botão "JOGAR"
    btnJogar.addEventListener('click', () => {
        mostrarTela(telaSelecaoFase, telaInicial);
    });

    // 4. Evento do botão "VOLTAR"
    btnVoltar.addEventListener('click', () => {
        mostrarTela(telaInicial, telaSelecaoFase);
    });

    // 5. Eventos dos botões de FASE
    btnFaseCruzadas.addEventListener('click', () => {
        // Lógica para iniciar a fase de Perguntas Cruzadas
        alert('Iniciando FASE: Perguntas Cruzadas!');
        // Aqui você faria o redirecionamento ou carregamento do código dessa fase
        window.location.href = '../HTML/palavrascruzadas.html'; 
    });

    btnFaseMemoria.addEventListener('click', () => {
        // Lógica para iniciar a fase de Jogo da Memória
        alert('Iniciando FASE: Jogo da Memória!');
        // Aqui você faria o redirecionamento ou carregamento do código dessa fase
        window.location.href = '../HTML/jogodamemoria.html'; 
    });
});