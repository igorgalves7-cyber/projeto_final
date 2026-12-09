from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String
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
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    regiao = relationship("Regiao", back_populates="pontos")


class RegistroDescarte(Base):
    __tablename__ = "descartes"

    id = Column(Integer, primary_key=True, index=True)
    tipo = Column(String(80), nullable=False)
    quilos = Column(Float, nullable=False)
    criado_em = Column(DateTime, default=datetime.utcnow)


class RegiaoOut(BaseModel):
    id: int
    nome: str

    class Config:
        from_attributes = True


class PontoBase(BaseModel):
    nome: str = Field(..., min_length=3, max_length=150)
    endereco: str = Field(..., min_length=5, max_length=250)
    regiao_id: int = Field(..., gt=0)
    tipos_aceitos: str = Field(..., min_length=3, max_length=250)
    horario: str = Field(..., min_length=3, max_length=120)
    contato: Optional[str] = Field(default="Não informado", max_length=100)
    fonte: str = Field(..., min_length=3, max_length=200)
    latitude: Optional[float] = Field(default=None)
    longitude: Optional[float] = Field(default=None)


class PontoCreate(PontoBase):
    pass


class PontoUpdate(PontoBase):
    pass


class PontoOut(PontoBase):
    id: int
    regiao: Optional[RegiaoOut] = None

    class Config:
        from_attributes = True


class DescarteCreate(BaseModel):
    tipo: str = Field(..., min_length=2, max_length=80)
    quilos: float = Field(..., gt=0, le=10000)


class DescarteOut(BaseModel):
    id: int
    tipo: str
    quilos: float
    criado_em: datetime

    class Config:
        from_attributes = True


class ResumoDescarteItem(BaseModel):
    tipo: str
    total_quilos: float


class ResumoDescarteOut(BaseModel):
    total_geral_quilos: float
    co2_evitado_kg: float
    por_tipo: list[ResumoDescarteItem]