import React from 'react'

const Usercard = () => {
    return (
        <div className='card border-2 border-gray-200  rounded-2xl p-5 bg-white flex gap-6'>
            <div>
                <div className="user-img bg-gray-200 h-24 w-24 rounded-2xl ">
                </div>
                <div className="repos">
                    <p className='text-center pt-3 font-bold text-2xl'>8</p>
                    <p className='text-xs'>Public Repositories</p>
                </div>
            </div>
            <div className="user-name">
                <h2 className='text-black font-bold pb-2'>Octocat</h2>
                <h3 className='text-black font-bold'>The Octocat</h3>
                <p className='text-black text-sm'> Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
            </div>
        </div>
    )
}

export default Usercard