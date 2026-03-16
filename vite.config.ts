import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  // Prioritize API_KEY, fallback to GEMINI specific
  const apiKey = env.API_KEY || env.VITE_GEMINI_API_KEY;

  if (apiKey) {
    console.log(`\n✅ API Key detected.\n`);
  } else {
    console.error(`\n❌ API_KEY missing. Please set API_KEY in your .env file.\n`);
  }

  return {
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(apiKey),
      'import.meta.env.API_KEY': JSON.stringify(apiKey),
    },
    optimizeDeps: {
      esbuildOptions: {
        target: 'esnext',
      },
    },
    build: {
      target: 'esnext',
      rollupOptions: {
        output: {
          manualChunks: {
            // Split heavy PDF handling logic
            'pdfjs': ['pdfjs-dist'],
            // Split Markdown rendering components
            'markdown': ['react-markdown', 'remark-math', 'rehype-katex'],
            // Core react libs
            'vendor': ['react', 'react-dom', 'lucide-react']
          }
        }
      }
    }
  };
});