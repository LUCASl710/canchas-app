# PitchBuddy en itch.io — lo que falta (3 clicks)

Estado al 2026-12-13.

## Ya está listo (no hace falta tocarlo)

- Página creada en itch.io: título, slug (`pitchbuddy` → https://lucas7i.itch.io/pitchbuddy),
  descripción corta, descripción larga, precio mínimo **US$ 4.99**, AI disclosure **No** y tags
  (`desktop-pet, virtual-pet, cute, cozy, relaxing, pixel-art, minimalist, wholesome`).
- Instalador compilado y en inglés: `experiments/pitchbuddy/dist/PitchBuddy Setup 1.0.0.exe` (~171 MB).
- Arte del proyecto en `experiments/pitchbuddy/marketing/`:
  - `cover-630x500.png` → portada.
  - `shot-1-desktop-1280x720.png` → screenshot 1 (widget sobre una página de reservas).
  - `shot-2-closeup-1280x720.png` → screenshot 2 (close-up con detalles).
  - `icon-512.png` → icono del .exe (ya incrustado en el instalador).

## Paso 1 — Conectar PayPal (bloqueante)

https://itch.io/user/settings/payment → **Connect PayPal**.

Sin esto itch.io no deja descargar el proyecto porque el precio mínimo es mayor a 0
(la propia página lo avisa: *"You don't have payment configured"*).

## Paso 2 — Subir el instalador

En la página del proyecto (https://itch.io/game/new, la que quedó abierta):

1. Bloque **Uploads** → **Upload files**.
2. Elegir `C:\Users\User\Desktop\canchas-app\experiments\pitchbuddy\dist\PitchBuddy Setup 1.0.0.exe`.
   (Son 171 MB: hay que elegirlo desde el explorador de Windows, no se puede automatizar.)
3. En el archivo subido, marcar plataforma **Windows** y dejarlo como descarga principal.
4. Subir también la portada y los 2 screenshots (< 5 MB cada uno).

## Paso 3 — Guardar

- **Save** para dejarlo en borrador (`Draft`) y revisar cómo queda la página.
- Cuando PayPal esté conectado y el archivo arriba: pasar a **Public**.

## Paso 4 — Seguimiento de ventas (atrasado)

Los follow-ups del 2026-12-09 y 2026-12-12 no se enviaron. Hoy corresponde el cierre:

- 26 leads de formulario: `docs/cola-followups.md`.
- 10 leads de email: `docs/cola-followups-email.md` (responder en el mismo hilo).
- Mensaje corto: 2 líneas, link al demo, "reply no and I won't write again".
