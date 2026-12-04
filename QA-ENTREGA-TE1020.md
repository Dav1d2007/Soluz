# SOLUZ · Validación de entrega final TE1020
**Fecha de revisión:** 04/12/2026 · **Fuente de requisitos:** «Situación Problema: De estudiante de ingeniería a consultor en energía solar», rúbrica en Canvas (10 páginas).

## Alcance
Sistema demostrativo fotovoltaico para aula escolar; NO proyecto ejecutivo, instalación autorizada ni estimación garantizada de ahorro. La aplicación usa identidad SOLUZ, no Photon Labs. Sitio sin backend.

## Checklist 01 — Marca
- [x] Marca SOLUZ, logotipo SVG, colores azul/dorado, tipografía y navegación consistentes.
- [x] El PDF contiene la identidad y nombre de SOLUZ, estudiante, matrícula y grupo.

## Checklist 02 — Publicación
- [x] Código y assets publicados en GitHub Pages desde la rama principal.
- [x] Entradas editables y reportes sin base de datos.
- [x] Caso predefinido de aula para demostración.
- [ ] Comprobar desde una ventana privada con la URL pública y sin sesión de GitHub; realizar prueba en un teléfono distinto.

## Checklist 03 — Ingeniería
- [x] Inventario, cantidad, watts, horas/día, potencia conectada y kWh/día.
- [x] Arreglo FV: HSP, PR, paneles, conexión serie/paralelo, Wp, Vmp, Imp, Voc, Isc.
- [x] Inversor comercial MUST PV335048TLV (tipo isla), 5 kW, batería nominal 48 V y ventana MPPT.
- [x] Banco comercial Ritar RLB10048MAX con almacenamiento, autonomía y límite nominal de módulos en paralelo.
- [x] Precio editable de energía (MXN/kWh), estimación de inversión, valor de energía compensable y recuperación simple.
- [x] Enlaces a equipos comerciales, datos de proveedor y fechas de consulta registradas en la app y el PDF.
- [ ] **No afirmar compatibilidad eléctrica total:** confirmar con fabricante/integrador la corriente FV admisible del MPPT exacto y la cantidad de entradas, pues **80 A es la corriente de carga de batería**, no el límite de entrada de paneles.
- [ ] Confirmar protocolo, cable y firmware BMS RLB10048MAX ↔ PV335048TLV; comprobar temperatura mínima real de celda, tensión Voc fría, protecciones, calibres de conductor, fases y corrientes de arranque.
- [ ] Confirmar precios, existencia e impuestos/cargos mediante una cotización vigente si la presentación afirma viabilidad comercial actual.

## Checklist 04 — Reporte PDF
- [x] Botón visible «Generar propuesta · Guardar como PDF».
- [x] Reporte generado a partir de valores actuales del simulador, sin intervención del programador.
- [x] Marca, autor, matrícula, resumen ejecutivo, inventario, dimensionamiento, inversor, banco de baterías, presupuesto y periodo de recuperación.
- [x] Diagrama comparativo de energía, bibliografía, supuestos y limitaciones.
- [x] Reporte probado en Chrome de escritorio en A4, 2 páginas; impresión disponible como Guardar como PDF.
- [ ] Comprobar visualmente en la **URL pública** con valores por defecto y con un parámetro modificado; revisar que ninguna tabla quede cortada.

## Checklist 05 — Validación final
- [x] Pruebas automáticas reales de Chrome (navegación, móvil, laboratorio, cotizador, aula, PDF, video).
- [x] Cálculos clave auditados con operaciones independientes (ver `tests/frame-visual.spec.cjs`).
- [ ] Verificar en incógnito, otro dispositivo y conexión distinta.
- [ ] Probar la URL exacta de GitHub Pages y del repositorio.
- [ ] Verificar que el estudiante pueda explicar los cálculos y supuestos.
- [ ] Entregar el formato exacto en Canvas **antes del vencimiento indicado: 05/12/2026**.

## Ejemplo de comprobación manual del aula
- Demanda conectada = 12×18 + 2×75 + 250 + 10×60 + 1500 + 15 = **2,731 W**.
- Energía diaria = (12×18×7 + 2×75×6 + 250×4 + 10×60×5 + 1500×6 + 15×8) / 1000 = **15.532 kWh/día**.
- Arreglo 3S×3P = **9 paneles** de 550 W = **4.95 kWp**; Vmp = 3×42.2 = **126.6 V**, Imp = 3×13.04 = **39.12 A**.
- Banco 2×4.8 kWh = **9.6 kWh nominales**; autonomía modelada a 600 W, DoD 80 % y eficiencia 90 % = 2×4800×0.80×0.90 / 600 = **11.52 h**.
- Presupuesto: 9×1,740 + 15,519.52 + 2×21,103.39 + 14,500 + 4,500 = **$92,386.30 MXN**.
- Las cifras de ahorro son ilustrativas: un inversor aislado **no** equivale a interconexión CFE ni garantiza el beneficio calculado.

## Enlaces para entrega
- Aplicación: https://dav1d2007.github.io/Soluz/
- Código fuente: https://github.com/Dav1d2007/Soluz

La distinción entre cálculo académico y validación para instalación es intencional: no ocultar comprobaciones faltantes como si estuvieran certificadas.
