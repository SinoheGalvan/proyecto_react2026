'use client'

import { XIcon } from "lucide-react"
import { useState } from "react"

const LoginModal = ({ setShowLoginModal }) => {
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!credentials.email.includes('@')) {
            console.error('Correo inválido. Debe contener un @')
            return
        }

        console.log('Enhorabuena, se ha registrado correctamente: ', credentials.email)
        console.info('A las:', new Date().toLocaleString())
        setShowLoginModal(false)
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowLoginModal(false)}>
            <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
                <button type="button" onClick={() => setShowLoginModal(false)} className="absolute right-4 top-4 text-slate-500 hover:text-slate-800">
                    <XIcon size={22} />
                </button>

                <h2 className="text-3xl font-semibold text-slate-700">Login</h2>
                <p className="mt-2 text-sm text-slate-500">Ingresa tu correo y contraseña.</p>

                <div className="mt-6 flex flex-col gap-4">
                    <input
                        name="email"
                        type="text"
                        value={credentials.email}
                        onChange={handleChange}
                        placeholder="Correo electrónico"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
                    />
                    <input
                        name="password"
                        type="password"
                        value={credentials.password}
                        onChange={handleChange}
                        placeholder="Contraseña"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
                    />
                </div>

                <button className="mt-6 w-full rounded-2xl bg-indigo-500 px-4 py-3 text-white transition hover:bg-indigo-600">
                    Entrar
                </button>
            </form>
        </div>
    )
}

export default LoginModal
