const selectRegiao = document.getElementById("filtro-regiao");
const inputTipo = document.getElementById("filtro-tipo");
const btnFiltrar = document.getElementById("btn-filtrar");
const btnLimpar = document.getElementById("btn-limpar");
const btnMaisProximo = document.getElementById("btn-mais-proximo");
const btnGerarPdf = document.getElementById("btn-gerar-pdf");
const listaPontos = document.getElementById("lista-pontos");
const divMensagem = document.getElementById("mensagem");
const divResultadoProximo = document.getElementById("resultado-proximo");
const spanTotalPontos = document.getElementById("total-pontos");
const spanTotalRegioes = document.getElementById("total-regioes-txt");

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => navMenu.classList.toggle("aberto"));
}

let pontosAtuais = [];
let pontoMaisProximoId = null;
let mapa = null;
let camadaMarcadores = null;
let marcadorUsuario = null;

const iconeEcoTech = L.divIcon({
  className: "pino-ecotech",
  html: `<div style="
    background: #a3e635;
    border: 2.5px solid #111111;
    box-shadow: 3px 3px 0px #111111;
    width: 24px;
    height: 24px;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    display: flex;
    align-items: center;
    justify-content: center;
  ">
    <span style="width: 7px; height: 7px; background: #111111; border-radius: 50%;"></span>
  </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 24],
  popupAnchor: [0, -24]
});

function formatarDoisDigitos(num) {
  return String(num).padStart(2, "0");
}

function inicializarMapa() {
  mapa = L.map("mapa-df").setView([-15.7942, -47.8822], 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 19
  }).addTo(mapa);
  camadaMarcadores = L.layerGroup().addTo(mapa);
}

function atualizarMarcadoresMapa(pontos) {
  if (!mapa || !camadaMarcadores) return;
  camadaMarcadores.clearLayers();

  const bounds = [];

  pontos.forEach(ponto => {
    if (ponto.latitude && ponto.longitude) {
      const rotaUrl = gerarLinkGoogleMaps(ponto);
      const regiaoNome = ponto.regiao ? ponto.regiao.nome : "DF";

      const popupHtml = `
        <div style="min-width: 210px; font-family: 'Space Grotesk', sans-serif; color: #111;">
          <span style="display:inline-block; background:#ddd6fe; border:1.5px solid #111; padding:1px 7px; border-radius:99px; font-size:10px; font-weight:700;">${regiaoNome}</span>
          <div style="font-weight:700; font-size:14px; margin:5px 0 3px;">${ponto.nome}</div>
          <div style="font-size:12px; color:#333; margin-bottom:6px;">${ponto.endereco}</div>
          <div style="font-size:11px; color:#444; margin-bottom:10px;"><strong>Aceita:</strong> ${ponto.tipos_aceitos}</div>
          <a href="${rotaUrl}" target="_blank" rel="noopener" style="display:inline-block; background:#a3e635; color:#111; border:2px solid #111; box-shadow:2px 2px 0 #111; text-decoration:none; padding:5px 11px; border-radius:6px; font-size:11px; font-weight:700;">Abrir Rota →</a>
        </div>
      `;

      const marker = L.marker([ponto.latitude, ponto.longitude], { icon: iconeEcoTech }).bindPopup(popupHtml);
      camadaMarcadores.addLayer(marker);
      bounds.push([ponto.latitude, ponto.longitude]);
    }
  });

  if (bounds.length > 0 && !marcadorUsuario) {
    mapa.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
  }
}

function gerarLinkGoogleMaps(ponto) {
  if (ponto.latitude && ponto.longitude) {
    return `https://www.google.com/maps/dir/?api=1&destination=${ponto.latitude},${ponto.longitude}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ponto.endereco + ", Brasília - DF")}`;
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function encontrarPontoMaisProximo() {
  if (!navigator.geolocation) {
    mostrarMensagem("Seu navegador não suporta geolocalização.", "erro");
    return;
  }

  btnMaisProximo.textContent = "Localizando GPS...";
  btnMaisProximo.disabled = true;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const userLat = pos.coords.latitude;
      const userLon = pos.coords.longitude;

      let maisProximo = null;
      let menorDistancia = Infinity;

      pontosAtuais.forEach(ponto => {
        if (ponto.latitude && ponto.longitude) {
          const dist = calcularDistanciaKm(userLat, userLon, ponto.latitude, ponto.longitude);
          if (dist < menorDistancia) {
            menorDistancia = dist;
            maisProximo = ponto;
          }
        }
      });

      btnMaisProximo.textContent = "Mais Próximo (GPS)";
      btnMaisProximo.disabled = false;

      if (!maisProximo) {
        mostrarMensagem("Nenhum ponto com coordenadas disponível no filtro atual.", "erro");
        return;
      }

      pontoMaisProximoId = maisProximo.id;

      if (mapa) {
        if (marcadorUsuario) mapa.removeLayer(marcadorUsuario);
        marcadorUsuario = L.circleMarker([userLat, userLon], {
          radius: 9,
          fillColor: "#fde047",
          color: "#111111",
          weight: 2.5,
          fillOpacity: 1,
        })
          .addTo(mapa)
          .bindPopup("Sua posição atual");

        mapa.fitBounds(
          [
            [userLat, userLon],
            [maisProximo.latitude, maisProximo.longitude],
          ],
          { padding: [60, 60] }
        );
      }

      const rotaUrl = gerarLinkGoogleMaps(maisProximo);
      divResultadoProximo.innerHTML = `
        <div>
          <span class="tag-destaque">MAIS PRÓXIMO • ${menorDistancia.toFixed(1)} KM DE DISTÂNCIA</span>
          <h4>${maisProximo.nome}</h4>
          <p>${maisProximo.endereco} — Horário: ${maisProximo.horario}</p>
        </div>
        <a href="${rotaUrl}" target="_blank" rel="noopener" class="btn-solid">Traçar Rota →</a>
      `;
      divResultadoProximo.classList.remove("oculto");
      renderizarPontos(pontosAtuais);
    },
    () => {
      btnMaisProximo.textContent = "Mais Próximo (GPS)";
      btnMaisProximo.disabled = false;
      mostrarMensagem("Permissão de localização negada ou indisponível.", "erro");
    }
  );
}

