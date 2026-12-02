import { motion } from 'motion/react';
import { Compass, Lock, Scale, ShieldCheck } from 'lucide-react';

const DECISIONS = [
  {
    icon: Scale,
    title: 'Regla de No Compensación en DAX',
    subtitle: 'Iteradores SUMX sobre clave Municipio × Estrato',
    detail:
      'En lugar de restar totales globales (1.550 − 1.640 = −90), las medidas DAX iteran sobre cada estrato para separar exactamente 142 pendientes reales de 52 sobrecupos. Así ningún exceso en Girardot o Mariño maquilla los déficits de Linares Alcántara o Libertador.',
  },
  {
    icon: Lock,
    title: 'Privacidad por Diseño (Privacy by Design)',
    subtitle: 'Anonimización estricta en Power Query (M)',
    detail:
      'La pestaña NOMINA contiene cédulas, teléfonos y cuentas bancarias para nómina. Antes de cargar CUOTA_ENCUESTADOR al modelo semántico PBIP, Power Query descarta explícitamente todo dato PII y expone solo ID_Encuestador, Municipio y Cuota.',
  },
  {
    icon: Compass,
    title: 'Precisión Geoespacial Real sin Agregación',
    subtitle: 'WGS84 inalterable + proyección UTM Zona 19N',
    detail:
      'La Web App bloquea táctilmente los campos Lat/Lon (pointer-events: none) y calcula UTM Zona 19N (EPSG:32619) en servidor. Power BI grafica cada entrevista como coordenada individual sin resumir promedios, permitiendo auditar la ruta exacta.',
  },
  {
    icon: ShieldCheck,
    title: 'Control Estadístico de Procesos (±2σ y CV)',
    subtitle: 'Detección temprana de sesgos y anomalías',
    detail:
      'Combina bandas diarias ±2σ sobre el ritmo medio (10,76 enc./jornada) para detectar llenado acelerado con el Coeficiente de Variación (CV) por municipio, revelando la paradoja de agregación cuando el avance global supera 100% pero falta balance por edad y sexo.',
  },
];

export function TechnicalDecisionsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Criterio de Ingeniería y Metodología
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            4 Decisiones Técnicas que Blindan la Calidad del Dato
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Cada capa resuelve un fallo clásico de las operaciones en campo mediante reglas
            verificables en código, modelo tabular y diseño muestral.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DECISIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-cyan-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-blue-700">{item.subtitle}</p>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
