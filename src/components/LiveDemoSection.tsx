import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  ExternalLink,
  Maximize2,
  Play,
  Volume2,
  X,
  ZoomIn,
} from 'lucide-react';
import { DEMO_VIDEOS, EVIDENCE_CAPTURES, EvidenceCapture } from '../data/portfolioData';

type VideoKey = keyof typeof DEMO_VIDEOS;
type GalleryFilter = 'Todas' | 'Power BI' | 'Google Sheets';

export default function LiveDemoSection() {
  const [layoutMode, setLayoutMode] = useState<'dual' | 'cinema'>('dual');
  const [cinemaVideo, setCinemaVideo] = useState<VideoKey>('captura');
  const [playingVideos, setPlayingVideos] = useState<Record<VideoKey, boolean>>({
    captura: false,
    dashboard: false,
  });
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('Todas');
  const [lightboxItem, setLightboxItem] = useState<EvidenceCapture | null>(null);

  const filteredCaptures =
    galleryFilter === 'Todas'
      ? EVIDENCE_CAPTURES
      : EVIDENCE_CAPTURES.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredCaptures.findIndex((c) => c.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(filteredCaptures[(idx + 1) % filteredCaptures.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredCaptures.findIndex((c) => c.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(
            filteredCaptures[(idx - 1 + filteredCaptures.length) % filteredCaptures.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, filteredCaptures]);

  const startVideo = (key: VideoKey) => {
    setPlayingVideos((prev) => ({ ...prev, [key]: true }));
  };

  const renderVideoCard = (key: VideoKey, fullWidth = false) => {
    const item = DEMO_VIDEOS[key];
    const isPlaying = playingVideos[key];

    return (
      <article
        key={key}
        className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
      >
        <div className="px-5 py-4 border-b border-slate-800 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-cyan-400 tracking-wide">
              {item.phase} · {item.duration}
            </p>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{item.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{item.subtitle}</p>
          </div>
          <a
            href={item.driveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
            Drive
          </a>
        </div>

        {/* Video facade: no carga el MP4 hasta que el usuario pulsa reproducir */}
        <div
          className={`relative bg-slate-950 w-full ${
            fullWidth ? 'aspect-video max-h-[540px]' : 'aspect-video'
          }`}
        >
          {isPlaying ? (
            <video
              src={item.videoSrc}
              poster={item.posterSrc}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
            >
              Tu navegador no soporta la reproducción de video HTML5.
            </video>
          ) : (
            <button
              type="button"
              onClick={() => startVideo(key)}
              className="group relative w-full h-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label={`Reproducir video narrado: ${item.title}`}
            >
              <img
                src={item.posterSrc}
                alt={`Vista previa de ${item.title}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-55 group-hover:opacity-70 group-hover:scale-[1.015] transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="w-16 h-16 rounded-full bg-blue-600 group-hover:bg-blue-500 text-white flex items-center justify-center shadow-xl shadow-blue-950/70 transition-transform duration-200 group-hover:scale-105">
                  <Play className="w-7 h-7 fill-white ml-1" aria-hidden="true" />
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                  <Volume2 className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  Reproducir recorrido narrado ({item.duration})
                </span>
                <span className="mt-1 text-xs text-slate-300 max-w-sm">
                  Carga bajo demanda para preservar velocidad inicial en móvil
                </span>
              </div>
            </button>
          )}
        </div>

        <div className="p-5 text-xs sm:text-sm text-slate-300 leading-relaxed flex-1">
          {item.description}
        </div>
      </article>
    );
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              Demostración Operativa Real
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Sistema en Producción: Captura en Campo y Tablero Power BI
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
              Dos recorridos narrados con audio que muestran el flujo completo: desde el registro
              georreferenciado inalterable en teléfono hasta el modelado semántico interactivo en
              Power BI.
            </p>
          </div>

          {/* Controles de vista */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLayoutMode('dual')}
              className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                layoutMode === 'dual'
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              Vista Dual
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('cinema')}
              className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                layoutMode === 'cinema'
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              Modo Cine
            </button>
          </div>
        </div>

        {layoutMode === 'dual' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {renderVideoCard('captura')}
            {renderVideoCard('dashboard')}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(['captura', 'dashboard'] as VideoKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCinemaVideo(key)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    cinemaVideo === key
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {DEMO_VIDEOS[key].title}
                </button>
              ))}
            </div>
            {renderVideoCard(cinemaVideo, true)}
          </div>
        )}

        {/* Galería de Evidencia Real (Power BI & Google Sheets) con Lazy Loading */}
        <div className="mt-14 pt-12 border-t border-slate-800/90">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                Evidencia Visual en Producción
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Capturas Reales de Power BI y Motor Google Sheets
              </h3>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {(['Todas', 'Power BI', 'Google Sheets'] as GalleryFilter[]).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setGalleryFilter(filter)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                    galleryFilter === filter
                      ? 'bg-white text-slate-950 border-white'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCaptures.map((capture, idx) => (
              <motion.button
                key={capture.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 4) * 0.05 }}
                onClick={() => setLightboxItem(capture)}
                className="group text-left bg-slate-900 border border-slate-800 hover:border-cyan-500/60 rounded-xl overflow-hidden transition-colors cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                  <img
                    src={capture.src}
                    alt={capture.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/90 text-white text-xs font-medium border border-slate-700">
                      <ZoomIn className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      Ampliar
                    </span>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                    {capture.category}
                  </p>
                  <h4 className="text-sm font-bold text-white mt-1 leading-snug">
                    {capture.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                    {capture.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox accesible */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-6xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-cyan-400">{lightboxItem.category}</p>
                <h4 className="text-sm sm:text-base font-bold text-white truncate">
                  {lightboxItem.title}
                </h4>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredCaptures.findIndex((c) => c.id === lightboxItem.id);
                    if (idx >= 0) {
                      setLightboxItem(
                        filteredCaptures[(idx - 1 + filteredCaptures.length) % filteredCaptures.length]
                      );
                    }
                  }}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
                  aria-label="Captura anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredCaptures.findIndex((c) => c.id === lightboxItem.id);
                    if (idx >= 0) {
                      setLightboxItem(filteredCaptures[(idx + 1) % filteredCaptures.length]);
                    }
                  }}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
                  aria-label="Captura siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
                  aria-label="Cerrar vista ampliada"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-auto">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="px-5 py-3.5 bg-slate-900 border-t border-slate-800 text-xs sm:text-sm text-slate-300">
              {lightboxItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
