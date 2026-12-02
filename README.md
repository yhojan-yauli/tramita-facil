# Tramita Fácil · Bot de WhatsApp para trámites de Arequipa

Asistente **solo de WhatsApp**, sin APK y sin publicación en tiendas. Funciona con
**WAHA + n8n + el backend FastAPI** que ya descarga y cita páginas oficiales.
Todo es gratis: no se usa OpenAI.

## Cómo funciona

```text
Páginas oficiales de Arequipa (MPA, GRA) y entidades nacionales en línea
        ↓ scraping periódico
     data/corpus.json
        ↓
Backend FastAPI  · idiomas, ubigeo, búsqueda y oficinas
        ↓
n8n              · filtra, llama al backend y entrega la respuesta
        ↓
WAHA             · conecta el número de WhatsApp
        ↓
Usuario
```

El bot **no inventa** requisitos, costos, plazos ni oficinas. Extrae el texto de
las fuentes verificadas y siempre muestra URL y fecha de consulta. Si no hay
información suficiente, indica la entidad competente y su canal oficial.

Para preguntas en lenguaje natural que el corpus local no cubre (por ejemplo,
“hola quiero sacar mi licencia, qué necesito llevar”), el bot consulta en vivo el
buscador oficial de gob.pe (`app/vivo.py`), pero **solo acepta páginas de
entidades de Arequipa o de las entidades nacionales en línea**. Descarga las
páginas de trámite encontradas y responde con su texto; los resultados se guardan
6 horas en memoria.

## Fuentes

Se ingestan **19 páginas oficiales**:

- **Arequipa:** Municipalidad Provincial de Arequipa (trámites, TUPA, tributos
  municipales y licencias de edificación), Gobierno Regional de Arequipa y
  Gerencia Regional de Transportes (licencias de conducir).
- **Nacionales con atención en línea:** RENIEC (DNI), SUNAT (RUC), MTC
  (licencia de conducir), ONP (pensión), MIDIS (Bono 600) y OSINERGMIN
  (reclamos de luz).

Quedan fuera las municipalidades de otras regiones, los directorios de sedes
presenciales y las entidades que solo atienden presencialmente.

## Idiomas

Español, runa simi (quechua), aymara e inglés. Los menús, avisos y etiquetas están
en el idioma elegido. Los requisitos legales se muestran **en español**, tal como
los publicó la entidad, para no alterar su sentido con una traducción automática.

## Instalación

### 1. Preparar `.env`

Copia `.env.example` a `.env` y completa estos tres valores con cadenas largas y
aleatorias:

```text
WAHA_API_KEY=cambiar-clave-larga-aleatoria
WAHA_DASHBOARD_PASS=cambiar-clave-dashboard
WAHA_WEBHOOK_TOKEN=cambiar-token-largo-aleatorio
```

El mismo `WAHA_WEBHOOK_TOKEN` se usa en WAHA → n8n y en n8n → backend.

### 2. Descargar las fuentes oficiales

```powershell
cd backend
python ingest.py
python -m pytest -q
python evaluate.py
```

También se puede hacer dentro de Docker:

```powershell
docker compose exec backend python ingest.py
```

### 3. Levantar los servicios

Desde la raíz del proyecto:

```powershell
docker compose up --build -d
```

Servicios:

| Servicio | URL local | Función |
|---|---|---|
| Backend | http://localhost:8000 | Cerebro y fuentes |
| QR en vivo | http://localhost:8000/qr | Vinculación de WhatsApp |
| WAHA | http://localhost:3000/dashboard | Conexión con WhatsApp (motor `NOWEB`) |
| n8n | http://localhost:5678 | Orquestación |

### 4. Vincular el número

Abre **http://localhost:8000/qr**. Esa página:

- muestra el QR vigente y lo renueva automáticamente;
- reinicia la sesión si WAHA pasa a `FAILED` (`QR refs attempts ended`);
- muestra el estado en vivo y avisa cuando queda `WORKING`;
- permite vincular por **código de emparejamiento** si el QR falla.

