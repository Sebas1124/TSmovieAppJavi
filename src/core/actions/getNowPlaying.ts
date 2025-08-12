import type { NowPlaying } from "../../infrastructure/NowPlaying.interface";


const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACESS_TOKEN

export const nowPLaying = async() => {

    const options = {
        headers: {
            'Authorization' : `Bearer ${ACCESS_TOKEN}`
        }
    }

    try {

        const res = await fetch('https://api.themoviedb.org/3/movie/now_playing', options)

        const data : NowPlaying = await res.json();

        return data;
        
    } catch (error) {
        console.error(error);
    }

} 