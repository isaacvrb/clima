import './style.css'
import { searchWeather } from './services/openMeteo'
import { weatherCodeToDescription } from './utils/weatherCode'
import { degreesToCardinal } from './utils/windDirection'
import type { CombinedWeatherData } from './types/weather'
import sunIcon from './assets/sun.svg'
import moonIcon from './assets/moon.svg'

type State = 'empty' | 'loading' | 'result'

const input = document.querySelector<HTMLInputElement>('#city-input')!
const button = document.querySelector<HTMLButtonElement>('#search-button')!
const emptyState = document.querySelector<HTMLElement>('#empty-state')!
const loadingState = document.querySelector<HTMLElement>('#loading-state')!
const result = document.querySelector<HTMLElement>('#result')!

const temperature = document.querySelector<HTMLElement>('#temperature')!
const location = document.querySelector<HTMLElement>('#location')!
const currentDay = document.querySelector<HTMLElement>('#current-day')!
const dayNightIcon = document.querySelector<HTMLImageElement>('#day-night-icon')!
const dayNightText = document.querySelector<HTMLElement>('#day-night-text')!
const dayNightTime = document.querySelector<HTMLElement>('#day-night-time')!
const condition = document.querySelector<HTMLElement>('#condition')!

const humidity = document.querySelector<HTMLElement>('#humidity')!
const apparentTemperature = document.querySelector<HTMLElement>('#apparent-temperature')!
const precipitation = document.querySelector<HTMLElement>('#precipitation')!
const wind = document.querySelector<HTMLElement>('#wind')!

function formatDay(timezone: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: timezone,
  }).format(new Date())
}

function renderSidebar(data: CombinedWeatherData) {
  const { current, current_units } = data

  temperature.textContent = `${current.temperature_2m}${current_units.temperature_2m}`
  location.textContent = `${data.name}, ${data.country_code}`
  currentDay.textContent = formatDay(data.timezone)

  const isDay = current.is_day === 1
  dayNightIcon.src = isDay ? sunIcon : moonIcon
  dayNightText.textContent = isDay ? 'Dia' : 'Noite'
  dayNightTime.textContent = current.time.split('T')[1]

  condition.textContent = weatherCodeToDescription(current.weather_code)
}

function renderMainArea(data: CombinedWeatherData) {
  const { current, current_units } = data

  humidity.textContent = `${current.relative_humidity_2m}${current_units.relative_humidity_2m}`
  apparentTemperature.textContent = `${current.apparent_temperature}${current_units.apparent_temperature}`
  precipitation.textContent = `${current.precipitation_probability}${current_units.precipitation_probability}`

  const cardinal = degreesToCardinal(current.wind_direction_10m)
  wind.textContent = `${current.wind_speed_10m} ${current_units.wind_speed_10m} · ${current.wind_direction_10m}${current_units.wind_direction_10m} (${cardinal})`
}

function render(data: CombinedWeatherData) {
  renderSidebar(data)
  renderMainArea(data)
}

function setState(state: State) {
  emptyState.hidden = state !== 'empty'
  loadingState.hidden = state !== 'loading'
  result.hidden = state !== 'result'

  const loading = state === 'loading'
  input.disabled = loading
  button.disabled = loading
}

async function handleSearch() {
  const cityName = input.value.trim()
  if (cityName === '') return

  setState('loading')
  const data = await searchWeather(cityName)
  if (data) render(data)
  setState(data ? 'result' : 'empty')
}

button.addEventListener('click', handleSearch)
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') handleSearch()
})

setState('empty')
