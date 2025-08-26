export default function FilterBar({ filter, setFilter, heroCount=0, bookCount=0, total=0, query, setQuery }) {
  const btn = (id, label) => (
    <button
      className={`button ghost ${filter===id ? 'filter-on':''}`}
      onClick={() => setFilter(id)}
      aria-pressed={filter===id}
    >{label}</button>
  )
  return (
    <div className="toolbar">
      <span className="badge">Усього: {total}</span>
      <span className="badge">Герої: {heroCount}</span>
      <span className="badge">Книги: {bookCount}</span>
      {btn('all','Усі')}
      {btn('hero','Лише Герої')}
      {btn('book','Лише Книги')}
      <input className="search" placeholder="Пошук в обраному..." value={query} onChange={e=>setQuery(e.target.value)} />
    </div>
  )
}
