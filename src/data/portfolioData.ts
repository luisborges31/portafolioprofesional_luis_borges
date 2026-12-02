export interface MunicipalityRow {
  municipio: string;
  cuota: number;
  efectivas: number;
  pendientes: number;
  exceso: number;
  avance: number;
  cv: number;
  diagnostico: 'optimo' | 'moderado' | 'alto';
}

export interface EnumeratorRow {
  id: string;
  municipio: string;
  cuota: number;
  realizadas: number;
  dif: number;
  avance: number;
  promDiario: number;
  estatus: 'Completado' | 'En proceso';
}

export interface SpcJornada {
  fecha: string;
  ritmo: number;
  media: number;
}

export interface DemographicStratum {
  sexo: 'Mujer' | 'Hombre';
  edad: string;
  realizadas: number;
  meta: number;
  avance: number;
}

export interface ArchitectureLayer {
  step: string;
  title: string;
  tech: string;
  summary: string;
  details: string;
}

export interface SheetItem {
  name: string;
  role: string;
  tag: string;
}

export type CodeTabKey = 'html' | 'gs' | 'dax' | 'm' | 'pbip';

export interface CodeArtifact {
  filename: string;
  shortLabel: string;
  description: string;
  code: string;
}

export interface EvidenceCapture {
  id: string;
  title: string;
  category: 'Power BI' | 'Google Sheets';
  caption: string;
  src: string;
}

export const CONTACT_INFO = {
  fullName: 'Luis Alberto Borges Fernández',
  shortName: 'Luis Borges',
  role: 'Estadístico · Científico de Datos | Operaciones y Automatización',
  location: 'Maracay, Venezuela · Disponible Remoto',
  email: 'luisborges31@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/luis-borges-ia',
  linkedinLabel: 'linkedin.com/in/luis-borges-ia',
  whatsappUrl: 'https://wa.me/584166203623',
  phoneDisplay: '+58 0416-620.3623',
};

export const DEMO_VIDEOS = {
  captura: {
    id: 'captura',
    phase: 'Fase 01 · Origen en terreno',
    title: 'Captura Testigo (Con Audio)',
    subtitle: 'Levantamiento georreferenciado en campo narrado paso a paso',
    description:
      'Muestra en tiempo real cómo el encuestador ejecuta la captura de datos testigo mediante la Web App móvil: bloqueo inalterable de coordenadas GPS satelitales, validación de precisión en metros, asignación automática del correlativo REG-XXXX, sello de tiempo y conversión instantánea a coordenadas planas UTM Zona 19N y enlace directo a Google Maps.',
    videoSrc: '/assets/aistudio/CAPTURA_TESTIGO_con_audio_71eafc55.mp4',
    posterSrc: '/assets/aistudio/Captura_de_pantalla_2026-11-30_144241_4f0171e3.png',
    driveUrl: 'https://drive.google.com/file/d/1jn_CRak_DGaJggLCRpEoZzLcD8OUDDbx/view?usp=sharing',
    duration: '0:47',
  },
  dashboard: {
    id: 'dashboard',
    phase: 'Fase 02 · Inteligencia BI',
    title: 'Dashboard Power BI (Con Audio)',
    subtitle: 'Tablero interactivo en Power BI — 5 vistas ejecutivas narradas',
    description:
      'Recorrido narrado por el modelo semántico en Power BI (Avance y control, Mapa y cobertura, Análisis cuotas demográficas, Control por encuestador y Conciliación municipal), demostrando el filtrado cruzado por encuestador y municipio, los mapas punto a punto sin agregación indebida y las alertas de control estadístico.',
    videoSrc: '/assets/aistudio/DASHBOARD_PBI_con_audio_4f58778f.mp4',
    posterSrc: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143344_07c265dd.png',
    driveUrl: 'https://drive.google.com/file/d/1A3tsxBPMNM647CeoeuwY1AZTRUONHn0d/view?usp=drive_link',
    duration: '1:33',
  },
} as const;

