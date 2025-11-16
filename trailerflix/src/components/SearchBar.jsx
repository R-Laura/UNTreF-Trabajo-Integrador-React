import useFilters from "../hooks/useFilters"

export default function SearchBar() {
  const { searchTerm, setSearchTerm } = useFilters()

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div className="search-container">
      <input
        type="text"
        id="searchInput"
        className="search-input"
        placeholder="Buscar películas y series..."
        autoComplete="off"
        onChange={handleSearch}
        value={searchTerm}
      />
      <span className="search-icon">🔍</span>
    </div>
  )
}
