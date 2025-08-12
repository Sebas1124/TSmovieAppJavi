import { useQuery } from "@tanstack/react-query"
import { nowPLaying } from "../core/actions/getNowPlaying"


export const useMovies = () => {


    const getNowPlayingMovies = useQuery({
        queryKey: ['nowPlayingMovies'],
        queryFn: nowPLaying,
        staleTime: 1000 * 60 * 24, // 24 minutes
    })


    return {
        getNowPlayingMovies
    }
}