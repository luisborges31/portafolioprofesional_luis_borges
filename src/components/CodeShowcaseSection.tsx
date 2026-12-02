import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import { CODE_SNIPPETS, CodeTabKey } from '../data/portfolioData';

const CODE_TABS: CodeTabKey[] = ['html', 'gs', 'dax', 'm', 'pbip'];

export default function CodeShowcaseSection() {
  const [activeTab, setActiveTab] = useState<CodeTabKey>('html');
  const [copiedKey, setCopiedKey] = useState<CodeTabKey | null>(null);

  const currentArtifact = CODE_SNIPPETS[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentArtifact.code);
      setCopiedKey(activeTab);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
            Artefactos Reales en Producción
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Código Fuente Verificable: Web App GPS, Apps Script, DAX, M y PBIP
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Inspecciona los 5 bloques clave que sostienen la captura georreferenciada, la conversión
            geodésica WGS84 → UTM 19N, las reglas de auditoría en DAX, la anonimización de nómina y
            el versionado TMDL en Git.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          {/* Pestañas estilo IDE con scroll horizontal en móvil */}
          <div
            role="tablist"
            aria-label="Archivos de código fuente"
            className="flex items-center justify-between gap-2 px-3 sm:px-4 pt-3 bg-slate-950 border-b border-slate-800"
          >
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
              {CODE_TABS.map((key) => {
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-mono font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-slate-800 text-cyan-300 border border-slate-700'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <FileCode2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {CODE_SNIPPETS[key].shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="mb-2 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors shrink-0 cursor-pointer"
            >
              {copiedKey === activeTab ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  Copiar
                </>
              )}
            </button>
          </div>

          {/* Franja descriptiva del artefacto */}
          <div className="px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{currentArtifact.filename}</span>
            </div>
            <p className="text-xs text-slate-400 sm:text-right max-w-2xl">
              {currentArtifact.description}
            </p>
          </div>

          {/* Bloque de código con scroll vertical controlado */}
          <div className="max-h-[480px] overflow-auto bg-[#0b1120] p-4 sm:p-6">
            <pre className="text-xs sm:text-[13px] font-mono text-slate-200 leading-relaxed whitespace-pre">
              <code>{currentArtifact.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
