import type { CSSProperties, DragEvent } from "react"

interface Props {
    customStyles? : CSSProperties;
}

export const DragAndDrop = ({ customStyles }: Props) => {

    //1. Tipado de inicio de arrastre
    const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData("text/plain", "Elemento arrastrado")
        console.log("Inicio de arrastre")
    }

    // 2. Tipado para recibir el elemento
    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        const data = e.dataTransfer.getData("text/plain")
        console.log("Elemento soltado:", data)
    }

    // 3. necesario para que el evento onDrop funcione
    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault()
    }

  return (
    <div style={{ ...customStyles }}>
      <div 
        draggable
        onDragStart={handleDragStart}
        style={{
            padding: "10px",
            border: "1px dashed gray",
            borderRadius: "5px",
            cursor: "grab",
            marginBottom: 10
        }}
      >
        Arrastrame
       </div>

        <hr />

      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        style={{
            padding: "10px",
            border: "1px dashed gray",
            borderRadius: "5px",
            cursor: "grab",
            marginTop: 10
        }}
      >
        Soltar aqui
       </div>
    </div>
  )
}
