import { useEffect, useState } from "react";


interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'guest' // Union por type
}

export const UserProfile = () => {

    //1. Tipado por referencia
    const [statusMessage, setstatusMessage] = useState("Perfil cargado")

    //2. Tipado por inferencia
    const [users, setUsers] = useState<User[]>([])

    //3. Tipado explicito para valores que pueden ser null
    const [currentUser, setCurrentUser] = useState<User | null>(null)


    const fetchUsers = () => {

        return new Promise<User[] | null>((resolve, reject) => {

            const mockUsers : User[] = [
                {
                   id: 293,
                   email: "javi@gmail.com",
                   name: "javi",
                   role: "admin"
                },
                {
                    id: 142,
                    name: "sebas",
                    email: "sebas@gmail.com",
                    role: "guest"
                }
            ]

            setTimeout(() => {
                resolve(mockUsers)
            }, 3000);

        })

    }

    useEffect(() => {
      
        fetchUsers()
        .then((data) => {
            if (data) {
                setUsers(data)
                setCurrentUser(data[0])
                setstatusMessage("Perfil cargado con exito")
            } else {
                setstatusMessage("No se han encontrado usuarios")
            }
        })
        .catch((error) => {
            setstatusMessage(`Error al cargar el perfil ${error}`)
        })

    }, [])
    

  return (
    <div>

        {/* Lista ed usuarios */}
        <ul>
            {
                users.map((user) => (
                    <li key={user.id}>
                        {user.name} - {user.email} - {user.role}
                    </li>
                ))
            }
        </ul>

        <hr/>

        {
            currentUser ? (
                <div>
                    <h2>Perfil de Usuario</h2>
                    <p>ID: {currentUser.id}</p>
                    <p>Nombre: {currentUser.name}</p>
                    <p>Email: {currentUser.email}</p>
                    <p>Rol: {currentUser.role}</p>
                </div>
            ) : (
                <p>No hay usuario seleccionado</p>
            )
        }

        <hr/>

        <div>
            {statusMessage}
        </div>

    </div>
  )
}
