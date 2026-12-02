import {
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CONTACT_INFO } from '../data/portfolioData';

const EXPERIENCE = [
  {
    role: 'Consultor en Automatización de Operaciones & BI',
    period: 'Ene 2023 – Actualidad',
    org: 'Remoto / Contractor',
    highlights: [
      'Diseño e implementación de flujos automatizados con n8n, webhooks, APIs REST e integración de LLMs para ingesta, clasificación y reportes ejecutivos.',
      'Modelado analítico en Power BI (PBIP, DAX, Power Query M) conectado a Supabase/PostgreSQL, Google Sheets y fuentes operativas, reduciendo hasta en −60% tiempos manuales.',
      'Desarrollo de aplicaciones web internas con Next.js, React, TypeScript y PostgreSQL para control de cuotas, trazabilidad y paneles directivos.',
    ],
  },
  {
    role: 'Gerente de Operaciones y Estadísticas',
    period: 'Feb 2010 – Actualidad',
    org: 'Instituto Nacional de Estadística (INE)',
    highlights: [
      'Dirección operativa y logística de equipos masivos de campo (+900 personas) en operativos censales, encuestas continuas y levantamientos muestrales complejos.',
      'Implementación de protocolos de control de calidad muestral, georreferenciación y auditoría territorial que redujeron en −40% las inconsistencias censales.',
      'Gestión integral de presupuesto operativo, logística territorial, conciliación de nómina por rendimiento y aseguramiento metodológico ante dirección ejecutiva.',
    ],
  },
];

const TECH_STACK = [
  {
    icon: Database,
    title: 'Datos, BI y Estadística',
    items: [
      'Power BI (DAX / Power Query / PBIP)',
      'SQL',
      'PostgreSQL (Supabase)',
      'Excel Avanzado',
      'QGIS',
      'SPSS',
      'Python (básico)',
      'Estadística Aplicada',
    ],
  },
  {
    icon: Cpu,
    title: 'Automatización & IA',
    items: [
      'n8n',
      'Make',
      'Webhooks & REST APIs',
      'Claude AI',
      'OpenAI API',
      'Gemini API',
      'Google Apps Script',
      'Prompt Engineering',
    ],
  },
  {
    icon: Globe,
    title: 'Desarrollo Web & Despliegue',
    items: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Git / GitHub',
      'Vercel',
      'SQLite',
    ],
  },
];

export function AuthorProfileSection() {
  return (
    <section id="perfil" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Trayectoria y Credenciales
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Perfil Profesional del Autor
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Combinación poco frecuente de dirección real de operativos estadísticos masivos en
            terreno, rigor metodológico universitario e ingeniería moderna de BI y automatización.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tarjeta principal de identidad */}
          <aside className="lg:col-span-5 bg-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800">
            <div className="flex items-start gap-4">
              <BrandLogo size={52} />
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                  {CONTACT_INFO.fullName}
                </h3>
                <p className="text-xs sm:text-sm text-cyan-300 font-medium mt-1">
                  {CONTACT_INFO.role}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  {CONTACT_INFO.location}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800 space-y-3">
              <div className="flex items-start gap-3">
                <GraduationCap
                  className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-white">Licenciatura en Estadística</p>
                  <p className="text-slate-400">Universidad Central de Venezuela (UCV)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap
                  className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-white">Magíster en Gerencia Administrativa</p>
                  <p className="text-slate-400">
                    Universidad Nacional Experimental Rómulo Gallegos (UNERG)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800 space-y-2.5 text-xs sm:text-sm">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 min-h-[40px] px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{CONTACT_INFO.linkedinLabel}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 min-h-[40px] px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 min-h-[40px] px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>WhatsApp · {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </aside>

          {/* Experiencia y Stack Técnico */}
          <div className="lg:col-span-7 space-y-5">
            {EXPERIENCE.map((exp) => (
              <article
                key={exp.role}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">{exp.role}</h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs font-semibold text-blue-700 mb-3">{exp.org}</p>
                <ul className="space-y-2">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Stack técnico estructurado en 3 columnas limpias sin saturación de pills */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-4">
                Stack Tecnológico Principal
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {TECH_STACK.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div key={group.title}>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5 pb-2 border-b border-slate-200">
                        <Icon className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                        <span>{group.title}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {group.items.map((tech) => (
                          <li key={tech} className="leading-snug">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
