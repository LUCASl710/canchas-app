# Sprint dic-ene-feb — 500.000 ARS vendiendo afuera

## La decisión

Vendemos **afuera, 100% por escrito, en inglés, cobrando en USD**. Sin llamadas.
Canchas-app queda donde está y se usa como **prueba**: es el ejemplo que muestra
que sabés construir un sistema real (login, roles, pagos, anti-doble-reserva, CI,
deploy). No le agregamos features nuevas en este sprint salvo que un cliente lo pague.

## El número (no te dejes engañar por los $5)

500.000 ARS es **un cliente**, no diez mil copias de una app:

| Cotización de referencia | US$ 350 | US$ 500 |
|---|---|---|
| Dólar 1.300 | 455.000 ARS | 650.000 ARS |
| Dólar 1.600 | 560.000 ARS | 800.000 ARS |

Ajustá la cuenta a tu dólar real. Conclusión: **un proyecto de US$ 350 ya cubre la
meta**. Por eso el objetivo del sprint es **3 clientes de servicio**, y la micro-app
es experimento + carta de presentación, no la fuente principal.

## Los dos motores

### Motor A — Servicio remoto (80% del tiempo, ≈ 20-24 h/semana)

Oferta única, cerrada, sin llamadas:

> **"I'll build your online booking app in 7 days"**
> React + Node + MySQL, panel admin, pagos, responsive. Precio fijo. Se entrega
> con un video de 60 segundos y updates diarios por escrito.

Escalera de precios:

| Cliente | Precio | Objetivo |
|---|---|---|
| 1 y 2 | US$ 350 | Conseguir 2 testimonios escritos |
| 3 y 4 | US$ 600 | Ya tenés prueba social |
| 5 en adelante | US$ 900 u US$ 99/mes de mantenimiento | Recurrencia para cuando vuelvan las clases |

Funnel 100% asincrónico:

1. Lista de 50 leads (la armo yo) en US / UK / Canadá: negocios con reservas
   manuales o web pobre (clubes, gimnasios, tutores, clínicas, limpieza).
2. DM o email en inglés (lo armo yo, vos copiás y pegás).
3. Si responden: captura/GIF + **propuesta de una página** en inglés, sin call.
4. PayPal: **50% de seña**, 50% contra entrega.
5. Entrega en 7 días reutilizando plantillas (no código desde cero).
6. Pedís 2-3 líneas de testimonio escrito y permiso para mostrarlo.

### Motor B — Micro-app (20% del tiempo, ≈ 5-6 h/semana)

**PitchBuddy**: un portero de fútbol diminuto en el escritorio con timer 25/5.
Electron + React (tu stack). Se vende en **itch.io a US$ 4.99**, donde hay
gente que compra rarezas por impulso y no necesitás audiencia ni ads.

Meta del motor B en 3 meses: 30-100 copias (US$ 150-500). Es prueba de que
sabés terminar y publicar un producto, y un bonus para diferenciarte en el Motor A.
Código en `experiments/pitchbuddy`.

## Calendario

| Semana | Ventas | Entrega | Producto | Hito |
|---|---|---|---|---|
| 1 (dic) | 12 h | 4 h | 6 h | Cuentas listas, 50 leads, plantillas, repo de PitchBuddy |
| 2-4 | 14 h/sem | 10 h/sem | 4 h/sem | **Primer cobro US$ 350 antes de la semana 4** |
| 5-8 | 12 h/sem | 12 h/sem | 4 h/sem | 2 clientes + testimonios + PitchBuddy publicado |
| 9-12 | 12 h/sem | 10 h/sem | 6 h/sem | 3er cliente, subí a US$ 600, 1 retainer US$ 99/mes |

Si en la semana 4 no hay primer cobro: no bajes el precio, **bajá el alcance**
(auditoría express de US$ 99 en 2 h) o activá un aliado que consiga clientes a
comisión 15-20%.

## Quién hace qué

| Lo hago yo (OpenCode) | Lo hacés vos |
|---|---|
| Código de la micro-app y de las plantillas de entrega | Crear/verificar cuentas ( PayPal, Payoneer, itch.io) |
| Todos los textos en inglés: DMs, propuestas, contrato simple, landing, store page | Copiar y pegar mensajes desde tus cuentas |
| Research de leads con nombre, links y dolor concreto | Aprobar precios antes de facturar |
| Tracker semanal y checklist de cuentas | Cobrar (PayPal/Payoneer) y entregar |
| Guiones y pasos de deploy | Grabar el GIF si querés poner cara al producto |

**Nunca me pases contraseñas ni códigos 2FA.** Si una web te pide verificación,
hacela vos y decime qué dice el error, no me des el acceso.

## Archivos que ya dejé listos

- `docs/outreach-en.md` — mensajes, propuesta y pedido de testimonio en inglés.
- `docs/leads.csv` — **50 leads reales** con dolor concreto y tracker de cobros.
- `docs/mensajes-leads.md` — **50 DMs personalizados** en inglés, listos para pegar.
- `docs/checklist-cuentas.md` — pasos para cobrar en USD y publicar en itch.io.
- `experiments/pitchbuddy/` — micro-app completa con README y texto de tienda.

## Reglas

- Sin llamadas. Todo por escrito.
- 50% de seña siempre.
- Un cliente por semana como máximo (25-30 h no dan para más).
- No construir features "por si acaso".
- Cada noche: 2 minutos actualizando `docs/leads.csv`.
- Reinvertir recién después del primer cobro (dominio + hosting pago, ~US$ 15).
