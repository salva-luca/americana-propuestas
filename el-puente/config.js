/* Lácteos El Puente · propuesta de jingle "Unir a la gente" */
window.LANDING = {
  lang: 'es-AR',
  pageTitle: 'Propuesta de jingle · Lácteos El Puente',

  client: {
    name: 'Lácteos El Puente',
    logo: 'assets/escudo.png',
    logoAlt: 'Escudo de Usina Láctea El Puente'
  },

  theme: {
    brand: '#283081',
    deep: '#1a2063',
    accent: '#e2261d',
    tint: '#eaf5fb',
    sky: '#5bc4e8',
    ink: '#1d2340',
    fontsUrl: 'https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Nunito+Sans:opsz,wght@6..12,400;6..12,700&display=swap',
    headingFont: "'Nunito', system-ui, sans-serif",
    bodyFont: "'Nunito Sans', system-ui, sans-serif"
  },

  topTag: 'Propuesta de jingle',

  hero: {
    eyebrow: 'Propuesta de jingle para Lácteos El Puente',
    title: 'Unir a la gente',
    // Palabras que giran alrededor del logo (se repiten solas hasta completar el círculo)
    ring: ['Buena gente', 'Lácteos El Puente']
  },

  rationale: [
    'Al conocer la historia de El Puente, nos llamó la atención cuánto lugar ocupa la gente. Vimos una marca familiar, con una tradición de hacer las cosas bien y un compromiso con la comunidad que creció junto a ella.',
    'De ahí nació la canción. Quisimos cantar sobre el cariño por lo que se hace y por las personas que están de los dos lados del mostrador. La idea tomó forma en dos palabras sencillas: <strong>buena gente</strong>. La que hace el queso, la que lo lleva a casa y la que se junta a compartirlo.'
  ],

  listen: {
    title: 'Escuchá el jingle',
    hint: 'Tres cortes de la misma canción',
    tracks: [
      { label: '60″', title: 'Versión completa', desc: 'Pieza principal.', src: 'audio/el-puente-60.m4a' },
      { label: '30″', title: 'Versión corta', desc: 'Reducción de la misma canción.', src: 'audio/el-puente-30.m4a' },
      { label: '15″', title: 'Versión breve', desc: 'Reducción de la misma canción.', src: 'audio/el-puente-15.m4a' }
    ]
  },

  closing: {
    text: 'Esta canción nace de nuestra primera lectura de El Puente. La compartimos para abrir una conversación y, si la idea les gusta, darle forma juntos hasta que la sientan propia.',
    cta: { label: 'Hablemos', href: '' }
  },

  footer: 'Una propuesta de Americana Records'
};
