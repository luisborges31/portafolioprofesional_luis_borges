import { useEffect } from 'react';
import { FileText, Printer, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface MethodologyModalProps {
  onClose: () => void;
}

export default function MethodologyModal({ onClose }: MethodologyModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="methodology-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
            <h2 id="methodology-modal-title" className="text-sm sm:text-base font-bold truncate">
              Ficha Metodológica y Arquitectura Técnica — Estado Aragua
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Imprimir / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
              aria-label="Cerrar ficha metodológica"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed">
          <header className="pb-4 border-b border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Documento Técnico Ejecutivo
            </p>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1">
              Sistema Integral de Control Estadístico, Auditoría Geoespacial y BI en Tiempo Real
            </h3>
            <p className="text-xs text-slate-500 mt-2">
              Autor: {CONTACT_INFO.fullName} · {CONTACT_INFO.email} · {CONTACT_INFO.phoneDisplay}
            </p>
          </header>

          <section>
            <h4 className="font-bold text-slate-900 mb-1.5">
              1. Diseño Muestral y Alcance Operativo
            </h4>
            <p>
              Operativo de campo de <strong>1.640 encuestas oficiales</strong> distribuidas en{' '}
              <strong>8 municipios</strong> del Estado Aragua, cubiertas por una cuadrilla de{' '}
              <strong>15 encuestadores (ENC-01 a ENC-15)</strong> bajo calibración estricta de{' '}
              <strong>12 estratos demográficos (Sexo × 6 grupos de edad)</strong>. La arquitectura
              modular de 11 hojas incluye plantillas maestras (<code>ANALISIS_ESTADOS</code> y{' '}
              <code>CUOTAS_ESTADOS</code>) preparadas para escalar a las 24 entidades federales.
            </p>
          </section>

          <section>
            <h4 className="font-bold text-slate-900 mb-1.5">
              2. Captura Georreferenciada Inalterable (WGS84 → UTM Zona 19N)
            </h4>
            <p>
              Web App móvil servida vía Google Apps Script (<code>doGet()</code>) con campos GPS
              bloqueados táctilmente (<code>pointer-events: none</code>), verificación de precisión
              satelital en metros y proyección matemática directa a coordenadas planas{' '}
              <strong>UTM Zona 19N (EPSG:32619)</strong>. Cada registro recibe sello temporal del
              servidor, correlativo <code>REG-XXXX</code> y enlace verificable a Google Maps.
            </p>
          </section>

          <section>
            <h4 className="font-bold text-slate-900 mb-1.5">
              3. Regla de No Compensación y Control Estadístico (±2σ y CV)
            </h4>
            <p>
              El modelo semántico Power BI (PBIP/TMDL) utiliza iteradores DAX (<code>SUMX</code>)
              por clave Municipio × Estrato para separar <strong>142 pendientes reales</strong> de{' '}
              <strong>52 excesos sobre cuota</strong>, impidiendo que sobrecupos locales oculten
              rezagos territoriales. El ritmo diario (media <strong>10,76 enc./jornada</strong>, σ =
              5,56) se audita mediante límites de control ±2σ (LSC = 21,88), complementado con el
              Coeficiente de Variación (CV) demográfico por municipio para detectar paradojas de
              agregación.
            </p>
          </section>

          <section>
            <h4 className="font-bold text-slate-900 mb-1.5">
              4. Gobierno de Datos, Privacidad por Diseño y QA
            </h4>
            <p>
              Power Query (M) anonimiza la hoja <code>NOMINA</code> antes de la ingesta analítica,
              descartando cédulas, teléfonos y datos bancarios. Adicionalmente, la auditoría de
              calidad (Data QA) controla unicidad mediante <code>DISTINCTCOUNT</code> (aislando 8
              IDs duplicados), filtra estrictamente el estatus <code>Efectiva</code> (1.550
              validadas) y homologa categorías etarias (<code>60_y_mas</code> → <code>55+</code>).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
