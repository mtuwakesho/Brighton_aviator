import {useEffect, useState} from 'react'
import {NAV} from './data/nav.js'
import {loadRounds, saveRounds, loadSettings, saveSettings} from './utils/store.js'
import Home from './pages/Home.jsx'
import Simulator from './pages/Simulator.jsx'
import Analytics from './pages/Analytics.jsx'
import History from './pages/History.jsx'
import Settings from './pages/Settings.jsx'

const PAGES = {home: Home, simulator: Simulator, analytics: Analytics, history: History, settings: Settings}
const current = () => { const h = location.hash.slice(1); return Object.hasOwn(PAGES, h) ? h : 'home' }

export default function App() {
  const [page, setPage] = useState(current)
  const [rounds, setRounds] = useState(loadRounds)
  const [settings, setSettings] = useState(loadSettings)
  useEffect(() => {
    const f = () => setPage(current())
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => saveRounds(rounds), [rounds])
  useEffect(() => saveSettings(settings), [settings])
  const addRound = m => setRounds(r => [...r, {id: (r.at(-1)?.id ?? 0) + 1, m, t: Date.now()}])
  const Page = PAGES[page]
  return <div className={settings.animation ? '' : 'still'}>
    <header>
      <a className="logo" href="#home"><img src="/assets/logo.svg" alt="" width="30"/> Brighton Aviator Predictor</a>
      <nav>{NAV.map(([id, label]) => <a key={id} href={'#' + id} className={page === id ? 'on' : ''}>{label}</a>)}</nav>
    </header>
    <main><Page {...{rounds, addRound, setRounds, settings, setSettings}}/></main>
    <footer>Educational simulation. It cannot predict any real game. No real money.</footer>
  </div>
}
