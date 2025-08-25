import type { KeyboardEvent } from "react"

export const KeyEvents = () => {

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {

        if(e.ctrlKey && e.key === 'z'){
            console.log("Has presionado la tecla Control + Z");
        }

    }

  return (
    <input
        type="text"
        placeholder="Presiona una tecla"
        onKeyDown={handleKeyDown}
    />
  )
}
