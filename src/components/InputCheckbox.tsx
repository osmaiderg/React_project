import React from 'react'
import { inputCheckboxProps } from './interface/IInput'

const InputCheckbox = ({text}: inputCheckboxProps) => {
  return (
    <input id="remember_me" name="remember_me" type="checkbox" className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"/>
  )
}

export default InputCheckbox
