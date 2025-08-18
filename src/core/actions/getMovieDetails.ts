import type { MovieDetail } from "../../infrastructure/MovieDetails.interface";

const API_TOKEN = import.meta.env.VITE_TMDB_ACESS_TOKEN;

export const getMovieDetails = async (id: string) => {

    if (!id) throw new Error("No se recibe un id valido");

    if (!API_TOKEN) throw new Error("No se encuentra el token de API");

    const options = {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        },
    }

    try {

        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=es-ES&append_to_response=videos`, options);

        const data : MovieDetail = await res.json();

        return data;

    } catch (error) {
        throw new Error("Error al obtener los detalles de la película");
    }

}