export const EVIDENCE_CAPTURES: EvidenceCapture[] = [
  {
    id: 'pbi-avance',
    title: 'Avance y Control de Cuotas',
    category: 'Power BI',
    caption: '1.550 efectivas (94,5%), saldo neto real, cumplimiento municipal y mapa antifraude.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143344_07c265dd.png',
  },
  {
    id: 'pbi-mapa',
    title: 'Auditoría Geoespacial y Cobertura',
    category: 'Power BI',
    caption: '100% cobertura GPS válida en UTM Huso 19N y balance observado por edad y sexo.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143311_77e23f7f.png',
  },
  {
    id: 'pbi-cuotas',
    title: 'Calibración Demográfica y CV (12 Estratos)',
    category: 'Power BI',
    caption: 'Contraste muestra vs. campo y diagnóstico de paradoja de agregación por municipio.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143411_1e8cde53.png',
  },
  {
    id: 'pbi-encuestador',
    title: 'Control Operativo Individual (±2σ)',
    category: 'Power BI',
    caption: 'Ritmo diario frente a media 10,76 enc./jornada, bandas ±2σ y proyección de cierre.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143434_003b9557.png',
  },
  {
    id: 'pbi-conciliacion',
    title: 'Conciliación Central vs. Registro de Campo',
    category: 'Power BI',
    caption: 'Cruce automatizado entre tabulados centrales (1.548) y efectivas en campo (1.550).',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143459_62dcc52b.png',
  },
  {
    id: 'sheets-seguimiento',
    title: 'Motor Operativo SEGUIMIENTO_CUOTAS',
    category: 'Google Sheets',
    caption: 'Control de 15 encuestadores, semáforo por estrato y proyección automática de cierre.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_143946_f240b3c7.png',
  },
  {
    id: 'sheets-dashboard',
    title: 'Dashboard Interactivo por Encuestador',
    category: 'Google Sheets',
    caption: 'Selector dinámico ENC-01..ENC-15, alertas ±2σ y enlaces directos a Google Maps.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_144030_e8a3aa9f.png',
  },
  {
    id: 'sheets-estados',
    title: 'Escalabilidad Nacional (24 Estados)',
    category: 'Google Sheets',
    caption: 'Plantilla maestra ANALISIS_ESTADOS con CV por entidad federal listo para despliegue nacional.',
    src: '/assets/aistudio/Captura_de_pantalla_2026-11-30_144200_f3dc5b0d.png',
  },
];

export const MUNICIPAL_DATA: MunicipalityRow[] = [
  {
    municipio: 'Sucre',
    cuota: 290,
    efectivas: 288,
    pendientes: 11,
    exceso: 9,
    avance: 99.3,
    cv: 2.5,
    diagnostico: 'optimo',
  },
  {
    municipio: 'Girardot',
    cuota: 270,
    efectivas: 286,
    pendientes: 0,
    exceso: 16,
    avance: 105.9,
    cv: 15.3,
    diagnostico: 'moderado',
  },
  {
    municipio: 'Zamora',
    cuota: 240,
    efectivas: 243,
    pendientes: 0,
    exceso: 3,
    avance: 101.3,
    cv: 6.3,
    diagnostico: 'optimo',
  },
  {
    municipio: 'Fco. Linares Alcántara',
    cuota: 240,
    efectivas: 145,
    pendientes: 95,
    exceso: 0,
    avance: 60.4,
    cv: 38.2,
    diagnostico: 'alto',
  },
  {
    municipio: 'Santiago Mariño',
    cuota: 180,
    efectivas: 189,
    pendientes: 0,
    exceso: 9,
    avance: 105.0,
    cv: 56.6,
    diagnostico: 'alto',
  },
  {
    municipio: 'Libertador',
    cuota: 165,
    efectivas: 130,
    pendientes: 35,
    exceso: 0,
    avance: 78.8,
    cv: 14.7,
    diagnostico: 'optimo',
  },
  {
    municipio: 'José Félix Ribas',
    cuota: 150,
    efectivas: 157,
    pendientes: 0,
    exceso: 7,
    avance: 104.7,
    cv: 15.5,
    diagnostico: 'moderado',
  },
  {
    municipio: 'Santos Michelena',
    cuota: 105,
    efectivas: 106,
    pendientes: 0,
    exceso: 1,
    avance: 101.0,
    cv: 21.0,
    diagnostico: 'moderado',
  },
];

