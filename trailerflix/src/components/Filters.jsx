import useFilters from "../hooks/useFilters"

const genres = ["Acción", "Aventura", "Ciencia Ficción", "Comedia", "Drama", "Familia", "Fantasía", "Suceso Real", "Suspenso", "Terror"]

export default function Filters() {
  const {
    selectedGenres,
    toggleGenre,
    selectedCategories,
    toggleCategory,
    clearFilters
  } = useFilters()

  return (
    <div className="filters-container">
      
      <div className="filter-group">
        <label className="filter-label">Género:</label>
        <div id="genreFilters" className="filter-buttons">
          {genres.sort().map((gen) =>
            <button
              key={gen}
              className={`filter-btn ${selectedGenres.includes(gen) ? "active" : ""}`}
              onClick={() => toggleGenre(gen)}>
              {gen}
            </button>
          )}
        </div>
      </div>
      
      <div className="filter-group">
        <label className="filter-label">Categoría:</label>
        <div id="categoryFilters" className="filter-buttons">
          {["Película", "Serie"].map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategories.includes(cat) ? "active" : ""}`}
              onClick={() => toggleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      <button id="clearFilters" className="clear-btn" onClick={clearFilters}>Limpiar Filtros</button>
    </div>
  )
}
