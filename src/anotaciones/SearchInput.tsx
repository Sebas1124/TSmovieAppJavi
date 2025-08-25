import { useState, type ChangeEvent, type MouseEvent } from "react"

export const SearchInput = () => {

    // SyntethicEvents

    const [searchTerm, setSearchTerm] = useState("")

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value)
    }

    //tipado para un boton(click)
    const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault()
        console.log(`Buscando peliculas por ${searchTerm}`)
        setSearchTerm("")
    }

  return (
    <div>

        <input
            type="text"
            placeholder="buscar"
            value={searchTerm}
            onChange={handleInputChange}
        />

        <button
            onClick={handleButtonClick}
        >
            Buscar
        </button>

    </div>
  )
}
