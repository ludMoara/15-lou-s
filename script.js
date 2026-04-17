document.addEventListener("DOMContentLoaded", () => {
    // Efeito de entrada
    window.addEventListener("load", () => {
        document.body.classList.add("loaded");
    });

    const form = document.getElementById("formLouise");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nome = document.getElementById("nomeLouise").value;
        const qtd = document.getElementById("qtdLouise").value;
        
        // Usei template strings sem o %0A para facilitar a leitura
        const mensagem = `Oi! Gostaria de confirmar presença nos 15 anos de Louíse.\n\n*Nome:* ${nome}\n*Quantidade:* ${qtd} pessoa(s)`;

        // O erro estava aqui: você deve codificar a variável 'mensagem'
        const mensagemFinal = encodeURIComponent(mensagem);
        
        window.open(`https://wa.me/5584996534504?text=${mensagemFinal}`, "_blank");
    });
});

