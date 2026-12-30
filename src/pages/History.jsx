import {useState} from 'react'
export default function History({rounds}) {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('new')
  const rows = rounds.map(r => ({...r, date: new Date(r.t).toLocaleDateString(), time: new Date(r.t).toLocaleTimeString(), status: r.m >= 2 ? '2x or more' : 'Below 2x'}))
    .filter(r => (filter === 'all' || r.status === filter) && `${r.id} ${r.m.toFixed(2)}x ${r.date}`.includes(q.trim()))
    .sort((a, b) => sort === 'new' ? b.id - a.id : sort === 'old' ? a.id - b.id : sort === 'high' ? b.m - a.m : a.m - b.m)
  return <>
    <h1>Round history</h1>
    <div className="tools">
      <input aria-label="Search" placeholder="Search round, multiplier, date" maxLength={20} value={q} onChange={e => setQ(e.target.value)}/>
      <select aria-label="Filter" value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="all">All rounds</option><option>Below 2x</option><option>2x or more</option></select>
      <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="new">Newest</option><option value="old">Oldest</option><option value="high">Highest</option><option value="low">Lowest</option></select>
    </div>
    <div className="scroll"><table>
      <thead><tr>{['Round', 'Demo multiplier', 'Date', 'Time', 'Status'].map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.m.toFixed(2)}x</td><td>{r.date}</td><td>{r.time}</td><td className={r.m >= 2 ? 'up' : ''}>{r.status}</td></tr>)}</tbody>
    </table></div>
    {!rows.length && <p>No matching rounds.</p>}
  </>
}
