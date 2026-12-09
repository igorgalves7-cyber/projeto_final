from database import Base, SessionLocal, engine
from models import PontoDescarte, Regiao, RegistroDescarte


def popular_dados():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        if db.query(Regiao).count() > 0:
            return

        nomes_regioes = [
            "Plano Piloto",
            "Águas Claras",
            "Ceilândia",
            "Gama",
            "Guará",
            "Taguatinga",
            "Planaltina",
        ]

        regioes_obj = {}
        for nome in nomes_regioes:
            r = Regiao(nome=nome)
            db.add(r)
            db.flush()
            regioes_obj[nome] = r.id

        pontos_reais = [
            {
                "nome": "Shopping Conjunto Nacional (PEV Reciclotech)",
                "endereco": "SDN Lote Único, S/N - Asa Norte, Brasília - DF",
                "regiao_id": regioes_obj["Plano Piloto"],
                "tipos_aceitos": "pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos",
                "horario": "Seg a Sáb, 10h às 22h; Dom, 14h às 20h",
                "contato": "(61) 2106-9700",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.7916,
                "longitude": -47.8828,
            },
            {
                "nome": "Leroy Merlin - SOF Norte",
                "endereco": "SOFN Quadra 1, Conjunto B, S/N, Zona Industrial - Asa Norte",
                "regiao_id": regioes_obj["Plano Piloto"],
                "tipos_aceitos": "pilhas, baterias, lâmpadas, eletroeletrônicos de pequeno porte",
                "horario": "Seg a Sáb, 8h às 22h; Dom, 9h às 20h",
                "contato": "4020-5376",
                "fonte": "Secti-DF / Programa Logística Reversa (secti.df.gov.br)",
                "latitude": -15.7369,
                "longitude": -47.9078,
            },
            {
                "nome": "Banco do Brasil - Sede III (Asa Sul)",
                "endereco": "SBS Quadra 1, Bloco G, Lote 32, Ed. Sede III - Asa Sul",
                "regiao_id": regioes_obj["Plano Piloto"],
                "tipos_aceitos": "pilhas, baterias, celulares, carregadores, placas eletrônicas",
                "horario": "Seg a Sex, 9h às 18h",
                "contato": "(61) 3493-9000",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.7975,
                "longitude": -47.8856,
            },
            {
                "nome": "Centro Cultural Banco do Brasil (CCBB Brasília)",
                "endereco": "SCES Trecho 2, Lote 22 - Asa Sul",
                "regiao_id": regioes_obj["Plano Piloto"],
                "tipos_aceitos": "pilhas, baterias, celulares, fones, pequenos eletrônicos",
                "horario": "Ter a Dom, 9h às 21h",
                "contato": "(61) 3108-7600",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.8169,
                "longitude": -47.8403,
            },
            {
                "nome": "Águas Claras Shopping",
                "endereco": "Av. das Araucárias, 1835/2005 - Águas Claras",
                "regiao_id": regioes_obj["Águas Claras"],
                "tipos_aceitos": "pilhas, baterias, celulares, cabos, periféricos",
                "horario": "Seg a Sáb, 10h às 22h; Dom, 12h às 20h",
                "contato": "(61) 3436-1600",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.8396,
                "longitude": -48.0268,
            },
            {
                "nome": "Estação de Metrô Águas Claras",
                "endereco": "Av. das Araucárias, 1835/2005 (Hall da Estação) - Águas Claras",
                "regiao_id": regioes_obj["Águas Claras"],
                "tipos_aceitos": "pilhas, baterias, celulares, carregadores",
                "horario": "Seg a Sáb, 5h30 às 23h30; Dom, 7h às 19h",
                "contato": "(61) 3353-7373",
                "fonte": "Secti-DF / Metrô-DF (secti.df.gov.br)",
                "latitude": -15.8399,
                "longitude": -48.0282,
            },
            {
                "nome": "Centro Universitário Unieuro - Águas Claras",
                "endereco": "Av. das Castanheiras, S/N, Lote 3700 - Águas Claras",
                "regiao_id": regioes_obj["Águas Claras"],
                "tipos_aceitos": "computadores, placas eletrônicas, teclados, mouses, cabos, pilhas",
                "horario": "Seg a Sáb, 8h às 22h",
                "contato": "(61) 3445-5888",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.8342,
                "longitude": -48.0155,
            },
            {
                "nome": "SESC Ceilândia Norte",
                "endereco": "QNN 27, Área Especial, Lote B - Ceilândia Norte",
                "regiao_id": regioes_obj["Ceilândia"],
                "tipos_aceitos": "pilhas, baterias, celulares, computadores, eletrodomésticos portáteis",
                "horario": "Seg a Sex, 8h às 20h; Sáb, 8h às 17h",
                "contato": "(61) 3379-9500",
                "fonte": "Secti-DF / SESC-DF (secti.df.gov.br)",
                "latitude": -15.8091,
                "longitude": -48.1173,
            },
            {
                "nome": "UnB - Campus Ceilândia (FCE)",
                "endereco": "Centro Metropolitano, Conjunto A, Lote 01 - Ceilândia Sul",
                "regiao_id": regioes_obj["Ceilândia"],
                "tipos_aceitos": "computadores, placas eletrônicas, cabos, pilhas, baterias",
                "horario": "Seg a Sex, 8h às 21h",
                "contato": "(61) 3107-8400",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.8447,
                "longitude": -48.1008,
            },
            {
                "nome": "Instituto Programando o Futuro (Estação Metarreciclagem)",
                "endereco": "QI 06, Lotes 20/80, Setor de Indústria - Gama Leste",
                "regiao_id": regioes_obj["Gama"],
                "tipos_aceitos": "computadores, notebooks, monitores, placas eletrônicas, impressoras, cabos",
                "horario": "Seg a Sex, 8h às 17h",
                "contato": "(61) 3556-3842",
                "fonte": "Secti-DF / Programando o Futuro (secti.df.gov.br)",
                "latitude": -16.0124,
                "longitude": -48.0462,
            },
            {
                "nome": "UnB - Campus Gama (FGA)",
                "endereco": "St. Leste Projeção A - Gama Leste",
                "regiao_id": regioes_obj["Gama"],
                "tipos_aceitos": "placas eletrônicas, componentes, computadores, pilhas, baterias",
                "horario": "Seg a Sex, 8h às 21h",
                "contato": "(61) 3107-8901",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.9896,
                "longitude": -48.0444,
            },
            {
                "nome": "SESC Guará",
                "endereco": "QE 04, Área Especial A, S/N - Guará I",
                "regiao_id": regioes_obj["Guará"],
                "tipos_aceitos": "pilhas, baterias, celulares, carregadores, pequenos eletrônicos",
                "horario": "Seg a Sex, 8h às 20h",
                "contato": "(61) 3383-9100",
                "fonte": "Secti-DF / SESC-DF (secti.df.gov.br)",
                "latitude": -15.8224,
                "longitude": -47.9821,
            },
            {
                "nome": "Leroy Merlin - Guará (SIA)",
                "endereco": "SMAS Trecho 1, Zona Industrial - Guará",
                "regiao_id": regioes_obj["Guará"],
                "tipos_aceitos": "pilhas, baterias, lâmpadas, pequenos eletroeletrônicos",
                "horario": "Seg a Sáb, 8h às 22h; Dom, 9h às 20h",
                "contato": "4020-5376",
                "fonte": "Secti-DF / Programa Logística Reversa (secti.df.gov.br)",
                "latitude": -15.8142,
                "longitude": -47.9531,
            },
            {
                "nome": "SENAI Taguatinga",
                "endereco": "Área Especial 2, Setor C Norte - Taguatinga Norte",
                "regiao_id": regioes_obj["Taguatinga"],
                "tipos_aceitos": "computadores, placas eletrônicas, cabos, periféricos, pilhas, baterias",
                "horario": "Seg a Sex, 8h às 21h",
                "contato": "(61) 3353-8700",
                "fonte": "Sema-DF / G1 DF (sema.df.gov.br)",
                "latitude": -15.8295,
                "longitude": -48.0574,
            },
            {
                "nome": "SESC Taguatinga Norte",
                "endereco": "CNB 12, Área Especial 2/3 - Taguatinga Norte",
                "regiao_id": regioes_obj["Taguatinga"],
                "tipos_aceitos": "pilhas, baterias, celulares, fones, carregadores",
                "horario": "Seg a Sex, 8h às 20h",
                "contato": "(61) 3451-9100",
                "fonte": "Sema-DF / G1 DF (sema.df.gov.br)",
                "latitude": -15.8239,
                "longitude": -48.0561,
            },
            {
                "nome": "UnB - Campus Planaltina (FUP)",
                "endereco": "Área Universitária 01 - Vila Nossa Senhora de Fátima, Planaltina",
                "regiao_id": regioes_obj["Planaltina"],
                "tipos_aceitos": "computadores, placas eletrônicas, pilhas, baterias, cabos",
                "horario": "Seg a Sex, 8h às 21h",
                "contato": "(61) 3107-8000",
                "fonte": "Secti-DF / Reciclotech (secti.df.gov.br)",
                "latitude": -15.6008,
                "longitude": -47.6584,
            },
        ]

        for item in pontos_reais:
            db.add(PontoDescarte(**item))

        # Dados iniciais da Calculadora de Descarte (também persistem no Render)
        descartes_iniciais = [
            RegistroDescarte(tipo="Computadores e Notebooks", quilos=42.5),
            RegistroDescarte(tipo="Celulares e Tablets", quilos=14.2),
            RegistroDescarte(tipo="Pilhas e Baterias", quilos=28.0),
            RegistroDescarte(tipo="Cabos e Periféricos", quilos=19.8),
            RegistroDescarte(tipo="Monitores e TVs", quilos=35.0),
        ]
        db.add_all(descartes_iniciais)

        db.commit()
        print("Banco populado com 16 pontos geolocalizados e registros iniciais!")
    except Exception as e:
        db.rollback()
        print(f"Erro ao popular banco: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    popular_dados()