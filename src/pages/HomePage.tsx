
import { useMovies } from "../hooks/useMovies"
import { CardMovieComponent } from "../components/features/movie/CardMovieComponent";
import { UserProfile } from "../anotaciones/UserProfile";
import { SearchInput } from "../anotaciones/SearchInput";
import { FetchApi } from "../anotaciones/FetchApi";
import { FormTypescript } from "../anotaciones/FormTypescript";
import { KeyEvents } from "../anotaciones/KeyEvents";
import { DragAndDrop } from "../anotaciones/DragAndDrop";
import { UseRefComponent } from "../anotaciones/UseRefComponent";
import { UseMemoComponent } from "../anotaciones/useMemoComponent";


export const HomePage = () => {

  const { getNowPlayingMovies } = useMovies({
    tipo: 'now_playing'
  });

  if (getNowPlayingMovies.isLoading){
    return <div>Cargando...</div>
  }

  if (getNowPlayingMovies.isError) {
    return <div>Error: {getNowPlayingMovies.error.message}</div>
  }

  return (
    <div
      className="container mx-auto p-4"
    >

      {/* Hero

      <section className="w-full h-[400px] bg-gray-600 rounded-lg mb-4 flex justify-between items-center p-4 flex-wrap
      ">

        <div className="">
          <h2 className="text-xl font-bold text-white">Bienvenido a la app de pelis</h2>
          <p className="text-gray-300">No te pierdas las últimas películas en cartelera.</p>
        </div>

        <div className="">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">Ver más</button>
        </div>

      </section>

      <h1
        className="text-2xl font-semibold mb-4"
      >
        Peliculas en cartelera
      </h1>

      <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {
          getNowPlayingMovies.data!.results.map((movie) => (
            <CardMovieComponent key={movie.id} movie={movie}/>
          ))
        }
      </div> */}

      {/* <UserProfile/> */}
      {/* <SearchInput/> */}
      {/* <FetchApi/> */}
      {/* <FormTypescript/> */}
      {/* <KeyEvents/> */}
      {/* <DragAndDrop
        customStyles={{
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          border: "1px solid #eee",
          borderRadius: "8px",
          padding: "20px",
          marginTop: "20px",
        }}
      /> */}
      {/* <UseRefComponent/> */}
      {/* <UseMemoComponent/> */}
      
    </div>
  )
}
