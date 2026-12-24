import path from "path"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const ENDPOINT_MAP: Record<string, string> = {
  weather: "https://api.openweathermap.org/data/2.5/weather",
  forecast: "https://api.openweathermap.org/data/2.5/forecast",
  reverse: "https://api.openweathermap.org/geo/1.0/reverse",
  direct: "https://api.openweathermap.org/geo/1.0/direct",
};

function weatherApiDevProxy(apiKey: string): Plugin {
  return {
    name: "weather-api-dev-proxy",
    configureServer(server) {
      server.middlewares.use("/api/weather", async (req, res) => {
        const key = apiKey.trim();
        if (!key) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Missing OPENWEATHER_API_KEY in .env" }));
          return;
        }

        const url = new URL(req.url ?? "", "http://localhost");
        const endpoint = url.searchParams.get("endpoint");
        const targetBase = endpoint ? ENDPOINT_MAP[endpoint] : undefined;
        if (!targetBase) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Invalid endpoint" }));
          return;
        }

        const upstreamParams = new URLSearchParams({ appid: key });
        for (const param of ["lat", "lon", "units", "limit", "q"]) {
          const val = url.searchParams.get(param);
          if (val !== null) upstreamParams.set(param, val);
        }

        const upstream = await fetch(`${targetBase}?${upstreamParams.toString()}`);
        res.statusCode = upstream.status;
        res.setHeader("Content-Type", upstream.headers.get("content-type") ?? "application/json");
        res.end(await upstream.text());
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiKey = env.OPENWEATHER_API_KEY || env.VITE_OPENWEATHER_API_KEY || "";

  return {
    base: './',
    plugins: [react(), tailwindcss(), weatherApiDevProxy(apiKey)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
})
