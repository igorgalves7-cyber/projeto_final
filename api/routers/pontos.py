from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload
from database import get_db
from models import PontoCreate, PontoDescarte, PontoOut, PontoUpdate, Regiao, RegiaoOut

router = APIRouter()

def _buscar_ponto_com_regiao(db: Session, ponto_id: int) -> Optional[PontoDescarte]:
    return (
        db.query(PontoDescarte)
        .options(joinedload(PontoDescarte.regiao))
        .filter(PontoDescarte.id == ponto_id)
        .first()
    )

@router.get("/regioes", response_model=List[RegiaoOut], tags=["Regiões"])
def listar_regioes(db: Session = Depends(get_db)):
    return db.query(Regiao).order_by(Regiao.nome).all()

@router.get("/pontos", response_model=List[PontoOut], tags=["Pontos de Descarte"])
def listar_pontos(
    regiao_id: Optional[int] = Query(None, description="Filtrar pelo ID da região administrativa"),
    tipo: Optional[str] = Query(None, description="Buscar pelo tipo de material"),
    db: Session = Depends(get_db),
):
    query = db.query(PontoDescarte).options(joinedload(PontoDescarte.regiao))

    if regiao_id is not None:
        query = query.filter(PontoDescarte.regiao_id == regiao_id)

    if tipo and tipo.strip():
        termo = f"%{tipo.strip()}%"
        query = query.filter(PontoDescarte.tipos_aceitos.ilike(termo))

    return query.order_by(PontoDescarte.id.desc()).all()

@router.get("/pontos/{ponto_id}", response_model=PontoOut, tags=["Pontos de Descarte"])
def buscar_ponto_por_id(ponto_id: int, db: Session = Depends(get_db)):
    ponto = _buscar_ponto_com_regiao(db, ponto_id)
    if not ponto:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Ponto de descarte com id {ponto_id} não encontrado",
        )
    return ponto

@router.post("/pontos", response_model=PontoOut, status_code=status.HTTP_201_CREATED, tags=["Pontos de Descarte"])
def criar_ponto(dados: PontoCreate, db: Session = Depends(get_db)):
    regiao = db.query(Regiao).filter(Regiao.id == dados.regiao_id).first()
    if not regiao:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Região administrativa com id {dados.regiao_id} não existe",
        )

    novo_ponto = PontoDescarte(**dados.model_dump())
    db.add(novo_ponto)
    db.commit()
    db.refresh(novo_ponto)
    return _buscar_ponto_com_regiao(db, novo_ponto.id)

@router.put("/pontos/{ponto_id}", response_model=PontoOut, tags=["Pontos de Descarte"])
def atualizar_ponto(ponto_id: int, dados: PontoUpdate, db: Session = Depends(get_db)):
    ponto = db.query(PontoDescarte).filter(PontoDescarte.id == ponto_id).first()
    if not ponto:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Ponto de descarte com id {ponto_id} não encontrado",
        )

    regiao = db.query(Regiao).filter(Regiao.id == dados.regiao_id).first()
    if not regiao:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Região administrativa com id {dados.regiao_id} não existe",
        )

    for campo, valor in dados.model_dump().items():
        setattr(ponto, campo, valor)

    db.commit()
    return _buscar_ponto_com_regiao(db, ponto_id)

@router.delete("/pontos/{ponto_id}", status_code=status.HTTP_200_OK, tags=["Pontos de Descarte"])
def excluir_ponto(ponto_id: int, db: Session = Depends(get_db)):
    ponto = db.query(PontoDescarte).filter(PontoDescarte.id == ponto_id).first()
    if not ponto:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Ponto de descarte com id {ponto_id} não encontrado",
        )

    nome_removido = ponto.nome
    db.delete(ponto)
    db.commit()
    return {"mensagem": f"Ponto '{nome_removido}' excluído com sucesso!"}