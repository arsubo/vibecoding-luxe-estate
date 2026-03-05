# Buenas Prácticas y Recomendaciones: Next.js Inmobiliario (Luxe Estate)

## Arquitectura & Rendimiento
*   **React Server Components (RSC):** Úsalos por defecto para cargar listas de propiedades. Reduce el JS del lado del cliente y mejora el SEO.
*   **Client Components (`'use client'`):** Sólo para mapas interactivos, carruseles, calculadoras y filtros del usuario.
*   **Componentes pesados (Mapas):** Usar `next/dynamic({ ssr: false })` para la carga diferida de Leaflet/Mapbox/Google Maps.
*   **CDNs Especializados:** Externalizar el alojamiento de imágenes masivas en Supabase Storage o Cloudinary.
*   **Caché e ISR (Incremental Static Regeneration):** Cachea resultados de BD y regenéralos cada cierto tiempo.
*   **Imágenes Optimizadas (`next/image`):** Crucial. Usa formatos modernos, atributos `sizes`, lazy loading nativo y placeholders (blur). Nunca cargues alta resolución en grillas.

## 🔎 2. SEO y Visibilidad (Optimización en Buscadores)
*   **Metadata y Open Graph:** Inyectar Título, Precio y Foto principal en `[slug]/page.tsx` para compartir perfiles atractivos en WhatsApp/Redes.
*   **URLs Amigables (Slugs):** Utilizar rutas descriptivas (ej. `/propiedades/casa-baleares-3-recamaras`) en lugar de IDs aleatorios.
*   **Sitemap Automático:** Generar un archivo `app/sitemap.ts` programático para asegurar que los motores de búsqueda indexen todo.
*   **Schema.org (JSON-LD):** Implementa el schema `RealEstateListing`. Es fundamental para aparecer listado con formato "Rich Snippets" en Google usando la foto, los cuartos y precios.

## UI / UX (Experiencia de Usuario)
*   **Diseño Premium:** Mucho *espacio en blanco* y tipografía limpia (Inter, Roboto).
*   **Filtros en URL:** Sincroniza filtros (precio, ubicación, habitaciones) con parámetros en la URL (`?precio=1M-2M`). Esto facilita a los usuarios compartir su búsqueda.
*   **Sincronización Lista-Mapa:** Al pasar el ratón (hover) en una propiedad de la lista lateral, resalta su ubicación en el mapa interactivo simultáneo.
*   **Micro-animaciones (Framer Motion o CSS):** Transiciones de estado elegantes, suaves y pulidas (Fade-ins, hover).

## Base de Datos (Supabase)
*   **Paginación Eficiente:** Nunca solicites toda la base de datos (Usa `.range()` para botones de "Cargar más").
*   **Selección Específica (SELECT):** Pide sólo lo estrictamente necesario para la previsualización (`id, titulo, precio, hero_image, destacada`).
*   **Seguridad RLS (Row Level Security):** Filtra para que el público general sólo vea las propiedades en estado "Publicado" (Oculta las reservadas o vendidas).
*   **Favoritos Rápidos (Optimistic UI):** El botón de guardado debe encenderse visualmente de inmediato cuando se hace click.

## Ideas Clave Adicionales
*   **Tours Virtuales:** Agrega el frame a recorridos 3D o "Video Cinematic" embebidos en el detalle de la propiedad.
*   **Asesores Inmobiliarios Dinámicos:** Asigna un agente por listado y agrega botones de WhatsApp directo.
*   **Simuladores Interactivos:** Calculadora embebida para estimar la hipoteca en tiempo real.
*   **Botón Comparador:** Permitir seleccionar hasta 3 propiedades para contrastar especificaciones lado a lado.
