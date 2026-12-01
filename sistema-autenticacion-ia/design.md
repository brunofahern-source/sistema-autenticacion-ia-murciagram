# Sistema de Diseño (`design.md`) — MurciaGram

> Documento de referencia visual y funcional para agentes de IA (Cline, Continue, etc.) y desarrolladores. Toda página, formulario o componente del sistema de autenticación debe mantener coherencia estética con **MurciaGram** y respetar los tokens y criterios aquí definidos.

---

## 1. Identidad visual y coherencia con MurciaGram

- **Estilo general:** Interfaz limpia, editorial y luminosa (*MurciaGram Crimson & Warm Slate*), pensada para integrarse de forma natural con la aplicación web de la Región de Murcia desarrollada previamente.
- **Coherencia con la web anterior:**
  - Marca **MurciaGram** con emblema circular en rojo burdeos/granate (`#9F1239`) y letra `M` en blanco en la esquina superior izquierda.
  - Barra superior clara sobre fondo blanco/marfil con acceso rápido a secciones y el **icono de usuario** en la esquina superior derecha para abrir el menú de *Iniciar sesión* / *Registrarse* o consultar el perfil y cerrar sesión cuando el usuario está autenticado.
  - Tarjetas blancas sobre fondo neutro claro (`#F8FAFC`), bordes redondeados suaves, sombra ligera y etiquetas tipo píldora para destacar categorías o estados.

---

## 2. Paleta de colores

### Colores principales y de marca (MurciaGram)
| Token CSS | Valor HEX | Uso principal |
| :--- | :--- | :--- |
| `--color-primary` | `#9F1239` | Botones primarios, emblema de marca, enlaces destacados, estado de foco e icono activo |
| `--color-primary-hover` | `#881337` | Estado hover de botones primarios y enlaces |
| `--color-primary-active` | `#6B0F2B` | Estado active (pulsado) de botones primarios |
| `--color-primary-soft` | `#FFF1F2` | Fondos suaves de badges, foco sutil, alertas de marca y paneles destacados |

### Colores secundarios y neutros
| Token CSS | Valor HEX | Uso principal |
| :--- | :--- | :--- |
| `--color-secondary` | `#111827` | Encabezados principales, logotipo tipográfico y texto de máximo contraste |
| `--color-accent` | `#BE123C` | Detalles secundarios, barras de progreso de contraseña y acentos visuales |
| `--bg-page` | `#F8FAFC` | Fondo general de las páginas |
| `--bg-surface` | `#FFFFFF` | Fondo de tarjetas, formularios, barra superior y menús desplegables |
| `--bg-subtle` | `#F3F4F6` | Fondo de campos deshabilitados, bloque RGPD, botones secundarios y píldoras neutras |
| `--text-primary` | `#111827` | Texto principal y etiquetas de formulario |
| `--text-secondary` | `#4B5563` | Subtítulos, textos de ayuda y descripciones |
| `--text-muted` | `#6B7280` | Placeholders y metadatos secundarios |
| `--border-default` | `#D1D5DB` | Bordes de inputs en estado normal, píldoras y divisores |
| `--border-subtle` | `#E5E7EB` | Bordes de tarjetas, barra superior y contenedores |

### Colores semánticos (estados)
| Token CSS | Valor HEX | Fondo suave | Uso |
| :--- | :--- | :--- | :--- |
| `--color-error` | `#DC2626` | `--color-error-soft: #FEF2F2` | Errores de validación y autenticación fallida |
| `--color-success` | `#15803D` | `--color-success-soft: #F0FDF4` | Confirmación de registro, campos válidos, contraseña fuerte |
| `--color-warning` | `#D97706` | `--color-warning-soft: #FFFBEB` | Contraseña media o avisos de configuración |

---

## 3. Tipografía y jerarquía de textos

