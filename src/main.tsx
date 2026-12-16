import React from 'react'
import ReactDOM from 'react-dom/client'
import CreativePortfolio from './CreativePortfolio'
import './styles/creative.scss'

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
const isReload = navigation?.type === 'reload'
const initialHash = window.location.hash.slice(1)

if (isReload) {
  if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${window.location.search}`,
    )
  }
  window.scrollTo({ left: 0, top: 0, behavior: 'instant' })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><CreativePortfolio /></React.StrictMode>,
)

if (!isReload && initialHash) {
  let attempts = 0
  const scrollToInitialHash = () => {
    const target = document.getElementById(initialHash)
    if (target) {
      target.scrollIntoView({ behavior: 'instant' })
    } else if (attempts++ < 60) {
      requestAnimationFrame(scrollToInitialHash)
    }
  }
  requestAnimationFrame(scrollToInitialHash)
}
