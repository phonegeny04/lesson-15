export default function HeroCard({
  name, power, level, image,
  skills = [], info = {},
  onHello, onAdd, isAdded = false,
  children
}) {
  return (
    <article className={`card ${level >= 95 ? 'high' : 'normal'}`}>
      <img className="cover" src={image} alt={name} />
      <h3>{name}</h3>
      <p>Сила: {power}</p>
      <p>Рівень: {level}</p>

      {skills?.length ? <div className="row">{skills.map((s, i) => <span key={i} className="tag">{s}</span>)}</div> : null}
      {info?.city ? <p className="muted">Місто: {info.city}</p> : null}
      {children}

      <div className="row" style={{marginTop:8}}>
        {onHello && <button className="button" onClick={onHello}>Say Hello</button>}
        {onAdd && <button className="button" onClick={onAdd} disabled={isAdded}>{isAdded ? 'В обраному' : 'Додати в обране'}</button>}
      </div>
    </article>
  )
}
