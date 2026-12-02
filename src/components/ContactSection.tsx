import { FormEvent, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenMethodology: () => void;
}

interface FormState {
  name: string;
  email: string;
  organization: string;
  scope: string;
  message: string;
  companyWebsite: string; // Honeypot anti-spam
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  scope: 'BI y Control de Operaciones en Campo',
  message: '',
  companyWebsite: '',
};

export function ContactSection({ onOpenMethodology }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildStructuredMessage = () => {
    return [
      `Hola Luis, solicito un diagnóstico de 20 minutos.`,
      `Nombre: ${form.name.trim()}`,
      `Correo: ${form.email.trim()}`,
      form.organization.trim() ? `Organización: ${form.organization.trim()}` : null,
      `Área de interés: ${form.scope}`,
      `Detalle: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.companyWebsite.trim() !== '') {
      // Bot detectado silenciosamente
      setSubmitted(true);
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Por favor completa tu nombre, correo electrónico y un breve resumen del proyecto.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Ingresa un correo electrónico válido para poder responderte.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildStructuredMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silencioso
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Diagnóstico 20 min — ${form.scope} (${form.name.trim() || 'Contacto Web'})`
  )}&body=${encodeURIComponent(buildStructuredMessage())}`;

  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    buildStructuredMessage()
  )}`;

  return (
    <section id="contacto" className="py-16 sm:py-20 bg-slate-950 text-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna izquierda: propuesta de valor + ficha metodológica */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                Consultoría & Arquitectura de Datos
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                ¿Necesitas auditar encuestas en campo o automatizar tu operación BI?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed">
                Agenda un diagnóstico técnico de 20 minutos para evaluar tu flujo actual de
                captura, control muestral, automatización (n8n / Apps Script) o migración a Power
                BI profesional (PBIP/DAX).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Documentación Técnica
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Revisa o imprime la ficha metodológica completa del caso de estudio Estado Aragua
                (arquitectura, fórmulas DAX, control ±2σ y gobierno de datos).
              </p>
              <button
                type="button"
                onClick={onOpenMethodology}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold border border-slate-700 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                Ver / Imprimir ficha metodológica
              </button>
            </div>

            <div className="pt-2 space-y-2 text-xs sm:text-sm text-slate-300">
              <p className="font-semibold text-white">Canales directos:</p>
              <p>
                Correo:{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-cyan-300 hover:underline font-medium"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-300 hover:underline font-medium"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Columna derecha: formulario de contacto funcional sin dependencias externas */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5">
              <Calendar className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Solicitar diagnóstico de 20 minutos
              </h3>
            </div>

            {submitted ? (
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                    <p className="font-bold text-white">
                      ¡Solicitud lista para enviar, {form.name.trim()}!
                    </p>
                    <p className="mt-1 text-emerald-200/90">
                      Elige tu canal preferido para enviarme el resumen estructurado al instante:
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {buildStructuredMessage()}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    Enviar por WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Abrir en Correo
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm font-semibold border border-slate-700 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                        Copiar texto
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(INITIAL_FORM);
                  }}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                >
                  Editar o redactar una nueva consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Campo honeypot oculto */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Sitio web</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsite}
                    onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Nombre y apellido *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ej: María Fernanda Rojas"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="nombre@empresa.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Empresa / Organización
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Opcional"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-scope"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Tipo de proyecto
                    </label>
                    <select
                      id="contact-scope"
                      value={form.scope}
                      onChange={(e) => setForm({ ...form, scope: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    >
                      <option value="BI y Control de Operaciones en Campo">
                        BI y Control de Operaciones en Campo
                      </option>
                      <option value="Auditoría Estadística y Diseño Muestral">
                        Auditoría Estadística y Diseño Muestral
                      </option>
                      <option value="Power BI Profesional (PBIP / DAX)">
                        Power BI Profesional (PBIP / DAX)
                      </option>
                      <option value="Automatización de Procesos (n8n / Apps Script / IA)">
                        Automatización de Procesos (n8n / Apps Script / IA)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Cuéntame brevemente tu reto operativo *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Ej: Necesitamos controlar cuotas de 40 encuestadores con validación GPS y tablero ejecutivo diario en Power BI..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-900/40 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Preparar envío directo
                  </button>
                  <span className="text-xs text-slate-400">
                    Respuesta habitual en menos de 24 horas hábiles.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
