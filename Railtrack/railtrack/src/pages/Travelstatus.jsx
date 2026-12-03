import React from 'react'
import Banner from '../components/travelstatus/Banner'
import Travelcards from '../components/dashboard/Travelcards'
import FavstationHub from '../components/travelstatus/Favstationhub'
import Connectiontypes from '../components/travelstatus/Connectiontypes'

const Travelstatus = () => {
  return (
    <div className='px-8 py-5'>
      <Banner/>
      <Travelcards/>
      <div className='flex gap-5 '>
        <div className='flex-1'>
           <FavstationHub/>
        </div>
        <div className='flex-1'>
        <Connectiontypes/>
        </div>
      </div>
     
     
    </div>
  )
}

export default Travelstatus