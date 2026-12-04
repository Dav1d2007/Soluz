# SOLUZ / FRAME Edition — Sprint 1

Este directorio contiene una **propuesta visual**, desarrollada en la rama `redesign/soluz-v3`. La versión pública permanece en `main` hasta que se apruebe el rediseño.

## Dirección artística

**Concepto B:** portada cinematográfica azul noche y dorado solar; atlas de interiores claros, sobrios y legibles. SOLUZ conserva su identidad, logotipo, información, precios, datos de CFE, cálculos y propuesta PDF.

## Método F.R.A.M.E. aplicado

- **F · Fundación:** dirección visual consistente y tokens cromáticos; ninguna alteración funcional.
- **R · Render:** `assets/soluz-atmosphere.svg` (atmósfera solar original) y `assets/soluz-mesh.svg` (textura técnica).
- **A · Animación:** se reutiliza el motor existente; `scripts/frame-v3-motion.js` añade detalles opcionales no intrusivos, controlados por `prefers-reduced-motion` y tipo de puntero.
- **M · Montaje:** `styles/frame-v3.css` se carga después del CSS original y solo se aplica en pantallas; el archivo `index.html` conserva el marcado y las rutinas.
- **E · Entrega:** pruebas, revisión de portada y módulos en escritorio y móvil; aprobación previa a integrar en `main`.

## Archivos de esta edición

| Archivo | Función |
| --- | --- |
| `index.html` | Solo incorpora el enlace al CSS y el JS visual. El contenido y scripts originales no cambian. |
| `styles/frame-v3.css` | Sistema visual aditivo, adaptable y separado de estilos de impresión. |
| `scripts/frame-v3-motion.js` | Microinteracciones independientes, sin modificar datos ni navegación. |
| `assets/soluz-atmosphere.svg` | Fondo solar atmosférico vectorial. |
| `assets/soluz-mesh.svg` | Trama de ingeniería de bajo contraste. |

## Cómo revisar sin publicar

1. En GitHub, abre la rama `redesign/soluz-v3`.
2. Descarga el código de esa rama como ZIP y descomprímelo por completo (los directorios `styles`, `scripts` y `assets` deben conservar su ubicación).
3. Abre `index.html` con Chrome o Edge. Si el navegador restringe recursos locales, sirve la carpeta con `python -m http.server 8000` y abre `http://localhost:8000/`.
4. Prueba el único botón de entrada, la navegación, los módulos interactivos, el cotizador y el reporte PDF. Haz otra prueba con ancho móvil y con «movimiento reducido».
5. Revisa cambios y confirma antes de unir esta rama con `main`.

## Límites y aceptación

- **Solo visual:** no se cambia ninguna cifra, fuente, función de cálculo, precios, datos personales ni texto del informe PDF.
- **Accesibilidad:** controles nativos, indicadores de enfoque, tipografía y contraste, desactivación de animaciones en movimiento reducido.
- **Rendimiento:** SVG estáticos compactos, animaciones CSS transform/opacity y listeners pasivos. Fuentes externas son opcionales y tienen alternativas del sistema.
- **Etapas posteriores:** integrar videos en loop únicamente si se crea o facilita un recurso apropiado, optimizado y accesible. El Sprint 1 no incorpora video ni exige servicios pagos.

La versión pública original permanece intacta hasta la aprobación.

## Sprint 2 · Movimiento de energía y refinamiento interior

**Implementado exclusivamente en la rama de diseño.** La página pública no se modifica.

- `styles/frame-v3-scenes.css` añade escenas energéticas sobre los héroes de cada capítulo, movimiento de líneas y puntos luminosos y brillo sutil en encabezados. Animaciones pausadas en las secciones no activas.
- `scripts/frame-v3-scenes.js` agrega una capa SVG **decorativa** a cada hero y actualiza solamente una variable CSS para un leve desplazamiento ligado al scroll. No modifica ni escucha controles de cálculo.
- Presentación cuidadosa de indicadores, gráficas, tarjetas, simulador solar y llamada al laboratorio con efectos que no tapen instrucciones ni resultados.
- El movimiento se adapta a móviles y se desactiva para `prefers-reduced-motion: reduce`; la impresión PDF conserva su aspecto previo.

### Pruebas realizadas del Sprint 2

- Las nueve secciones académicas y los seis bloques JavaScript originales son **idénticos a `main`**. En `index.html` solo hay cuatro referencias nuevas a CSS/JS externos.
- Sintaxis de los ocho scripts (seis originales + dos visuales), bloques CSS equilibrados, IDs únicos y un solo botón de entrada comprobados.
- Prueba simulada del motor de escenas: nueve capas decorativas, atributos `aria-hidden="true"`, caminos SVG y cálculo de progreso de scroll.
- **Pendiente de revisión humana:** render real de navegador en escritorio/móvil, rendimiento visual y generación de PDF desde la versión de prueba.

### Siguiente fase opcional

El video de referencia propone escenas generadas a partir de imágenes y loops de video. Este sprint opta por **animación SVG/CSS liviana y original**, sin archivos de video ni licencias ajenas. Un futuro video hero sería una etapa independiente, con recursos propios, optimizados y que respeten accesibilidad, y necesitaría validación previa a publicación.
