# Portafolio Profesional — Luis Alberto Borges Fernández

Portafolio profesional interactivo sobre **Estadística Aplicada, Business Intelligence (Power BI PBIP/DAX), Auditoría Geoespacial (WGS84 / UTM 19N) y Automatización de Operaciones en Campo**.

## Características principales

- **Carga ultrarrápida y Lazy Loading**: división de código (`React.lazy` + `Suspense`), montaje diferido por viewport (`IntersectionObserver`), fachadas *click-to-play* para los videos narrados y carga diferida (`loading="lazy"`) para las capturas reales de Power BI y Google Sheets.
- **Diseño 100% responsivo**: optimizado para teléfonos móviles, tabletas y escritorio, con navegación móvil accesible, tablas con desplazamiento horizontal y `tabular-nums`.
- **Tableros interactivos reales**: 4 vistas analíticas construidas con Recharts (avance territorial y cuadrilla, carta de control estadístico `±2σ`, equilibrio demográfico / Coeficiente de Variación y arquitectura de 11 hojas).
- **Contacto directo sin backend obligatorio**: formulario validado con protección antispam y envío inmediato por WhatsApp, correo electrónico (`mailto:`) o copiado de resumen, sin necesidad de configurar variables de entorno.
- **SEO y despliegue optimizado en Vercel**: metadatos OpenGraph, Twitter Cards, datos estructurados JSON-LD (`Person` + `CreativeWork`), `robots.txt` y configuración en `vercel.json` con encabezados de caché inmutable y seguridad.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación para producción

```bash
npm run build
npm run preview
```

## Despliegue en GitHub y Vercel

1. Sube este repositorio a GitHub.
2. En [Vercel](https://vercel.com), importa el repositorio.
3. Vercel detectará automáticamente **Vite** usando `vercel.json` (`npm run build` → directorio `dist`). No se requiere configurar ninguna variable de entorno.
