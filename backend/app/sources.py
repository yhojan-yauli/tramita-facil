"""Catálogo curado de fuentes oficiales de Tramita Fácil.

Alcance del asistente:

* Entidades de Arequipa: Municipalidad Provincial de Arequipa (MPA),
  Gobierno Regional de Arequipa y su Gerencia Regional de Transportes.
* Entidades nacionales cuyos trámites se pueden iniciar o consultar en línea
  sin acudir a una oficina regional: RENIEC, SUNAT, MTC, ONP, MIDIS y
  OSINERGMIN.

Quedan fuera las municipalidades de otras regiones, los directorios de sedes
presenciales y las entidades que solo atienden de forma presencial. El asistente
solo responde con texto extraído de estas páginas.
"""

from __future__ import annotations

SOURCES: list[dict] = [
    # ------------------------------------------------------------------
    # Arequipa: Municipalidad Provincial de Arequipa
    # ------------------------------------------------------------------
    {
        "id": "mpa_tramites",
        "titulo": "Trámites y servicios de la Municipalidad Provincial de Arequipa",
        "entidad": "Municipalidad Provincial de Arequipa",
        "categoria": "municipio",
        "url": "https://www.gob.pe/institucion/muniarequipa/tramites-y-servicios",
        "temas": [
            "municipalidad provincial de arequipa", "mpa", "tramites", "servicios",
            "licencia de funcionamiento", "predial", "arbitrios", "demuna",
            "carnet de sanidad", "cementerio", "biblioteca", "canes",
        ],
    },
    {
        "id": "mpa_tupa",
        "titulo": "TUPA de la Municipalidad Provincial de Arequipa",
        "entidad": "Municipalidad Provincial de Arequipa",
        "categoria": "municipio",
        # La página visible carga el TUPA dentro de un iframe; se descarga el
        # documento interno y se cita la página oficial de transparencia.
        "url": "https://www.muniarequipa.gob.pe/transparencia/tupa/",
        "fetch_url": "https://www.muniarequipa.gob.pe/oficina-virtual/TupaDocumentos/index.html",
        "user_agent": "browser",
        "temas": [
            "tupa", "texto unico de procedimientos administrativos", "procedimientos",
            "requisitos", "tasas", "derecho de tramitacion", "arequipa", "mpa",
        ],
    },
    {
        "id": "mpa_licencias_edificaciones",
        "titulo": "Licencias de edificaciones y habilitaciones urbanas de la MPA",
        "entidad": "Municipalidad Provincial de Arequipa",
        "categoria": "municipio",
        "url": "https://www.muniarequipa.gob.pe/licencias-de-edificaciones/",
        "user_agent": "browser",
        "selector": ".td-main-content-wrap",
        "temas": [
            "licencia de edificacion", "habilitacion urbana", "construir", "obra",
            "fue", "fuhu", "conformidad de obra", "declaratoria de edificacion",
            "independizacion", "arequipa",
        ],
    },
    {
        "id": "mpa_tributos",
        "titulo": "Tributos municipales de la Municipalidad Provincial de Arequipa",
        "entidad": "Municipalidad Provincial de Arequipa",
        "categoria": "municipio",
        "url": "https://www.muniarequipa.gob.pe/tributos-municipales/",
        "user_agent": "browser",
        "selector": ".td-main-content-wrap",
        "temas": [
            "impuesto predial", "predio urbano", "predio rustico", "arbitrios municipales",
            "impuesto vehicular", "impuesto alcabala", "fraccionamiento de deuda",
            "declaracion jurada", "hoja resumen", "tributos", "pago de impuestos",
            "arequipa", "mpa",
        ],
    },
    # ------------------------------------------------------------------
    # Arequipa: Gobierno Regional y Gerencia Regional de Transportes
    # ------------------------------------------------------------------
    {
        "id": "gra_tramites",
        "titulo": "Trámites y servicios del Gobierno Regional de Arequipa",
        "entidad": "Gobierno Regional de Arequipa",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/regionarequipa/tramites-y-servicios",
        "temas": [
            "gobierno regional de arequipa", "region arequipa", "tramites",
            "servicios", "mesa de partes", "transparencia", "solicitud",
        ],
    },
    {
        "id": "grtc_tramites",
        "titulo": "Trámites y servicios de la Gerencia Regional de Transportes de Arequipa",
        "entidad": "GRTC Arequipa",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/regionarequipa-grtc/tramites-y-servicios",
        "temas": [
            "grtc", "gerencia regional de transportes", "arequipa", "licencia",
            "conducir", "brevete", "transporte", "vehiculos",
        ],
    },
    {
        "id": "grtc_licencia_recategorizar",
        "titulo": "Recategorizar licencia de conducir (brevete) en Arequipa",
        "entidad": "GRTC Arequipa",
        "categoria": "tramites",
        "url": "https://www.gob.pe/50892-recategorizar-licencia-de-conducir-brevete-en-la-region-arequipa",
        "temas": [
            "recategorizar", "licencia", "conducir", "brevete", "arequipa",
            "categoria", "aiia", "aiib", "aiiia", "requisitos",
        ],
    },
    {
        "id": "grtc_licencia_renovar",
        "titulo": "Revalidar o renovar licencia de conducir en Arequipa",
        "entidad": "GRTC Arequipa",
        "categoria": "tramites",
        "url": "https://www.gob.pe/50884-revalidar-o-renovar-licencia-de-conducir-en-la-region-arequipa",
        "temas": [
            "revalidar", "renovar", "licencia", "conducir", "brevete", "arequipa",
            "examen medico", "requisitos", "vigencia",
        ],
    },
    # ------------------------------------------------------------------
    # Entidades nacionales con atención en línea
    # ------------------------------------------------------------------
    {
        "id": "dni",
        "titulo": "Solicitar DNI por primera vez",
        "entidad": "RENIEC",
        "categoria": "tramites",
        "url": "https://www.gob.pe/219-solicitar-dni-por-primera-vez",
        "temas": ["dni", "documento nacional de identidad", "reniec", "primera vez", "menor", "18 años"],
    },
    {
        "id": "reniec_servicios",
        "titulo": "Trámites y servicios de RENIEC",
        "entidad": "RENIEC",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/reniec/tramites-y-servicios",
        "temas": ["reniec", "dni", "duplicado", "certificado", "registro civil", "servicios en linea"],
    },
    {
        "id": "ruc",
        "titulo": "Inscripción en el RUC",
        "entidad": "SUNAT",
        "categoria": "tramites",
        "url": "https://www.gob.pe/284-inscripcion-en-el-ruc",
        "temas": ["ruc", "sunat", "inscripcion", "negocio", "persona natural", "contribuyente"],
    },
    {
        "id": "sunat_servicios",
        "titulo": "Trámites y servicios de SUNAT",
        "entidad": "SUNAT",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/sunat/tramites-y-servicios",
        "temas": ["sunat", "ruc", "impuestos", "declaracion", "servicios en linea"],
    },
    {
        "id": "licencia",
        "titulo": "Obtén tu licencia de conducir",
        "entidad": "MTC",
        "categoria": "tramites",
        "url": "https://www.gob.pe/36527-obten-tu-licencia-de-conducir",
        "temas": ["licencia", "conducir", "mtc", "examen", "chofer", "clase b"],
    },
    {
        "id": "pension",
        "titulo": "Solicitar pensión de jubilación según D.L. N° 19990",
        "entidad": "ONP",
        "categoria": "tramites",
        "url": "https://www.gob.pe/9239-solicitar-pension-de-jubilacion-segun-d-l-n-19990",
        "temas": ["pension", "jubilacion", "onp", "aportes", "19990", "retiro"],
    },
    {
        "id": "onp_servicios",
        "titulo": "Trámites y servicios de ONP",
        "entidad": "ONP",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/onp/tramites-y-servicios",
        "temas": ["onp", "pension", "jubilacion", "aportes", "servicios en linea"],
    },
    {
        "id": "bono600",
        "titulo": "Consultar si tu hogar recibirá el Bono 600",
        "entidad": "MIDIS",
        "categoria": "tramites",
        "url": "https://www.gob.pe/12554-consulta-si-tu-hogar-recibira-el-bono-600",
        "temas": ["bono", "bono 600", "midis", "hogar", "focalizacion", "sisfoh", "juntos"],
        "observacion": "Esta orientación corresponde a una campaña con fechas históricas. Verifica vigencia antes de realizar gestiones.",
    },
    {
        "id": "midis_servicios",
        "titulo": "Trámites y servicios del MIDIS",
        "entidad": "MIDIS",
        "categoria": "tramites",
        "url": "https://www.gob.pe/institucion/midis/tramites-y-servicios",
        "temas": ["midis", "bono", "programas sociales", "servicios en linea"],
    },
    {
        "id": "osinergmin_reclamos",
        "titulo": "Cómo presentar un reclamo de luz o gas natural",
        "entidad": "OSINERGMIN",
        "categoria": "luz",
        "url": "https://www.osinergmin.gob.pe/Paginas/Folletos/folletos/como-presentar-reclamo.html",
        "temas": ["luz", "electricidad", "reclamo", "osinergmin", "suministro", "factura"],
    },
    {
        "id": "osinergmin_servicios",
        "titulo": "Trámites y servicios de OSINERGMIN",
        "entidad": "OSINERGMIN",
        "categoria": "luz",
        "url": "https://www.gob.pe/institucion/osinergmin/tramites-y-servicios",
        "temas": ["osinergmin", "luz", "energía", "electricidad", "servicios en linea"],
    },
]