En el celular: WhatsApp → tres puntos → **Dispositivos vinculados** →
**Vincular un dispositivo** y escanea el QR de esa pantalla. No escanees una
imagen guardada: el QR cambia y deja de servir.

Si el QR sigue dando "no se pudo vincular", escribe tu número con código de
país (ej. `51987654321`) en la misma página y pulsa **Pedir código**. Luego en
WhatsApp elige **Vincular con número de teléfono** y escribe el código mostrado.

La sesión debe quedar en `WORKING`:

```bash
curl -s http://localhost:8000/api/qr/estado
```

Usa un número de prueba. WAHA es un cliente no oficial y un número con hábitos
de automatización puede ser bloqueado.

### 5. Importar los workflows en n8n

En `http://localhost:5678`:

1. Crea el usuario owner si es la primera vez.
2. Workflows → Import from file.
3. Importa `n8n/workflows/01_whatsapp_principal.json`.
4. Importa `n8n/workflows/02_avisos_automaticos.json`.
5. Abre cada workflow y activa el interruptor **Active**.

El primer workflow ya responde `200` de inmediato y luego sigue procesando, para
que WAHA no reintente el evento. `docker-compose.yml` incluye
`N8N_BLOCK_ENV_ACCESS_IN_NODE=false` porque n8n 2.x bloquea `$env` dentro de los
nodos; sin esa variable el workflow no puede leer las claves.

### 6. Apuntar WAHA a n8n

Dentro de Docker, WAHA llama a n8n por el nombre del servicio:

```powershell
curl.exe -X PUT http://localhost:3000/api/sessions/default `
  -H "X-Api-Key: TU_WAHA_API_KEY" `
  -H "Content-Type: application/json" `
  -d '{"config":{"webhooks":[{"url":"http://n8n:5678/webhook/whatsapp","events":["message"],"customHeaders":[{"name":"x-hdt-token","value":"TU_WAHA_WEBHOOK_TOKEN"}]}]}}'
```

No configures también el webhook directo del backend: los mensajes se duplicarían.
El modo directo queda como respaldo opcional en `/api/whatsapp/webhook`.

## Comandos

| Comando | Acción |
|---|---|
| `/menu` | Categorías y ejemplos |
| `/idioma es \| qu \| ay \| en` | Cambia el idioma de la guía |
| `/ubigeo` | Selecciona departamento, provincia y distrito |
| `/fuentes` | Lista las fuentes oficiales descargadas |
| `/avisos` | Muestra tus avisos |
| `/seguir dni` | Suscribe a cambios de una fuente |
| `/dejar dni` | Cancela la suscripción |
| `/borrar` | Elimina tus datos del chat, derecho ARCO |
| `/reiniciar` | Borra el estado conversacional |

También puede escribirse una categoría con su número del menú o mencionar el
distrito en texto libre para mostrar la oficina cercana publicada en gob.pe.

## Avisos automáticos

El backend detecta cambios en las fuentes y guarda avisos en SQLite. El segundo
workflow de n8n los consulta cada 30 minutos, los envía por WhatsApp y los marca
como enviados. Solo n8n envía, para evitar duplicados.

## Privacidad

- No se guardan audios. Las notas de voz reciben una respuesta pidiendo escribir.
- Solo se guarda el idioma elegido y, si el usuario lo acepta, el distrito.
- `/borrar` elimina usuario, ubigeo, suscripciones, avisos e historial de mensajes.
- Los grupos se ignoran; el bot atiende solo chats individuales.
- Cada respuesta lleva URL y fecha de consulta, además de la advertencia de vigencia.

## Pruebas

```powershell
cd backend
python -m pytest -q
```

## Límites conocidos

- Sin OpenAI no hay transcripción de voz ni traducción neuronal de los requisitos.
- La guía está en cuatro idiomas; el texto oficial se muestra en español.
- Algunas páginas pueden caer durante la ingesta. `ingest.py` omite solo esas
  fuentes e imprime el motivo; las demás siguen disponibles.
- Ante una fuente sin texto verificable, el bot no responde con inventos.
