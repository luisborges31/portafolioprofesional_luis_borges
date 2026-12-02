import { ReactNode, Suspense, useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  id: string;
  children: ReactNode;
  minHeight?: string;
  dark?: boolean;
  forceMount?: boolean;
  label?: string;
}

export function LazySection({
  id,
  children,
  minHeight = 'min-h-[420px]',
  dark = false,
  forceMount = false,
  label = 'Cargando sección interactiva...',
}: LazySectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState(forceMount);

  useEffect(() => {
    if (forceMount) {
      setShouldRender(true);
      return;
    }
    if (shouldRender) return;

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [forceMount, shouldRender]);

  const skeleton = (
    <div
      className={`${minHeight} w-full flex flex-col items-center justify-center px-6 py-16 ${
        dark ? 'bg-slate-900 text-slate-400' : 'bg-slate-50 text-slate-500'
      }`}
      aria-busy="true"
    >
      <div className="max-w-5xl w-full space-y-4 animate-pulse">
        <div className={`h-4 w-40 rounded ${dark ? 'bg-slate-800' : 'bg-slate-200'}`} />
        <div className={`h-8 w-2/3 max-w-md rounded ${dark ? 'bg-slate-800' : 'bg-slate-200'}`} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className={`h-40 rounded-xl ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`} />
          <div className={`h-40 rounded-xl ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`} />
          <div className={`h-40 rounded-xl ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`} />
        </div>
        <p className="text-xs font-medium pt-2">{label}</p>
      </div>
    </div>
  );

  return (
    <div id={id} ref={containerRef} className="scroll-mt-16">
      {shouldRender ? <Suspense fallback={skeleton}>{children}</Suspense> : skeleton}
    </div>
  );
}
