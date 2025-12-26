import React from 'react'
import { LabelProps } from './interface/ILabel'

const Label = ({text}: LabelProps) => {
    return (
        <label className="ml-2 block text-sm text-gray-900">
            {text}
        </label>
    )
}

export default Label
