const selectRegiao = document.getElementById("filtro-regiao");
const inputTipo = document.getElementById("filtro-tipo");
const btnFiltrar = document.getElementById("btn-filtrar");
const btnLimpar = document.getElementById("btn-limpar");
const listaPontos = document.getElementById("lista-pontos");
const divMensagem = document.getElementById("mensagem");
const spanTotalPontos = document.getElementById("total-pontos");
const spanTotalRegioes = document.getElementById("total-regioes");

function mostrarMensagem(texto, tipo) {
  divMensagem.textContent = texto;
  divMensagem.className = `mensagem ${tipo}`;
  setTimeout(() => {
    divMensagem.className = "mensagem";
  }, 4000);
}

async function carregarRegioes() {
  try {
    const resp = await fetch(`${API_URL}/regioes`);
    const regioes = await resp.json();
    spanTotalRegioes.textContent = regioes.length;

    regioes.forEach(reg => {
      const opt = document.createElement("option");
      opt.value = reg.id;
      opt.textContent = reg.nome;
      selectRegiao.appendChild(opt);
    });
  } catch (erro) {
    mostrarMensagem("Erro ao carregar regiões. Verifique se a API está ligada.", "erro");
  }
}

async function carregarPontos() {
  const params = new URLSearchParams();
  if (selectRegiao.value) params.append("regiao_id", selectRegiao.value);
  if (inputTipo.value.trim()) params.append("tipo", inputTipo.value.trim());

  const url = `${API_URL}/pontos${params.toString() ? "?" + params.toString() : ""}`;

  try {
    const resp = await fetch(url);
    const pontos = await resp.json();
    spanTotalPontos.textContent = pontos.length;
    renderizarPontos(pontos);
  } catch (erro) {
    listaPontos.innerHTML = "<p>Não foi possível conectar à API.</p>";
  }
}

function renderizarPontos(pontos) {
  listaPontos.innerHTML = "";

  if (pontos.length === 0) {
    listaPontos.innerHTML = "<p>Nenhum ponto de descarte encontrado com esses filtros.</p>";
    return;
  }

  pontos.forEach(ponto => {
    const regiaoNome = ponto.regiao ? ponto.regiao.nome : "Distrito Federal";
    const rotaUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ponto.endereco + ", Brasília - DF")}`;

    // Transforma "pilhas, baterias, celulares" em chips visuais individuais
    const chipsHtml = ponto.tipos_aceitos
      .split(",")
      .map(item => `<span class="chip">${item.trim()}</span>`)
      .join("");

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-header">
          <span class="badge-regiao">${regiaoNome}</span>
        </div>
        <h3>${ponto.nome}</h3>
        <div class="card-info">
          <p><strong>Endereço:</strong> ${ponto.endereco}</p>
          <p><strong>Horário:</strong> ${ponto.horario}</p>
          <p><strong>Contato:</strong> ${ponto.contato || "Não informado"}</p>
        </div>
        <div class="chips-materiais">${chipsHtml}</div>
      </div>

      <div class="card-footer">
        <p class="fonte"><strong>Fonte verificada:</strong> ${ponto.fonte}</p>
        <div class="acoes">
          <a href="${rotaUrl}" target="_blank" rel="noopener" class="btn btn-rota">Como chegar</a>
          <a href="cadastrar_ponto.html?id=${ponto.id}" class="btn btn-secundario">Editar</a>
          <button class="btn-excluir" onclick="excluirPonto(${ponto.id}, '${ponto.nome.replace(/'/g, "\\'")}')">Excluir</button>
        </div>
      </div>
    `;
    listaPontos.appendChild(card);
  });
}

async function excluirPonto(id, nome) {
  const confirmar = confirm(`Tem certeza que deseja excluir o ponto "${nome}"?`);
  if (!confirmar) return;

  try {
    const resp = await fetch(`${API_URL}/pontos/${id}`, { method: "DELETE" });
    if (resp.ok) {
      mostrarMensagem("Ponto excluído com sucesso!", "sucesso");
      carregarPontos();
    } else {
      mostrarMensagem("Erro ao excluir ponto.", "erro");
    }
  } catch (erro) {
    mostrarMensagem("Falha de conexão com a API.", "erro");
  }
}

btnFiltrar.addEventListener("click", carregarPontos);
btnLimpar.addEventListener("click", () => {
  selectRegiao.value = "";
  inputTipo.value = "";
  carregarPontos();
});
inputTipo.addEventListener("keyup", (e) => {
  if (e.key === "Enter") carregarPontos();
});

carregarRegioes();
carregarPontos();