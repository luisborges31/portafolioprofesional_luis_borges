import { useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Database,
  Scale,
  Table2,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  DEMOGRAPHIC_STRATA,
  ELEVEN_SHEETS,
  ENUMERATOR_DATA,
  LET_CV_FORMULA,
  MUNICIPAL_DATA,
  SPC_JORNADAS_DATA,
} from '../data/portfolioData';

type DashboardTab = 'territorial' | 'spc' | 'demografico' | 'hojas';

const TABS: { id: DashboardTab; label: string; icon: typeof BarChart3 }[] = [
  { id: 'territorial', label: '1. Avance Territorial y Cuadrilla', icon: BarChart3 },
  { id: 'spc', label: '2. Control Estadístico ±2σ', icon: Activity },
  { id: 'demografico', label: '3. Equilibrio Demográfico y CV', icon: Scale },
  { id: 'hojas', label: '4. Motor Operativo 11 Hojas', icon: Table2 },
];

export default function InteractiveDashboards() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('territorial');
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('Todos');

  const filteredEnumerators =
    selectedMunicipality === 'Todos'
      ? ENUMERATOR_DATA
      : ENUMERATOR_DATA.filter((row) => row.municipio === selectedMunicipality);

  const uniqueMunicipalities = ['Todos', ...MUNICIPAL_DATA.map((m) => m.municipio)];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Simulación Analítica con Cifras Verificadas
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tableros Interactivos de Control Estadístico y Auditoría
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Replica fielmente la lógica de negocio del modelo Power BI (PBIP/DAX) y del motor en
            Google Sheets: Regla de No Compensación, cartas de control ±2σ, Coeficiente de Variación
            demográfico y trazabilidad de 11 hojas modulares.
          </p>
        </div>

        {/* Barra de pestañas con scroll horizontal limpio en móvil */}
        <div
          role="tablist"
          aria-label="Vistas de tableros analíticos"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}
                  aria-hidden="true"
                />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Contenido de la pestaña activa */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">
          {activeTab === 'territorial' && (
            <div className="space-y-8">
              {/* 4 KPIs de No Compensación */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Efectivas validadas</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                    1.550 <span className="text-xs font-semibold text-blue-700">(94,5%)</span>
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">Meta oficial: 1.640 entrevistas</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Pendientes sin compensar</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-rose-700 tabular-nums mt-1">
                    142
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">Déficit real en campo pendiente</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Exceso sobre cuota</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-amber-700 tabular-nums mt-1">
                    +52
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">No compensa rezagos externos</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Saldo neto aparente</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                    -90
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">1.550 − 1.640 (oculta 52 déficits)</p>
                </div>
              </div>

              {/* Gráfico de barras municipal */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Cumplimiento por Municipio: Meta Oficial vs. Efectivas
                    </h3>
                    <p className="text-xs text-slate-500">
                      Contraste territorial en los 8 municipios del Estado Aragua
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    Fco. Linares Alcántara (60,4%) y Libertador (78,8%) concentran el déficit
                  </p>
                </div>

                <div className="h-[310px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={MUNICIPAL_DATA}
                      margin={{ top: 10, right: 12, left: -12, bottom: 28 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis
                        dataKey="municipio"
                        tick={{ fontSize: 11, fill: '#475569' }}
                        angle={-20}
                        textAnchor="end"
                        interval={0}
                        height={52}
                      />
                      <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '10px',
                          borderColor: '#cbd5e1',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                      <Bar
                        dataKey="cuota"
                        name="Cuota Asignada"
                        fill="#cbd5e1"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="efectivas"
                        name="Encuestas Efectivas"
                        fill="#1d4ed8"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Filtro por municipio y tabla de cuadrilla */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Desempeño Individual de la Cuadrilla (ENC-01 a ENC-15)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Filtra por municipio para auditar ritmo diario, pendientes reales y estatus
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor="muni-filter" className="text-xs font-semibold text-slate-600">
                      Municipio:
                    </label>
                    <select
                      id="muni-filter"
                      value={selectedMunicipality}
                      onChange={(e) => setSelectedMunicipality(e.target.value)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {uniqueMunicipalities.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-3.5 font-semibold whitespace-nowrap">ID</th>
                        <th className="py-3 px-3.5 font-semibold whitespace-nowrap">Municipio</th>
                        <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">
                          Cuota
                        </th>
                        <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">
                          Realizadas
                        </th>
                        <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">
                          Dif.
                        </th>
                        <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">
                          Avance
                        </th>
                        <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">
                          Prom./Día
                        </th>
                        <th className="py-3 px-3.5 font-semibold whitespace-nowrap">Estatus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredEnumerators.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-2.5 px-3.5 font-mono font-semibold text-slate-900 whitespace-nowrap">
                            {row.id}
                          </td>
                          <td className="py-2.5 px-3.5 text-slate-700 whitespace-nowrap">
                            {row.municipio}
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums text-slate-600">
                            {row.cuota}
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums font-semibold text-slate-900">
                            {row.realizadas}
                          </td>
                          <td
                            className={`py-2.5 px-3.5 text-right tabular-nums font-semibold ${
                              row.dif > 0
                                ? 'text-rose-700'
                                : row.dif < 0
                                  ? 'text-amber-700'
                                  : 'text-emerald-700'
                            }`}
                          >
                            {row.dif > 0 ? `+${row.dif} pend.` : row.dif < 0 ? `${Math.abs(row.dif)} exc.` : '0'}
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums font-semibold text-slate-800">
                            {row.avance.toFixed(1)}%
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums text-slate-700">
                            {row.promDiario.toFixed(1)}
                          </td>
                          <td className="py-2.5 px-3.5 whitespace-nowrap">
                            <span
                              className={`text-xs font-semibold ${
                                row.estatus === 'Completado' ? 'text-emerald-700' : 'text-blue-700'
                              }`}
                            >
                              {row.estatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'spc' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Media diaria global (μ)</p>
                  <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                    10,76 <span className="text-xs font-normal text-slate-500">enc./jornada</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">144 encuestador-jornadas activas</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Límite Superior (μ + 2σ)</p>
                  <p className="text-2xl font-extrabold text-amber-700 tabular-nums mt-1">
                    21,88 <span className="text-xs font-normal text-slate-500">enc./día</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Umbral antifraude para auditar llenado acelerado
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Estabilidad del proceso</p>
                  <p className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-1">
                    100% <span className="text-xs font-normal text-slate-500">en rango</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Desviación estándar σ = 5,56 · Sin anomalías críticas
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                  Carta de Control Estadístico de Jornadas (26 Oct – 10 Nov)
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Monitoreo diario del ritmo promedio de levantamiento frente a la media global
                  (10,76) y bandas de control estadístico (±2σ)
                </p>

                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={SPC_JORNADAS_DATA}
                      margin={{ top: 16, right: 16, left: -12, bottom: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="fecha" tick={{ fontSize: 11, fill: '#475569' }} />
                      <YAxis domain={[0, 24]} tick={{ fontSize: 11, fill: '#475569' }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '10px',
                          borderColor: '#cbd5e1',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <ReferenceLine
                        y={21.88}
                        stroke="#d97706"
                        strokeDasharray="6 4"
                        label={{
                          value: 'LSC (+2σ = 21,88)',
                          position: 'insideTopRight',
                          fill: '#b45309',
                          fontSize: 11,
                        }}
                      />
                      <ReferenceLine
                        y={10.76}
                        stroke="#0f766e"
                        strokeDasharray="4 4"
                        label={{
                          value: 'Media μ = 10,76',
                          position: 'insideBottomRight',
                          fill: '#0f766e',
                          fontSize: 11,
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="ritmo"
                        name="Ritmo diario promedio"
                        fill="#dbeafe"
                        stroke="#1d4ed8"
                        strokeWidth={2.5}
                      />
                      <Line
                        type="monotone"
                        dataKey="media"
                        name="Línea base (μ)"
                        stroke="#0f766e"
                        dot={false}
                        strokeWidth={1.5}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Criterio estadístico aplicado:</strong> Las jornadas por encima de{' '}
                  <span className="font-mono font-semibold">μ + 2σ (21,88)</span> disparan auditoría
                  inmediata de marcas de tiempo y distancias GPS para descartar entrevistas
                  fabricadas; ritmos sostenidos bajo{' '}
                  <span className="font-mono font-semibold">7,5 enc./día</span> (como ENC-14 en
                  Santa Rita) activan redistribución logística de la cuadrilla.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'demografico' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Gráfico de CV por municipio */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                    Coeficiente de Variación (CV) por Municipio
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Detecta la «paradoja de agregación»: Santiago Mariño supera 105% global pero
                    tiene CV de 56,6% (alta dispersión interna)
                  </p>
                  <div className="h-[290px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={MUNICIPAL_DATA}
                        layout="vertical"
                        margin={{ top: 4, right: 20, left: 24, bottom: 4 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                        <XAxis
                          type="number"
                          unit="%"
                          domain={[0, 65]}
                          tick={{ fontSize: 11, fill: '#475569' }}
                        />
                        <YAxis
                          type="category"
                          dataKey="municipio"
                          width={126}
                          tick={{ fontSize: 11, fill: '#334155' }}
                        />
                        <Tooltip
                          formatter={(val) => [`${Number(val ?? 0).toFixed(1)}%`, 'CV Demográfico']}
                          contentStyle={{
                            borderRadius: '10px',
                            borderColor: '#cbd5e1',
                            fontSize: '12px',
                          }}
                        />
                        <ReferenceLine x={15} stroke="#059669" strokeDasharray="4 4" />
                        <ReferenceLine x={25} stroke="#d97706" strokeDasharray="4 4" />
                        <Bar dataKey="cv" name="CV (%)" radius={[0, 4, 4, 0]}>
                          {MUNICIPAL_DATA.map((entry) => (
                            <Cell
                              key={entry.municipio}
                              fill={
                                entry.diagnostico === 'optimo'
                                  ? '#059669'
                                  : entry.diagnostico === 'moderado'
                                    ? '#d97706'
                                    : '#dc2626'
                              }
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Umbrales: Óptimo ≤ 15% (verde) · Moderado 15–25% (ámbar) · Alta Dispersión &gt;
                    25% (rojo)
                  </p>
                </div>

                {/* Tabla de 12 estratos Sexo x Edad */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                    Balance de los 12 Estratos Demográficos (Sexo × Edad)
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Contraste consolidado entre cuota muestral oficial y levantamiento efectivo
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 max-h-[320px] overflow-y-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 sticky top-0">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Estrato</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Meta</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Real</th>
                          <th className="py-2.5 px-3 font-semibold text-right">% Avance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {DEMOGRAPHIC_STRATA.map((s) => (
                          <tr key={`${s.sexo}-${s.edad}`} className="hover:bg-slate-50">
                            <td className="py-2 px-3 font-medium text-slate-800">
                              {s.sexo} · {s.edad} años
                            </td>
                            <td className="py-2 px-3 text-right tabular-nums text-slate-600">
                              {s.meta}
                            </td>
                            <td className="py-2 px-3 text-right tabular-nums font-semibold text-slate-900">
                              {s.realizadas}
                            </td>
                            <td
                              className={`py-2 px-3 text-right tabular-nums font-semibold ${
                                s.avance > 105
                                  ? 'text-amber-700'
                                  : s.avance < 90
                                    ? 'text-rose-700'
                                    : 'text-emerald-700'
                              }`}
                            >
                              {s.avance.toFixed(1)}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hojas' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Arquitectura Modular de 11 Hojas en Google Sheets / Excel
                  </h3>
                  <p className="text-xs text-slate-500">
                    Separación estricta entre ingesta transaccional, parámetros censales, nómina
                    aislada y analítica matricial
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Database className="w-4 h-4" aria-hidden="true" />
                  Escalable a 24 entidades federales
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {ELEVEN_SHEETS.map((sheet, index) => (
                  <div
                    key={sheet.name}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-xs font-bold text-slate-900 break-all">
                          {String(index + 1).padStart(2, '0')}. {sheet.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{sheet.role}</p>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 mt-3 pt-2 border-t border-slate-200/80">
                      Capa: {sheet.tag}
                    </p>
                  </div>
                ))}
              </div>

              {/* Fórmula moderna LET / HSTACK */}
              <div className="rounded-xl bg-slate-950 text-slate-100 p-4 sm:p-5 border border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-cyan-400">
                    Fórmula Matricial Dinámica — ANALISIS_CUOTAS (LET + HSTACK + STDEV.P)
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Sin macros frágiles
                  </span>
                </div>
                <pre className="text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                  <code>{LET_CV_FORMULA}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
