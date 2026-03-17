import store from './store'

/**
 * Temas por cliente (rede credenciada).
 * Para adicionar um novo cliente: inclua um objeto com primary, primaryHover, logo e tokenApi.
 * A URL do cliente fica: /reembolso/{chave} (ex.: /reembolso/blue, /reembolso/saocamilo).
 */
export const themes = {
  blue: {
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    logo: '/logos/blue-logo.png',
    tokenApi: 'Berar eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiQkxVRSJ9.HuoJ5y4TX7T_7FmHy3bibe4DtL4i7qiffPacHClUnx0'
  },
  saocamilo: {
    primary: '#dc3545',
    primaryHover: '#c82333',
    logo: '/logos/saocamilo-logo.png',
    tokenApi: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiU0FPQ0FNSUxPIn0.9MnaAqmT0f5RT7oLgvJliXMxR1km6W0Rvkf3-RfRhU8'
  },
  mssaude: {
    primary: '#009688',
    primaryHover: '#00796b',
    logo: '/logos/mssaude-logo.png',
    tokenApi: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiTVNTQVVERSJ9.sk24MqLia2w4D8TeT-LahcsrYVYJGlmMqSrfJ7ethZs'
  }, 
  healthmed: {
    primary: '#124149',
    primaryHover: '#0d2f35',
    logo: '/logos/healthmed-logo.png',
    tokenApi: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiSEVBTFRITUVEIn0.rUnTBtsY3l_7cuzkk2r_RYSL6JradpdOZCIR8utqDV0'
  }, 
  mplan3: {
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    logo: `/logos/mplan-logo.png`,
    tokenApi: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiTVBMQU4zIn0.pu44o3IjXz0u1JKsE84Gf7znT-i6hwWAHA-m_Aajd68'
  },
  gocare: {
    primary: '#ff4a5f',
    primaryHover: '#e6394a',
    logo: '/logos/gocare-logo.png',
    tokenApi: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiR09DQVJFIn0.plVVSAfHg4SKidon-5r--fAYZUPv0K_8WulDXv7J_bA'
  },
  aticare: {
    primary: '#0471bd',
    primaryHover: '#035a96',
    logo: '/logos/aticare-logo.png',
    tokenApi: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55IjoiQVRJQ0FSRSJ9.ictyuPlTnyL2XXrJ6Qxs1RrZtBF0rFrhknKYm30cZbw'
  }
};

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

export function applyTheme(theme) {
  const root = document.documentElement;
  if (theme.primary) {
    root.style.setProperty('--primary-color', theme.primary);
    root.style.setProperty('--primary-blue', theme.primary);

    // Gera a cor de fundo para o hover com opacidade
    const rgb = hexToRgb(theme.primary);
    if (rgb) {
      root.style.setProperty('--primary-color-hover-bg', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08)`);
      root.style.setProperty('--primary-color-rgb', `${rgb.r},${rgb.g},${rgb.b}`);
    }
  }
  if (theme.primaryHover) {
    root.style.setProperty('--primary-color-hover', theme.primaryHover);
    root.style.setProperty('--primary-blue-hover', theme.primaryHover);
  }
  if (theme.logo) {
    store.commit('theme/setLogo', `${import.meta.env.BASE_URL}${theme.logo}`)
  }
  store.commit('theme/setBackground', theme.background || null)
}

export function getTheme(client) {
  return themes[client]; // Retorna apenas o tema específico do cliente, sem fallback
} 