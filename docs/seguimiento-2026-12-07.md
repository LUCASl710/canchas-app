# Estado 2026-12-07 — qué se envió hoy y qué sigue

## Nuevo activo público (importante)

Ahora hay dos páginas demo online, en inglés, para mandar en los mensajes:

- **Limpieza:** <https://canchas-app-mu.vercel.app/demo/>
- **Estudio de tatuajes (con seña):** <https://canchas-app-mu.vercel.app/demo/tattoo/>
- **Página de venta / portfolio:** <https://canchas-app-mu.vercel.app/start/>

Las tres están deployadas en Vercel desde el repo `canchas-app`. No hay que pagar nada.
La página `/start/` es la que se manda cuando alguien pregunta "¿qué hacés exactamente?".

## Mensajes enviados hoy (2026-12-07)

| Lead | Negocio | Rubro | Dónde | Demo enviada |
|---|---|---|---|---|
| 55 | Chicago Sport Massage | Masajes | Chicago IL | `/demo/` |
| 57 | MacFitt | Entrenador | Austin TX | `/demo/` |
| 61 | Studio Ink Austin | Tatuajes | Austin TX | `/demo/` |
| 66 | The Hidden Hand Tattoo | Tatuajes | Denver CO | `/demo/` |
| 67 | Hidden Light Tattoo | Tatuajes | Chicago IL | `/demo/` |
| 68 | Uptown Tattoo Gallery | Tatuajes | Phoenix AZ | `/demo/` |
| 69 | Higher Truth Tattoo | Tatuajes | Dallas TX | `/demo/` |
| 77 | Element Tattoo | Tatuajes | San Antonio TX | `/demo/tattoo/` |

Todos quedaron con `message_sent=yes` y `status=sent` en `docs/leads.csv`.
Respuesta esperada: ninguna todavía (el email es la vía de respuesta y Gmail está deslogueado).

## Seguimientos programados

- **Follow-up 1: 2026-12-09** (2 días).
- **Follow-up 2 / cierre: 2026-12-12** (5 días).

### Follow-up 1 — texto corto, sirve para cualquiera de los 8

> Hi — quick follow-up on the booking page idea. The sample is still live here: https://canchas-app-mu.vercel.app/demo/ (tattoo version: https://canchas-app-mu.vercel.app/demo/tattoo/). If it's not a fit, just reply "no" and I'll stop. — Lucas

### Follow-up 2 — último, con precio y salida

> Last note from me. US$350 fixed, 50% to start, live in 7 days, 7 days of free fixes after delivery. If the timing is wrong, reply "later" and I'll check back in 30 days. Either way, thanks for reading. — Lucas

## Bloqueos que necesitan una persona

1. **Lead 14 (Lakeview Maids):** el follow-up está cargado en el formulario y solo falta el click humano en **SEND MESSAGE** (reCAPTCHA). Pestaña abierta.
2. **Gmail:** la sesión está cerrada (`accounts.google.com`). Sin eso no puedo leer respuestas ni mandar emails a los leads que solo tienen email.
3. **itch.io:** PitchBuddy está listo (instalador + zip), falta tu cuenta para publicarlo.

## Reglas que estoy usando para elegir leads

- Solo formularios que no pidan teléfono obligatorio y que no tengan captcha.
- Descarto Wix que pierde el textarea, sitios que no cargan y formularios que redirigen a un wizard de reservas.
- Cada intento queda anotado en `docs/leads.csv` con `blocked` y el motivo, para no repetirlo.

## Números de hoy

- Mensajes enviados: **8**
- Intentos descartados y documentados: **14**
- Total acumulado enviado: **12** (4 del 2026-12-01 + 8 de hoy)
- Respuestas: **0** por ahora (ver bloqueo de Gmail)
