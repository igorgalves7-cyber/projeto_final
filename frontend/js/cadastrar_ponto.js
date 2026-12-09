const form = document.getElementById("form-ponto");
const tituloForm = document.getElementById("titulo-form");
const selectRegiao = document.getElementById("regiao_id");
const divMensagem = document.getElementById("mensagem");

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => navMenu.classList.toggle("aberto"));
}

const params = new URLSearchParams(window.location.search);
const pontoId = params.get("id");

function mostrarMensagem(texto, tipo) {
  divMensagem.textContent = texto;
  divMensagem.className = `mensagem ${tipo}`;
}

async function carregarRegioes() {
  try {
    const resp = await fetch(`${API_URL}/regioes`);
    const regioes = await resp.json();
    regioes.forEach(reg => {
      const opt = document.createElement("option");
      opt.value = reg.id;
      opt.textContent = reg.nome;
      selectRegiao.appendChild(opt);
    });
  } catch (erro) {
    mostrarMensagem("Erro ao carregar regiões da API.", "erro");
  }
}

async function carregarDadosEdicao() {
  if (!pontoId) return;

  tituloForm.textContent = "Editar Ponto de Descarte";
  try {
    const resp = await fetch(`${API_URL}/pontos/${pontoId}`);
    if (!resp.ok) {
      mostrarMensagem("Ponto não encontrado para edição.", "erro");
      return;
    }
    const ponto = await resp.json();
    document.getElementById("nome").value = ponto.nome;
    selectRegiao.value = ponto.regiao_id;
    document.getElementById("endereco").value = ponto.endereco;
    document.getElementById("tipos_aceitos").value = ponto.tipos_aceitos;
    document.getElementById("horario").value = ponto.horario;
    document.getElementById("contato").value = ponto.contato || "";
    document.getElementById("latitude").value = ponto.latitude ?? "";
    document.getElementById("longitude").value = ponto.longitude ?? "";
    document.getElementById("fonte").value = ponto.fonte;
  } catch (erro) {
    mostrarMensagem("Erro ao carregar dados do ponto.", "erro");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const latVal = document.getElementById("latitude").value.trim();
  const lonVal = document.getElementById("longitude").value.trim();

  const payload = {
    nome: document.getElementById("nome").value.trim(),
    regiao_id: Number(selectRegiao.value),
    endereco: document.getElementById("endereco").value.trim(),
    tipos_aceitos: document.getElementById("tipos_aceitos").value.trim(),
    horario: document.getElementById("horario").value.trim(),
    contato: document.getElementById("contato").value.trim() || null,
    latitude: latVal ? Number(latVal) : null,
    longitude: lonVal ? Number(lonVal) : null,
    fonte: document.getElementById("fonte").value.trim(),
  };

  if (!payload.regiao_id) {
    mostrarMensagem("Selecione uma Região Administrativa.", "erro");
    return;
  }

  const metodo = pontoId ? "PUT" : "POST";
  const url = pontoId ? `${API_URL}/pontos/${pontoId}` : `${API_URL}/pontos`;

  try {
    const resp = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (resp.ok) {
      mostrarMensagem(
        pontoId ? "Ponto atualizado com sucesso! Redirecionando..." : "Ponto cadastrado com sucesso! Redirecionando...",
        "sucesso"
      );
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);
    } else {
      const erroDados = await resp.json();
      mostrarMensagem(erroDados.detail || "Erro ao salvar os dados.", "erro");
    }
  } catch (erro) {
    mostrarMensagem("Falha de conexão com a API.", "erro");
  }
});

(async () => {
  await carregarRegioes();
  await carregarDadosEdicao();
})();