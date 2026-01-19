import React from 'react'
import { FaSearch } from "react-icons/fa";

const Searchbar = () => {
    return (
        <div className=' w-full relative ' >
            <FaSearch className='absolute h-full w-6 left-3'/>
            <input  className='w-full bg-gray-50 rounded h-10 text-[18px] text-black placeholder-black  px-10 p-5 border-gray-300 border-2' type-text placeholder='Enter Github Username'/>
        </div>
    )
}

export default Searchbar