from typing import Optional
from pydantic import BaseModel, Field
from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from database import Base

class Regiao(Base):
    __tablename__ = "regioes"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(100), unique=True, nullable=False)

    pontos = relationship("PontoDescarte", back_populates="regiao")


class PontoDescarte(Base):
    __tablename__ = "pontos_descarte"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(150), nullable=False)
    endereco = Column(String(250), nullable=False)
    regiao_id = Column(Integer, ForeignKey("regioes.id"), nullable=False)
    tipos_aceitos = Column(String(250), nullable=False)
    horario = Column(String(120), nullable=False)
    contato = Column(String(100), nullable=True)
    fonte = Column(String(200), nullable=False)

    regiao = relationship("Regiao", back_populates="pontos")


class RegiaoOut(BaseModel):
    id: int
    nome: str

    class Config:
        from_attributes = True


class PontoBase(BaseModel):
    nome: str = Field(..., min_length=3, max_length=150, description="Nome do ponto de coleta")
    endereco: str = Field(..., min_length=5, max_length=250, description="Endereço completo no DF")
    regiao_id: int = Field(..., gt=0, description="ID da Região Administrativa")
    tipos_aceitos: str = Field(..., min_length=3, max_length=250, description="Materiais aceitos separados por vírgula")
    horario: str = Field(..., min_length=3, max_length=120, description="Horário de funcionamento")
    contato: Optional[str] = Field(default="Não informado", max_length=100)
    fonte: str = Field(..., min_length=3, max_length=200, description="Fonte oficial da informação")


class PontoCreate(PontoBase):
    pass


class PontoUpdate(PontoBase):
    pass


class PontoOut(PontoBase):
    id: int
    regiao: Optional[RegiaoOut] = None

    class Config:
        from_attributes = True