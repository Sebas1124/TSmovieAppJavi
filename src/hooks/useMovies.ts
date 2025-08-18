import { useQuery } from "@tanstack/react-query"
import { nowPLaying } from "../core/actions/getNowPlaying"
import { getMovieDetails } from "../core/actions/getMovieDetails";


interface Props {
    movieId?: string;
    tipo?: 'now_playing' | 'popular' | 'top_rated';
}


export const useMovies = ({ movieId, tipo } : Props) => {


    const getNowPlayingMovies = useQuery({
        queryKey: ['nowPlayingMovies'],
        queryFn: nowPLaying,
        staleTime: 1000 * 60 * 24, // 24 minutes
        enabled: tipo === 'now_playing' && !movieId
    })

    const getMovieData = useQuery({
        queryKey: ['movieData', movieId],
        queryFn: () => getMovieDetails(movieId!),
        enabled: !!movieId
    })


    return {
        getNowPlayingMovies,
        getMovieData
    }
}