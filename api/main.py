from fastapi import FastAPI, HTTPException
from database import engine, Base
from fastapi.middleware.cors import CORSMiddleware
from routers import pontos

from . import popular_banco

Base.metadata.create_all(bind=engine)

app = FastAPI(title="projeto_final")

app.middleware(
    CORSMiddleware,
    allow_origin=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(popular_banco.router)
app.include_router(pontos.router)

@app.get("/")
def razi():
    return {
        "mesangem": "projeto_final", "docs": "/docs" ,
    }