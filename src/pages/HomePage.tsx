import { Link } from "react-router-dom";
import { useMovies } from "../hooks/useMovies"


export const HomePage = () => {

  const { getNowPlayingMovies } = useMovies();

  if (getNowPlayingMovies.isLoading){
    return <div>Cargando...</div>
  }

  if (getNowPlayingMovies.isError) {
    return <div>Error: {getNowPlayingMovies.error.message}</div>
  }

  return (
    <div>

      <h1>Peliculas en cartelera</h1>

      <ul>
        {
          getNowPlayingMovies.data!.results.map((movie) => (
            <li key={movie.id}>
              {movie.title} - {movie.popularity}
              <Link to={`/detail/${movie.id}`}>
                Ver detalles
              </Link>
            </li>
          ))
        }
      </ul>

    </div>
  )
}
