import {useEffect, useRef, useState} from 'react'
import Flight from '../components/Flight.jsx'
import {crashPoint} from '../utils/sim.js'
import {beep} from '../utils/store.js'

export default function Simulator({addRound, settings}) {
  const [state, setState] = useState('idle')
  const [count, setCount] = useState(3)
  const [m, setM] = useState(1)
  const timer = useRef()
  useEffect(() => () => clearInterval(timer.current), [])

  function fly() {
    const end = crashPoint(), start = Date.now()
    setState('flying')
    timer.current = setInterval(() => {
      const now = Math.exp((Date.now() - start) / 7000)
      if (now < end) return setM(now)
      clearInterval(timer.current)
      setM(end); setState('crashed'); addRound(end)
      if (settings.sound) beep()
    }, 50)
  }
  function begin() {
    clearInterval(timer.current)
    let n = 3
    setCount(n); setM(1); setState('countdown')
    timer.current = setInterval(() => {
      setCount(--n)
      if (n === 0) { clearInterval(timer.current); fly() }
    }, 1000)
  }
  const busy = state === 'countdown' || state === 'flying'
  return <>
    <h1>Demo simulator</h1>
    <Flight m={m} state={state}/>
    <p className="status" aria-live="polite">{state === 'countdown' ? `Starting in ${count}` : state === 'flying' ? 'Flying (simulated)' : state === 'crashed' ? `Final demo multiplier: ${m.toFixed(2)}x` : 'Ready'}</p>
    <button className="btn" onClick={begin} disabled={busy}>{state === 'crashed' ? 'Restart' : 'Start round'}</button>
  </>
}
