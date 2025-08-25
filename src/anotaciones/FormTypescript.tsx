import { useState, type FC, type FormEvent } from "react"

interface InitialFormState {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export const FormTypescript : FC = () => {

    const [form, setForm] = useState<InitialFormState>({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const handleSubmit = (e : FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // validaciones ...
        if (form.password !== form.confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        if (!form.email.includes("@")) {
            alert("Por favor, ingresa un correo electrónico válido");
            return;
        }

        if (form.name.trim() === "") {
            alert("Por favor, ingresa tu nombre");
            return;
        }

        // ejemplo de envio de formulario ---

        setTimeout(() => {
            console.log("Formulario enviado:", form);
        }, 2000);
    }

  return (
    <form 
        className="mt-6 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
        onSubmit={handleSubmit}
    >

        <h3 className="text-lg font-semibold mb-4">Registro</h3>

        <input
            type="text"
            placeholder="Nombre"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
        />

        <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
        />

        <input
            type="password"
            placeholder="Contraseña"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            value={form.password}
            onChange={(e) => setForm({...form, password: e.target.value})}
        />

        <input
            type="password"
            placeholder="Confirmar contraseña"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            value={form.confirmPassword}
            onChange={(e) => setForm({...form, confirmPassword: e.target.value})}
        />

        <button
            type="submit"
            className="cursor-pointer w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
        >
            Registrarse
        </button>

    </form>
  )
}
