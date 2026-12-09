# DESIGN.md

## Idea
"Construyo software y también me dedico a romperlo, para que no lo rompa otro." Toda la página se organiza alrededor de esa dualidad: **construir / auditar**. Moderno, minimalista, azul sobre blanco, lectura clara.

## Escena
Reclutadores y clientes leyendo en una laptop o el teléfono, en una oficina con luz de día → tema claro.

## Color (estrategia: Restrained + banda Committed)
| Token | Hex | Uso |
|---|---|---|
| `--white` | #ffffff | fondo |
| `--paper` | #f4f7fc | superficies teñidas de azul |
| `--line` | #dbe3f0 | líneas finas |
| `--grid` | #e7eef9 | cuadrícula de plano (hero) |
| `--ink` | #0a1a33 | texto principal |
| `--ink-2` | #3b4a64 | texto secundario |
| `--ink-3` | #5b6a84 | etiquetas |
| `--blue` | #1d4ed8 | acento, enlaces, acción principal |
| `--blue-soft` | #e6eeff | fondo de etiquetas |
| `--deep` | #0b2a6f | bandas (Experiencia, Contacto) |
| `--on-deep-2` | #c3d3f7 | texto secundario sobre banda |

## Tipografía
- **Geist** (400–700): todo el texto. Display con tracking -0.035em.
- **JetBrains Mono**: solo datos (fechas, claves de la ficha, nombres de repo, stack). Nunca como decoración.

## Componentes
- Ficha `~/perfil`: lista clave/valor con barrido de escaneo único al cargar (el único momento de animación).
- Timeline sobre banda azul con años en números tabulares.
- Stack en filas con etiquetas tipo píldora; Seguridad en azul suave.
- Repos como lista en dos columnas con divisores, no tarjetas.

## Reglas
- Sin etiquetas pequeñas sobre los títulos, sin texto con degradado, sin emojis como íconos (SVG de trazo 2px).
- Solo información del CV y del GitHub público.
- `prefers-reduced-motion` desactiva animaciones.
