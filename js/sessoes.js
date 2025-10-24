const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
const salas = JSON.parse(localStorage.getItem("salas")) || [];

filmes.forEach(f => {
  filme.innerHTML += `<option value="${f.titulo}">${f.titulo}</option>`;
});

salas.forEach(s => {
  sala.innerHTML += `<option value="${s.nome}">${s.nome}</option>`;
});

document.getElementById("formSessao").addEventListener("submit", e => {
  e.preventDefault();

  const sessao = {
    filme: filme.value,
    sala: sala.value,
    dataHora: dataHora.value,
    preco: preco.value,
    idioma: idioma.value,
    formato: formato.value
  };

  const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
  sessoes.push(sessao);
  localStorage.setItem("sessoes", JSON.stringify(sessoes));

  alert(" Sessão cadastrada!");
  e.target.reset();
});
