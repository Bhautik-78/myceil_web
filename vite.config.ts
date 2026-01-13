import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"
import { TanStackRouterVite } from '@tanstack/router-vite-plugin'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    base: './',
    plugins: [
      TanStackRouterVite({
        routesDirectory: './src/routes',
        generatedRouteTree: './src/routeTree.gen.ts',
      }),
      react(), 
      tailwindcss()
    ],
    // just to bypass the cors issue
    server: {
      proxy: {
        '/mmmWeb': {
          target: 'https://demo1001.myceli.com',
          changeOrigin: true,
          secure: false,
          headers: {
            Cookie: env.VITE_SESSION_ID_STRING
          }
        }
      }
    },
    // envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  }
})