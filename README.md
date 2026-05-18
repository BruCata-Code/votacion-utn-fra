# Sistema de Votación — UTN FRA Jornada 2026

Sistema de nube de palabras en tiempo real para la Jornada de Puertas Abiertas.

## Estructura

```
votacion-utn/
├── server.js          # Servidor Node.js
├── package.json
└── public/
    ├── tv.html        # Pantalla para la TV
    ├── form.html      # Formulario para celulares
    └── admin.html     # Panel de administración
```

## Deploy en Railway (recomendado)

1. Subí esta carpeta a un repositorio GitHub
2. Entrá a https://railway.app y creá una cuenta gratuita
3. Hacé click en "New Project" → "Deploy from GitHub repo"
4. Seleccioná el repositorio
5. Railway detecta Node.js automáticamente y despliega
6. Te va a dar una URL pública tipo: `https://votacion-utn.railway.app`

## URLs del sistema

| Pantalla | URL |
|----------|-----|
| Formulario (QR) | `https://tu-app.railway.app/form` |
| Pantalla TV | `https://tu-app.railway.app/tv` |
| Panel admin | `https://tu-app.railway.app/admin` |

## Uso el día de la jornada

1. Abrí `/tv` en la computadora conectada a la televisión (pantalla completa con F11)
2. Imprimí el QR que apunta a `/form` y pegalo en los lugares estratégicos
3. Usá `/admin` para ver las respuestas en tiempo real y resetear entre turnos

## Correr localmente (opcional)

```bash
npm install
node server.js
```

Abre http://localhost:3000

## Editar las preguntas

Las preguntas están en `public/form.html` y `public/tv.html`.
Buscá el texto entre comillas y reemplazalo.

## Editar los chips de sugerencias

En `public/form.html`, buscá la sección `<div class="chips">` y editá los textos de cada `<span class="chip">`.
