import type {
  CombinedWeatherData,
  CurrentWeather,
  ForecastResponse,
  GeocodingResponse,
  GeocodingResult,
  WeatherResult,
} from '../types/weather'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

const CURRENT_FIELDS = [
  'precipitation_probability',
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'wind_speed_10m',
  'wind_direction_10m',
  'precipitation',
  'weather_code',
].join(',')

const REQUIRED_CURRENT_FIELDS: (keyof CurrentWeather)[] = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'wind_speed_10m',
  'wind_direction_10m',
  'precipitation_probability',
]

export async function searchCity(
  cityName: string,
): Promise<GeocodingResult | null> {
  const name = cityName.trim()
  if (name === '') return null

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=1&language=pt&format=json`

  try {
    const response = await fetch(url)
    if (!response.ok) return null

    const data: GeocodingResponse = await response.json()
    const result = data.results?.[0]
    if (!result) return null

    return {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country_code: result.country_code,
      timezone: result.timezone,
    }
  } catch {
    return null
  }
}

export async function getWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<WeatherResult | null> {
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    !timezone
  ) {
    return null
  }

  const url = `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=${CURRENT_FIELDS}&timezone=${encodeURIComponent(timezone)}`

  try {
    const response = await fetch(url)
    if (!response.ok) return null

    const data: ForecastResponse = await response.json()
    if (!data.current || !data.current_units) return null

    const hasAllFields = REQUIRED_CURRENT_FIELDS.every(
      (field) => data.current?.[field] !== undefined,
    )
    if (!hasAllFields) return null

    return {
      current: data.current,
      current_units: data.current_units,
    }
  } catch {
    return null
  }
}

export async function searchWeather(
  cityName: string,
): Promise<CombinedWeatherData | null> {
  const city = await searchCity(cityName)
  if (!city) return null

  const weather = await getWeather(
    city.latitude,
    city.longitude,
    city.timezone,
  )
  if (!weather) return null

  return {
    name: city.name,
    country_code: city.country_code,
    timezone: city.timezone,
    current: weather.current,
    current_units: weather.current_units,
  }
}
