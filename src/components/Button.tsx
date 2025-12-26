import React from 'react'
import { ButtonProps } from './interface/IButton'

const Button = ({text}: ButtonProps) => {
    return (
        <button type="submit" className="w-45 flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-lg text-base font-semibold 
            text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600
            transition duration-150 ease-in-out">
            {text}
        </button>
    )
}

export default Button
