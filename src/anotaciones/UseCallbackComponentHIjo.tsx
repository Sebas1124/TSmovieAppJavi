import React, { type FC } from "react";


interface Props {
    onButtonClick: () => void;
}

// React.FC o FC -> Functional Component -> devuelve jsx (HTML)
// React.Algo... esta importando desde React.

export const UseCallbackComponentHIjo : FC<Props> = React.memo(({ onButtonClick }) => {
    console.log("Componente hijo renderizado");
    return (
        <div>

            <button onClick={onButtonClick}>Forzar renderizado</button>

        </div>
    )
})
