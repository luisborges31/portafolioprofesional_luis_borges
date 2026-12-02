import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { ARCHITECTURE_LAYERS, BUSINESS_RISKS } from '../data/portfolioData';

export function ArchitectureSection() {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <section
      id="arquitectura"
      className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 lg:mb-12"
      >
        <p className="text-xs font-semibold text-blue-700 tracking-wide">
          Problema de Negocio · Diseño de Solución
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
          De la vulnerabilidad operativa en terreno a una arquitectura auditable
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: 4 Riesgos Críticos */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                4 Riesgos Críticos del Levantamiento Tradicional
              </h3>
              <p className="text-xs text-slate-500">
                Impacto directo sobre la validez estadística y presupuestaria
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {BUSINESS_RISKS.map((risk) => (
              <div key={risk.index} className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors">
                <p className="text-xs font-mono font-semibold text-rose-700 mb-1">
                  Riesgo {risk.index}
                </p>
                <h4 className="text-sm sm:text-base font-bold text-slate-900">{risk.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {risk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Columna Derecha: Acordeón Interactivo de 4 Capas */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Arquitectura End-to-End en 4 Capas
              </h3>
              <p className="text-xs text-slate-500">
                Selecciona cada capa para inspeccionar su ingeniería y control de calidad
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isOpen = activeLayer === idx;
              return (
                <button
                  key={layer.step}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  aria-expanded={isOpen}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 cursor-pointer ${
                    isOpen
                      ? 'bg-slate-900 text-white border-slate-800 shadow-sm'
                      : 'bg-slate-50/70 text-slate-900 border-slate-200 hover:border-blue-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-mono font-bold shrink-0 ${
                          isOpen ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {layer.step}
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-bold">{layer.title}</h4>
                        <p
                          className={`text-xs font-mono mt-1 ${
                            isOpen ? 'text-cyan-300' : 'text-slate-500'
                          }`}
                        >
                          {layer.tech}
                        </p>
                        <p
                          className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                            isOpen ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {layer.summary}
                        </p>
                        {isOpen && (
                          <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-emerald-300 flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span>{layer.details}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-90 text-cyan-400' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
