document.addEventListener('DOMContentLoaded', () => {
    // Função para gerar um protocolo aleatório (ex: VA-2026-X79K)
    function gerarProtocolo() {
        const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let codigo = '';
        for (let i = 0; i < 4; i++) {
            codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
        }
        return `VA-2026-${codigo}`;
    }

    // Insere o protocolo no HTML
    const elementoProtocolo = document.getElementById('numeroProtocolo');
    if (elementoProtocolo) {
        elementoProtocolo.innerText = gerarProtocolo();
    }
});