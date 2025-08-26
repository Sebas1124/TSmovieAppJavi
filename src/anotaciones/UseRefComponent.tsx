import { useRef } from "react"

export const UseRefComponent = () => {

    // useRef es un hook que se utiliza para obterner la referencia directa del DOM
    //1. Tipado del useRef
    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleClick = () => {

        if (!inputRef.current) return;

        inputRef.current.focus();

        inputRef.current.style.border = "2px solid blue";

    }

  return (
    <div>

        <input
            type="text"
            className="border border-gray-300 rounded-lg p-2 mb-4 w-full"
            placeholder="Haz click en el boton para enfocarme"
            ref={inputRef}
        />


        <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer"
            onClick={handleClick}
        >
            Enfocar Input
        </button>

    </div>
  )
}
