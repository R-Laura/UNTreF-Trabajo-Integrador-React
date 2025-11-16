import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import ErrorMovie from "../components/ErrorMovie"
import Loading from "../components/Loading"
import MovieNotFound from "../components/MovieNotFound"
import Header from "../components/Header"

const URL = '/data/trailerflix.json'

export default function MovieDetail() {
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)
  const id = +useParams().id

  useEffect(() => {
    fetch(URL)
      .then(response => response.json())
      .then(data => setMovie(data.find(item => item.id === id)))
      .catch(() => setError(true))
      .finally(() => setIsLoading(false))
  }, [id])

  if (isLoading) return <Loading />
  if (error) return <ErrorMovie />
  if (!movie) return <MovieNotFound />
  return (
    <>
      <Header />
      <main className="movie-page-container">
        <Link to="/" className="back-btn">← Volver al catálogo</Link>
        <div className="movie-details">
          <div className="movie-poster">
            <img src={movie.poster.replace(/^\.\//, '/')} alt={movie.titulo} />
          </div>
          <div className="movie-info">
            <h2>{movie.titulo}</h2>
            <p><strong>Resumen: </strong>{movie.resumen}</p>
            <iframe width="560" height="315" src={movie.trailer} frameBorder="0" allowFullScreen></iframe>
            <p><strong>Reparto: </strong>{movie.reparto}</p>
          </div>
        </div>
      </main>
    </>
  )
}
