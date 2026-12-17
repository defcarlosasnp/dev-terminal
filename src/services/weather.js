export const getWeather = async () => {
  try {
    // Coordenadas de Santiago, Chile
    const lat = -33.45;
    const lon = -70.67;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al obtener clima');
    
    const data = await response.json();
    return data.current;
  } catch (error) {
    console.error("Error Weather API:", error);
    return null;
  }
};

// Función para traducir el "weather_code" a texto humano
export const getWeatherStatus = (code) => {
  const codes = {
    0: 'Despejado',
    1: 'Mayormente despejado',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Niebla',
    48: 'Niebla con escarcha',
    51: 'Llovizna ligera',
    53: 'Llovizna',
    55: 'Llovizna intensa',
    56: 'Llovizna helada',
    57: 'Llovizna helada intensa',
    61: 'Lluvia ligera',
    63: 'Lluvia',
    65: 'Lluvia intensa',
    66: 'Lluvia helada',
    67: 'Lluvia helada intensa',
    71: 'Nieve ligera',
    73: 'Nieve',
    75: 'Nieve intensa',
    77: 'Granos de nieve',
    80: 'Chubascos ligeros',
    81: 'Chubascos',
    82: 'Chubascos intensos',
    85: 'Chubascos de nieve',
    86: 'Chubascos de nieve intensos',
    95: 'Tormenta eléctrica',
    96: 'Tormenta con granizo',
    99: 'Tormenta con granizo intenso'
  };
  return codes[code] || 'Condición desconocida';
};