# Seguimiento de encuestas — diagnóstico y dashboard

## Resultado analítico del Excel recibido

Se analizó `SEGUIMIENTO_ENCUESTA_PRIVADA.xlsx`, usando sus hojas de resumen, cuotas y registro. La meta suma 1.640 entrevistas; la hoja de resumen muestra 1.184 realizadas, 456 pendientes y 72,2%. La conciliación directa de `REGISTRO_ENCUESTAS` encuentra 1.184 filas: 1.183 con estatus `Efectiva` y una con estatus `Reemplazo`. Para el avance que refleja el modelo se cuentan solo las filas `Efectiva`: 1.183 efectivas, 457 pendientes netos y 72,1% de cumplimiento. La diferencia de 1 caso respecto del resumen debe corregirse en el archivo fuente.

> **Control de calidad:** se detectaron ocho valores de `ID Encuesta` repetidos (ocho filas excedentes frente a IDs únicos). Los casos corresponden a filas con estatus `Efectiva`, pero tienen coordenadas/ubicaciones de levantamiento distintas. No se excluyeron automáticamente del avance porque podrían ser entrevistas diferentes con un ID reusado; coordinación debe confirmar o corregir esos identificadores. No considerar el resumen de 1.184 como conciliado hasta resolver el caso `Reemplazo` y la discrepancia de IDs.

| Municipio | Cuota | Efectivas reportadas | Avance | Pendientes netos |
|---|---:|---:|---:|---:|
| José Félix Ribas | 150 | 92 | 61,3% | 58 |
| Girardot | 270 | 210 | 77,8% | 60 |
| Libertador | 165 | 50 | 30,3% | 115 |
| Santiago Mariño | 180 | 162 | 90,0% | 18 |
| Santos Michelena | 105 | 105 | 100,0% | 0 |
| Sucre | 290 | 242 | 83,4% | 48 |
| Zamora | 240 | 210 | 87,5% | 30 |
| Francisco Linares Alcántara | 240 | 112 | 46,7% | 128 |
| **Total** | **1.640** | **1.183** | **72,1%** | **457 netos** |

**Lectura operativa:** las prioridades territoriales por volumen pendiente son Francisco Linares Alcántara (128; 46,7% de avance) y Libertador (115; 30,3%), seguidas por Girardot (60) y José Félix Ribas (58). Santos Michelena está justo en su cuota (105/105); suspender allí nuevos casos salvo reasignación autorizada.

### Cuotas por encuestador

La hoja presenta casos de sobrecumplimiento que requieren distinguirse de los pendientes positivos. Las brechas mayores son ENC-04 (Libertador: 50/165, quedan 115), ENC-14 (Francisco Linares Alcántara: 40/120, quedan 80), ENC-15 (Francisco Linares Alcántara: 72/120, quedan 48), ENC-10 (Sucre: 44/97, quedan 53), ENC-01 (José Félix Ribas: 92/150, quedan 58) y ENC-03 (Girardot: 97/135, quedan 38). ENC-05 supera su meta (99/90) y ENC-09 también (105/96); el saldo positivo por encuestador es 475 y los excesos son 18, con balance neto 457. No compensar excesos de otra ubicación sin aprobación.

### Balance demográfico

El resumen preagregado muestra avance frente a metas demográficas: aproximadamente 76,0% mujeres y 68,8% hombres; por edad: 15–19 76,8%, 20–25 77,5%, 26–35 68,9%, 36–45 69,6%, 46–54 73,4% y 55+ 71,6%. Marca Hombres 15–19 como prioridad (2 de 7; 28,6%). Estos valores se presentan como alerta provisional: deben recalcularse contra las 1.183 filas Efectiva después de conciliar el estatus `Reemplazo` y los IDs repetidos.

Los campos demográficos del cuadro de seguimiento expresan razones de cumplimiento de cuota (pueden superar 100%), no porcentajes de composición de la muestra. Se toma **55+ como el rango correcto para ambos sexos**, según la aclaración de coordinación. La cabecera de cuota masculina del Excel que dice `60_y_mas` debe interpretarse/renombrarse como `55_y_mas`; conservar su valor numérico de cuota y corregir la etiqueta fuente para que no vuelva a generar discrepancias. No interpretar valores >1 como proporciones demográficas.

