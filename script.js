const form = document.getElementById('formContato');
const mensagemDiv = document.getElementById('mensagemConfirmacao');

function processarFormulario(evento) {
    evento.preventDefault(); 
    
    const nomeUsuario = document.getElementById('nome').value;
    
    mensagemDiv.textContent = `// ACESSO CONCEDIDO: OBRIGADO, ${nomeUsuario}. DADOS PROCESSADOS COM SUCESSO.`;
    mensagemDiv.classList.remove('escondido');
    
    form.reset();
}

form.addEventListener('submit', processarFormulario);