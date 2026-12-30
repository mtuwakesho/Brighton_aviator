import {useState} from 'react'
export default function Settings({rounds, setRounds, settings, setSettings}) {
  const [ask, setAsk] = useState(false)
  const toggle = (key, label) => <label className="card"><input type="checkbox" checked={settings[key]} onChange={e => setSettings({...settings, [key]: e.target.checked})}/> {label}</label>
  return <>
    <h1>Settings</h1>
    {toggle('sound', 'Sound when a round ends')}
    {toggle('animation', 'Animations')}
    <p>Statistics come from your saved history, so clearing it also resets them.</p>
    {ask
      ? <p>Delete {rounds.length} rounds? <button className="btn" onClick={() => { setRounds([]); setAsk(false) }}>Delete</button> <button className="btn alt" onClick={() => setAsk(false)}>Keep</button></p>
      : <button className="btn" onClick={() => setAsk(true)}>Clear history and statistics</button>}
  </>
}
