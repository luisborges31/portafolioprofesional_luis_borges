import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Linkedin, Mail, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { TechnicalDecisionsSection } from './components/TechnicalDecisionsSection';
import { AuditRigorSection } from './components/AuditRigorSection';
import { AuthorProfileSection } from './components/AuthorProfileSection';
import { ContactSection } from './components/ContactSection';
import { LazySection } from './components/LazySection';
import { BrandLogo } from './components/BrandLogo';
import { CONTACT_INFO } from './data/portfolioData';

// Code-splitting con React.lazy para que el bundle inicial sea ultrarrápido
const LiveDemoSection = lazy(() => import('./components/LiveDemoSection'));
const InteractiveDashboards = lazy(() => import('./components/InteractiveDashboards'));
const CodeShowcaseSection = lazy(() => import('./components/CodeShowcaseSection'));
const ContactModal = lazy(() => import('./components/ContactModal'));
const MethodologyModal = lazy(() => import('./components/MethodologyModal'));

export default function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [methodologyModalOpen, setMethodologyModalOpen] = useState(false);
  const [forcedSections, setForcedSections] = useState<Record<string, boolean>>({});

  // Sincronización dinámica de URL canónica y og:url para SEO en cualquier dominio (Vercel / GitHub)
  useEffect(() => {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = cleanUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = cleanUrl;
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'demo' || sectionId === 'tableros' || sectionId === 'ingenieria') {
      setForcedSections((prev) => ({ ...prev, [sectionId]: true }));
    }

    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-cyan-200 selection:text-slate-950">
        <Navbar
          onOpenContact={() => setContactModalOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        <main className="flex-1">
          {/* 1. Hero + Autoría Ejecutiva + 4 KPIs (renderizado inmediato sin bloqueo) */}
          <HeroSection
            onOpenContact={() => setContactModalOpen(true)}
            onNavigateSection={handleNavigateSection}
          />

          {/* 2. Riesgos Operativos vs. Arquitectura End-to-End de 4 Capas */}
          <ArchitectureSection />

          {/* 3. Demos Narradas con Audio + Galería de Evidencia Real (Lazy Load) */}
          <LazySection
            id="demo"
            dark
            minHeight="min-h-[520px]"
            forceMount={Boolean(forcedSections.demo)}
            label="Cargando demos narradas y galería de evidencia..."
          >
            <LiveDemoSection />
          </LazySection>

          {/* 4. Tableros Interactivos Recharts con Datos Verificados (Lazy Load) */}
          <LazySection
            id="tableros"
            minHeight="min-h-[560px]"
            forceMount={Boolean(forcedSections.tableros)}
            label="Cargando tableros estadísticos interactivos..."
          >
            <InteractiveDashboards />
          </LazySection>

          {/* 5. 4 Decisiones Técnicas que Blindan la Calidad del Dato */}
          <TechnicalDecisionsSection />

          {/* 6. Visor IDE de Código Fuente Real (Lazy Load) */}
          <LazySection
            id="ingenieria"
            dark
            minHeight="min-h-[480px]"
            forceMount={Boolean(forcedSections.ingenieria)}
            label="Cargando artefactos de código fuente..."
          >
            <CodeShowcaseSection />
          </LazySection>

          {/* 7. Rigor de Auditoría y Data QA */}
          <AuditRigorSection />

          {/* 8. Perfil Profesional, Experiencia y Stack */}
          <AuthorProfileSection />

          {/* 9. Formulario de Contacto Funcional + Ficha Metodológica */}
          <ContactSection onOpenMethodology={() => setMethodologyModalOpen(true)} />
        </main>

        {/* Footer limpio y sobrio */}
        <footer className="bg-slate-950 border-t border-slate-800/90 text-slate-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandLogo size={30} />
              <div className="text-xs">
                <p className="font-semibold text-white">{CONTACT_INFO.fullName}</p>
                <p className="text-slate-400">
                  © {new Date().getFullYear()} · Estadística Aplicada, BI y Automatización
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </footer>

        {/* Modales cargados bajo demanda */}
        {contactModalOpen && (
          <Suspense fallback={null}>
            <ContactModal onClose={() => setContactModalOpen(false)} />
          </Suspense>
        )}
        {methodologyModalOpen && (
          <Suspense fallback={null}>
            <MethodologyModal onClose={() => setMethodologyModalOpen(false)} />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}
