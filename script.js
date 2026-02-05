document.getElementById('denunciaForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Pequena animação no botão para dar feedback visual
    const btn = document.querySelector('.btn-main');
    btn.innerHTML = "Enviando com segurança...";
    btn.style.opacity = "0.7";

    // Simula um tempo de processamento para parecer real
    setTimeout(() => {
        // Redireciona para a página de sucesso que você já tem
        window.location.href = "sucesso.html";
    }, 1500);
});

// Efeito de scroll suave na navbar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
    } else {
        nav.style.boxShadow = "none";
    }
});