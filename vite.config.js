import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Rotas reais (/servico/plantio) exigem caminhos absolutos a partir da raiz do domínio
  base: '/',
  plugins: [react()],
  define: {
    // Data do build: o HTML pré-renderizado usa esta data (veja src/utils/buildDate.js)
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  server: {
    port: 3000,
    open: true,
  },
});
