import React, { ReactElement, Dispatch, SetStateAction } from 'react'

interface NavItemsProps {
  icon: ReactElement
  text: string
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
}

const NavItems: React.FC<NavItemsProps> = ({icon, text, isOpen, setIsOpen}) => {
  return (
    <div className={`group relative flex items-center gap-4 cursor-pointer w-full hover:text-blue-400 ${isOpen ? 'justify-start' : 'justify-center'}`}>
      <span onClick={()=> setIsOpen((prev)=>!prev)} className='text-xl'>{icon}</span>

      {!isOpen && (
        <div className='absolute left-full top-1/2 ml-6 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none'>
          <div className='relative flex items-center'>
            <div className='absolute -left-1.5 w-2 h-2 bg-gray-800 rotate-45'></div>
            <div className='whitespace-nowrap bg-gray-800 text-white text-sm px-3 py-2 rounded-md shadow-lg'>
              {text}
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <div>{text}</div>
      )}
    </div>
  )
}

export default NavItems