export const ENUMERATOR_DATA: EnumeratorRow[] = [
  { id: 'ENC-01', municipio: 'José Félix Ribas', cuota: 150, realizadas: 157, dif: -7, avance: 104.7, promDiario: 12.1, estatus: 'Completado' },
  { id: 'ENC-02', municipio: 'Girardot', cuota: 135, realizadas: 150, dif: -15, avance: 111.1, promDiario: 11.5, estatus: 'Completado' },
  { id: 'ENC-03', municipio: 'Girardot', cuota: 135, realizadas: 136, dif: -1, avance: 100.7, promDiario: 11.3, estatus: 'Completado' },
  { id: 'ENC-04', municipio: 'Libertador', cuota: 165, realizadas: 130, dif: 35, avance: 78.8, promDiario: 13.0, estatus: 'En proceso' },
  { id: 'ENC-05', municipio: 'Santiago Mariño', cuota: 90, realizadas: 99, dif: -9, avance: 110.0, promDiario: 11.0, estatus: 'Completado' },
  { id: 'ENC-06', municipio: 'Santiago Mariño', cuota: 90, realizadas: 97, dif: -7, avance: 107.8, promDiario: 13.9, estatus: 'Completado' },
  { id: 'ENC-07', municipio: 'Santos Michelena', cuota: 52, realizadas: 52, dif: 0, avance: 100.0, promDiario: 8.7, estatus: 'Completado' },
  { id: 'ENC-08', municipio: 'Santos Michelena', cuota: 53, realizadas: 54, dif: -1, avance: 101.9, promDiario: 9.0, estatus: 'Completado' },
  { id: 'ENC-09', municipio: 'Sucre', cuota: 96, realizadas: 105, dif: -9, avance: 109.4, promDiario: 11.7, estatus: 'Completado' },
  { id: 'ENC-10', municipio: 'Sucre', cuota: 97, realizadas: 90, dif: 7, avance: 92.8, promDiario: 9.0, estatus: 'En proceso' },
  { id: 'ENC-11', municipio: 'Sucre', cuota: 97, realizadas: 93, dif: 4, avance: 95.9, promDiario: 10.3, estatus: 'En proceso' },
  { id: 'ENC-12', municipio: 'Zamora', cuota: 120, realizadas: 121, dif: -1, avance: 100.8, promDiario: 11.0, estatus: 'Completado' },
  { id: 'ENC-13', municipio: 'Zamora', cuota: 120, realizadas: 122, dif: -2, avance: 101.7, promDiario: 11.1, estatus: 'Completado' },
  { id: 'ENC-14', municipio: 'Fco. Linares Alcántara', cuota: 120, realizadas: 62, dif: 58, avance: 51.7, promDiario: 6.9, estatus: 'En proceso' },
  { id: 'ENC-15', municipio: 'Fco. Linares Alcántara', cuota: 120, realizadas: 83, dif: 37, avance: 69.2, promDiario: 9.2, estatus: 'En proceso' },
];

export const SPC_JORNADAS_DATA: SpcJornada[] = [
  { fecha: '26 Oct', ritmo: 9.4, media: 10.76 },
  { fecha: '27 Oct', ritmo: 10.2, media: 10.76 },
  { fecha: '28 Oct', ritmo: 11.1, media: 10.76 },
  { fecha: '29 Oct', ritmo: 11.8, media: 10.76 },
  { fecha: '30 Oct', ritmo: 10.5, media: 10.76 },
  { fecha: '31 Oct', ritmo: 9.9, media: 10.76 },
  { fecha: '01 Nov', ritmo: 10.8, media: 10.76 },
  { fecha: '02 Nov', ritmo: 11.4, media: 10.76 },
  { fecha: '03 Nov', ritmo: 10.6, media: 10.76 },
  { fecha: '04 Nov', ritmo: 11.2, media: 10.76 },
  { fecha: '05 Nov', ritmo: 10.9, media: 10.76 },
  { fecha: '06 Nov', ritmo: 11.5, media: 10.76 },
  { fecha: '07 Nov', ritmo: 10.4, media: 10.76 },
  { fecha: '08 Nov', ritmo: 10.7, media: 10.76 },
  { fecha: '09 Nov', ritmo: 11.1, media: 10.76 },
  { fecha: '10 Nov', ritmo: 10.7, media: 10.76 },
];

