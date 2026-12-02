import { FormEvent, useEffect, useState } from 'react';
import { Calendar, Check, CheckCircle2, Copy, Mail, MessageSquare, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactModalProps {
  onClose: () => void;
}

export default function ContactModal({ onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const structuredText = [
    `Hola Luis, solicito agendar un diagnóstico de 20 minutos.`,
    `Nombre: ${name.trim()}`,
    `Correo: ${email.trim()}`,
    organization.trim() ? `Organización: ${organization.trim()}` : null,
    `Resumen: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      setReady(true);
      return;
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Completa tu nombre, correo electrónico y un breve resumen del proyecto.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    setError(null);
    setReady(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(structuredText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Diagnóstico 20 min — ${name.trim() || 'Contacto Portafolio'}`
  )}&body=${encodeURIComponent(structuredText)}`;

  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(structuredText)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
            <h2 id="contact-modal-title" className="text-base font-bold">
              Agendar diagnóstico de 20 minutos
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
            aria-label="Cerrar ventana de contacto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {ready ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-emerald-950">
                  <p className="font-bold">Mensaje preparado para envío inmediato</p>
                  <p className="mt-0.5 text-emerald-800">
                    Envíalo directamente por WhatsApp o correo electrónico con un clic:
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 whitespace-pre-wrap">
                {structuredText}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      Copiado al portapapeles
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      Copiar resumen
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setReady(false)}
                  className="text-xs text-blue-700 hover:underline font-medium cursor-pointer"
                >
                  Volver a editar
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Cuéntame sobre tu operación en campo, tablero Power BI o proyecto de automatización.
                Te responderé directamente en{' '}
                <strong className="text-slate-900">{CONTACT_INFO.email}</strong>.
              </p>

              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Nombre completo *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@empresa.com"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-org"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Organización
                  </label>
                  <input
                    id="modal-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Opcional"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-msg"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  ¿Qué necesitas resolver? *
                </label>
                <textarea
                  id="modal-msg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe brevemente el alcance, volumen de datos o fechas estimadas..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Continuar al envío
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
