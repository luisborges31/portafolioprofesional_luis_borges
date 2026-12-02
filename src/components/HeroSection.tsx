import { motion } from 'motion/react';
import {
  Award,
  BarChart3,
  Calendar,
  Code2,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Users,
  Video,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CONTACT_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenContact: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const IMPACT_METRICS = [
  {
    value: '1.640 encuestas',
    subtitle: 'Meta muestral oficial',
    detail: '12 estratos demográficos calibrados',
    icon: BarChart3,
    accent: 'text-white',
  },
  {
    value: '8 mun. / 15 enc.',
    subtitle: '1.550 efectivas (94,5%)',
    detail: 'Avance territorial validado en Power BI',
    icon: Users,
    accent: 'text-white',
  },
  {
    value: '100% auditoría GPS',
    subtitle: 'WGS84 → UTM Zona 19N',
    detail: 'Coordenada inalterable por entrevista',
    icon: MapPin,
    accent: 'text-emerald-400',
  },
  {
    value: '24 estados',
    subtitle: 'Arquitectura escalable',
    detail: 'Plantilla maestra lista para despliegue nacional',
    icon: Globe,
    accent: 'text-cyan-400',
  },
];

export function HeroSection({ onOpenContact, onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-28 -right-28 w-[420px] h-[420px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20">
        <div className="max-w-4xl">
          {/* Kicker tipográfico limpio sin pills ni puntos pulsantes */}
          <p className="text-xs sm:text-sm font-medium text-cyan-300 tracking-wide mb-4">
            Portafolio Profesional <span aria-hidden="true">·</span> Estadística Aplicada{' '}
            <span aria-hidden="true">·</span> Business Intelligence <span aria-hidden="true">·</span>{' '}
            Automatización
          </p>

          <h1 className="text-[clamp(1.85rem,4vw,3.1rem)] font-extrabold text-white tracking-tight leading-[1.13] mb-5">
            Sistema Integral de Control Estadístico, Auditoría Geoespacial y BI en Tiempo Real para
            Operaciones Masivas en Campo
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-3xl">
            Diseñado a partir de <strong className="text-white">más de 20 años de experiencia</strong>{' '}
            dirigiendo operaciones estadísticas a gran escala y automatización de procesos: una
            arquitectura <em>end-to-end</em> que integra captura móvil georreferenciada (WGS84 / UTM
            Zona 19N), control estadístico de procesos (±2σ), análisis de Coeficiente de Variación y
            modelado semántico en Power BI (PBIP/DAX).
          </p>

          {/* Franja de Autoría Ejecutiva */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start gap-4">
                <BrandLogo size={48} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h2 className="text-base sm:text-lg font-bold text-white">
                      {CONTACT_INFO.fullName}
                    </h2>
                    <span className="text-xs text-slate-400">
                      Autor y Arquitecto de la Solución · {CONTACT_INFO.location}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-300 mt-1">
                    {CONTACT_INFO.role}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
                      Lic. en Estadística (UCV) · Mgtr. en Gerencia Administrativa (UNERG)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      +20 años de experiencia · Liderazgo de equipos de +900 personas en campo
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800 shrink-0">
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-medium border border-emerald-500/30 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Botones CTA */}
          <div className="flex flex-wrap items-center gap-3 mb-12">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition-all duration-150 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Agendar diagnóstico de 20 minutos
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('demo')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-semibold text-sm sm:text-base border border-slate-700 hover:border-cyan-400/60 transition-all duration-150 cursor-pointer"
            >
              <Video className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              Ver demos con audio
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('ingenieria')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-transparent hover:bg-slate-900 text-slate-200 font-medium text-sm sm:text-base border border-slate-800 hover:border-slate-600 transition-all duration-150 cursor-pointer"
            >
              <Code2 className="w-4 h-4 text-blue-400" aria-hidden="true" />
              Explorar código fuente
            </button>
          </div>
        </div>

        {/* 4 Métricas de Impacto Reales (Fila Completa) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {IMPACT_METRICS.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.value}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-xl sm:text-2xl font-extrabold tabular-nums ${metric.accent}`}>
                    {metric.value}
                  </span>
                  <Icon className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-slate-200">{metric.subtitle}</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{metric.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
