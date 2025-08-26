export default function FavoritesList({ items, onRemove }) {
  if (!items?.length) {
    return <p className="muted">Поки що порожньо. Додай героя чи книжку 👇</p>
  }
  return (
    <ul className="list">
      {items.map((it, idx) => (
        <li key={idx} className="row" style={{justifyContent:'space-between'}}>
          <div>
            <span className="tag" style={{marginRight:8}}>{it.type}</span>
            {it.label}
          </div>
          <button className="button remove" onClick={() => onRemove(it)} title="Видалити">✖</button>
        </li>
      ))}
    </ul>
  )
}
