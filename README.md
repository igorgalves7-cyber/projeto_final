# 🌱 EcoTech DF — Descarte Consciente de Eletrônicos

Plataforma web desenvolvida para facilitar a localização, consulta e gestão de Pontos de Entrega Voluntária (PEVs) e centros de reciclagem de resíduos eletroeletrônicos (e-lixo) no Distrito Federal.

---

## 📋 Sobre o Projeto

O **EcoTech DF** conecta cidadãos do Distrito Federal a pontos oficiais de coleta de pilhas, baterias, celulares, computadores, cabos e eletroeletrônicos, organizados por Região Administrativa (RA) e baseados em dados públicos da **Secti-DF**, **Sema-DF**, **Reciclotech** e instituições parceiras.

### Funcionalidades Principais
- **Consulta e Filtragem em Tempo Real:** Busca de pontos de descarte por Região Administrativa e por tipo de material aceito.
- **Indicadores Dinâmicos (KPIs):** Contagem automática de pontos ativos, regiões atendidas e categorias de materiais.
- **Gestão Completa (CRUD):** Cadastro, visualização detalhada, edição e exclusão de pontos de coleta diretamente pela interface web.
- **Carga Inicial Automática:** O banco de dados SQLite é criado e populado automaticamente na primeira execução com **16 pontos reais** distribuídos em **7 Regiões Administrativas** do DF (Plano Piloto, Águas Claras, Ceilândia, Gama, Guará, Taguatinga e Planaltina).

---

## 🛠️ Tecnologias Utilizadas

### Back-end (`api/`)
- **Python 3**
- **FastAPI** — Framework web moderno e de alta performance para construção da API RESTful.
- **SQLAlchemy** — ORM para modelagem relacional e persistência de dados.
- **Pydantic** — Validação de schemas e serialização de dados.
- **SQLite** — Banco de dados relacional leve e embutido (`projeto_final.db`).
- **Uvicorn** — Servidor ASGI para execução da aplicação.

### Front-end (`frontend/`)
- **HTML5 & CSS3** — Interface responsiva com design *Clean Tech*, tipografia moderna (`Plus Jakarta Sans` / `Inter`) e componentes em *glassmorphism*.
- **JavaScript (ES6+ / Fetch API)** — Integração assíncrona com os endpoints da API REST.

---

## 📂 Estrutura de Pastas

```text
projeto_final/
├── api/
│   ├── routers/
│   │   └── pontos.py         # Rotas da API (/regioes e CRUD de /pontos)
│   ├── database.py           # Configuração da conexão SQLite e sessão SQLAlchemy
│   ├── main.py               # Ponto de entrada FastAPI, CORS e carga inicial
│   ├── models.py             # Modelos ORM (Regiao, PontoDescarte) e Schemas Pydantic
│   ├── popular_banco.py      # Script de seed com 16 pontos reais do DF
│   └── requirements.txt      # Dependências Python do back-end
├── frontend/
│   ├── css/                  # Folhas de estilo da interface
│   ├── js/                   # Lógica de consumo da API e manipulação do DOM
│   ├── index.html            # Página principal com listagem, filtros e KPIs
│   ├── cadastrar_ponto.html  # Formulário de cadastro e edição de pontos
│   └── sobre.html            # Informações institucionais e sobre e-lixo
├── .gitignore
└── README.md