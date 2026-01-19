import React from 'react'
import { RiStarSFill } from "react-icons/ri";

const Repocards = () => {
    return (
        <div className='card border-2 border-gray-200  rounded-2xl p-5 bg-white flex mt-6 gap-6 w-full'>
            <div className="user-img bg-gray-200 h-24 w-24 rounded-2xl ">
            </div>
            <div className="user">
                <div className="user-info flex justify-between w-full">
                    <div className="repo">
                        <h2 className='text-2xl font-bold text-black'>Repositories</h2>
                    </div>
                    <div className="label bg-gray-200 text-black rounded text-sm p-1 max-h-max">Language</div>
                </div>
                <p className='text-sm pt-3 text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae, vel.</p>
                <div className="ratings flex justify-between pt-5">
                    <div className="stars  items-center flex gap-1">
                        <RiStarSFill fill='gray' size={28} />
                        <p>Fork</p>
                    </div>
                    <div className="star2 flex items-center gap-3 ">
                        <div className="stars flex  items-center gap-1">
                            <RiStarSFill fill='yellow' size={28} />
                            <p>Fork</p>
                        </div><div className="stars  items-center flex gap-1">
                            <RiStarSFill fill='green' size={28} />
                            <p>83:85</p>
                        </div>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default Repocards