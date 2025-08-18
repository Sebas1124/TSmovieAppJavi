import { useNavigate } from 'react-router-dom'
import type { Result } from '../../../infrastructure/NowPlaying.interface';

interface Props {
    movie: Result
}

export const CardMovieComponent = ({ movie }: Props) => {

    const navigate = useNavigate();

  return (
    <div key={movie.id} onClick={() => navigate(`/detail/${movie.id}`)} className="card bg-gray-200 shadow-xl mb-4 p-4 w-[300px] rounded-2xl cursor-pointer">

        <div
            className="mb-2"
        >
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
        </div>

        {/* info pelic */}
        <div
        className="mt-2"
        >
        <h2 className="text-lg font-bold mb-2">{movie.title}</h2>
        <p className="text-gray-600">{movie.overview}</p>

        </div>

    </div>
  )
}
