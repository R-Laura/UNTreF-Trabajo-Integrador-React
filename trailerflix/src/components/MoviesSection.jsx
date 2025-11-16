import { useEffect, useState, Fragment } from "react";
import useFilters from "../hooks/useFilters";
import Loading from "./Loading";
import Error from "./Error";
import MovieCard from "./MovieCard";
import NoTermFound from "./NoTermFound";
import MoviesCount from "./MoviesCount";

const URL = "data/trailerflix.json"
const genres = ["Acción", "Aventura", "Ciencia Ficción", "Comedia", "Drama", "Familia", "Fantasía", "Suceso Real", "Suspenso", "Terror"]

export default function MoviesSection() {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  const { filterMovies, searchTerm, selectedGenres, selectedCategories } = useFilters()

  useEffect(() => {
    fetch(URL)
      .then(response => response.json())
      .then(data => setMovies(data))
      .catch(error => {
        setError(true)
        console.error("Error al cargar películas", error)
      })
      .finally(() => setIsLoading(false))
  }, []);

  if (isLoading) return <Loading />
  if (error) return <Error />

  const moviesFiltered = filterMovies(movies)
  const resultsCount = moviesFiltered.length
  const filterApplied = searchTerm !== "" || selectedCategories.length > 0 || selectedGenres.length > 0

  return (
    <article className="container loading">
      {filterApplied && resultsCount > 0 && (
        <MoviesCount count={resultsCount} />
      )}
      {resultsCount === 0 ? (
        <NoTermFound />
      ) : (
        genres.map(gen => {
          const resultado = moviesFiltered.filter(movie => movie.gen === gen);

          if (resultado.length > 0) {
            return (
              <Fragment key={gen}>
                <article className="genero">
                  <h2>{gen}</h2>
                </article>
                {resultado.map(movie => (
                  <MovieCard key={movie.id} {...movie} />
                ))}
              </Fragment>
            );
          }
        })
      )}
    </article>
  )
}
