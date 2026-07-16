import './style.css'
import { searchWeather } from './services/openMeteo'

type State = 'empty' | 'loading' | 'result'

const input = document.querySelector<HTMLInputElement>('#city-input')!
const button = document.querySelector<HTMLButtonElement>('#search-button')!
const emptyState = document.querySelector<HTMLElement>('#empty-state')!
const loadingState = document.querySelector<HTMLElement>('#loading-state')!
const result = document.querySelector<HTMLElement>('#result')!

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
  setState(data ? 'result' : 'empty')
}

button.addEventListener('click', handleSearch)
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') handleSearch()
})

setState('empty')
