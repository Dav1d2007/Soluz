# SOLUZ — Validación técnica y entrega TE1020

**Fecha de revisión: 04/12/2026** · Entrega de Canvas: **05/12/2026**  
**Situación problema:** De estudiante de ingeniería a consultor en energía solar.

## Alcance

Proyecto **educativo** de dimensionamiento, evaluación preliminar y propuesta técnico-comercial; no es un diseño ejecutivo ni una autorización para instalar, conectar cargas reales o inyectar excedentes a CFE. Mantener las advertencias técnicas **no es una falla del sitio**: es una condición de honestidad ingenieril.

## Verificación independiente de caso de aula

Inventario base: 12 LED de 18 W × 7 h; 2 ventiladores de 75 W × 6 h; proyector de 250 W × 4 h; 10 laptops de 60 W × 5 h; A/A de 1500 W × 6 h; router de 15 W × 8 h.

| Magnitud | Fórmula | Resultado esperado |
| --- | --- | --- |
| Demanda conectada | 12×18 + 2×75 + 250 + 10×60 + 1500 + 15 | **2,731 W** |
| Energía diaria | Σ(cantidad×W×h)/1000 | **15.532 kWh/día** |
| Energía mensual | 15.532 × 30 | **465.96 kWh/mes** |
| Paneles instalados | 3 en serie × 3 cadenas paralelo | **9 × 550 W = 4.95 kWp DC** |
| Voltaje de operación Vmp | 3×42.2 V | **126.6 V** |
| Corriente de operación Imp | 3×13.04 A | **39.12 A** |
| Voltaje abierto Voc | 3×49.8 V | **149.4 V STC** |
| Corriente de cortocircuito Isc | 3×13.94 A | **41.82 A** |
| Voc con celda a 0 °C | 149.4×[1−0.00275×(0−25)] | **159.67 V** |
| Producción diaria teórica | 4.95 kWp×5.5 HSP×0.80 | **21.78 kWh/día** |
| Almacenamiento nominal | 2×4.8 kWh | **9.6 kWh** |
| Autonomía para 600 W | 9,600 Wh×0.8×0.9 / 600 W | **11.52 h** |
| Inversión orientativa | 9×1,740 + 15,519.52 + 2×21,146.32 + 14,500 + 4,500 | **$92,472.16 MXN** |
| Valor económico ilustrativo | 465.96 kWh/mes×$2/kWh | **$931.92 MXN/mes** |
| Recuperación simple | 92,472.16 / (931.92×12) | **~8.27 años** |

> Los números anteriores son proyecciones bajo supuestos editables, no mediciones, costos definitivos ni ahorro tarifario garantizado. En un sistema **aislado** no existe por defecto compensación de excedentes ante CFE.

## Matriz de fuentes comerciales

Precios orientativos utilizados en el simulador (pueden variar y requieren confirmar existencias, IVA, flete y cotización formal antes de comprar).

| Equipo | Referencia | Precio base (MXN) | Fuente |
| --- | --- | ---: | --- |
| Panel 550 W | Risen RSM144-9-550M | $1,740.00 | [Global Office](https://globaloffice.mx/app/detalle/producto/nac-ecotecnologias/panel-solar-risen-550w-monocristalino/rsm144-9-550m) · [Risen ficha STC](https://en.risen.com/uploads/20250114/Risen_TDS%20for%20p-type%20Single%20Glass%20Modules_IEC61215-2021_20250114.pdf) |
| Inversor 5 kW / 48 V | MUST PV335048TLV | $15,519.52 | [Link Energy](https://linkenergy.store/producto/232302) · [MUST familia](https://mustenergy.es/detalle_de_producto_solarinvert?id=5569) |
| Batería 4.8 kWh / 48 V | Ritar RLB10048MAX | $21,146.32 | [TechStore](https://techstore.mx/producto/226381-epcom-power-line-by-ritar-rlb10048max-bateria-lifepo4-48-vcc-104) · [Ritar ficha](https://wirelessshop.mx/download/RLB10048MAX-Datasheet.pdf) |

La mano de obra/protecciones **$14,500** y gestión/adecuaciones **$4,500** son presupuestos **supuestos**. La interfaz y el PDF los identifican como editables.

## Compatibilidad: hechos comprobados y pendientes

- **Panel:** Vmp 42.2 V, Imp 13.04 A, Voc 49.8 V, Isc 13.94 A para RSM144-9-550M en condiciones STC; el arreglo 3S×3P da 126.6 V y 39.12 A de operación. Ficha Risen.
- **Inversor:** 5 kW / batería nominal 48 V / ventana MPPT 60–230 V / potencia fotovoltaica máxima 5 kW. El aparato indicado es **tipo isla**, no una autorización de interconexión a CFE. Fuente MUST / Link Energy.
- **Banco:** RLB10048MAX 48 V × 2 paralelo, nominal 9.6 kWh, máximo 15 módulos paralelo según ficha; conectar módulos completos en serie no está autorizado.
- **Pendiente necesario antes de instalación:** límite exacto de **corriente de entrada FV** y máximo de Isc admisible por MPPT para PV335048TLV. **El valor de 80 A anunciado es corriente de carga de batería**, no puede utilizarse como límite de entrada FV sin documentación específica.
- **Pendiente necesario antes de instalación:** protocolo, cableado, versión de firmware y ajustes BMS/CAN del inversor PV335048TLV con batería RLB10048MAX. Que ambos tengan CAN/RS485 no demuestra compatibilidad de protocolo.
- **Pendiente por diseño ejecutivo:** temperatura mínima de **celda** real y Voc correspondiente; protecciones, conductores, puesta a tierra, corrientes transitorias, cargas y tensión/fases del aula.

**Por eso el diagnóstico en SOLUZ es preliminar y no puede cambiarse por «100% compatible» sin evidencia.**

## Validación autónoma de la app antes de enviar a Canvas

- [x] Nombre, logotipo, paleta y tipografía de SOLUZ.
- [x] Publicación en GitHub Pages en un repositorio sin servidor ni base de datos.
- [x] Inventario, HSP, cadenas serie/paralelo, batería, inversor, presupuesto, valor energético y retorno configurables.
- [x] Los resultados y el PDF se actualizan desde los mismos parámetros.
- [x] Generación desde botón de impresión / «Guardar como PDF».
- [x] Prueba automatizada real de navegador Chrome, escritorio y móvil; datos y cambios de entradas.
- [ ] Abrir **https://dav1d2007.github.io/Soluz/** en ventana **de incógnito** y comprobar acceso directo sin iniciar sesión.
- [ ] Probar desde un celular o equipo distinto y generar el PDF; revisar la impresión con encabezados/pies de navegador desactivados.
- [ ] Confirmar que las tres URL de entrega estén disponibles durante la evaluación (GitHub Pages, repositorio y fuentes comerciales).

La asignación de TE1020 exige las dos últimas pruebas **manuales**. No sustituirlas por una afirmación automática de validación.

## Datos listos para Canvas

Nombre completo: **David Alonso Batiz Sanchez**  
Matrícula: **A01744540**  
Grupo: **1**  
Nombre comercial de mi marca: **SOLUZ**  
URL de GitHub Pages: **https://dav1d2007.github.io/Soluz/**  
URL del repositorio: **https://github.com/Dav1d2007/Soluz**

**Importante:** no enviar este archivo Markdown como sustituto de la app; el profesor debe acceder y poder usar el simulador y generar el PDF desde la web.
