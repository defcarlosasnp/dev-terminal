export const checkServiceStatus = async (services) => {
  const results = await Promise.all(services.map(async (service) => {
    const start = Date.now();
    try {
      const response = await fetch(service.url, {
        mode: 'no-cors',
        cache: 'no-store',
        credentials: 'omit',
        signal: AbortSignal.timeout(8000)
      });

      // En otros dominios la respuesta es opaca y solo se sabe que el servidor contestó
      if (response.type !== 'opaque' && !response.ok) throw new Error(`HTTP ${response.status}`);
      
      return {
        name: service.name,
        status: 'ONLINE',
        latency: Date.now() - start + 'ms'
      };
    } catch (e) {
      return {
        name: service.name,
        status: 'OFFLINE',
        latency: '---'
      };
    }
  }));
  return results;
};