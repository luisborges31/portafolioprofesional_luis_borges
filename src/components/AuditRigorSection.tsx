import { AlertTriangle, CheckCircle2, FileSearch, ShieldAlert } from 'lucide-react';

const AUDIT_FINDINGS = [
  {
    code: 'QA-01',
    icon: FileSearch,
    title: 'Detección de 8 IDs repetidos en carga transaccional',
    problem:
      'Al conciliar el correlativo REG-XXXX entre registros diarios y respaldos de conectividad intermitente, se detectaron 8 códigos duplicados.',
    resolution:
      'El modelo semántico aplica DISTINCTCOUNT sobre ID_Encuesta y reglas de unicidad en Power Query para evitar doble conteo en avance y pagos.',
  },
  {
    code: 'QA-02',
    icon: ShieldAlert,
    title: 'Exclusión estricta de estatus «Reemplazo» e «Incompleta»',
    problem:
      'El archivo bruto contiene entrevistas de reemplazo necesarias para trazabilidad operativa, pero que inflarían el cumplimiento real si se sumaran.',
    resolution:
      'Todas las medidas DAX filtran explícitamente Estatus = "Efectiva", conciliando exactamente 1.550 efectivas frente a los 1.548 tabulados centrales.',
  },
  {
    code: 'QA-03',
    icon: AlertTriangle,
    title: 'Homologación semántica de rangos etarios (60_y_mas → 55+)',
    problem:
      'Las tablas históricas de cuotas utilizaban la etiqueta 60_y_mas mientras el instrumento de campo registraba 55+, rompiendo la relación del modelo.',
    resolution:
      'Se implementó normalización determinista en Power Query y en DIM_ESTRATO para garantizar 100% de integridad referencial en los 12 estratos.',
  },
];

export function AuditRigorSection() {
  return (
    <section className="py-16 sm:py-20 bg-amber-50/70 border-b border-amber-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 mb-2">
            Rigor de Auditoría y Data QA
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Hallazgos Reales Detectados y Corregidos en el Levantamiento
          </h2>
          <p className="text-sm sm:text-base text-slate-700 mt-3 leading-relaxed">
            Los proyectos reales presentan imperfecciones de terreno. Documentar qué falló y cómo
            se resolvió en la tubería analítica es lo que separa un prototipo de un sistema
            auditable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {AUDIT_FINDINGS.map((finding) => {
            const Icon = finding.icon;
            return (
              <article
                key={finding.code}
                className="bg-white border border-amber-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold text-amber-800">
                      {finding.code}
                    </span>
                    <Icon className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {finding.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {finding.problem}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Control aplicado:</strong>{' '}
                    {finding.resolution}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