function gerarPdfPontos() {
  if (!pontosAtuais.length) {
    mostrarMensagem("Não há pontos carregados para exportar.", "erro");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFillColor(17, 17, 17);
  doc.rect(0, 0, 210, 26, "F");
  doc.setTextColor(163, 230, 53);
  doc.setFontSize(14);
  doc.text("ECOTECH.DF — GUIA DE PONTOS DE DESCARTE ELETRÔNICO", 14, 12);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.text(`Equipe ByteVerde • Total listado: ${pontosAtuais.length} locais verificados`, 14, 20);

  let y = 36;
  doc.setTextColor(17, 17, 17);

  pontosAtuais.forEach((ponto, idx) => {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }

    const regiao = ponto.regiao ? ponto.regiao.nome : "DF";
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text(`${formatarDoisDigitos(idx + 1)}. ${ponto.nome} [${regiao}]`, 14, y);
    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(55, 55, 55);

    const linhasEndereco = doc.splitTextToSize(`Endereço: ${ponto.endereco}`, 180);
    doc.text(linhasEndereco, 14, y);
    y += linhasEndereco.length * 4.2;

    const linhasMateriais = doc.splitTextToSize(`Aceita: ${ponto.tipos_aceitos}`, 180);
    doc.text(linhasMateriais, 14, y);
    y += linhasMateriais.length * 4.2;

    doc.text(`Horário: ${ponto.horario} | Fonte: ${ponto.fonte}`, 14, y);
    y += 7;

    doc.setDrawColor(180, 180, 180);
    doc.line(14, y - 2, 196, y - 2);
    doc.setTextColor(17, 17, 17);
  });

  doc.save("EcoTech_DF_Pontos_Coleta.pdf");
  mostrarMensagem("Arquivo PDF gerado com sucesso.", "sucesso");
}

