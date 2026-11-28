const spanContador = document.querySelector("#contador-avaliacoes");
const spanAno = document.querySelector("#ano-atual");

const chaveContador = "totalAvaliacoesWdd131";
const contagemAtual = Number(localStorage.getItem(chaveContador) || "0") + 1;
localStorage.setItem(chaveContador, String(contagemAtual));

if (spanContador) {
  spanContador.textContent = contagemAtual;
}

if (spanAno) {
  spanAno.textContent = new Date().getFullYear();
}