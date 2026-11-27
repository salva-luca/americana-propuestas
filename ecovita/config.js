/* Ecovita · propuesta de jingle "Olor a limpio todo el día"
   Masters: 01 = EV-MGMT-V2 · 02 = EV-Sandro-V1 · 03 = Ecovita---Sasha-2 */
window.LANDING = {
  lang: 'es-AR',
  pageTitle: 'Propuesta de jingle · Ecovita',

  client: {
    name: 'Ecovita',
    logo: 'assets/logo-ecovita.png',
    logoAlt: 'Logo de Ecovita'
  },

  theme: {
    mode: 'light',          // sitio blanco y celeste
    brand: '#1f5fa8',
    deep: '#174a86',
    accent: '#2b9be0',
    tint: '#eef7fd',
    sky: '#60b8e8',
    ink: '#183454',
    muted: '#5b7390',
    fontsUrl: 'https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Nunito+Sans:opsz,wght@6..12,400;6..12,700&display=swap',
    headingFont: "'Nunito', system-ui, sans-serif",
    bodyFont: "'Nunito Sans', system-ui, sans-serif"
  },

  // Ecualizador animado del panel izquierdo: burbujas de jabón en vez del puente
  eq: 'bubbles',

  topTag: 'Propuesta de jingle',

  hero: {
    eyebrow: 'Propuesta de jingle para Ecovita',
    title: 'Olor a limpio todo el día',
    stacked: true,          // título debajo del logo, a todo el ancho
    // Palabras que giran alrededor del logo (se repiten solas hasta completar el círculo)
    ring: ['Ecovita', 'Rinde', 'Perfuma', 'Acompaña']
  },

  rationale: [
    'Hace 25 años que Ecovita hace productos de limpieza en Loma Hermosa. Productos que están en la casa todos los días: en la ropa recién lavada, en el piso que brilla y en ese olor a limpio que queda cuando terminás.',
    'Quisimos que la marca suene como se siente una casa cuidada. Por eso llevamos la misma idea por tres caminos distintos, livianos y fáciles de tararear, para que Ecovita <strong>acompañe el día a día</strong> también cuando suena.'
  ],

  listen: {
    title: 'Escuchá las propuestas',
    hint: 'Tres canciones, una misma idea',
    tracks: [
      { label: '01', title: 'Primera propuesta', desc: 'Jingle de 20″.', src: 'audio/ecovita-1.m4a' },
      { label: '02', title: 'Segunda propuesta', desc: 'Jingle de 20″.', src: 'audio/ecovita-2.m4a' },
      { label: '03', title: 'Tercera propuesta', desc: 'Jingle de 20″.', src: 'audio/ecovita-3.m4a' }
    ]
  },

  closing: {
    text: 'Estas canciones nacen de nuestra primera lectura de Ecovita. Las compartimos para abrir una conversación y, si alguna les gusta, darle forma juntos hasta que la sientan propia.',
    cta: { label: 'Hablemos', href: '' }
  },

  footer: 'Una propuesta de Americana Records'
};
