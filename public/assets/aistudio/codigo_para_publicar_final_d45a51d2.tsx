import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Line,
  ReferenceLine,
  Area
} from 'recharts';
import {
  ShieldCheck,
  MapPin,
  BarChart3,
  Layers,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Copy,
  Check,
  Code2,
  Database,
  FileSpreadsheet,
  Lock,
  Compass,
  Activity,
  ArrowRight,
  Calendar,
  FileText,
  X,
  Menu,
  Linkedin,
  Mail,
  ChevronRight,
  Filter,
  Users,
  Globe,
  Terminal,
  Printer,
  ExternalLink,
  Columns,
  Maximize2,
  Video,
  Award,
  Briefcase,
  GraduationCap,
  Phone,
  Cpu,
  Volume2
} from 'lucide-react';

// ============================================================================
// LOGO SVG PERSONALIZADO: ISOTIPO LB + CURVA ESTADÍSTICA + NODOS DE FLUJO
// ============================================================================

function BrandLogo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Luis Alberto Borges Fernández"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="lbGradBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="lbCurveGrad" x1="6" y1="36" x2="42" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#lbGradBg)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="11.25" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
      {/* Curva de distribución estadística sutil de fondo */}
      <path
        d="M6 35C11 35 14 29 18 21C21.5 14 26.5 14 30 21C34 29 37 35 42 35"
        stroke="url(#lbCurveGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* Nodos de flujo de datos */}
      <circle cx="9" cy="34.5" r="2.2" fill="#67E8F9" />
      <circle cx="24" cy="15.8" r="2.4" fill="#FFFFFF" />
      <circle cx="39" cy="34.5" r="2.2" fill="#67E8F9" />
      {/* Monograma geométrico LB */}
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="16"
        letterSpacing="-0.5"
      >
        LB
      </text>
    </svg>
  );
}

// ============================================================================
// DATOS REALES VERIFICADOS DEL CORTE OPERATIVO (ESTADO ARAGUA)
// ============================================================================

const MUNICIPAL_DATA = [
  {
    municipio: 'Sucre',
    cuota: 290,
    efectivas: 288,
    pendientes: 11,
    exceso: 9,
    avance: 99.3,
    cv: 2.5,
    diagnostico: 'optimo'
  },
  {
    municipio: 'Girardot',
    cuota: 270,
    efectivas: 286,
    pendientes: 0,
    exceso: 16,
    avance: 105.9,
    cv: 15.3,
    diagnostico: 'moderado'
  },
  {
    municipio: 'Zamora',
    cuota: 240,
    efectivas: 243,
    pendientes: 0,
    exceso: 3,
    avance: 101.3,
    cv: 6.3,
    diagnostico: 'optimo'
  },
  {
    municipio: 'Fco. Linares Alcántara',
    cuota: 240,
    efectivas: 145,
    pendientes: 95,
    exceso: 0,
    avance: 60.4,
    cv: 38.2,
    diagnostico: 'alto'
  },
  {
    municipio: 'Santiago Mariño',
    cuota: 180,
    efectivas: 189,
    pendientes: 0,
    exceso: 9,
    avance: 105.0,
    cv: 56.6,
    diagnostico: 'alto'
  },
  {
    municipio: 'Libertador',
    cuota: 165,
    efectivas: 130,
    pendientes: 35,
    exceso: 0,
    avance: 78.8,
    cv: 14.7,
    diagnostico: 'optimo'
  },
  {
    municipio: 'José Félix Ribas',
    cuota: 150,
    efectivas: 157,
    pendientes: 0,
    exceso: 7,
    avance: 104.7,
    cv: 15.5,
    diagnostico: 'moderado'
  },
  {
    municipio: 'Santos Michelena',
    cuota: 105,
    efectivas: 106,
    pendientes: 0,
    exceso: 1,
    avance: 101.0,
    cv: 21.0,
    diagnostico: 'moderado'
  }
];

const ENUMERATOR_DATA = [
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
  { id: 'ENC-15', municipio: 'Fco. Linares Alcántara', cuota: 120, realizadas: 83, dif: 37, avance: 69.2, promDiario: 9.2, estatus: 'En proceso' }
];

const SPC_JORNADAS_DATA = [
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
  { fecha: '10 Nov', ritmo: 10.7, media: 10.76 }
];

const DEMOGRAPHIC_STRATA = [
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
  { sexo: 'Hombre', edad: '55+', realizadas: 160, meta: 170, avance: 94.1 }
];

const ARCHITECTURE_LAYERS = [
  {
    step: '01',
    title: 'Captura Móvil Georreferenciada (Index.html + Apps Script doGet)',
    tech: 'Web App Móvil · WGS84 -> UTM 19N (EPSG:32619)',
    summary: 'Formulario web móvil con bloqueo táctil de GPS (pointer-events: none), validación de precisión en metros y conversión geodésica instantánea a coordenadas planas UTM Zona 19N.',
    details: 'Asigna automáticamente el correlativo REG-XXXX, sella la hora exacta en servidor y genera un hipervínculo directo a Google Maps por cada entrevista.'
  },
  {
    step: '02',
    title: 'Motor Operativo Diario en Google Sheets / Excel',
    tech: '11 Hojas Modulares · LET / HSTACK / SUMIFS',
    summary: 'Consolidación en tiempo real de cuotas municipales, nómina de campo, cálculo de pagos, conciliación central y alertas estadísticas ±2σ.',
    details: 'Arquitectura desacoplada con fórmulas matriciales modernas que calculan el Coeficiente de Variación (CV) por municipio sin macros frágiles.'
  },
  {
    step: '03',
    title: 'Capa Semántica y Gobierno en Power BI PBIP / Power Query M',
    tech: 'Power BI PBIP · TMDL · Power Query (M)',
    summary: 'Modelo relacional versionable en Git con anonimización automática de la tabla NOMINA excluyendo cédulas, teléfonos y cuentas bancarias.',
    details: 'Garantiza Privacidad por Diseño (Privacy by Design) al exponer únicamente ID_Encuestador, Municipio y Cuota al modelo analítico.'
  },
  {
    step: '04',
    title: 'Inteligencia Ejecutiva en DAX y Cartografía',
    tech: 'DAX Iteradores · Mapas sin Agregación',
    summary: 'Filtrado cruzado por encuestador, municipio y fecha sin agregación de coordenadas, separando estrictamente pendientes sin compensar de excesos sobre cuota.',
    details: 'Impide que sobrecupos locales maquillen déficits territoriales y permite auditar punto a punto la ruta diaria en terreno.'
  }
];

const ELEVEN_SHEETS = [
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
  { name: 'CUOTAS_ESTADOS', role: 'Parametrización nacional preparada para escalar a los 24 estados.', tag: 'Escalabilidad' }
];

// ============================================================================
// ARTEFACTOS DE CÓDIGO REALES DEL PROYECTO
// ============================================================================

