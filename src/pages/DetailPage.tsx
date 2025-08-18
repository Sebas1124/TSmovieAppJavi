import { useParams } from "react-router-dom"
import { useMovies } from "../hooks/useMovies"
import { useState } from "react"


export const DetailPage = () => {

  const { id } = useParams()

  const [modal, setModal] = useState<boolean>(false);

  const { getMovieData } = useMovies({
    movieId: id,
  })

  if (getMovieData.isLoading){
    return <div>Loading...</div>
  }

  if (getMovieData.isError){
    return <div>Error: {getMovieData.error.message}</div>
  }

  return (
    <div
      className="container mx-auto p-4"
    >

      {
        true && (
          <>
            {modal && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center"
                aria-modal="true"
                role="dialog"
              >
                <div
                  className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                  onClick={() => setModal(false)}
                />
                <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-[700px] mx-4 p-6 animate-fade-in h-[500px] overflow-y-auto">
                  
                  <h2 className="text-xl font-semibold mb-2 text-white">Trailer de la pelicula {getMovieData.data?.title}</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                    {getMovieData.data?.videos.results[0].name}
                  </p>

                  <div className="flex justify-end gap-2">
                    
                    <iframe
                      className="w-full h-[400px] rounded-lg"
                      src={`https://www.youtube.com/embed/${getMovieData.data?.videos.results[0].key}`}
                      title="Trailer"
                      allowFullScreen
                    />

                  </div>

                  <button
                    onClick={() => setModal(false)}
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    aria-label="Cerrar"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}
          </>
        )
      }

      <div className="card bg-gray-200 shadow-xl mb-4 p-4 w-full h-[100vh] rounded-2xl relative">
        
        {/* background difuminado */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50">
          <img src={`https://image.tmdb.org/t/p/w500${getMovieData.data?.backdrop_path}`} alt={getMovieData.data?.title} className="w-full h-full object-cover" />
        </div> */}

        {/* imagen + titulo */}
        <div className="flex flex-row p-4">
            <div>
              <img src={`https://image.tmdb.org/t/p/w500${getMovieData.data?.poster_path}`} alt={getMovieData.data?.title} className="w-1/3" />
            </div>

            <div className="justify-start items-start">
              <h2 className="text-2xl font-bold">{getMovieData.data?.title}</h2>
              <p className="text-gray-600">{getMovieData.data?.release_date}</p>
            </div>

        </div>

        <h1>{getMovieData.data?.title}</h1>
        <p>{getMovieData.data?.overview}</p>

        <h3>Presupuesto : {getMovieData.data?.budget}</h3>

        {/* Trailer */}
        <button 
          className="bg-blue-500 cursor-pointer text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-colors duration-300"
          onClick={() => setModal(true)}
        >
          Ver Trailer
        </button>

      </div>

    </div>
  )
}
