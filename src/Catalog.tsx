import { categories, type Filter, type Poster } from './types';
import { Icon, Back } from './Ui';
import { PosterCard } from './PosterCard';

type Props = {
  posters: Poster[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  onlyFavorites: boolean;
  query: string;
  setQuery: (value: string) => void;
  category: Filter;
  setCategory: (value: Filter) => void;
};

const filters: Filter[] = ['Все', ...categories];

export function Catalog(props: Props) {
  const { posters, favorites, toggleFavorite, onlyFavorites } = props;
  const { query, setQuery, category, setCategory } = props;

  // TODO 3. Вычислите visible по поиску и категории. В шаге 4 учтите onlyFavorites.

  const clean_query = query.trim().toLowerCase();

  const visible = posters.filter((poster) => {

    const matchesFavorites = !onlyFavorites || favorites.includes(poster.id);
    
    const matchesCategory = category === 'Все' ||
    poster.category === category;

    const matchesQuery = poster.title.toLowerCase().includes(clean_query);

    return matchesFavorites && matchesCategory && matchesQuery;
  });


  function resetFilters() {
        // TODO 3. Сбросьте запрос и категорию.
        setQuery('');
        setCategory('Все');
  }

  return (
    <>
      <h1>{onlyFavorites ? 'Избранное' : 'Каталог постеров'}
        <sup aria-live="polite">{visible.length}</sup>
      </h1>
       {/* TODO 3. Подключите кнопки категорий, поле и крестик. */}
      <div className="tools">
      <div className="filters">
    {filters.map((item) => {
      return (
        <button
          key={item}
          className={category === item ? 'active' : ''}
          onClick={() => {setCategory(item);
          }}>
          {item}
        </button>
      );
    })}
  </div>

  <div className="search">
    <Icon name="search" />
    <input
      placeholder="Поиск по названию"
      aria-label="Поиск по названию"
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
      }}
    />
    {query && (
    <button
     aria-label="Очистить поиск"
     onClick={() => {setQuery('');
     }}
    >
    </button>
    )}
  </div>
</div>

{onlyFavorites && favorites.length === 0 ? (
  <section className="message">
    <p>В избранном пока пусто</p>
    <Back />
    </section>) : visible.length === 0 ? (
      <section className="message">
        <p>Ничего не найдено</p>
        <button className="button" onClick={resetFilters}>
          Сбросить фильтры
          </button>
          </section>
          ) : (
      <div className="grid">
        {visible.map((poster) => (
          <PosterCard
          key = {poster.id}
          poster = {poster}
          liked = {favorites.includes(poster.id)}
          onToggle = {toggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  );
}