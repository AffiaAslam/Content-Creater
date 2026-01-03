import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all envs regardless of the `VITE_` prefix.
  // Fix: Cast process to any to access cwd() which is available in Node.js context during build.
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // This allows the app to access process.env.API_KEY in the browser
      // without crashing, mapping it to the value found in Vercel/System envs.
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
      // Also provide a fallback for the process.env object itself
      'process.env': {}
    }
  };
});
