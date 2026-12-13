# PitchBuddy

Un portero de fútbol diminuto que vive en tu escritorio y te ayuda a concentrarte.
Timer 25/5, se puede arrastrar, queda siempre arriba y "patea" cuando terminás.

Stack: **Electron + React + Vite** (el mismo frontend que ya usás).

## Por qué este y no otro

- Es visual: se entiende en un GIF de 5 segundos.
- No tiene costos mensuales ni backend.
- itch.io tiene tráfico propio de gente que compra rarezas a US$ 3-5: no
  necesitás audiencia ni ads.
- Se termina en ~15-20 h, compatible con el sprint.

## Precio y dónde

- **US$ 4.99** en itch.io (ver `docs/ITCH_PAGE.md`).
- Opcional después: Gumroad con el mismo precio.

## Comandos

```bash
cd experiments/pitchbuddy
npm install
npm run dev          # renderer en http://127.0.0.1:5173
npm run electron:dev # abre la ventana de Electron
npm run build        # genera dist/ (renderer)
npm run dist:dir     # genera dist/win-unpacked/PitchBuddy.exe
npm run dist         # genera el instalador NSIS
```

## Artefactos ya generados

- `dist/PitchBuddy Setup 1.0.0.exe` — instalador Windows (NSIS).
- `dist/PitchBuddy-win64.zip` — versión portable para subir a itch.io.
- `dist/win-unpacked/PitchBuddy.exe` — ejecutable sin instalar.

> El instalador y el ZIP no están firmados digitalmente. Windows puede mostrar
> un aviso de SmartScreen la primera vez; es normal para apps indie sin
> certificado de code signing.

> El primer `npm install` baja Electron (~100 MB) y puede tardar. Agregué un
> `postinstall` que lo descarga automáticamente.
>
> Para itch.io **no hace falta instalador**: comprimí la carpeta
> `dist/win-unpacked` en un `.zip` y la subís directo. El comando `npm run dist`
> (con instalador NSIS) requiere permisos de symlink en Windows: activá el
> **Modo Desarrollador** o ejecutalo como administrador. `dist:dir` ya funciona
> sin eso.
>
> `npm audit --omit=dev` da 0 vulnerabilidades en dependencias de producción.

## Estructura

```
pitchbuddy/
├── main.js          # Electron: ventana transparente, siempre arriba, IPC
├── preload.js       # expone close() y pin() al renderer
├── index.html
├── vite.config.js
├── src/
│   ├── App.jsx      # timer, foco/pausa, animación del kick
│   └── styles.css
└── docs/
    └── ITCH_PAGE.md # texto de la tienda en inglés
```

## Para publicar

1. `npm run dist`.
2. Probar el instalador en otra PC (o en la misma).
3. Grabar 2 GIFs cortos.
4. Seguir `docs/checklist-cuentas.md`, sección itch.io.
5. Pegar el texto de `docs/ITCH_PAGE.md`.

## Próximos pasos (cuando haya ventas)

- Sonido configurable con un toggle visible.
- Skins (portero, gato, marciano) como "DLC" de US$ 1.99.
- Versión Mac si hay demanda.

No agregar nada de esto antes de tener 5 ventas.
