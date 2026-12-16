// LOGIP V2.0 — Atualiza automaticamente o ano do rodapé.
// A navegação e o contato funcionam mesmo sem JavaScript.
const ano = document.getElementById('ano');
if (ano) ano.textContent = new Date().getFullYear();