function mostrarMensagem(texto, tipo) {
  divMensagem.textContent = texto;
  divMensagem.className = `mensagem ${tipo}`;
  setTimeout(() => {
    divMensagem.className = "mensagem";
  }, 4500);
}

async function carregarRegioes() {
  try {
    const resp = await fetch(`${API_URL}/regioes`);
    const regioes = await resp.json();
    if (spanTotalRegioes) spanTotalRegioes.textContent = formatarDoisDigitos(regioes.length);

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
    pontosAtuais = await resp.json();
    if (spanTotalPontos) spanTotalPontos.textContent = formatarDoisDigitos(pontosAtuais.length);
    renderizarPontos(pontosAtuais);
    atualizarMarcadoresMapa(pontosAtuais);
  } catch (erro) {
    listaPontos.innerHTML = "<p class='vazio'>Não foi possível conectar à API.</p>";
  }
}

function renderizarPontos(pontos) {
  listaPontos.innerHTML = "";

  if (pontos.length === 0) {
    listaPontos.innerHTML = "<p class='vazio'>Nenhum ponto encontrado com os critérios selecionados.</p>";
    return;
  }

  pontos.forEach((ponto, index) => {
    const regiaoNome = ponto.regiao ? ponto.regiao.nome : "Distrito Federal";
    const rotaUrl = gerarLinkGoogleMaps(ponto);
    const ehMaisProximo = ponto.id === pontoMaisProximoId;

    const chipsHtml = ponto.tipos_aceitos
      .split(",")
      .map(item => `<span class="tag-material">${item.trim()}</span>`)
      .join("");

    const row = document.createElement("article");
    row.className = `dir-row ${ehMaisProximo ? "dir-row-highlight" : ""}`;
    row.innerHTML = `
      <div class="dir-main">
        <div class="dir-index">
          <span>#${formatarDoisDigitos(index + 1)}</span>
          <small>${regiaoNome}</small>
        </div>

        <div class="dir-title-line">
          <h3>${ponto.nome}</h3>
          ${ehMaisProximo ? '<span class="tag-destaque">MAIS PRÓXIMO</span>' : ""}
        </div>

        <p class="dir-address">${ponto.endereco}</p>
        <div class="dir-meta">
          <span><strong>Horário:</strong> ${ponto.horario}</span>
          <span><strong>Contato:</strong> ${ponto.contato || "Não informado"}</span>
          <span><strong>Fonte:</strong> ${ponto.fonte}</span>
        </div>
        <div class="dir-tags">${chipsHtml}</div>
      </div>

      <div class="dir-actions">
        <a href="${rotaUrl}" target="_blank" rel="noopener" class="btn-solid">Rota →</a>
        <a href="cadastrar_ponto.html?id=${ponto.id}" class="btn-outline">Editar</a>
        <button class="btn-danger" onclick="excluirPonto(${ponto.id}, '${ponto.nome.replace(/'/g, "\\'")}')">Excluir</button>
      </div>
    `;
    listaPontos.appendChild(row);
  });
}

async function excluirPonto(id, nome) {
  if (!confirm(`Confirmar exclusão do ponto "${nome}"?`)) return;

  try {
    const resp = await fetch(`${API_URL}/pontos/${id}`, { method: "DELETE" });
    if (resp.ok) {
      mostrarMensagem("Ponto removido do diretório.", "sucesso");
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
  pontoMaisProximoId = null;
  divResultadoProximo.classList.add("oculto");
  carregarPontos();
});
inputTipo.addEventListener("keyup", (e) => {
  if (e.key === "Enter") carregarPontos();
});
btnMaisProximo.addEventListener("click", encontrarPontoMaisProximo);
btnGerarPdf.addEventListener("click", gerarPdfPontos);

inicializarMapa();
carregarRegioes();
carregarPontos();