import React from 'react'
import Repocards from './Repocards'

const Searchresults = () => {
  return (
    <div className='search-results'>
        <h4 className='text-2xl font-bold  text-black'>Results</h4>
        <Repocards/>
        <Repocards/>
    </div>
  )
}

export default Searchresults