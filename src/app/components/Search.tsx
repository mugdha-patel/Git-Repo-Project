import React from 'react'
import Searchbar from './Searchbar'
import Usercard from './Usercard'
import Searchresults from './Searchresults'

const Search = () => {
  return (
    <div className="flex items-center justify-center w-full">
      <div className='flex flex-col gap-5 w-max bg-white rounded-3xl p-8'>
      <Searchbar/>
      <Usercard/>
      <Searchresults/>
    </div>
    </div>
  )
}

export default Search