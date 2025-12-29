import Input from "./Input";
import InputCheckbox from "./InputCheckbox";


const LoginPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-sm">
        
        {/* Tarjeta de Login */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-300">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
            Login
          </h2>
          <p className="text-gray-500 mb-8 text-center">
            Ingresa tus credenciales para continuar.
          </p>

          {/* Opción de Login Social */}
          <div className="flex flex-col space-y-3 mb-6">
            <button
              className="
                w-full flex items-center justify-center py-2.5 px-4 
                border border-gray-300 rounded-lg text-sm font-semibold 
                text-gray-700 bg-white hover:bg-gray-50 
                transition duration-150 shadow-sm
              "
            >
             
              Continuar con Google
            </button>
            <button
              className="
                w-full flex items-center justify-center py-2.5 px-4 
                border border-blue-700 rounded-lg text-sm font-semibold 
                text-white bg-blue-600 hover:bg-blue-700 
                transition duration-150 shadow-md
              "
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-3 7h-2c-1.032 0-2 1.054-2 2v2h4l-1 4h-3v8h-4v-8h-3v-4h3v-2c0-2.868 1.843-4.5 4.5-4.5s4.5 1.632 4.5 4.5v1h-3v-1h3v-1z"/></svg>
              Continuar con Facebook
            </button>
          </div>

          {/* Separador "o" */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">o usa tu correo</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <form action="#" method="POST">
            {/* Campo de Correo Electrónico */}
            <div className="mb-4">
              <label htmlFor="email" className="sr-only">Correo Electrónico</label>
              <Input text="Email Address"/>
            </div>


            {/* Campo de Contraseña */}
            <div className="mb-4">
              <label htmlFor="password" className="sr-only">Contraseña</label>
              <Input text="Password"/>
            </div>

            {/* Opciones y Enlace de Contraseña */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <InputCheckbox text=""
                />
                <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-900">
                  Recuérdame
                </label>
              </div>
              <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {/* Botón de Enviar */}
            <div>
              <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-lg text-base font-semibold 
                  text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600
                  transition duration-150 ease-in-out
                ">
                Acceder a tu cuenta
              </button>
            </div>
          </form>
          
          <p className="mt-6 text-center text-sm text-gray-600">
            ¿No tienes cuenta?
            <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500 ml-1">
              Crear una cuenta
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
  


export default LoginPage
