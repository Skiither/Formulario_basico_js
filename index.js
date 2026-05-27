const formulario = document.getElementById("formulario");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    mensagem.textContent = "Obrigado! Suas informações foram enviadas com sucesso.";
    formulario.reset();
});
