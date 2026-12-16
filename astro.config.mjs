import { defineConfig, envField } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

const { ISR_BYPASS_TOKEN } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  // Dominio de producción: base de los canonical, del sitemap y de las URLs absolutas del JSON-LD.
  site: 'https://especialidadesmedicassur.com.mx',
  output: 'static',
  // URLs de especialidades duplicadas en el catálogo del administrador: se fusionan con 301 en la canónica
  // para que no compitan entre sí en Google.
  redirects: {
    '/especialidades/cirujano-general': { status: 301, destination: '/especialidades/cirugia-general' },
    '/especialidades/pediatra': { status: 301, destination: '/especialidades/pediatria' },
    '/especialidades/ortopedia': { status: 301, destination: '/especialidades/traumatologia-y-ortopedia' },
    '/especialidades/cardiologia-clinica': { status: 301, destination: '/especialidades/cardiologia' },
    '/especialidades/otorrinolaringologia-y-cirugia-de-cabeza-y-cuello': {
      status: 301,
      destination: '/especialidades/otorrinolaringologia',
    },
    // Medicina Crítica no es un duplicado, pero competía con la página de la UCI por "terapia intensiva".
    '/especialidades/medicina-critica': { status: 301, destination: '/servicios/cuidados-intensivos' },
    // Artículo de prueba borrado del blog que Google seguía mostrando para "cirugía laparoscópica".
    '/blog/cirugia-6': { status: 301, destination: '/servicios/cirugia-laparoscopica' },
  },
  adapter: vercel({
    // Las páginas con `prerender = false` (blog y perfiles) se generan en la primera visita y
    // quedan en caché. El backend las regenera al guardar llamando a /api/revalidate.
    isr: {
      bypassToken: ISR_BYPASS_TOKEN,
      // Red de seguridad: si una revalidación no llega, la página se regenera a las 24 h.
      expiration: 60 * 60 * 24,
      exclude: ['/api/revalidate'],
    },
  }),
  env: {
    schema: {
      PUBLIC_API_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://administrador.especialidadesmedicassur.com.mx',
      }),
      ISR_BYPASS_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
