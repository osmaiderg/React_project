import { inputProps } from "./interface/IInput"



const Input = ({ text }: inputProps) => {
    return (
        <div>
            <input type="text" placeholder={text} required className="mb-6 w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
        </div>
    )
}

export default Input