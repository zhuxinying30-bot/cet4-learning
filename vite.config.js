import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import apiDevPlugin from './api-dev.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Make custom env vars available to API handlers via process.env
  if (env.VITE_DEEPSEEK_API_KEY) process.env.VITE_DEEPSEEK_API_KEY = env.VITE_DEEPSEEK_API_KEY;

  return {
    plugins: [apiDevPlugin(), react(), tailwindcss()],
  };
})
