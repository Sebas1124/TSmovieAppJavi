import { useCallback, useMemo, useReducer, useState } from "react";
import { UseCallbackComponentHIjo } from "./UseCallbackComponentHIjo";


interface User {
    id: number;
    name: string;
    age: string;
}

const MOCK_USERS : User[] = [
    {
        id: 1,
        name: "John Doe",
        age: "30"
    },
    {
        id: 2,
        name: "Jane Smith",
        age: "25"
    },
    {
        id: 3,
        name: "Alice Johnson",
        age: "28"
    },
    {
        id: 6,
        name: "John Doe",
        age: "30"
    },
    {
        id: 7,
        name: "Jane Smith",
        age: "25"
    },
    {
        id: 8,
        name: "Alice Johnson",
        age: "28"
    },
    {
        id: 9,
        name: "Jane Smith",
        age: "25"
    },
    {
        id: 10,
        name: "Alice Johnson",
        age: "28"
    },
]


export const UseMemoComponent = () => {

    //useMemo se utiliza para memorizar el resultado de una funcion costosa
    // evitando que se recalcule innecesariamente en cada re-render.

    const [searchTerm, setSearchTerm]   = useState<string>("");
    const [count, forceUpdate]          = useReducer(x => x + 1, 0);
    const [counter, setCounter]         = useState(0);

    const filtradoPesado = (users : User[], term: string) : User[] => {
        
        console.log("Filtrando usuarios...");

        if (!term) return users;

        return users.filter((user) => 
            user.name.toLowerCase().includes(term.toLowerCase())
        );

    }

    // sin useMemo para test
    // const filteredUsers = filtradoPesado(MOCK_USERS, searchTerm);

    const filteredUsers : User[] = useMemo(() => {

        return filtradoPesado(MOCK_USERS, searchTerm);

    }, [searchTerm])

    // explicacion useCallback. es un hook nativo de react, que se utiliza para 
    // memorizar una funcion NO un valor.

    const handleClickCounter = useCallback(
      () => {
        console.log("has hecho click!")
        setCounter(anterior => anterior + 1);
      },
      [counter],
    )
    
    console.log("Componente padre renderizado");

  return (
    <div>

        <h2 className="font-xl font-semibold">Filtrado optimizado con useMemo</h2>

        <input
            type="text"
            placeholder="Buscar usuario..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 p-2 rounded-md"
        />

        <button 
            className="bg-blue-500 text-white p-2 rounded-md" 
            onClick={forceUpdate}
        >
            Forzar re render {count}
        </button>

        <ul className="mt-4">
            {filteredUsers.map(user => (
                <li key={user.id} className="border-b border-gray-300 p-2">
                    {user.name} - {user.age} años
                </li>
            ))
            }
        </ul>

        <hr className="mt-5 mb-5"/>

        <h3>Componente Padre</h3>
        <h3>Contador: {counter}</h3>

        <UseCallbackComponentHIjo
            onButtonClick={handleClickCounter}
        />

    </div>
  )
}