## Cambios realizados en el proyecto Power BI

1. Añadida la tabla `CUOTA_ENCUESTADOR` al modelo semántico PBIP con las 15 cuotas identificadas, su municipio y su ID de encuestador; relación activa con `REGISTRO_ENCUESTAS` por `ID Encuestador`.
2. Añadidas medidas de entrevistas efectivas (estatus exacto `Efectiva`), cuota asignada, pendientes sin compensar, exceso sobre cuota, avance porcentual, cuota total y calidad geográfica. La cuota global se suma desde la tabla de asignaciones, en lugar de quedar como constante aislada.
3. Renombrada la página de mapa a **Mapa y cobertura**.
4. Mejorados los dos mapas: ahora identifican cada punto por `ID Encuesta`, colorean por municipio y muestran en tooltip fecha, encuestador, parroquia/sector, estatus y datos disponibles. En el segundo mapa se eliminó el agregado de suma de coordenadas, que podía ubicar puntos incorrectamente.
5. Actualizados los gráficos superiores de la página **Avance y control**: comparación de cuota vs. efectivas por encuestador, entrevistas efectivas por día y cuota vs. efectivas por municipio, con pendientes y excesos en tooltips.
6. Agregados gráficos observados de entrevistas efectivas por sexo y grupo de edad en **Mapa y cobertura**; el grupo superior se interpreta como 55+ para ambos sexos.

El registro y las tablas fuente existentes se conectaron al libro Excel local. La tabla `CUOTA_ENCUESTADOR` quedó embebida en M con las asignaciones actuales; si cambian cuotas, actualizar las filas de esa partición. La consulta `NOMINA` se redujo a código de encuestador y municipio; cédula, teléfonos, nombres y datos bancarios no se cargan al modelo.

## Métricas y guía de uso

- **Tarjetas:** efectivas, cuota total, % cumplimiento y saldo pendiente neto; el saldo del total coincide con la suma de pendientes neteada por excesos. Consulte también el detalle por encuestador para separar pendientes y exceso.
- **Seguimiento territorial:** segmentar por municipio y encuestador, ordenar por menor avance o mayor saldo; cruzar con las cuotas municipales oficiales del Excel.
- **Mapa:** ubicar los puntos individuales; usar la leyenda municipal, la interacción cruzada con los gráficos de fecha/encuestador y los tooltips para revisar cada punto. Latitud y longitud son decimales según la hoja del formulario; validar datum antes de cualquier análisis de distancias.
- **Demografía:** usar los gráficos de sexo y edad para distribución observada. Interpretar la cuota masculina rotulada 60+ como 55+ conforme a la definición confirmada, corregir el encabezado del Excel y recalcular las razones con filas Efectiva; prioridad Hombres 15–19.
- **Ritmo:** revisar efectivas por día y por encuestador-día. La fecha estimada de cierre de la hoja depende de promedios recientes, por lo que debe recalcularse con calendario laboral y días restantes confirmados.
- **Control:** verificar IDs únicos, estatus no efectivo, latitud/longitud faltante o fuera de rango, ubicaciones no previstas, inconsistencias entre municipio y área y cuotas sobrepasadas.

## Alertas sugeridas

- **Crítico:** municipio/encuestador muy por debajo de la trayectoria para fecha de cierre, cero actividad reciente, sin avance en una celda con cuota vigente, ubicación no prevista o coordenadas inválidas.
- **Atención:** brecha de avance considerable o subcaptación demográfica, especialmente hombres 15–19, con revisión diaria.
- **Completo:** cuota individual alcanzada; detener nuevos casos en esa unidad salvo reasignación autorizada.
- **Sobrecupo:** mostrar por separado el excedente. No permitir que el exceso de una persona/municipio o estrato compense automáticamente otro objetivo sin aprobación de coordinación.

El archivo **Medidas seguimiento campo.dax** documenta fórmulas incorporadas al modelo y sirve como referencia. Tras abrir el PBIP en Power BI Desktop, actualizar/validar el modelo, comprobar la relación y revisar visualmente ambos mapas; las modificaciones del PBIP no se previsualizaron en Power BI Desktop en esta sesión.
