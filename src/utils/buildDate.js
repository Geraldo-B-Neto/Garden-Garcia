import { useEffect, useState } from 'react';

/**
 * Data do build (definida em vite.config.js). O HTML pré-renderizado usa esta data;
 * depois de carregar, o navegador troca pela data real. Assim a hidratação não encontra
 * diferenças (por exemplo, no mês atual do calendário ou no ano do rodapé).
 */
// eslint-disable-next-line no-undef
export const BUILD_DATE = new Date(typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : Date.now());

export function useNow() {
  const [now, setNow] = useState(BUILD_DATE);
  useEffect(() => {
    setNow(new Date());
  }, []);
  return now;
}

export function useCurrentYear() {
  return useNow().getFullYear();
}
