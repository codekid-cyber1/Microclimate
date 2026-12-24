const ENDPOINT_MAP: Record<string, string> = {
  weather: "https://api.openweathermap.org/data/2.5/weather",
  forecast: "https://api.openweathermap.org/data/2.5/forecast",
  reverse: "https://api.openweathermap.org/geo/1.0/reverse",
  direct: "https://api.openweathermap.org/geo/1.0/direct",
};

const ALLOWED_PARAMS = ["lat", "lon", "units", "limit", "q"] as const;

export async function GET(request: Request): Promise<Response> {
  const apiKey = process.env.OPENWEATHER_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "Server configuration error: missing OPENWEATHER_API_KEY" },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get("endpoint");
  const targetBase = endpoint ? ENDPOINT_MAP[endpoint] : undefined;

  if (!targetBase) {
    return Response.json({ error: "Invalid endpoint" }, { status: 400 });
  }

  const upstreamParams = new URLSearchParams({ appid: apiKey });
  for (const key of ALLOWED_PARAMS) {
    const value = searchParams.get(key);
    if (value !== null) {
      upstreamParams.set(key, value);
    }
  }

  const upstreamResponse = await fetch(`${targetBase}?${upstreamParams.toString()}`);
  const body = await upstreamResponse.text();

  return new Response(body, {
    status: upstreamResponse.status,
    headers: {
      "Content-Type":
        upstreamResponse.headers.get("content-type") ?? "application/json",
    },
  });
}