export const DEMOGRAPHIC_STRATA: DemographicStratum[] = [
  { sexo: 'Mujer', edad: '15-19', realizadas: 73, meta: 75, avance: 97.3 },
  { sexo: 'Mujer', edad: '20-25', realizadas: 87, meta: 79, avance: 110.1 },
  { sexo: 'Mujer', edad: '26-35', realizadas: 155, meta: 146, avance: 106.2 },
  { sexo: 'Mujer', edad: '36-45', realizadas: 133, meta: 145, avance: 91.7 },
  { sexo: 'Mujer', edad: '46-54', realizadas: 113, meta: 113, avance: 100.0 },
  { sexo: 'Mujer', edad: '55+', realizadas: 193, meta: 210, avance: 91.9 },
  { sexo: 'Hombre', edad: '15-19', realizadas: 90, meta: 102, avance: 88.2 },
  { sexo: 'Hombre', edad: '20-25', realizadas: 97, meta: 108, avance: 89.8 },
  { sexo: 'Hombre', edad: '26-35', realizadas: 175, meta: 182, avance: 96.2 },
  { sexo: 'Hombre', edad: '36-45', realizadas: 146, meta: 171, avance: 85.4 },
  { sexo: 'Hombre', edad: '46-54', realizadas: 126, meta: 139, avance: 90.6 },
  { sexo: 'Hombre', edad: '55+', realizadas: 160, meta: 170, avance: 94.1 },
];

export const BUSINESS_RISKS = [
  {
    index: '01',
    title: 'Sesgos demográficos por conveniencia',
    desc: 'Tendencia natural a sobre-entrevistar segmentos de edad y sexo más accesibles, rompiendo el equilibrio proporcional exigido por los 12 estratos muestrales.',
  },
  {
    index: '02',
    title: 'Concentración urbana céntrica',
    desc: 'Agrupamiento de entrevistas en cascos céntricos de fácil tránsito en lugar de cubrir la dispersión territorial asignada en los 8 municipios.',
  },
  {
    index: '03',
    title: 'Retrasos ocultos por compensación cruzada',
    desc: 'Los sobrecupos de encuestadores rápidos maquillan los rezagos de zonas difíciles cuando se reportan promedios globales sin separar pendientes.',
  },
  {
    index: '04',
    title: 'Registros duplicados o fabricados sin visita real',
    desc: 'Captura de formularios fuera de zona, edición manual de coordenadas o llenado acelerado sin desplazamiento físico comprobable.',
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    step: '01',
    title: 'Captura Móvil Georreferenciada (Index.html + Apps Script doGet)',
    tech: 'Web App Móvil · WGS84 → UTM 19N (EPSG:32619)',
    summary:
      'Formulario web móvil con bloqueo táctil de GPS (pointer-events: none), validación de precisión en metros y conversión geodésica instantánea a coordenadas planas UTM Zona 19N.',
    details:
      'Asigna automáticamente el correlativo REG-XXXX, sella la hora exacta en servidor y genera un hipervínculo directo a Google Maps por cada entrevista.',
  },
  {
    step: '02',
    title: 'Motor Operativo Diario en Google Sheets / Excel',
    tech: '11 Hojas Modulares · LET / HSTACK / SUMIFS',
    summary:
      'Consolidación en tiempo real de cuotas municipales, nómina de campo, cálculo de pagos, conciliación central y alertas estadísticas ±2σ.',
    details:
      'Arquitectura desacoplada con fórmulas matriciales modernas que calculan el Coeficiente de Variación (CV) por municipio sin macros frágiles.',
  },
  {
    step: '03',
    title: 'Capa Semántica y Gobierno en Power BI PBIP / Power Query M',
    tech: 'Power BI PBIP · TMDL · Power Query (M)',
    summary:
      'Modelo relacional versionable en Git con anonimización automática de la tabla NOMINA excluyendo cédulas, teléfonos y cuentas bancarias.',
    details:
      'Garantiza Privacidad por Diseño (Privacy by Design) al exponer únicamente ID_Encuestador, Municipio y Cuota al modelo analítico.',
  },
  {
    step: '04',
    title: 'Inteligencia Ejecutiva en DAX y Cartografía',
    tech: 'DAX Iteradores · Mapas sin Agregación',
    summary:
      'Filtrado cruzado por encuestador, municipio y fecha sin agregación de coordenadas, separando estrictamente pendientes sin compensar de excesos sobre cuota.',
    details:
      'Impide que sobrecupos locales maquillen déficits territoriales y permite auditar punto a punto la ruta diaria en terreno.',
  },
];

