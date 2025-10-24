document.getElementById("formSala").addEventListener("submit", e => {
  e.preventDefault();

  const sala = {
    nome: nome.value,
    capacidade: capacidade.value,
    tipo: tipo.value
  };

  const salas = JSON.parse(localStorage.getItem("salas")) || [];
  salas.push(sala);
  localStorage.setItem("salas", JSON.stringify(salas));

  alert(" Sala cadastrada com sucesso!");
  e.target.reset();
});