const CODE_SNIPPETS = {
  html: {
    filename: 'Index.html — Web App Captura Móvil GPS',
    description: 'Interfaz móvil con bloqueo táctil de coordenadas GPS (pointer-events: none), validación de precisión en metros y envío directo a Google Apps Script.',
    code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Registro Operativo de Campo · GPS Testigo</title>
  <style>
    :root { --primary: #0f172a; --accent: #1d4ed8; --bg: #f8fafc; --border: #cbd5e1; }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { background: var(--bg); color: var(--primary); margin: 0; padding: 16px; }
    .card { max-width: 480px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 20px; box-shadow: 0 4px 20px rgba(15,23,42,.08); border: 1px solid #e2e8f0; }
    h1 { font-size: 1.15rem; margin: 0 0 4px; color: var(--primary); }
    .subtitle { font-size: 0.8rem; color: #64748b; margin-bottom: 16px; }
    label { display: block; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #334155; margin: 12px 0 6px; }
    select, input { width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid var(--border); font-size: 0.95rem; background: #fff; }
    /* PANEL GPS BLOQUEADO CONTRA EDICIÓN MANUAL */
    .gps-box {
      margin-top: 14px; padding: 12px; border-radius: 12px; background: #eff6ff;
      border: 1px solid #bfdbfe; pointer-events: none; user-select: none;
    }
    .gps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }
    .gps-field { background: #fff; padding: 8px; border-radius: 8px; border: 1px solid #dbeafe; font-family: monospace; font-size: 0.82rem; }
    .btn { width: 100%; margin-top: 16px; padding: 13px; border: none; border-radius: 12px; font-weight: 700; font-size: 0.95rem; cursor: pointer; }
    .btn-gps { background: #e2e8f0; color: #0f172a; }
    .btn-submit { background: var(--accent); color: #fff; }
    .btn-submit:disabled { background: #94a3b8; cursor: not-allowed; }
    #estado { margin-top: 12px; font-size: 0.85rem; font-weight: 600; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Captura Testigo · Operación Aragua</h1>
    <p class="subtitle">Validación satelital WGS84 &rarr; UTM Zona 19N (EPSG:32619)</p>

    <form id="formCampo">
      <label for="encuestador">ID Encuestador</label>
      <select id="encuestador" required>
        <option value="">Seleccione encuestador...</option>
        <option value="ENC-01">ENC-01 · José Félix Ribas</option>
        <option value="ENC-02">ENC-02 · Girardot</option>
        <option value="ENC-03">ENC-03 · Girardot</option>
        <option value="ENC-04">ENC-04 · Libertador</option>
        <option value="ENC-05">ENC-05 · Santiago Mariño</option>
        <option value="ENC-06">ENC-06 · Santiago Mariño</option>
        <option value="ENC-07">ENC-07 · Santos Michelena</option>
        <option value="ENC-08">ENC-08 · Santos Michelena</option>
        <option value="ENC-09">ENC-09 · Sucre</option>
        <option value="ENC-10">ENC-10 · Sucre</option>
        <option value="ENC-11">ENC-11 · Sucre</option>
        <option value="ENC-12">ENC-12 · Zamora</option>
        <option value="ENC-13">ENC-13 · Zamora</option>
        <option value="ENC-14">ENC-14 · Fco. Linares Alcántara</option>
        <option value="ENC-15">ENC-15 · Fco. Linares Alcántara</option>
      </select>

      <label for="municipio">Municipio Levantamiento</label>
      <select id="municipio" required>
        <option value="">Seleccione municipio...</option>
        <option value="Girardot">Girardot</option>
        <option value="Sucre">Sucre</option>
        <option value="Zamora">Zamora</option>
        <option value="Francisco Linares Alcántara">Francisco Linares Alcántara</option>
        <option value="Santiago Mariño">Santiago Mariño</option>
        <option value="Libertador">Libertador</option>
        <option value="José Félix Ribas">José Félix Ribas</option>
        <option value="Santos Michelena">Santos Michelena</option>
      </select>

      <label for="sexo">Sexo del Entrevistado</label>
      <select id="sexo" required>
        <option value="Mujer">Mujer</option>
        <option value="Hombre">Hombre</option>
      </select>

      <label for="edad">Grupo Etario (12 Estratos)</label>
      <select id="edad" required>
        <option value="15-19">15-19 años</option>
        <option value="20-25">20-25 años</option>
        <option value="26-35">26-35 años</option>
        <option value="36-45">36-45 años</option>
        <option value="46-54">46-54 años</option>
        <option value="55+">55+ años</option>
      </select>

      <label for="estatus">Estatus de Entrevista</label>
      <select id="estatus" required>
        <option value="Efectiva">Efectiva</option>
        <option value="Reemplazo">Reemplazo</option>
      </select>

      <!-- Coordenadas protegidas contra manipulación táctil -->
      <div class="gps-box" aria-readonly="true">
        <strong style="font-size:0.75rem; color:#1e3a8a;">TELEMETRÍA GPS BLOQUEADA (SOLO LECTURA)</strong>
        <div class="gps-grid">
          <div class="gps-field">Lat: <span id="latTxt">--</span></div>
          <div class="gps-field">Lon: <span id="lonTxt">--</span></div>
          <div class="gps-field">Precisión: <span id="accTxt">--</span></div>
          <div class="gps-field">UTM: <span id="utmStatus">Pendiente</span></div>
        </div>
      </div>

      <button type="button" class="btn btn-gps" onclick="capturarGPS()">
        Capturar Ubicación Satelital
      </button>
      <button type="submit" id="btnEnviar" class="btn btn-submit" disabled>
        Registrar Entrevista en Servidor
      </button>
      <div id="estado"></div>
    </form>
  </div>

  <script>
    let coordsActuales = null;

    function capturarGPS() {
      const estado = document.getElementById('estado');
      if (!navigator.geolocation) {
        estado.textContent = 'Geolocalización no soportada en este dispositivo.';
        return;
      }
      estado.textContent = 'Obteniendo fijación satelital de alta precisión...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords;
          coordsActuales = { lat: latitude, lon: longitude, accuracy: Math.round(accuracy) };
          document.getElementById('latTxt').textContent = latitude.toFixed(6);
          document.getElementById('lonTxt').textContent = longitude.toFixed(6);
          document.getElementById('accTxt').textContent = coordsActuales.accuracy + ' m';
          document.getElementById('utmStatus').textContent = 'Listo EPSG:32619';
          document.getElementById('btnEnviar').disabled = false;
          estado.textContent = 'Ubicación verificada (' + coordsActuales.accuracy + 'm).';
        },
        (err) => {
          estado.textContent = 'Error GPS (' + err.code + '): Active ubicación precisa.';
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
      );
    }

    document.getElementById('formCampo').addEventListener('submit', function(e) {
      e.preventDefault();
      if (!coordsActuales) return;
      const btn = document.getElementById('btnEnviar');
      btn.disabled = true;
      document.getElementById('estado').textContent = 'Sincronizando con REGISTRO_ENCUESTAS...';

      const payload = {
        encuestador: document.getElementById('encuestador').value,
        municipio: document.getElementById('municipio').value,
        sexo: document.getElementById('sexo').value,
        edad: document.getElementById('edad').value,
        estatus: document.getElementById('estatus').value,
        lat: coordsActuales.lat,
        lon: coordsActuales.lon,
        accuracy: coordsActuales.accuracy
      };

      google.script.run
        .withSuccessHandler((res) => {
          document.getElementById('estado').textContent =
            'Registrado: ' + res.idRegistro + ' | UTM 19N: ' + res.utmEste + 'E, ' + res.utmNorte + 'N';
          document.getElementById('formCampo').reset();
          coordsActuales = null;
        })
        .withFailureHandler((err) => {
          btn.disabled = false;
          document.getElementById('estado').textContent = 'Error de servidor: ' + err.message;
        })
        .registrarEncuesta(payload);
    });
  </script>
</body>
</html>`
  },
  gs: {
    filename: 'Code.gs — Google Apps Script + Conversión UTM 19N',
    description: 'Controlador doGet(), conversión geodésica completa WGS84 a UTM Zona 19N (EPSG:32619), correlativo REG-XXXX y escritura atómica en REGISTRO_ENCUESTAS (A:N).',
    code: `/**
 * Punto de entrada Web App (Google Apps Script)
 */
function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Sistema de Captura Testigo · Aragua')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Registra la entrevista con bloqueo contra concurrencia,
 * convierte WGS84 -> UTM Zona 19N (EPSG:32619) y escribe en REGISTRO_ENCUESTAS (A:N).
 */
function registrarEncuesta(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('REGISTRO_ENCUESTAS');
    const lastRow = sheet.getLastRow();

    // Generación de correlativo secuencial REG-0001
    const siguienteNum = lastRow;
    const idRegistro = 'REG-' + ('0000' + siguienteNum).slice(-4);
    const timestamp = new Date();

    // Conversión geodésica WGS84 -> UTM Zona 19N (Meridiano Central -69°)
    const utm = latLonToUtm19N(Number(payload.lat), Number(payload.lon));
    const mapsUrl = 'https://www.google.com/maps?q=' + payload.lat + ',' + payload.lon;
    const claveEstrato = payload.sexo + '_' + payload.edad;

    // Escritura en columnas A:N
    const fila = [
      idRegistro,               // A: ID_Encuesta
      timestamp,                // B: Marca_Temporal
      payload.encuestador,      // C: ID_Encuestador
      payload.municipio,        // D: Municipio
      payload.sexo,             // E: Sexo
      payload.edad,             // F: Grupo_Edad
      claveEstrato,             // G: Clave_Estrato
      payload.estatus,          // H: Estatus (Efectiva / Reemplazo)
      Number(payload.lat),      // I: Latitud_WGS84
      Number(payload.lon),      // J: Longitud_WGS84
      utm.este,                 // K: UTM_Este_19N
      utm.norte,                // L: UTM_Norte_19N
      Number(payload.accuracy), // M: Precision_GPS_Metros
      mapsUrl                   // N: Enlace_Google_Maps
    ];

    sheet.appendRow(fila);

    return {
      ok: true,
      idRegistro: idRegistro,
      utmEste: utm.este,
      utmNorte: utm.norte
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Conversión geodésica de coordenadas decimales WGS84 a UTM Zona 19N (EPSG:32619)
 * Parámetros elipsoide WGS84: a = 6378137.0 m, f = 1 / 298.257223563, k0 = 0.9996
 */
function latLonToUtm19N(lat, lon) {
  const a = 6378137.0;
  const f = 1 / 298.257223563;
  const k0 = 0.9996;
  const e2 = f * (2 - f);
  const ep2 = e2 / (1 - e2);

  // Zona 19N: Meridiano central = -69° (-1.2042771838760873 rad)
  const lon0 = (-69.0 * Math.PI) / 180.0;
  const latRad = (lat * Math.PI) / 180.0;
  const lonRad = (lon * Math.PI) / 180.0;

  const N = a / Math.sqrt(1 - e2 * Math.pow(Math.sin(latRad), 2));
  const T = Math.pow(Math.tan(latRad), 2);
  const C = ep2 * Math.pow(Math.cos(latRad), 2);
  const A = Math.cos(latRad) * (lonRad - lon0);

  const M = a * (
    (1 - e2 / 4 - (3 * Math.pow(e2, 2)) / 64 - (5 * Math.pow(e2, 3)) / 256) * latRad -
    ((3 * e2) / 8 + (3 * Math.pow(e2, 2)) / 32 + (45 * Math.pow(e2, 3)) / 1024) * Math.sin(2 * latRad) +
    ((15 * Math.pow(e2, 2)) / 256 + (45 * Math.pow(e2, 3)) / 1024) * Math.sin(4 * latRad) -
    ((35 * Math.pow(e2, 3)) / 3072) * Math.sin(6 * latRad)
  );

  const este = 500000.0 + k0 * N * (
    A +
    ((1 - T + C) * Math.pow(A, 3)) / 6 +
    ((5 - 18 * T + Math.pow(T, 2) + 72 * C - 58 * ep2) * Math.pow(A, 5)) / 120
  );

  const norte = k0 * (
    M + N * Math.tan(latRad) * (
      Math.pow(A, 2) / 2 +
      ((5 - T + 9 * C + 4 * Math.pow(C, 2)) * Math.pow(A, 4)) / 24 +
      ((61 - 58 * T + Math.pow(T, 2) + 600 * C - 330 * ep2) * Math.pow(A, 6)) / 720
    )
  );

  return {
    este: Math.round(este * 100) / 100,
    norte: Math.round(norte * 100) / 100
  };
}`
  },
  dax: {
    filename: 'Medidas seguimiento campo.dax',
    description: 'Medidas DAX de auditoría: conteo estricto de entrevistas Efectivas (1.550) y Regla de No Compensación territorial (142 pendientes vs. 52 excesos).',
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
    DIVIDE(vConGPS, [Encuestas Efectivas], 0)`
  },
  m: {
    filename: 'Power Query (M) — Gobierno NOMINA',
    description: 'Privacidad por diseño: filtra y descarta Cédula, Teléfono, Banco y Número de Cuenta de NOMINA antes de cargar CUOTA_ENCUESTADOR al modelo semántico.',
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
    CUOTA_ENCUESTADOR`
  },
  pbip: {
    filename: 'Estructura PBIP / TMDL (Git)',
    description: 'Arquitectura Power BI Project (PBIP) versionable en Git con definiciones tabulares en formato legible TMDL.',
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
│           ├── DIM_CALENDARIO.tmdl              # Jornadas operativas (26 Oct - 10 Nov)
│           └── _Medidas_Campo.tmdl              # Medidas DAX de auditoría y cuotas
└── SEGUIMIENTO ENCUESTAS.Report/
    ├── definition.pbir
    └── report.json                              # 5 vistas ejecutivas + guía gerencial`
  }
};

const LET_CV_FORMULA = `=LET(
  muni, CUOTAMUNICIPIOS[Municipio],
  meta, CUOTAMUNICIPIOS[Cuota],
  real, COUNTIFS(REGISTRO_ENCUESTAS[Municipio], muni, REGISTRO_ENCUESTAS[Estatus], "Efectiva"),
  pct,  IFERROR(real / meta, 0),
  cv,   IFERROR(STDEV.P(pct) / AVERAGE(pct), 0),
  diag, IF(cv <= 0.15, "Óptimo", IF(cv <= 0.25, "Moderado", "Alta Dispersión")),
  HSTACK(muni, meta, real, pct, cv, diag)
)`;

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const [videoLayout, setVideoLayout] = useState('dual'); // 'dual' | 'cinema'
  const [cinemaVideoTab, setCinemaVideoTab] = useState('captura'); // 'captura' | 'dashboard'
  const [activeDashboardTab, setActiveDashboardTab] = useState('avance');
  const [avanceView, setAvanceView] = useState('municipios'); // 'municipios' | 'encuestadores'
  const [cvSubView, setCvSubView] = useState('municipios'); // 'municipios' | 'estratos'
  const [cvFilter, setCvFilter] = useState('todos');
  const [activeCodeTab, setActiveCodeTab] = useState('html');
  const [copiedCode, setCopiedCode] = useState(false);

  // Modales y correo directo a luisborges31@gmail.com
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [methodModalOpen, setMethodModalOpen] = useState(false);
  const [copiedMailBody, setCopiedMailBody] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    correo: '',
    necesidad: ''
  });

  // Filtrado de municipios por diagnóstico CV
  const filteredMunicipalities = MUNICIPAL_DATA.filter((item) => {
    if (cvFilter === 'todos') return true;
    return item.diagnostico === cvFilter;
  });

  // Copiar bloque de código activo
  const handleCopyCode = () => {
    const codeText = CODE_SNIPPETS[activeCodeTab].code;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(codeText);
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Construir mailto estructurado hacia luisborges31@gmail.com
  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Diagnóstico 20 min - ${formData.empresa || 'Consulta de Proyecto BI / Datos'} (${formData.nombre || 'Contacto Portafolio'})`
    );
    const body = encodeURIComponent(
      `Hola Luis,\n\nMe gustaría agendar un diagnóstico de 20 minutos.\n\n` +
        `• Nombre: ${formData.nombre}\n` +
        `• Empresa / Organización: ${formData.empresa}\n` +
        `• Correo de contacto: ${formData.correo}\n` +
        `• Necesidad operativa:\n${formData.necesidad}\n\n` +
        `Enviado desde tu portafolio de Business Intelligence y Auditoría de Datos.`
    );
    return `mailto:luisborges31@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    window.location.href = buildMailtoHref();
  };

  const handleCopyDiagnosticMessage = () => {
    const plainText =
      `Para: luisborges31@gmail.com\n` +
      `Asunto: Diagnóstico 20 min - ${formData.empresa || 'Consulta'} (${formData.nombre || 'Contacto'})\n\n` +
      `Nombre: ${formData.nombre}\n` +
      `Empresa / Organización: ${formData.empresa}\n` +
      `Correo de contacto: ${formData.correo}\n` +
      `Necesidad operativa: ${formData.necesidad}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(plainText);
    }
    setCopiedMailBody(true);
    setTimeout(() => setCopiedMailBody(false), 2200);
  };

  // Badge visual del semáforo CV
  const renderCvBadge = (diagnostico, cv) => {
    if (diagnostico === 'optimo') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Óptimo ({cv.toFixed(1).replace('.', ',')}%)
        </span>
      );
    }
    if (diagnostico === 'moderado') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          Moderado ({cv.toFixed(1).replace('.', ',')}%)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
        Alta Dispersión ({cv.toFixed(1).replace('.', ',')}%)
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-500/20 selection:text-blue-900">
      {/* =====================================================================
          1. BARRA DE NAVEGACIÓN FIJA ENRIQUECIDA CON IDENTIDAD PROFESIONAL
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2">
            {/* Logo SVG + Marca Personal + Badge Ubicación */}
            <a href="#top" className="flex items-center gap-3 group min-w-0">
              <BrandLogo size={40} />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-extrabold text-white tracking-tight text-sm sm:text-base group-hover:text-cyan-300 transition-colors">
                    Luis Borges
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    Maracay, VE · Remoto
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  Estadístico · Científico de Datos | Operaciones & Automatización
                </p>
              </div>
            </a>

            {/* Enlaces Desktop */}
            <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold text-slate-300">
              <a href="#arquitectura" className="hover:text-white transition-colors">Arquitectura</a>
              <a href="#demo" className="hover:text-white transition-colors">Demo en Vivo</a>
              <a href="#tableros" className="hover:text-white transition-colors">Tableros</a>
              <a href="#decisiones" className="hover:text-white transition-colors">4 Decisiones</a>
              <a href="#ingenieria" className="hover:text-white transition-colors">Ingeniería</a>
              <a href="#perfil" className="hover:text-white transition-colors">Perfil</a>
            </nav>

            {/* Acciones Rápidas: LinkedIn, Correo y Botón Principal */}
            <div className="hidden md:flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/in/luis-borges-ia"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn · Luis Alberto Borges Fernández"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:luisborges31@gmail.com"
                title="Correo directo: luisborges31@gmail.com"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                onClick={() => setContactModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Agendar diagnóstico
              </button>
            </div>

            {/* Botón Móvil */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Drawer Móvil */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-1.5 shadow-xl">
            <div className="px-3 py-1.5 text-[11px] font-semibold text-cyan-300">
              Maracay, VE · Disponible Remoto
            </div>
            {[
              { label: 'Arquitectura', href: '#arquitectura' },
              { label: 'Demo en Vivo', href: '#demo' },
              { label: 'Tableros', href: '#tableros' },
              { label: '4 Decisiones', href: '#decisiones' },
              { label: 'Ingeniería', href: '#ingenieria' },
              { label: 'Perfil', href: '#perfil' }
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-2 px-3 pt-2">
              <a
                href="https://www.linkedin.com/in/luis-borges-ia"
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href="mailto:luisborges31@gmail.com"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5" />
                Email
              </a>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setContactModalOpen(true);
              }}
              className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-bold"
            >
              <Calendar className="w-4 h-4" />
              Agendar diagnóstico
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* ===================================================================
            2. HERO (ABOVE THE FOLD) ENRIQUECIDO CON AUTORÍA EJECUTIVA
           =================================================================== */}
        <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-18 lg:pb-22">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold tracking-wider uppercase mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                PORTAFOLIO PROFESIONAL · ESTADÍSTICA APLICADA · BUSINESS INTELLIGENCE · AUTOMATIZACIÓN
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                Sistema Integral de Control Estadístico, Auditoría Geoespacial y BI en Tiempo Real para Operaciones Masivas en Campo
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-3xl">
                Diseñado a partir de <strong>más de 20 años de experiencia</strong> dirigiendo operaciones estadísticas a gran escala y automatización de procesos: una arquitectura <em>end-to-end</em> que integra captura móvil georreferenciada (WGS84 / UTM Zona 19N), control estadístico de procesos (±2σ), análisis de Coeficiente de Variación y modelado semántico en Power BI (PBIP/DAX).
              </p>

              {/* Tarjeta / Franja de Autoría Ejecutiva Integrada en el Hero */}
              <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-9 shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <BrandLogo size={52} />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base sm:text-lg font-extrabold text-white">
                          Luis Alberto Borges Fernández
                        </h2>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-400/30">
                          Autor & Arquitecto de la Solución
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-cyan-300 mt-0.5">
                        Estadístico / Científico de Datos | Operaciones & Automatización de Procesos
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          Lic. en Estadística (UCV) · Mgtr. en Gerencia Administrativa (UNERG)
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          +20 años de experiencia · Liderazgo de equipos de +900 personas en campo
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Enlaces Directos de Contacto del CV */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800 shrink-0">
                    <a
                      href="https://www.linkedin.com/in/luis-borges-ia"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                      linkedin.com/in/luis-borges-ia
                    </a>
                    <a
                      href="mailto:luisborges31@gmail.com"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                      luisborges31@gmail.com
                    </a>
                    <a
                      href="https://wa.me/584166203623"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold border border-emerald-500/30 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      +58 0416-620.3623
                    </a>
                  </div>
                </div>
              </div>

              {/* Botones CTA Principales */}
              <div className="flex flex-wrap items-center gap-3.5 mb-14">
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition-all"
                >
                  <Video className="w-4 h-4" />
                  Ver demos con audio
                </a>
                <button
                  onClick={() => setContactModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-cyan-600/20 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Agendar diagnóstico de 20 minutos
                </button>
                <a
                  href="#ingenieria"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-semibold text-sm sm:text-base border border-slate-700 hover:border-blue-400 transition-all"
                >
                  <Code2 className="w-4 h-4 text-blue-400" />
                  Explorar código fuente
                </a>
              </div>
            </div>

            {/* 4 Tarjetas de Impacto Reales */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">1.640 encuestas</span>
                  <BarChart3 className="w-5 h-5 text-blue-400 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Meta muestral en 12 estratos demográficos
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl sm:text-2xl font-extrabold text-white">8 mun. / 15 enc.</span>
                  <Users className="w-5 h-5 text-blue-400 shrink-0" />
                </div>
                <p className="text-xs font-semibold text-slate-200 mb-0.5">8 municipios / 15 encuestadores</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  1.550 efectivas · 94,5% avance validado
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-emerald-500/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">100% auditoría GPS</span>
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  WGS84 a UTM Zona 19N inalterable por entrevista
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl sm:text-2xl font-extrabold text-cyan-400">Escalable a 24 estados</span>
                  <Globe className="w-5 h-5 text-cyan-400 shrink-0" />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Arquitectura maestra lista para despliegue nacional
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. PROBLEMA DE NEGOCIO VS. ARQUITECTURA END-TO-END (4 CAPAS)
           =================================================================== */}
        <section id="arquitectura" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Problema de Negocio y Diseño de Solución
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              De la vulnerabilidad operativa en terreno a una arquitectura auditable
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Columna Izquierda: 4 Tarjetas de Riesgo Operativo */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-lg bg-rose-100 text-rose-700">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">4 Riesgos Críticos del Levantamiento Tradicional</h3>
                  <p className="text-xs text-slate-500">Impacto directo sobre la validez estadística y presupuestaria</p>
                </div>
              </div>

              {[
                {
                  num: 'RIESGO 01',
                  title: 'Sesgos demográficos por conveniencia',
                  desc: 'Tendencia natural a sobre-entrevistar segmentos de edad y sexo más accesibles, rompiendo el equilibrio proporcional exigido por los 12 estratos muestrales.'
                },
                {
                  num: 'RIESGO 02',
                  title: 'Concentración urbana céntrica',
                  desc: 'Agrupamiento de entrevistas en cascos céntricos de fácil tránsito en lugar de cubrir la dispersión territorial asignada en los 8 municipios.'
                },
                {
                  num: 'RIESGO 03',
                  title: 'Retrasos ocultos por compensación cruzada',
                  desc: 'Los sobrecupos de encuestadores rápidos maquillan los rezagos de zonas difíciles cuando se reportan promedios globales sin separar pendientes.'
                },
                {
                  num: 'RIESGO 04',
                  title: 'Registros duplicados o fabricados sin visita real',
                  desc: 'Captura de formularios fuera de zona, edición manual de coordenadas o llenado acelerado sin desplazamiento físico comprobable.'
                }
              ].map((risk) => (
                <div
                  key={risk.num}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm hover:border-rose-300 transition-colors"
                >
                  <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-100 mb-1.5">
                    {risk.num}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">{risk.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{risk.desc}</p>
                </div>
              ))}
            </div>

            {/* Columna Derecha: Acordeón Interactivo de 4 Capas */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Arquitectura End-to-End en 4 Capas</h3>
                  <p className="text-xs text-slate-500">Selecciona cada capa para inspeccionar su ingeniería</p>
                </div>
              </div>

              <div className="space-y-3">
                {ARCHITECTURE_LAYERS.map((layer, idx) => {
                  const isOpen = activeLayer === idx;
                  return (
                    <button
                      key={layer.step}
                      onClick={() => setActiveLayer(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isOpen
                          ? 'bg-slate-900 text-white border-slate-800 shadow-md'
                          : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-extrabold shrink-0 ${
                              isOpen ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {layer.step}
                          </span>
                          <div>
                            <h4 className="text-sm sm:text-base font-bold">{layer.title}</h4>
                            <span
                              className={`inline-block mt-1 text-[11px] font-mono px-2 py-0.5 rounded ${
                                isOpen
                                  ? 'bg-slate-800 text-blue-300 border border-slate-700'
                                  : 'bg-white text-slate-600 border border-slate-200'
                              }`}
                            >
                              {layer.tech}
                            </span>
                            <p
                              className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                                isOpen ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {layer.summary}
                            </p>
                            {isOpen && (
                              <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-emerald-300 flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                                <span>{layer.details}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-5 h-5 shrink-0 transition-transform ${
                            isOpen ? 'rotate-90 text-blue-400' : 'text-slate-400'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. DEMOSTRACIÓN EN VIVO (VERSIONES CON AUDIO): CAPTURA TESTIGO & PBI
           =================================================================== */}
        <section id="demo" className="py-16 lg:py-24 bg-slate-900 text-white border-y border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  <Volume2 className="w-4 h-4" />
                  Evidencia Operativa Narrada · End-to-End
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  Demostración en Vivo: Del Registro Testigo en Campo al Dashboard en Power BI
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                  Observa el ciclo completo de datos narrado paso a paso: primero, la captura móvil en terreno con bloqueo satelital y conversión automática a UTM Zona 19N; segundo, la exploración gerencial del modelo semántico en Power BI con filtrado cruzado y mapas punto a punto.
                </p>
              </div>

              {/* Control de vista Dual vs Cinema */}
              <div className="inline-flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start">
                <button
                  onClick={() => setVideoLayout('dual')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    videoLayout === 'dual'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Columns className="w-3.5 h-3.5" />
                  Vista Dual (Ambos Videos)
                </button>
                <button
                  onClick={() => setVideoLayout('cinema')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    videoLayout === 'cinema'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  Vista Ampliada (Cinema)
                </button>
              </div>
            </div>

            {/* Pestañas selectoras cuando está activo el modo Cinema */}
            {videoLayout === 'cinema' && (
              <div className="max-w-5xl mx-auto mb-6 flex gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => setCinemaVideoTab('captura')}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    cinemaVideoTab === 'captura'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Fase 01 · CAPTURA TESTIGO (Con Audio)
                </button>
                <button
                  onClick={() => setCinemaVideoTab('dashboard')}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    cinemaVideoTab === 'dashboard'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Fase 02 · DASHBOARD PBI (Con Audio)
                </button>
              </div>
            )}

            {/* Contenedor de los 2 Videos con Audio desde Google Drive */}
            <div
              className={`grid gap-8 ${
                videoLayout === 'dual' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-5xl mx-auto'
              }`}
            >
              {/* VIDEO 1: CAPTURA TESTIGO CON AUDIO */}
              {(videoLayout === 'dual' || cinemaVideoTab === 'captura') && (
                <article className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
                  <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                        FASE 01 · ORIGEN
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-white">CAPTURA TESTIGO</h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold">
                        <Volume2 className="w-3 h-3" />
                        Con Audio
                      </span>
                    </div>
                    <a
                      href="https://drive.google.com/file/d/1jn_CRak_DGaJggLCRpEoZzLcD8OUDDbx/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Abrir en Drive
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="relative w-full aspect-video bg-black">
                    <iframe
                      src="https://drive.google.com/file/d/1jn_CRak_DGaJggLCRpEoZzLcD8OUDDbx/preview"
                      title="CAPTURA TESTIGO con audio - Registro en Campo"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-cyan-300 mb-1.5">
                        Levantamiento Georreferenciado en Campo (Narrado)
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Muestra en tiempo real cómo el encuestador ejecuta la captura de datos testigo en campo mediante la Web App móvil: bloqueo inalterable de coordenadas GPS satelitales, validación de precisión en metros, asignación automática del correlativo <code className="text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded">REG-XXXX</code>, sello de tiempo y conversión instantánea a coordenadas planas UTM Zona 19N y enlace directo a Google Maps.
                      </p>
                    </div>
                  </div>
                </article>
              )}

              {/* VIDEO 2: DASHBOARD PBI CON AUDIO */}
              {(videoLayout === 'dual' || cinemaVideoTab === 'dashboard') && (
                <article className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
                  <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[11px] font-bold">
                        FASE 02 · INTELIGENCIA BI
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-white">DASHBOARD PBI</h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold">
                        <Volume2 className="w-3 h-3" />
                        Con Audio
                      </span>
                    </div>
                    <a
                      href="https://drive.google.com/file/d/1A3tsxBPMNM647CeoeuwY1AZTRUONHn0d/view?usp=drive_link"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Abrir en Drive
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="relative w-full aspect-video bg-black">
                    <iframe
                      src="https://drive.google.com/file/d/1A3tsxBPMNM647CeoeuwY1AZTRUONHn0d/preview"
                      title="DASHBOARD PBI con audio - Tablero Interactivo Power BI"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-cyan-300 mb-1.5">
                        Tablero Interactivo en Power BI (5 Vistas Ejecutivas Narradas)
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Recorrido narrado por el modelo semántico en Power BI (<em>Avance y control</em>, <em>Mapa y cobertura</em>, <em>Análisis cuotas demográficas</em>, <em>Control por encuestador</em> y <em>Conciliación municipal</em>), demostrando el filtrado cruzado por encuestador y municipio, los mapas punto a punto sin agregación indebida y las alertas de control estadístico.
                      </p>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. EXPLORADOR INTERACTIVO DE TABLEROS CON DATOS REALES VERIFICADOS
           =================================================================== */}
        <section id="tableros" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Cifras Reales Verificadas del Corte Operativo
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Explorador Interactivo de Tableros
            </h2>
            <p className="text-slate-600 mt-2 max-w-3xl text-sm sm:text-base">
              Inspecciona los resultados reales del levantamiento en Aragua: <strong>1.550</strong> encuestas efectivas válidas en Power BI (<strong>94,5%</strong> sobre meta de <strong>1.640</strong>, excluyendo <strong>1</strong> registro <em>Reemplazo</em> sobre <strong>1.551</strong> levantadas brutas en Sheets).
            </p>
          </div>

          {/* Navegación de Pestañas Principales */}
          <div className="flex flex-wrap gap-2 mb-6 bg-slate-200/80 p-1.5 rounded-xl">
            {[
              { id: 'avance', label: '1. Avance Territorial y Cuadrilla', icon: BarChart3 },
              { id: 'spc', label: '2. Control Estadístico ±2σ', icon: Activity },
              { id: 'conciliacion', label: '3. Equilibrio Demográfico y CV', icon: Filter },
              { id: 'motor', label: '4. Motor Operativo 11 Hojas', icon: FileSpreadsheet }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeDashboardTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveDashboardTab(tab.id)}
                  className={`flex-1 min-w-[205px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-white/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Contenedor del Tablero Activo */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            {/* ---------------------------------------------------------------
                PESTAÑA 1: AVANCE TERRITORIAL Y CUADRILLA
               --------------------------------------------------------------- */}
            {activeDashboardTab === 'avance' && (
              <div className="space-y-8">
                {/* 5 Tarjetas KPI Superiores Exactas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-500 uppercase">Meta Oficial</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">1.640</p>
                    <p className="text-xs text-slate-500 mt-1">8 municipios · 12 estratos</p>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                    <p className="text-[11px] font-bold text-blue-800 uppercase">Efectivas PBI</p>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <p className="text-2xl font-extrabold text-blue-900">1.550</p>
                      <span className="text-xs font-bold text-blue-700">(94,5%)</span>
                    </div>
                    <p className="text-xs text-blue-700/80 mt-1">Excluye 1 Reemplazo</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-600 uppercase">Brutas Sheets</p>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <p className="text-2xl font-extrabold text-slate-900">1.551</p>
                      <span className="text-xs font-bold text-slate-600">(94,6%)</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">1.550 efectivas + 1 reemplazo</p>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                    <p className="text-[11px] font-bold text-amber-800 uppercase">Pendientes sin Compensar</p>
                    <p className="text-2xl font-extrabold text-amber-800 mt-1">142</p>
                    <p className="text-xs text-amber-800/80 mt-1">Saldo neto real: 90</p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <p className="text-[11px] font-bold text-emerald-800 uppercase">Sobrecupos / Excesos</p>
                    <p className="text-2xl font-extrabold text-emerald-700 mt-1">+52</p>
                    <p className="text-xs text-emerald-700/80 mt-1">100,0% cobertura GPS</p>
                  </div>
                </div>

                {/* Selector Interactivo: Por Municipio (8) vs Por Encuestador (15) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {avanceView === 'municipios'
                        ? 'Cumplimiento Territorial por Municipio (8 Municipios)'
                        : 'Desempeño Individual por Encuestador (ENC-01 a ENC-15)'}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {avanceView === 'municipios'
                        ? 'Separación estricta entre pendientes reales sin compensar y sobrecupos municipales.'
                        : 'Detalle de cuota individual, entrevistas levantadas, diferencia, promedio diario y estatus.'}
                    </p>
                  </div>

                  <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
                    <button
                      onClick={() => setAvanceView('municipios')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        avanceView === 'municipios'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Por Municipio (8)
                    </button>
                    <button
                      onClick={() => setAvanceView('encuestadores')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        avanceView === 'encuestadores'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Por Encuestador (15)
                    </button>
                  </div>
                </div>

                {/* Sub-vista A: Por Municipio */}
                {avanceView === 'municipios' && (
                  <div className="space-y-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
                      <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={MUNICIPAL_DATA} margin={{ top: 10, right: 15, left: -10, bottom: 25 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis
                              dataKey="municipio"
                              tick={{ fontSize: 11, fill: '#334155' }}
                              interval={0}
                              angle={-18}
                              textAnchor="end"
                              height={55}
                            />
                            <YAxis tick={{ fontSize: 11, fill: '#334155' }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#0f172a',
                                color: '#f8fafc',
                                borderRadius: '10px',
                                border: '1px solid #334155',
                                fontSize: '12px'
                              }}
                            />
                            <Legend wrapperStyle={{ fontSize: '12px' }} />
                            <Bar dataKey="cuota" name="Cuota Oficial" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="efectivas" name="Efectivas Válidas" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-slate-900 text-white">
                            <th className="py-3 px-4 font-semibold">Municipio</th>
                            <th className="py-3 px-4 text-right font-semibold">Cuota</th>
                            <th className="py-3 px-4 text-right font-semibold">Efectivas</th>
                            <th className="py-3 px-4 text-right font-semibold">Pendientes</th>
                            <th className="py-3 px-4 text-right font-semibold">Exceso</th>
                            <th className="py-3 px-4 text-right font-semibold">% Avance</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {MUNICIPAL_DATA.map((m) => (
                            <tr key={m.municipio} className="hover:bg-slate-50">
                              <td className="py-3 px-4 font-bold text-slate-900">{m.municipio}</td>
                              <td className="py-3 px-4 text-right text-slate-600">{m.cuota}</td>
                              <td className="py-3 px-4 text-right font-bold text-blue-700">{m.efectivas}</td>
                              <td className="py-3 px-4 text-right">
                                {m.pendientes > 0 ? (
                                  <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                                    {m.pendientes}
                                  </span>
                                ) : (
                                  <span className="text-slate-400">0</span>
                                )}
                              </td>
                              <td className="py-3 px-4 text-right">
                                {m.exceso > 0 ? (
                                  <span className="font-semibold text-emerald-700">+{m.exceso}</span>
                                ) : (
                                  <span className="text-slate-400">0</span>
                                )}
                              </td>
                              <td className="py-3 px-4 text-right font-bold text-slate-900">
                                {m.avance.toFixed(1).replace('.', ',')}%
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-slate-100 font-extrabold text-slate-900 border-t-2 border-slate-300">
                            <td className="py-3 px-4">TOTAL ARAGUA (POWER BI)</td>
                            <td className="py-3 px-4 text-right">1.640</td>
                            <td className="py-3 px-4 text-right text-blue-800">1.550</td>
                            <td className="py-3 px-4 text-right text-amber-800">141 (142 est.)</td>
                            <td className="py-3 px-4 text-right text-emerald-800">+51 (+52 est.)</td>
                            <td className="py-3 px-4 text-right">94,5%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Sub-vista B: Por Encuestador (ENC-01 a ENC-15) */}
                {avanceView === 'encuestadores' && (
                  <div className="space-y-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
                      <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={ENUMERATOR_DATA} margin={{ top: 10, right: 15, left: -15, bottom: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#334155' }} />
                            <YAxis tick={{ fontSize: 11, fill: '#334155' }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#0f172a',
                                color: '#f8fafc',
                                borderRadius: '10px',
                                border: '1px solid #334155',
                                fontSize: '12px'
                              }}
                            />
                            <Legend wrapperStyle={{ fontSize: '12px' }} />
                            <Bar dataKey="cuota" name="Cuota Individual" fill="#94a3b8" radius={[3, 3, 0, 0]} />
                            <Bar dataKey="realizadas" name="Realizadas (Bruto Sheets)" fill="#1d4ed8" radius={[3, 3, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-slate-900 text-white">
                            <th className="py-3 px-3.5 font-semibold">ID</th>
                            <th className="py-3 px-3.5 font-semibold">Municipio</th>
                            <th className="py-3 px-3.5 text-right font-semibold">Cuota</th>
                            <th className="py-3 px-3.5 text-right font-semibold">Realizadas</th>
                            <th className="py-3 px-3.5 text-right font-semibold">Dif.</th>
                            <th className="py-3 px-3.5 text-right font-semibold">% Avance</th>
                            <th className="py-3 px-3.5 text-right font-semibold">Prom./Día</th>
                            <th className="py-3 px-3.5 text-center font-semibold">Estatus</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {ENUMERATOR_DATA.map((enc) => (
                            <tr key={enc.id} className="hover:bg-slate-50">
                              <td className="py-2.5 px-3.5 font-mono font-bold text-slate-900">{enc.id}</td>
                              <td className="py-2.5 px-3.5 text-slate-700">{enc.municipio}</td>
                              <td className="py-2.5 px-3.5 text-right text-slate-600">{enc.cuota}</td>
                              <td className="py-2.5 px-3.5 text-right font-bold text-blue-700">{enc.realizadas}</td>
                              <td className="py-2.5 px-3.5 text-right font-semibold">
                                {enc.dif < 0 ? (
                                  <span className="text-emerald-700">{enc.dif} (Exc +{Math.abs(enc.dif)})</span>
                                ) : enc.dif > 0 ? (
                                  <span className="text-amber-700">+{enc.dif} (Pend)</span>
                                ) : (
                                  <span className="text-slate-500">0</span>
                                )}
                              </td>
                              <td className="py-2.5 px-3.5 text-right font-bold text-slate-900">
                                {enc.avance.toFixed(1).replace('.', ',')}%
                              </td>
                              <td className="py-2.5 px-3.5 text-right font-mono text-slate-700">
                                {enc.promDiario.toFixed(1).replace('.', ',')}
                              </td>
                              <td className="py-2.5 px-3.5 text-center">
                                {enc.estatus === 'Completado' ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Completado
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                                    En proceso
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-slate-100 font-extrabold text-slate-900 border-t-2 border-slate-300">
                            <td className="py-3 px-3.5" colSpan={2}>TOTAL EQUIPO (15 ENCUESTADORES)</td>
                            <td className="py-3 px-3.5 text-right">1.640</td>
                            <td className="py-3 px-3.5 text-right text-blue-800">1.551*</td>
                            <td className="py-3 px-3.5 text-right">89 neto</td>
                            <td className="py-3 px-3.5 text-right">94,6%</td>
                            <td className="py-3 px-3.5 text-right font-mono">10,76</td>
                            <td className="py-3 px-3.5 text-center text-xs font-semibold">10 Comp. / 5 Proc.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs text-slate-500">
                      *Nota de conciliación: 1.551 encuestas levantadas brutas en Sheets incluyen 1 registro con estatus <em>Reemplazo</em> en ENC-01 (José Félix Ribas), resultando en 1.550 encuestas <em>Efectivas</em> validadas en Power BI.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* ---------------------------------------------------------------
                PESTAÑA 2: CONTROL ESTADÍSTICO (±2σ)
               --------------------------------------------------------------- */}
            {activeDashboardTab === 'spc' && (
              <div className="space-y-8">
                {/* 4 KPIs Reales SPC */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                    <p className="text-xs font-bold text-blue-800 uppercase">Promedio Diario / Jornada</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-blue-900 mt-1">10,76 enc./día</p>
                    <p className="text-xs text-blue-700/80 mt-1">Ritmo medio por persona-jornada</p>
                  </div>
                  <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200">
                    <p className="text-xs font-bold text-rose-800 uppercase">Límite Superior (+2σ)</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-rose-700 mt-1">15,3</p>
                    <p className="text-xs text-rose-700/80 mt-1">Umbral de auditoría por aceleración</p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
                    <p className="text-xs font-bold text-amber-800 uppercase">Límite Inferior (−2σ)</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-amber-700 mt-1">6,2</p>
                    <p className="text-xs text-amber-700/80 mt-1">Umbral de alerta por baja productividad</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <p className="text-xs font-bold text-emerald-800 uppercase">Encuestadores en Banda Normal</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">15 / 15</p>
                    <p className="text-xs text-emerald-700/80 mt-1">100% dentro de control estadístico [6,2–15,3]</p>
                  </div>
                </div>

                {/* Gráfico 1: Serie Temporal de Jornadas (26 Oct - 10 Nov) */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    Evolución del Ritmo Diario por Persona-Jornada (26 Oct – 10 Nov) con Bandas ±2σ
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Estabilidad operativa sostenida entre 9,4 y 11,8 encuestas/jornada sin excursiones fuera de los límites de control.
                  </p>
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={SPC_JORNADAS_DATA} margin={{ top: 15, right: 20, left: -15, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="fecha" tick={{ fontSize: 11, fill: '#334155' }} />
                        <YAxis domain={[4, 17]} tick={{ fontSize: 11, fill: '#334155' }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            color: '#f8fafc',
                            borderRadius: '10px',
                            border: '1px solid #334155',
                            fontSize: '12px'
                          }}
                        />
                        <ReferenceLine
                          y={15.3}
                          stroke="#e11d48"
                          strokeDasharray="5 5"
                          label={{ value: '+2σ (15,3)', position: 'insideTopRight', fill: '#e11d48', fontSize: 11 }}
                        />
                        <ReferenceLine
                          y={10.76}
                          stroke="#1d4ed8"
                          strokeDasharray="3 3"
                          label={{ value: 'Media (10,76)', position: 'insideTopLeft', fill: '#1d4ed8', fontSize: 11 }}
                        />
                        <ReferenceLine
                          y={6.2}
                          stroke="#d97706"
                          strokeDasharray="5 5"
                          label={{ value: '−2σ (6,2)', position: 'insideBottomRight', fill: '#d97706', fontSize: 11 }}
                        />
                        <Area type="monotone" dataKey="ritmo" fill="#dbeafe" stroke="none" fillOpacity={0.55} />
                        <Line
                          type="monotone"
                          dataKey="ritmo"
                          name="Ritmo Promedio (enc./día)"
                          stroke="#1d4ed8"
                          strokeWidth={3}
                          dot={{ r: 4, fill: '#1d4ed8' }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Gráfico 2: Productividad Individual por Encuestador vs Media 10,76 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    Productividad Diaria Individual (ENC-01 a ENC-15) frente a Media 10,76 y Límites ±2σ
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Rango individual observado: desde 6,9 enc./día (ENC-14) hasta 13,9 enc./día (ENC-06), todos dentro de [6,2 – 15,3].
                  </p>
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={ENUMERATOR_DATA} margin={{ top: 15, right: 20, left: -15, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#334155' }} />
                        <YAxis domain={[0, 17]} tick={{ fontSize: 11, fill: '#334155' }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            color: '#f8fafc',
                            borderRadius: '10px',
                            border: '1px solid #334155',
                            fontSize: '12px'
                          }}
                        />
                        <ReferenceLine y={15.3} stroke="#e11d48" strokeDasharray="5 5" />
                        <ReferenceLine y={10.76} stroke="#0f172a" strokeWidth={2} />
                        <ReferenceLine y={6.2} stroke="#d97706" strokeDasharray="5 5" />
                        <Bar dataKey="promDiario" name="Promedio Diario (enc./día)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* ---------------------------------------------------------------
                PESTAÑA 3: CONCILIACIÓN & CV DEMOGRÁFICO
               --------------------------------------------------------------- */}
            {activeDashboardTab === 'conciliacion' && (
              <div className="space-y-6">
                {/* 5 KPIs Reales de Conciliación y CV */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-500 uppercase">Muestra Demográfica</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">1.640</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-500 uppercase">Informado Central</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">
                      1.548 <span className="text-xs font-bold text-slate-500">(94,4%)</span>
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                    <p className="text-[11px] font-bold text-blue-800 uppercase">Efectivas Campo</p>
                    <p className="text-2xl font-extrabold text-blue-900 mt-1">1.550</p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                    <p className="text-[11px] font-bold text-amber-800 uppercase">Discrepancia Neta</p>
                    <p className="text-2xl font-extrabold text-amber-800 mt-1">−2</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 col-span-2 sm:col-span-1">
                    <p className="text-[11px] font-bold text-emerald-800 uppercase">CV Global Aragua</p>
                    <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                      7,4% <span className="text-xs font-bold">(Óptimo)</span>
                    </p>
                  </div>
                </div>

                {/* Alerta de Paradoja de Agregación */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-900 text-white border border-slate-800 flex items-start gap-3.5">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm leading-relaxed text-slate-200">
                    <strong className="text-white">Hallazgo de Paradoja de Agregación:</strong> Aunque el Coeficiente de Variación consolidado de Aragua marca <strong className="text-emerald-400">7,4% (Óptimo)</strong> por compensación cruzada entre municipios, el desglose granular revela desequilibrios internos severos en <strong className="text-rose-400">Santiago Mariño (56,6%)</strong> y <strong className="text-rose-400">Francisco Linares Alcántara (38,2%)</strong> que requieren ajuste fino por estrato.
                  </div>
                </div>

                {/* Selector Sub-vista A vs Sub-vista B */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                      onClick={() => setCvSubView('municipios')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        cvSubView === 'municipios'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Sub-vista A: Dispersión Municipal (CV)
                    </button>
                    <button
                      onClick={() => setCvSubView('estratos')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        cvSubView === 'estratos'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Sub-vista B: Matriz 12 Estratos (Sexo × Edad)
                    </button>
                  </div>

                  {cvSubView === 'municipios' && (
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'todos', label: 'Todos (8)' },
                        { id: 'optimo', label: 'Óptimo ≤15%' },
                        { id: 'moderado', label: 'Moderado 15–25%' },
                        { id: 'alto', label: 'Alta Dispersión >25%' }
                      ].map((btn) => (
                        <button
                          key={btn.id}
                          onClick={() => setCvFilter(btn.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            cvFilter === btn.id
                              ? 'bg-blue-700 text-white border-blue-700'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sub-vista A: Tabla y Gráfico de CV Municipal */}
                {cvSubView === 'municipios' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7 overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-slate-900 text-white">
                            <th className="py-3 px-4 font-semibold">Municipio</th>
                            <th className="py-3 px-3 text-right font-semibold">Muestra</th>
                            <th className="py-3 px-3 text-right font-semibold">Campo</th>
                            <th className="py-3 px-3 text-right font-semibold">% Avance</th>
                            <th className="py-3 px-4 text-center font-semibold">Diagnóstico CV</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {filteredMunicipalities.map((row) => (
                            <tr key={row.municipio} className="hover:bg-slate-50">
                              <td className="py-3 px-4 font-bold text-slate-900">{row.municipio}</td>
                              <td className="py-3 px-3 text-right text-slate-600">{row.cuota}</td>
                              <td className="py-3 px-3 text-right font-bold text-blue-700">{row.efectivas}</td>
                              <td className="py-3 px-3 text-right font-semibold text-slate-800">
                                {row.avance.toFixed(1).replace('.', ',')}%
                              </td>
                              <td className="py-3 px-4 text-center">{renderCvBadge(row.diagnostico, row.cv)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
                      <h4 className="text-xs font-bold uppercase text-slate-700 mb-3">
                        Coeficiente de Variación (%) por Municipio
                      </h4>
                      <div className="h-[310px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={filteredMunicipalities}
                            layout="vertical"
                            margin={{ top: 5, right: 20, left: 25, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis type="number" domain={[0, 60]} tick={{ fontSize: 11, fill: '#334155' }} />
                            <YAxis
                              type="category"
                              dataKey="municipio"
                              width={115}
                              tick={{ fontSize: 10, fill: '#334155' }}
                            />
                            <Tooltip
                              formatter={(val) => [`${val}%`, 'CV Demográfico']}
                              contentStyle={{
                                backgroundColor: '#0f172a',
                                color: '#f8fafc',
                                borderRadius: '8px',
                                border: '1px solid #334155',
                                fontSize: '12px'
                              }}
                            />
                            <ReferenceLine x={15} stroke="#10b981" strokeDasharray="4 4" />
                            <ReferenceLine x={25} stroke="#f59e0b" strokeDasharray="4 4" />
                            <Bar dataKey="cv" name="CV (%)" fill="#1e3a8a" radius={[0, 4, 4, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sub-vista B: Matriz Exacta de 12 Estratos */}
                {cvSubView === 'estratos' && (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-900 text-white">
                          <th className="py-3 px-4 font-semibold">Sexo</th>
                          <th className="py-3 px-4 font-semibold">Grupo de Edad</th>
                          <th className="py-3 px-4 text-right font-semibold">Realizadas Central</th>
                          <th className="py-3 px-4 text-right font-semibold">Meta Oficial</th>
                          <th className="py-3 px-4 text-right font-semibold">Diferencia</th>
                          <th className="py-3 px-4 text-right font-semibold">% Cumplimiento</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {DEMOGRAPHIC_STRATA.map((st) => {
                          const diff = st.realizadas - st.meta;
                          return (
                            <tr key={`${st.sexo}-${st.edad}`} className="hover:bg-slate-50">
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{st.sexo}</td>
                              <td className="py-2.5 px-4 font-mono text-slate-700">{st.edad}</td>
                              <td className="py-2.5 px-4 text-right font-bold text-blue-700">{st.realizadas}</td>
                              <td className="py-2.5 px-4 text-right text-slate-600">{st.meta}</td>
                              <td className="py-2.5 px-4 text-right font-semibold">
                                {diff > 0 ? (
                                  <span className="text-emerald-700">+{diff}</span>
                                ) : diff < 0 ? (
                                  <span className="text-amber-700">{diff}</span>
                                ) : (
                                  <span className="text-slate-500">0</span>
                                )}
                              </td>
                              <td className="py-2.5 px-4 text-right font-bold text-slate-900">
                                {st.avance.toFixed(1).replace('.', ',')}%
                              </td>
                            </tr>
                          );
                        })}
                        <tr className="bg-slate-100 font-extrabold text-slate-900 border-t-2 border-slate-300">
                          <td className="py-3 px-4" colSpan={2}>TOTAL CONSOLIDADO (12 ESTRATOS)</td>
                          <td className="py-3 px-4 text-right text-blue-800">1.548</td>
                          <td className="py-3 px-4 text-right">1.640</td>
                          <td className="py-3 px-4 text-right text-amber-800">−92</td>
                          <td className="py-3 px-4 text-right">94,4%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ---------------------------------------------------------------
                PESTAÑA 4: MOTOR OPERATIVO (SHEETS / EXCEL)
               --------------------------------------------------------------- */}
            {activeDashboardTab === 'motor' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Arquitectura Modular de 11 Hojas en Google Sheets / Excel
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Diseño desacoplado que separa parámetros, ingesta transaccional, nómina y cálculo matricial dinámico.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['LET', 'HSTACK', 'SUMIFS', 'COUNTIFS', 'STDEV.P'].map((fn) => (
                      <span
                        key={fn}
                        className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono text-xs font-bold"
                      >
                        ={fn}()
                      </span>
                    ))}
                  </div>
                </div>

                {/* Grid de las 11 Hojas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {ELEVEN_SHEETS.map((sheet) => (
                    <div
                      key={sheet.name}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 truncate">
                          {sheet.name}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 shrink-0">
                          {sheet.tag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{sheet.role}</p>
                    </div>
                  ))}
                </div>

                {/* Fórmula Matricial LET + HSTACK */}
                <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      ANALISIS_CUOTAS · Fórmula Matricial Dinámica (LET + HSTACK)
                    </span>
                    <span className="text-[11px] text-slate-400">Cálculo instantáneo de CV municipal</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-blue-100 overflow-x-auto leading-relaxed">
                    <code>{LET_CV_FORMULA}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ===================================================================
            6. 4 DECISIONES TÉCNICAS DE ALTO NIVEL
           =================================================================== */}
        <section id="decisiones" className="py-16 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Arquitectura y Criterio Metodológico
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                4 Decisiones Técnicas de Alto Nivel
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Regla de No Compensación en DAX',
                  desc: 'Mediante iteradores SUMX sobre combinaciones municipio-estrato, el sistema separa estrictamente los 142 pendientes reales sin compensar de los 52 excesos sobre cuota, evitando que sobrecupos locales oculten déficits territoriales.'
                },
                {
                  icon: Lock,
                  title: 'Privacidad por Diseño (Data Governance)',
                  desc: 'Power Query (M) filtra y descarta cédulas, teléfonos, bancos y cuentas de la hoja NOMINA antes de cargar CUOTA_ENCUESTADOR al modelo semántico, protegiendo los datos sensibles del equipo.'
                },
                {
                  icon: Compass,
                  title: 'Precisión Geoespacial Real (Sin Agregación)',
                  desc: 'Cada punto en la cartografía de Power BI representa un ID_Encuesta individual con coordenadas WGS84 y UTM Zona 19N sin promedios automáticos, permitiendo auditar rutas exactas en terreno.'
                },
                {
                  icon: Activity,
                  title: 'Control Estadístico de Procesos (±2σ y CV)',
                  desc: 'Monitoreo continuo mediante bandas ±2σ alrededor de la media de 10,76 enc./día para detectar anomalías de ritmo y Coeficiente de Variación (CV = σ / μ) para diagnosticar equilibrio muestral.'
                }
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-500/40 hover:shadow-md transition-all flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-900 text-blue-400 flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">{card.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. SECCIÓN INGENIERÍA DE CAPTURA Y BI (5 ARTEFACTOS REALES)
           =================================================================== */}
        <section id="ingenieria" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Código Fuente y Modelado Semántico
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Ingeniería BI: PBIP, DAX y Power Query (M)
            </h2>
            <p className="text-slate-600 mt-2 max-w-3xl text-sm sm:text-base">
              Explora los 5 artefactos reales que conforman la solución completa: desde la Web App móvil de captura GPS (`Index.html`) y el servidor geodésico (`Code.gs`), hasta las medidas DAX, el gobierno en Power Query M y la estructura PBIP/TMDL.
            </p>
          </div>

          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
            {/* Barra superior estilo IDE con 5 pestañas */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'html', label: 'Index.html (Captura Móvil GPS)' },
                  { id: 'gs', label: 'Code.gs (Apps Script + UTM 19N)' },
                  { id: 'dax', label: 'Medidas seguimiento campo.dax' },
                  { id: 'm', label: 'Power Query (M) — Gobierno NOMINA' },
                  { id: 'pbip', label: 'Estructura PBIP / TMDL' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCodeTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                      activeCodeTab === tab.id
                        ? 'bg-blue-600 text-white font-bold shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar código</span>
                  </>
                )}
              </button>
            </div>

            {/* Descripción técnica del archivo seleccionado */}
            <div className="px-5 py-3 bg-slate-900/60 border-b border-slate-800/80 flex items-center gap-2.5 text-xs text-slate-300">
              <Terminal className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{CODE_SNIPPETS[activeCodeTab].description}</span>
            </div>

            {/* Visor de Código */}
            <pre className="p-5 max-h-[520px] overflow-auto text-xs font-mono text-blue-100 leading-relaxed">
              <code>{CODE_SNIPPETS[activeCodeTab].code}</code>
            </pre>
          </div>
        </section>

        {/* ===================================================================
            8. BLOQUE DE RIGOR EN AUDITORÍA
           =================================================================== */}
        <section id="auditoria" className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 border border-amber-300">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Transparencia y Control de Calidad
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Rigor en Auditoría: Anomalías detectadas en datos reales
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm">
                <span className="inline-block px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 text-xs font-bold mb-3">
                  Hallazgo 01 · Trazabilidad GPS
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  8 IDs repetidos con coordenadas distintas
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Detectados automáticamente y señalados para revisión de coordinación en lugar de aplicar un borrado ciego que destruya la pista de auditoría.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm">
                <span className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 text-xs font-bold mb-3">
                  Hallazgo 02 · Conciliación Sheets vs. PBI
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  Exclusión automática del registro «Reemplazo»
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Filtra el registro marcado como <code className="bg-slate-100 px-1 rounded">Reemplazo</code> en ENC-01, conciliando las 1.551 encuestas brutas con las 1.550 <em>Efectivas</em> en Power BI.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm">
                <span className="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold mb-3">
                  Hallazgo 03 · Homologación Demográfica
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  Estandarización de «60_y_mas» hacia «55+»
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Homologación de la columna fuente <code className="bg-slate-100 px-1 rounded">60_y_mas</code> en hombres hacia el criterio unificado <code className="bg-slate-100 px-1 rounded">55+</code> sin alterar las cuotas oficiales.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. SECCIÓN SOBRE EL AUTOR (PERFIL PROFESIONAL DEL CV)
           =================================================================== */}
        <section id="perfil" className="py-16 lg:py-24 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Trayectoria y Credenciales
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Sobre el Autor · Luis Alberto Borges Fernández
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Columna Izquierda: Tarjeta de Identidad y Formación */}
              <div className="lg:col-span-5 bg-slate-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl">
                <div className="flex items-center gap-4 mb-5">
                  <BrandLogo size={56} />
                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      Luis Alberto Borges Fernández
                    </h3>
                    <p className="text-xs font-semibold text-cyan-300 mt-0.5">
                      Estadístico / Científico de Datos | Operaciones & Automatización
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Maracay, Venezuela · Disponible para proyectos remotos
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  Especialista en Automatización de Operaciones y Business Intelligence con <strong>más de 20 años de experiencia</strong> combinando rigor estadístico, gestión de operaciones a gran escala e implementación de tecnología moderna enfocada en eliminar cuellos de botella manuales y errores operativos.
                </p>

                {/* Educación Formal */}
                <div className="space-y-3 pt-4 border-t border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                    Educación Formal
                  </h4>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-xs font-bold text-white">Licenciatura en Estadística</p>
                    <p className="text-[11px] text-slate-400">Universidad Central de Venezuela (UCV)</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-xs font-bold text-white">Magíster en Gerencia Administrativa</p>
                    <p className="text-[11px] text-slate-400">Universidad Nacional Experimental Rómulo Gallegos (UNERG)</p>
                  </div>
                </div>

                {/* Enlaces Directos */}
                <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/luis-borges-ia"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href="mailto:luisborges31@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    luisborges31@gmail.com
                  </a>
                  <a
                    href="https://wa.me/584166203623"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-semibold border border-emerald-500/30 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    +58 0416-620.3623
                  </a>
                </div>
              </div>

              {/* Columna Derecha: Experiencia Destacada y Stack Técnico */}
              <div className="lg:col-span-7 space-y-6">
                {/* Tarjetas de Experiencia */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                        <Briefcase className="w-3.5 h-3.5" />
                        Ene 2023 – Actualidad
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                        Remoto / Contractor
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                      Consultor en Automatización de Operaciones & BI
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                      <li>Flujos automatizados con <strong>n8n</strong>, webhooks y LLMs conectando CRMs y bases de datos.</li>
                      <li>Dashboards ejecutivos en <strong>Power BI</strong> integrados con Supabase, Google Sheets y APIs.</li>
                      <li><strong>−60% en tiempos</strong> de procesamiento manual mediante automatización de reportes recurrentes.</li>
                      <li>Apps web modulares con <strong>Next.js, React, TypeScript y PostgreSQL</strong>.</li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        <Briefcase className="w-3.5 h-3.5" />
                        Feb 2010 – Actualidad
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        INE
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                      Gerente de Operaciones y Estadísticas
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                      <li>Dirección operativa de proyectos estadísticos y censales coordinando <strong>+900 personas en campo</strong>.</li>
                      <li><strong>−40% en inconsistencias</strong> y errores censales mediante protocolos de calidad y cuadros de mando.</li>
                      <li>Auditoría presupuestaria, logística territorial y administración de nómina sin interrupciones.</li>
                      <li>Diseño de protocolos de control muestral y validación cuantitativa en terreno.</li>
                    </ul>
                  </div>
                </div>

                {/* Stack Tecnológico del CV */}
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-700" />
                    Ecosistema Tecnológico & Herramientas
                  </h4>
                  <div className="space-y-3.5">
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">Datos, BI & Estadística</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Power BI (DAX / Power Query / PBIP)', 'SQL', 'PostgreSQL (Supabase)', 'Excel Avanzado', 'QGIS', 'SPSS', 'Python (básico)', 'Estadística Aplicada'].map((skill) => (
                          <span key={skill} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">Automatización & IA Aplicada</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['n8n', 'Make', 'Webhooks & REST APIs', 'Claude AI', 'OpenAI API', 'Gemini API', 'Google Apps Script', 'Prompt Engineering'].map((skill) => (
                          <span key={skill} className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-900">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">Desarrollo Web & Infraestructura</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git / GitHub', 'Vercel', 'SQLite'].map((skill) => (
                          <span key={skill} className="px-2.5 py-1 rounded-lg bg-slate-200/70 border border-slate-300 text-xs font-semibold text-slate-800">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            10. BANNER FINAL DE CONVERSIÓN
           =================================================================== */}
        <section className="bg-slate-950 text-white py-16 lg:py-20 border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              ¿Tu organización gestiona operaciones en campo, encuestas o equipos distribuidos con reportes manuales?
            </h2>
            <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
              Diseño e implemento sistemas a medida de captura georreferenciada, control estadístico y tableros ejecutivos en Power BI o soluciones web automatizadas.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setContactModalOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                Agendar diagnóstico de 20 minutos
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setMethodModalOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-semibold text-sm sm:text-base border border-slate-700 transition-all cursor-pointer"
              >
                <FileText className="w-5 h-5 text-blue-400" />
                Descargar ficha metodológica
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          FOOTER
         ===================================================================== */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm">
            <BrandLogo size={32} />
            <div>
              <span className="font-bold text-white">Luis Alberto Borges Fernández</span> · Estadístico, BI & Automatización
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://www.linkedin.com/in/luis-borges-ia"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5 text-sm"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="https://wa.me/584166203623"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5 text-sm"
            >
              <Phone className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href="mailto:luisborges31@gmail.com"
              className="hover:text-white transition-colors flex items-center gap-1.5 text-sm"
            >
              <Mail className="w-4 h-4" />
              luisborges31@gmail.com
            </a>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODAL 1: AGENDAR DIAGNÓSTICO -> luisborges31@gmail.com
         ===================================================================== */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
            <button
              onClick={() => setContactModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold mb-2">
              <Mail className="w-3.5 h-3.5" />
              Destino: luisborges31@gmail.com
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Agendar diagnóstico de 20 minutos
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Completa tus datos para preparar el correo estructurado hacia <strong>luisborges31@gmail.com</strong>.
            </p>

            <form onSubmit={handleScheduleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Nombre completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Empresa / Organización
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    placeholder="Ej. Grupo Consultor"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Correo de contacto
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                    placeholder="tu@empresa.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Necesidad operativa
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.necesidad}
                  onChange={(e) => setFormData({ ...formData, necesidad: e.target.value })}
                  placeholder="Describe brevemente tu proyecto de datos, encuestas en campo o tablero Power BI..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Enviar correo a luisborges31@gmail.com
              </button>

              {/* Respaldo garantizado de entrega */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <a
                  href={buildMailtoHref()}
                  className="text-blue-700 hover:underline font-semibold inline-flex items-center gap-1"
                >
                  Enlace directo mailto:luisborges31@gmail.com
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyDiagnosticMessage}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  {copiedMailBody ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Mensaje copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar mensaje</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: FICHA METODOLÓGICA IMPRIMIBLE
         ===================================================================== */}
      {methodModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative border border-slate-200">
            <button
              onClick={() => setMethodModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              aria-label="Cerrar ficha"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
              <FileText className="w-4 h-4" />
              Ficha Técnica Metodológica · Autor: Luis Alberto Borges Fernández
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">
              Sistema Integral de Control Estadístico, Auditoría Geoespacial y BI en Tiempo Real para Operaciones Masivas en Campo
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">1. Autoría y Respaldo Metodológico</h4>
                <p>
                  Desarrollado por <strong>Luis Alberto Borges Fernández</strong> — Licenciado en Estadística (UCV) y Magíster en Gerencia Administrativa (UNERG), con +20 años de experiencia dirigiendo operaciones estadísticas de +900 personas en campo y automatización de procesos BI.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">2. Diseño Muestral y Resultados Reales</h4>
                <p>
                  Meta oficial de <strong>1.640 encuestas</strong> distribuidas en <strong>8 municipios</strong> del Estado Aragua, <strong>12 estratos demográficos</strong> y <strong>15 encuestadores</strong> (<code>ENC-01</code> a <code>ENC-15</code>). Corte validado: <strong>1.550 encuestas efectivas (94,5%)</strong> en Power BI (1.551 brutas en Sheets excluyendo 1 registro <em>Reemplazo</em>; 142 pendientes sin compensar y +52 excesos).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">3. Arquitectura Tecnológica End-to-End</h4>
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  <li><strong>Captura Móvil:</strong> Web App (<code>Index.html</code>) con bloqueo táctil de GPS y <code>Code.gs</code> con conversión WGS84 a UTM Zona 19N (EPSG:32619).</li>
                  <li><strong>Motor Operativo:</strong> 11 hojas modulares en Google Sheets / Excel con fórmulas matriciales <code>LET</code>, <code>HSTACK</code> y <code>SUMIFS</code>.</li>
                  <li><strong>Capa Semántica:</strong> Proyecto Power BI (<code>PBIP</code> / <code>TMDL</code>) con gobierno de datos en Power Query (M) sobre <code>NOMINA</code> y medidas DAX de No Compensación.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">4. Indicadores de Control Estadístico</h4>
                <p>
                  Ritmo promedio de <strong>10,76 enc./día</strong> con bandas de control <strong>±2σ [6,2 – 15,3]</strong> (15/15 encuestadores en banda normal) y Coeficiente de Variación global de <strong>7,4% (Óptimo)</strong> desagregado por municipio para evitar paradojas de agregación.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Imprimir / Guardar PDF
              </button>
              <button
                onClick={() => setMethodModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}