export const ELEVEN_SHEETS: SheetItem[] = [
  { name: 'REGISTRO_ENCUESTAS', role: 'Base transaccional inmutable (Cols A:N) con correlativo REG-XXXX, timestamp y UTM 19N.', tag: 'Ingesta' },
  { name: 'CUOTAENTIDAD', role: 'Meta agregada estatal (1.640 encuestas) y distribución base por sexo y edad.', tag: 'Parámetros' },
  { name: 'CUOTAMUNICIPIOS', role: 'Matriz oficial de cuotas por los 8 municipios de Aragua y 12 estratos.', tag: 'Parámetros' },
  { name: 'CUOTAAREAOPERATIVA', role: 'Asignación territorial de cuotas individuales para los 15 encuestadores.', tag: 'Operación' },
  { name: 'NOMINA', role: 'Maestro de personal y datos bancarios (aislado y anonimizado hacia Power BI).', tag: 'Gobierno' },
  { name: 'CALCULO PAGO', role: 'Liquidación automatizada de honorarios según entrevistas efectivas validadas.', tag: 'Administración' },
  { name: 'SEGUIMIENTO_CUOTAS', role: 'Cruce diario de avance vs. cuota aplicando Regla de No Compensación.', tag: 'Control' },
  { name: 'DASHBOARD_INTERACTIVO', role: 'Tablero gerencial rápido con matrices LET / HSTACK para coordinación.', tag: 'BI Operativo' },
  { name: 'ANALISIS_CUOTAS', role: 'Cálculo de desviación estándar y Coeficiente de Variación (CV) por municipio.', tag: 'Estadística' },
  { name: 'ANALISIS_ESTADOS', role: 'Plantilla maestra de monitoreo consolidado para despliegue multi-estado.', tag: 'Escalabilidad' },
  { name: 'CUOTAS_ESTADOS', role: 'Parametrización nacional preparada para escalar a los 24 estados.', tag: 'Escalabilidad' },
];

