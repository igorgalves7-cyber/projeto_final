from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from popular_banco import popular_dados
from routers import pontos

Base.metadata.create_all(bind=engine)
popular_dados()

app = FastAPI(title="EcoTech DF - Descarte Consciente de Eletrônicos")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(pontos.router)

@app.get("/")
def raiz():
    return {
        "mensagem": "API EcoTech DF online",
        "docs": "/docs",
    }