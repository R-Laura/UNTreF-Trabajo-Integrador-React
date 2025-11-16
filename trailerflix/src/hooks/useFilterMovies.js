import { useState } from "react";

export default function useFilterMovies() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  function toggleGenre(genre) {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  }

  function toggleCategory(cat) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedGenres([]);
  }

  function filterMovies(movies) {
    return movies.filter((movie) => {
      // Búsqueda por término
      const matchesSearch =
        !searchTerm ||
        movie.busqueda.toLowerCase().includes(searchTerm.toLowerCase());

      // Filtro por género
      const matchesGenre =
        selectedGenres.length === 0 || selectedGenres.includes(movie.gen);

      // Filtro por categoría
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(movie.categoria);

      // Todos los filtros deben cumplirse (AND)
      return matchesSearch && matchesGenre && matchesCategory;
    });
  }

  return {
    searchTerm,
    setSearchTerm,
    selectedGenres,
    toggleGenre,
    selectedCategories,
    toggleCategory,
    filterMovies,
    clearFilters,
  };
}
