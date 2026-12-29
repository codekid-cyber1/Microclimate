# Microclimate

A weather app that shows the current weather, today's temperature and a 5-day forecast for your location or any city you search.

**Live app:** https://microclimate-rho.vercel.app

## Features

- Weather for where you are, using your browser's location
- City search, with your last 10 searches saved
- Up to 10 favourite cities
- A chart of today's temperature and what it feels like
- A 5-day forecast
- Sunrise, sunset, wind direction and pressure
- Dark and light themes
- Loading screens and clear messages when something goes wrong

## How it works

- Weather comes from the [OpenWeatherMap](https://openweathermap.org/api) API.
- Requests go through a small server function (`api/weather.ts`), so the API key never reaches the browser.
- TanStack Query keeps each result for 5 minutes, which avoids repeat requests.
- Favourites and search history are saved in the browser.

## Built with

React, TypeScript, Vite, Tailwind CSS 4, TanStack Query, Recharts and React Router.

## Run it on your computer

You need Node.js 22 or newer and a free [OpenWeatherMap API key](https://openweathermap.org/api).

1. Download the code and install the packages:

   ```bash
   git clone https://github.com/codekid-cyber1/Microclimate.git
   cd Microclimate
   npm install
   ```

2. Copy `.env.example` to `.env` and add your key:

   ```env
   OPENWEATHER_API_KEY=your_key
   ```

3. Start the app, then open the address it prints:

   ```bash
   npm run dev
   ```

To put it online, use Vercel and add `OPENWEATHER_API_KEY` in the project settings. A static host such as GitHub Pages cannot run the server function, so the weather will not load there.

## Where things are

| Path | What it holds |
|---|---|
| `api/weather.ts` | Server function that keeps the API key private |
| `src/pages` | The dashboard and city pages |
| `src/components` | Weather cards, chart, forecast and search |
| `src/hooks` | Location, weather data, favourites and history |
| `src/API` | API requests and types |

## Author

Built by [Abdulmujeeb Awodi](https://codekid-dev.vercel.app).
