import { FaUser } from "react-icons/fa"
import Button from "./Button"
import Input from "./Input"
import InputCheckbox from "./InputCheckbox"
import Label from "./Label"

const Login = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="w-full max-w-sm">
                {/* Tarjeta de Login */}
                <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-300">
                    <h2 className="text-5xl flex justify-center"><FaUser/></h2>
                    <p className="p-5 text-gray-500 mb-8 text-center text-sm">Enter your credentials to continue.</p>
                    {/* Form */}
                    <form action="#">
                        <Input text="Email Address" />
                        <Input text="Password" />

                        {/* Opciones y Enlace de Contraseña*/}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center">
                                <InputCheckbox text="inputCheckboxProps" />
                                <Label text="Recuérdame" />
                            </div>
                            <a href="##" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                                ¿Olvidaste tu contraseña?
                            </a>
                        </div>
                        <div className="flex justify-center">
                            <Button text="Login"/>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Login




