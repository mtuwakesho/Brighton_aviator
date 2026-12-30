import {ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid} from 'recharts'
import Stats from '../components/Stats.jsx'
import {distribution} from '../utils/sim.js'

const tip = {background: '#111a33', border: '1px solid #2a3760'}
export default function Analytics({rounds}) {
  const trend = rounds.slice(-50).map((r, i, a) => {
    const w = a.slice(Math.max(0, i - 9), i + 1)
    return {id: r.id, multiplier: r.m, average: +(w.reduce((s, x) => s + x.m, 0) / w.length).toFixed(2)}
  })
  return <>
    <h1>Analytics</h1>
    <Stats rounds={rounds}/>
    {rounds.length > 0 && <>
      <p className="note">Every round is independent. Past results cannot tell you the next one.</p>
      <h2>Last 50 rounds</h2>
      <p>Red is each round. Green is the 10-round rolling average.</p>
      <ResponsiveContainer height={260}><LineChart data={trend}>
        <CartesianGrid stroke="#1c2747"/><XAxis dataKey="id"/><YAxis width={36}/><Tooltip contentStyle={tip}/>
        <Line dataKey="multiplier" stroke="#ff2d46"/><Line dataKey="average" stroke="#2ee59d" dot={false}/>
      </LineChart></ResponsiveContainer>
      <h2>Frequency distribution</h2>
      <ResponsiveContainer height={240}><BarChart data={distribution(rounds)}>
        <XAxis dataKey="band" fontSize={11}/><YAxis width={36} allowDecimals={false}/><Tooltip contentStyle={tip}/>
        <Bar dataKey="rounds" fill="#2ee59d"/>
      </BarChart></ResponsiveContainer>
      <p>A higher standard deviation (SD) means results are more spread out.</p>
    </>}
  </>
}
