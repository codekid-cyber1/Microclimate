import { API_CONFIG } from "./config";
import type { Coordinates, ForecastData, GeocodingResponse, WeatherData } from "./type";

class WeatherAPI{
    private createUrl(
        endpoint: "weather" | "forecast" | "reverse" | "direct",
        params: Record<string, string | number>
    ){
        const searchParms = new URLSearchParams({
            endpoint,
            ...Object.fromEntries(
                Object.entries(params).map(([k, v]) => [k, String(v)])
            ),
        })
        return `${API_CONFIG.PROXY_URL}?${searchParms.toString()}`
    }
    private async fetchData<T>(url: string): Promise<T>{
        const response =await fetch(url)
        if(!response.ok){
            throw new Error(`Weather API Error: ${response.statusText}`)
        }
        return response.json()
    }
    async getCurrentWeather({lat,lon}:Coordinates):Promise<WeatherData>{  
        const url = this.createUrl("weather",{
            lat: lat.toString(),
            lon: lon.toString(),
            units: API_CONFIG.DEFAULT_PARAMS.units,
        })
        return this.fetchData<WeatherData>(url)
    }
    async getForecast({lat,lon}:Coordinates):Promise<ForecastData>{  
        const url = this.createUrl("forecast",{
            lat: lat.toString(),
            lon: lon.toString(),
            units: API_CONFIG.DEFAULT_PARAMS.units,
        })
        return this.fetchData<ForecastData>(url)
    }
    async reverseGetcode({lat,lon}:Coordinates):Promise<GeocodingResponse[]>{  
        const url = this.createUrl("reverse",{
            lat: lat.toString(),
            lon: lon.toString(),
            limit: 1,
        });
        return this.fetchData<GeocodingResponse[]>(url)
    }
    async searchLocations(query:string):Promise<GeocodingResponse[]>{  
        const url = this.createUrl("direct",{
            q: query,
            limit: "5",
        });
        return this.fetchData<GeocodingResponse[]>(url)
    }
}

export const weatherAPI = new WeatherAPI()