- **Familia principal (`--font-sans`):** `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`
- **Familia monoespaciada (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (para fechas y horas de acceso o identificadores).

| Nivel | Tamaño | Peso | Interlineado | Uso |
| :--- | :--- | :--- | :--- | :--- |
| `H1` (Título principal) | `1.75rem` (28px) | `700` | `1.25` | Título de página o cabecera del formulario |
| `H2` (Sección) | `1.25rem` (20px) | `600` | `1.35` | Títulos de bloques internos o tarjetas |
| `H3` (Subsección) | `1rem` (16px) | `600` | `1.4` | Agrupaciones y encabezados de paneles |
| `Body` (Texto base) | `0.9375rem` (15px) | `400` | `1.6` | Párrafos y descripciones |
| `Label` (Etiqueta) | `0.875rem` (14px) | `500` | `1.4` | Etiquetas de campos `<label>` |
| `Helper / Error` | `0.8125rem` (13px) | `400 / 500` | `1.4` | Textos de ayuda, avisos legales y errores |
| `Caption` | `0.75rem` (12px) | `500` | `1.3` | Metadatos, píldoras y pies de tarjeta |

---

## 4. Tamaños, márgenes y espaciados

Escala modular basada en múltiplos de `4px`:

- `--space-1`: `0.25rem` (4px) — separación mínima entre etiqueta e icono
- `--space-2`: `0.5rem` (8px) — margen entre etiqueta e input, separación de elementos inline
- `--space-3`: `0.75rem` (12px) — padding interno compacto
- `--space-4`: `1rem` (16px) — separación estándar entre campos del formulario
- `--space-5`: `1.25rem` (20px) — separación entre grupos
- `--space-6`: `1.5rem` (24px) — padding de tarjetas en móvil
- `--space-8`: `2rem` (32px) — padding de tarjetas en escritorio
- `--space-10`: `2.5rem` (40px) — margen vertical de sección principal

### Dimensiones de contenedores
- **Navbar:** altura fija `64px`, contenido centrado con `max-width: 1120px`.
- **Tarjeta de Login:** `max-width: 440px`, centrada horizontal y verticalmente.
- **Tarjeta de Registro:** `max-width: 660px`, con rejilla de 2 columnas en escritorio.
- **Altura de inputs y botones principales:** `44px` mínimo (criterio de accesibilidad táctil WCAG).

---

## 5. Bordes, radios y sombras

| Token CSS | Valor | Aplicación |
| :--- | :--- | :--- |
| `--radius-sm` | `6px` | Checkboxes, alertas compactas |
| `--radius-md` | `10px` | Campos de formulario (`input`), botones secundarios |
| `--radius-lg` | `16px` | Tarjetas de autenticación, paneles y bloques principales |
| `--radius-full` | `9999px` | Emblema `M`, botón píldora principal, acceso de usuario y etiquetas píldora |
| `--shadow-sm` | `0 1px 2px rgba(17, 24, 39, 0.05)` | Barra superior, tarjetas de información y campos |
| `--shadow-md` | `0 10px 25px -5px rgba(17, 24, 39, 0.08), 0 4px 10px -6px rgba(17, 24, 39, 0.04)` | Tarjetas de Login y Registro |
| `--shadow-focus` | `0 0 0 3px rgba(159, 18, 57, 0.20)` | Anillo de foco accesible en campos y botones |
| `--shadow-focus-error` | `0 0 0 3px rgba(220, 38, 38, 0.18)` | Anillo de foco en campos con error |

---

## 6. Estilos de botones y campos de formulario

### Campos de entrada (`input`, `textarea`)
- Fondo `--bg-surface`, borde `1px solid var(--border-default)`, radio `--radius-md`.
- Icono izquierdo posicionado de forma absoluta (`left: 13px`, `19x19px`, color `--text-muted`).
- Padding horizontal adaptado: `padding: 0 14px 0 42px` (o `0 46px 0 42px` en campos de contraseña con botón de visibilidad a la derecha).
- `placeholder` en color `--text-muted` con opacidad controlada para distinguirse claramente del texto introducido.

### Botones
- **Primario (`.btn-primary`):** fondo `--color-primary` (`#9F1239`), texto blanco, borde redondeado píldora/suave, peso `600`, transición `150ms ease`.
- **Secundario (`.btn-secondary`):** fondo `--bg-surface`, borde `1px solid var(--border-default)`, texto `--text-primary`.
- **Botón icono contraseña (`.toggle-password`):** botón transparente dentro del campo, área clicable `36x36px`, cambia icono entre ojo abierto y ojo tachado.

---

## 7. Estados de los elementos

| Estado | Campos de formulario | Botones primarios |
| :--- | :--- | :--- |
| **Normal** | Borde `--border-default`, fondo `#FFFFFF` | Fondo `--color-primary`, texto `#FFFFFF` |
| **Hover** | Borde `--border-hover`, fondo `#FFFFFF` | Fondo `--color-primary-hover`, ligera elevación |
| **Foco (`focus`)** | Borde `--color-primary`, `--shadow-focus`, icono en `--color-primary` | Contorno accesible `outline` + `--shadow-focus` |
| **Activo (`active`)** | Borde `--color-primary-active` | Fondo `--color-primary-active`, `transform: scale(0.99)` |
| **Error** | Borde `--color-error`, fondo `#FFFBFB`, mensaje inferior con icono de alerta | N/A (alerta superior en el formulario) |
| **Válido** | Borde `--color-success` (sutil tras corrección) | Feedback de confirmación antes de redirigir |
| **Deshabilitado** | Fondo `--bg-subtle`, color `--text-muted`, `cursor: not-allowed` | Opacidad `0.65`, `cursor: not-allowed`, spinner si está cargando |

---

## 8. Criterios responsive (adaptación a pantallas)

Enfoque **Mobile-First** con tres puntos de ruptura:

1. **Móvil (`< 640px`):**
   - Todas las cuadrículas del formulario de registro se muestran en **1 sola columna**.
   - Padding de tarjetas reducido a `24px 20px`.
   - Botones de acción al `100%` de ancho.
2. **Tablet (`640px – 1023px`):**
   - El formulario de registro adopta **2 columnas** para campos emparejados (Nombre/Apellidos, Contraseña/Repetir contraseña, Fecha nacimiento/Teléfono).
   - Padding de tarjetas ampliado a `32px`.
3. **Escritorio (`>= 1024px`):**
   - Contenedor principal con amplia respiración visual, cabecera completa y tarjetas con sombra `--shadow-md`.

---

## 9. Iconografía y elementos gráficos

- **Estilo:** Iconos vectoriales **SVG inline** de trazo limpio (estilo *Lucide / Heroicons Outline*).
- **Especificaciones:** `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.8"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Tamaños:** `18px–20px` dentro de inputs y alertas; `20px` en el botón de acceso de usuario de la esquina superior derecha.
- **Accesibilidad:** Todos los iconos decorativos incluyen `aria-hidden="true"`, mientras que los botones solo-icono disponen de `aria-label` descriptivo.
