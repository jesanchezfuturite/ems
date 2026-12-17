// Datos de la organización para el JSON-LD. Es la única fuente: el Layout publica este bloque en
// todas las páginas y el resto de los schemas lo referencian con { "@id": ORG_ID }.
// Si cambia un teléfono, la dirección o el horario, se cambia sólo aquí.

export const SITE_URL = 'https://especialidadesmedicassur.com.mx'; // igual que `site` en astro.config.mjs

export const ORG_ID = `${SITE_URL}/#organization`;
export const ORG_NAME = 'Centro de Especialidades Médicas Sur';

export const PHONE_CONMUTADOR = '+52-81-8155-5000'; // conmutador y urgencias
export const PHONE_CITAS = '+52-81-9245-3678'; // citas con especialistas

export const ORG_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Carretera Nacional No. 6501, Col. La Estanzuela',
  addressLocality: 'Monterrey',
  addressRegion: 'N.L.',
  postalCode: '64988',
  addressCountry: 'MX',
};

export const ORG_GEO = {
  '@type': 'GeoCoordinates',
  latitude: 25.5892631,
  longitude: -100.2587855,
};

const TODOS_LOS_DIAS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** Referencia corta a la organización, para `provider`, `publisher`, `author`, etc. */
export const orgRef = { '@id': ORG_ID };

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalOrganization',
  '@id': ORG_ID,
  name: ORG_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.webp`,
  image: `${SITE_URL}/images/logo.webp`,
  telephone: PHONE_CONMUTADOR,
  contactPoint: [
    { '@type': 'ContactPoint', telephone: PHONE_CITAS, contactType: 'Citas con especialistas', availableLanguage: ['Spanish'] },
    { '@type': 'ContactPoint', telephone: PHONE_CONMUTADOR, contactType: 'Conmutador y urgencias', availableLanguage: ['Spanish'] },
  ],
  address: ORG_ADDRESS,
  geo: ORG_GEO,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: TODOS_LOS_DIAS.slice(0, 6),
      opens: '09:00',
      closes: '18:00',
    },
  ],
  parentOrganization: { '@type': 'Hospital', name: 'Hospital Christus Sur' },
};

/** Servicio de urgencias 24/7, parte de la organización. */
export const emergencySchema = (url: string, name: string, description?: string) => ({
  '@type': 'EmergencyService',
  '@id': `${url}#emergency`,
  url,
  name,
  ...(description ? { description } : {}),
  telephone: PHONE_CONMUTADOR,
  address: ORG_ADDRESS,
  geo: ORG_GEO,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: TODOS_LOS_DIAS,
    opens: '00:00',
    closes: '23:59',
  },
  parentOrganization: orgRef,
});

/** URL absoluta de producción para una ruta. */
export const absUrl = (path: string) => new URL(path, SITE_URL).href;