export const CODE_SNIPPETS: Record<CodeTabKey, CodeArtifact> = {
  html: {
    filename: 'Index.html — Web App Captura Móvil GPS',
    shortLabel: 'Index.html (GPS)',
    description:
      'Interfaz móvil real en producción con bloqueo táctil de coordenadas GPS (pointer-events: none), validación de precisión satelital en metros y envío directo a Google Apps Script.',
    code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Registro de Encuestas - Aragua</title>
  <style>
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { background-color: #f1f5f9; margin: 0; padding: 16px; color: #0f172a; }
    .card { background: #ffffff; border-radius: 12px; padding: 22px; max-width: 480px; margin: 0 auto; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
    h2 { margin-top: 0; color: #1e3a8a; font-size: 1.25rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    .field { margin-bottom: 14px; }
    label { display: block; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: #475569; margin-bottom: 5px; }
    select, input { width: 100%; padding: 11px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.95rem; background: #fff; }

    /* Panel GPS: Visible pero estrictamente inalterable */
    .gps-panel { background-color: #f0fdf4; border: 1.5px solid #86efac; border-radius: 8px; padding: 12px; margin-bottom: 16px; }
    .gps-input-locked {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      color: #1e293b;
      font-family: monospace;
      font-weight: 700;
      pointer-events: none; /* Bloquea cualquier interacción táctil o clic */
      user-select: none;    /* Impide selección o pegado de texto */
      cursor: not-allowed;
    }
    .btn-submit { width: 100%; background: #1d4ed8; color: #fff; border: none; padding: 14px; border-radius: 8px; font-size: 1rem; font-weight: 700; cursor: pointer; }
    .btn-submit:disabled { background: #94a3b8; cursor: not-allowed; }
  </style>
</head>
<body>
<div class="card">
  <h2>Registro de Campo - Aragua</h2>
  <form id="surveyForm" onsubmit="enviarFormulario(event)">
    <div class="gps-panel">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <strong>Coordenadas GPS (Automáticas)</strong>
        <span id="gpsStatus">Obteniendo GPS...</span>
      </div>
      <div style="display:flex;gap:8px;">
        <input type="text" id="lat" class="gps-input-locked" readonly required placeholder="Latitud">
        <input type="text" id="lon" class="gps-input-locked" readonly required placeholder="Longitud">
      </div>
      <div id="gpsAccuracy" style="font-size:0.75rem;color:#15803d;margin-top:6px;"></div>
    </div>

    <div class="field">
      <label>ID Encuestador</label>
      <select id="encuestador" required><option value="">Seleccione su código...</option></select>
    </div>

    <div class="field">
      <label>Municipio</label>
      <select id="municipio" required>
        <option value="">Seleccione el municipio...</option>
        <option value="GIRARDOT">GIRARDOT</option>
        <option value="JOSÉ FELIX RIBAS">JOSÉ FELIX RIBAS</option>
        <option value="LIBERTADOR">LIBERTADOR</option>
        <option value="SANTIAGO MARIÑO">SANTIAGO MARIÑO</option>
        <option value="SANTOS MICHELENA">SANTOS MICHELENA</option>
        <option value="SUCRE">SUCRE</option>
        <option value="ZAMORA">ZAMORA</option>
        <option value="FRANCISCO LINARES ALCÁNTARA">FRANCISCO LINARES ALCÁNTARA</option>
      </select>
    </div>

    <div class="field">
      <label>Parroquia / Sector / Dirección</label>
      <input type="text" id="parroquia" required placeholder="Ej: San Joaquín, Calle 4, Ref. Escuela">
    </div>

    <div class="field">
      <label>Sexo del Informante</label>
      <select id="sexo" required>
        <option value="">Seleccione sexo...</option>
        <option value="Femenino">Femenino</option>
        <option value="Masculino">Masculino</option>
      </select>
    </div>

    <div class="field">
      <label>Rango de Edad</label>
      <select id="rangoEdad" required>
        <option value="15-19">15-19 años</option>
        <option value="20-25">20-25 años</option>
        <option value="26-35">26-35 años</option>
        <option value="36-45">36-45 años</option>
        <option value="46-54">46-54 años</option>
        <option value="55+">55+ años</option>
      </select>
    </div>

    <div class="field">
      <label>Estatus de la Encuesta</label>
      <select id="estatus" required>
        <option value="Efectiva">Efectiva</option>
        <option value="Reemplazo">Reemplazo</option>
        <option value="Incompleta">Incompleta</option>
      </select>
    </div>

    <button type="submit" id="btnSubmit" class="btn-submit" disabled>Esperando señal GPS...</button>
  </form>
</div>

<script>
  const selectEnc = document.getElementById('encuestador');
  for (let i = 1; i <= 15; i++) {
    const code = 'ENC-' + (i < 10 ? '0' + i : i);
    const opt = document.createElement('option');
    opt.value = code; opt.textContent = code;
    selectEnc.appendChild(opt);
  }

  function capturarGps() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.getElementById('lat').value = pos.coords.latitude.toFixed(6);
        document.getElementById('lon').value = pos.coords.longitude.toFixed(6);
        document.getElementById('gpsStatus').innerText = 'Fijo';
        document.getElementById('gpsAccuracy').innerText = 'Precisión satelital: ±' + Math.round(pos.coords.accuracy) + ' metros';
        const btn = document.getElementById('btnSubmit');
        btn.disabled = false;
        btn.innerText = 'Enviar Encuesta';
      },
      () => { document.getElementById('gpsStatus').innerText = 'Sin señal GPS'; },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }
  window.onload = capturarGps;
</script>
</body>
</html>`,
  },
  gs: {
    filename: 'Code.gs — Google Apps Script + Conversión UTM 19N',
    shortLabel: 'Code.gs (UTM 19N)',
    description:
      'Controlador doGet(), conversión geodésica completa WGS84 a UTM Zona 19N (EPSG:32619), correlativo REG-XXXX y escritura atómica en REGISTRO_ENCUESTAS (Cols A:N).',
    code: `function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Registro de Campo - Encuestas Aragua')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

// Conversión precisa de WGS84 (Lat, Lon) a UTM Zona 19N (Aragua / Venezuela - EPSG:32619)
function latLonToUtm19N(lat, lon) {
  const a = 6378137.0; // Semieje mayor WGS84
  const f = 1 / 298.257223563;
  const b = a * (1 - f);
  const e2 = (a * a - b * b) / (a * a);
  const ep2 = (a * a - b * b) / (b * b);
  const k0 = 0.9996;
  const lambda0 = -69.0 * Math.PI / 180.0; // Meridiano central Zona 19 (-69°)

  const phi = lat * Math.PI / 180.0;
  const lambda = lon * Math.PI / 180.0;

  const N = a / Math.sqrt(1 - e2 * Math.sin(phi) * Math.sin(phi));
  const T = Math.tan(phi) * Math.tan(phi);
  const C = ep2 * Math.cos(phi) * Math.cos(phi);
  const A = Math.cos(phi) * (lambda - lambda0);

  const M = a * ((1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 * e2 * e2 / 256) * phi
    - (3 * e2 / 8 + 3 * e2 * e2 / 32 + 45 * e2 * e2 * e2 / 1024) * Math.sin(2 * phi)
    + (15 * e2 * e2 / 256 + 45 * e2 * e2 * e2 / 1024) * Math.sin(4 * phi)
    - (35 * e2 * e2 * e2 / 3072) * Math.sin(6 * phi));

  const x = k0 * N * (A + (1 - T + C) * Math.pow(A, 3) / 6
    + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * Math.pow(A, 5) / 120) + 500000.0;

  const y = k0 * (M + N * Math.tan(phi) * (A * A / 2
    + (5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4) / 24
    + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * Math.pow(A, 6) / 720));

  return { utmX: Math.round(x), utmY: Math.round(y) };
}

function registrarEncuesta(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('REGISTRO_ENCUESTAS');
  if (!sheet) throw new Error('No se encontró la pestaña REGISTRO_ENCUESTAS');

  const lastRow = sheet.getLastRow();
  let nextRow = 2;
  for (let r = 2; r <= Math.max(lastRow, 2); r++) {
    const val = sheet.getRange(r, 3).getValue();
    if (!val || val === '') { nextRow = r; break; }
    if (r === lastRow) nextRow = lastRow + 1;
  }

  const idEncuesta = 'REG-' + ('0000' + (nextRow - 1)).slice(-4);
  const fecha = new Date();
  const lat = parseFloat(data.lat);
  const lon = parseFloat(data.lon);
  if (isNaN(lat) || isNaN(lon)) throw new Error('Coordenadas GPS no válidas.');

  const utm = latLonToUtm19N(lat, lon);
  const mapsUrl = \`https://www.google.com/maps?q=\${lat},\${lon}\`;

  // Insertar en REGISTRO_ENCUESTAS (Columnas A:N)
  const rowValues = [[
    idEncuesta, fecha, data.encuestador, data.municipio, data.parroquia,
    data.sexo, data.rangoEdad, data.estatus, '19N',
    utm.utmX, utm.utmY, lat, lon, mapsUrl
  ]];
  sheet.getRange(nextRow, 1, 1, 14).setValues(rowValues);

  return { exito: true, id: idEncuesta };
}`,
  },
  dax: {
    filename: 'Medidas seguimiento campo.dax',
    shortLabel: 'Medidas.dax',
    description:
      'Medidas DAX de auditoría: conteo estricto de entrevistas Efectivas (1.550) y Regla de No Compensación territorial (142 pendientes vs. 52 excesos).',
    code: `// 1. Conteo estricto de entrevistas efectivas (excluye estatus "Reemplazo")
Encuestas Efectivas =
CALCULATE(
    DISTINCTCOUNT(REGISTRO_ENCUESTAS[ID_Encuesta]),
    REGISTRO_ENCUESTAS[Estatus] = "Efectiva"
)

// 2. Meta muestral oficial (1.640 encuestas)
Cuota Asignada Total =
SUM(CUOTA_MUNICIPIO[Cuota_Asignada])

// 3. Regla de No Compensación: Pendientes Reales por Municipio/Estrato
// Evita que excesos en Girardot o Mariño oculten el déficit en Linares Alcántara o Libertador.
Pendientes sin Compensar =
SUMX(
    VALUES(CUOTA_MUNICIPIO[Clave_Municipio_Estrato]),
    VAR vCuota = [Cuota Asignada Total]
    VAR vEfectivas = [Encuestas Efectivas]
    RETURN
        MAX(0, vCuota - vEfectivas)
)

// 4. Sobrecupos (Exceso sobre Cuota)
Exceso sobre Cuota =
SUMX(
    VALUES(CUOTA_MUNICIPIO[Clave_Municipio_Estrato]),
    VAR vCuota = [Cuota Asignada Total]
    VAR vEfectivas = [Encuestas Efectivas]
    RETURN
        MAX(0, vEfectivas - vCuota)
)

// 5. Porcentaje de Cumplimiento Global (1.550 / 1.640 = 94,5%)
% Cumplimiento Global =
DIVIDE([Encuestas Efectivas], [Cuota Asignada Total], 0)

// 6. Cobertura GPS Válida (100,0%)
% Cobertura GPS Válida =
VAR vConGPS =
    CALCULATE(
        [Encuestas Efectivas],
        NOT(ISBLANK(REGISTRO_ENCUESTAS[Latitud_WGS84])),
        NOT(ISBLANK(REGISTRO_ENCUESTAS[Longitud_WGS84]))
    )
RETURN
    DIVIDE(vConGPS, [Encuestas Efectivas], 0)`,
  },
  m: {
    filename: 'Power Query (M) — Gobierno NOMINA',
    shortLabel: 'Power Query (M)',
    description:
      'Privacidad por diseño: filtra y descarta Cédula, Teléfono, Banco y Número de Cuenta de NOMINA antes de cargar CUOTA_ENCUESTADOR al modelo semántico.',
    code: `let
    // Conexión al libro operativo maestro
    Origen = Excel.Workbook(File.Contents(RutaArchivoOperativo), null, true),
    Nomina_Sheet = Origen{[Item="NOMINA", Kind="Sheet"]}[Data],
    Encabezados = Table.PromoteHeaders(Nomina_Sheet, [PromoteAllScalars=true]),

    // PRIVACY BY DESIGN (Gobierno de Datos):
    // Se retienen únicamente columnas analíticas no sensibles.
    // Excluidas explícitamente: Cedula, Telefono, Banco, Numero_Cuenta.
    ColumnasAnaliticas = Table.SelectColumns(
        Encabezados,
        {
            "ID_Encuestador",
            "Municipio",
            "Cuota_Asignada",
            "Jornadas_Activas",
            "Estatus_Operativo"
        }
    ),

    CUOTA_ENCUESTADOR = Table.TransformColumnTypes(
        ColumnasAnaliticas,
        {
            {"ID_Encuestador", type text},
            {"Municipio", type text},
            {"Cuota_Asignada", Int64.Type},
            {"Jornadas_Activas", Int64.Type},
            {"Estatus_Operativo", type text}
        }
    )
in
    CUOTA_ENCUESTADOR`,
  },
  pbip: {
    filename: 'Estructura PBIP / TMDL (Git)',
    shortLabel: 'PBIP / TMDL',
    description:
      'Arquitectura Power BI Project (PBIP) versionable en Git con definiciones tabulares en formato legible TMDL y 5 vistas ejecutivas.',
    code: `SEGUIMIENTO_ENCUESTA_PRIVADA/
├── SEGUIMIENTO ENCUESTAS.pbip                   # Archivo raíz del proyecto Power BI
├── .gitignore                                   # Excluye cachés locales y credenciales
├── SEGUIMIENTO ENCUESTAS.SemanticModel/
│   ├── definition.pbism
│   └── definition/
│       ├── model.tmdl                           # Configuración global del modelo
│       ├── relationships.tmdl                   # Relaciones 1:N (Esquema Estrella)
│       └── tables/
│           ├── REGISTRO_ENCUESTAS.tmdl          # Hechos + GPS WGS84 / UTM 19N
│           ├── CUOTA_ENCUESTADOR.tmdl           # Metas ENC-01..ENC-15 (anonimizada)
│           ├── CUOTA_MUNICIPIO.tmdl             # 8 municipios x 12 estratos (1.640)
│           ├── ANALISIS_CUOTAS.tmdl             # Balance y CV demográfico
│           ├── DIM_MUNICIPIO.tmdl               # Dimensión territorial oficial
│           ├── DIM_ESTRATO.tmdl                 # 12 estratos Sexo × Edad
│           └── _Medidas_Campo.tmdl              # Medidas DAX de auditoría y cuotas
└── SEGUIMIENTO ENCUESTAS.Report/
    ├── definition.pbir
    └── definition/pages/                        # 5 vistas ejecutivas (Fluent2 Theme)
        ├── Mapa y cobertura
        ├── Avance y control
        ├── Análisis cuotas demográficas
        ├── Control por encuestador
        └── Conciliación municipal`,
  },
};

export const LET_CV_FORMULA = `=LET(
  muni, CUOTAMUNICIPIOS[Municipio],
  meta, CUOTAMUNICIPIOS[Cuota],
  real, COUNTIFS(REGISTRO_ENCUESTAS[Municipio], muni, REGISTRO_ENCUESTAS[Estatus], "Efectiva"),
  pct,  IFERROR(real / meta, 0),
  cv,   IFERROR(STDEV.P(pct) / AVERAGE(pct), 0),
  diag, IF(cv <= 0.15, "Óptimo", IF(cv <= 0.25, "Moderado", "Alta Dispersión")),
  HSTACK(muni, meta, real, pct, cv, diag)
)`;
