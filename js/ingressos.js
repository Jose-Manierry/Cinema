const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];

sessoes.forEach(s => {
  sessao.innerHTML += `<option value="${s.filme} - ${s.sala}">${s.filme} - ${s.sala} (${s.dataHora})</option>`;
});

document.getElementById("formIngresso").addEventListener("submit", e => {
  e.preventDefault();

  const ingresso = {
    sessao: sessao.value,
    cliente: cliente.value,
    cpf: cpf.value,
    assento: assento.value,
    pagamento: pagamento.value
  };

  const ingressos = JSON.parse(localStorage.getItem("ingressos")) || [];
  ingressos.push(ingresso);
  localStorage.setItem("ingressos", JSON.stringify(ingressos));

  alert("Ingresso vendido com sucesso!");
  e.target.reset();
});
