import { useMemo, useState } from 'react'
import HeroCard from './components/HeroCard.jsx'
import BookCard from './components/BookCard.jsx'
import FavoritesList from './components/FavoritesList.jsx'
import FilterBar from './components/FilterBar.jsx'

export default function App() {
  // Дані (можна замінити своїми зображеннями)
  const [heroes] = useState([
    { id: 1, name: 'Batman', power: 'Detective', image: 'https://picsum.photos/seed/bat/600/400', level: 90, skills:['detective','martial arts'], info:{city:'Gotham'} },
    { id: 2, name: 'Superman', power: 'Strength',  image: 'https://picsum.photos/seed/sup/600/400', level: 98, skills:['flying','laser eyes'], info:{city:'Metropolis'} },
    { id: 3, name: 'Wonder Woman', power: 'Agility', image: 'https://picsum.photos/seed/ww/600/400', level: 92, skills:['agility','lasso'], info:{city:'Themyscira'} }
  ])

  const [books] = useState([
    { id: 101, title: 'The Long Halloween', author: 'Jeph Loeb', image: 'https://picsum.photos/seed/b1/600/400' },
    { id: 102, title: 'All-Star Superman', author: 'Grant Morrison', image: 'https://picsum.photos/seed/b2/600/400' },
    { id: 103, title: 'Wonder Woman: Year One', author: 'G. Rucka', image: 'https://picsum.photos/seed/b3/600/400' }
  ])

  const [favorites, setFavorites] = useState([]) // { type: 'Hero'|'Book', id, label }
  const [filter, setFilter] = useState('all')     // 'all' | 'hero' | 'book'
  const [query, setQuery] = useState('')

  // Колбеки
  function sayHello(name) {
    alert(`Привіт, я ${name}!`)
  }

  function addHeroToFavorites(hero) {
    setFavorites(prev => {
      const exists = prev.some(it => it.type==='Hero' && it.id===hero.id)
      return exists ? prev : [...prev, { type:'Hero', id:hero.id, label: hero.name }]
    })
  }

  function addBookToFavorites(book) {
    setFavorites(prev => {
      const exists = prev.some(it => it.type==='Book' && it.id===book.id)
      return exists ? prev : [...prev, { type:'Book', id:book.id, label: `${book.title} — ${book.author}` }]
    })
  }

  function removeFromFavorites(item) {
    setFavorites(prev => prev.filter(it => !(it.type===item.type && it.id===item.id)))
  }

  // Лічильники
  const heroCount = favorites.filter(f=>f.type==='Hero').length
  const bookCount = favorites.filter(f=>f.type==='Book').length
  const total = favorites.length

  // Фільтрація + пошук у «Обраному»
  const filteredFavorites = useMemo(() => {
    let items = favorites
    if (filter === 'hero') items = items.filter(it=>it.type==='Hero')
    if (filter === 'book') items = items.filter(it=>it.type==='Book')
    if (query.trim()) {
      const q = query.toLowerCase()
      items = items.filter(it => it.label.toLowerCase().includes(q))
    }
    return items
  }, [favorites, filter, query])

  const isHeroAdded = (id) => favorites.some(it => it.type==='Hero' && it.id===id)
  const isBookAdded = (id) => favorites.some(it => it.type==='Book' && it.id===id)

  return (
    <div className="container">
      <h1>Бібліотека героїв і книг</h1>

      <section>
        <h2>Герої</h2>
        <div className="grid">
          {heroes.map(h => (
            <HeroCard
              key={h.id}
              name={h.name}
              power={h.power}
              level={h.level}
              image={h.image}
              skills={h.skills}
              info={h.info}
              onHello={() => sayHello(h.name)}
              onAdd={() => addHeroToFavorites(h)}
              isAdded={isHeroAdded(h.id)}
            >
              {/* children-приклад: бейдж */}
              <span className="tag">Комікс</span>
            </HeroCard>
          ))}
        </div>
      </section>

      <section>
        <h2>Книги</h2>
        <div className="grid">
          {books.map(b => (
            <BookCard
              key={b.id}
              title={b.title}
              author={b.author}
              image={b.image}
              onAdd={() => addBookToFavorites(b)}
              isAdded={isBookAdded(b.id)}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Обране</h2>
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          heroCount={heroCount}
          bookCount={bookCount}
          total={total}
          query={query}
          setQuery={setQuery}
        />
        <FavoritesList items={filteredFavorites} onRemove={removeFromFavorites} />
      </section>
    </div>
  )
}
