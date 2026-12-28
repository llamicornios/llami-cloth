---
version: 2
name: Llami Cloth
description: Diario de tendencias cosido por un hilo. Fondo negro, texto crema, fucsia y menta.
colors:
  bg: "#000000"
  surface: "#100E0C"
  text: "#F5F1E8"      # 18.6:1 sobre bg
  muted: "#B9B2A6"     # 10:1
  menta: "#3CC7AB"     # 9.9:1, enlaces
  fucsia: "#FF5FB4"    # 7.4:1, hilo y selección
  line: "#2E2A25"
typography:
  display: "Hijos del Sol"
  body: "Source Code Pro"
  scale: [13px, 15px, 17px, 22px, 32px, 56px]
spacing: [4px, 8px, 12px, 16px, 24px, 40px, 64px]
rounded: { control: 8px, card: 12px }
---

# Dirección

- **Producto:** archivo diario de noticias de moda + IA para un diseñador y docente en Lima.
- **Carácter:** textil, de cuaderno de trabajo, directo.
- **Mundo:** taller de costura: tela negra, tiza, hilo.

## Componentes
`day` (fecha + nudo), `item` (marcas, título, texto, fuente), `filters` (radios como fichas),
`note` (acción, recurrentes, señal débil), `archive` (meses plegables).

## Firma única
El **hilo**: una puntada fucsia vertical que cose los días, con un nudo por fecha. Se "cose" al bajar
(GSAP ScrollTrigger). Nada más se anima. Con `prefers-reduced-motion` o sin JS sale cosido entero.

## Reglas
- Sí: jerarquía por fecha, filetes finos, una columna de lectura (máx. 68ch).
- No: tarjetas blancas, sombras, degradados, píldoras decorativas, mayúsculas espaciadas.
- Los emoji 🛠 💡 📊 🎓 🆕 📚 son la única excepción: son la leyenda de tipo y frescura que pidió Kioshi,
  siempre con texto al lado o etiqueta accesible.
