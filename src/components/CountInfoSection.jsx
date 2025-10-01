import React from 'react'
import CountBoxCenters from '../commonComponents/CountBoxCenters'
import CountBoxAllList from '../commonComponents/CountBoxAllList'
import CountBoxProfessionals from '../commonComponents/CountBoxProfessionals'
import CountBoxBlogs from '../commonComponents/CountBoxBlogs'
import CountBoxSuccessStories from '../commonComponents/CountBoxSuccessStories'

const CountInfoSection = () => {
  return (
    <div className='w-full'>
    <div className='w-full grid grid-cols-5 px-2 pt-3'>
      <CountBoxAllList />
      <CountBoxCenters />
      <CountBoxProfessionals />
      <CountBoxBlogs />
      <CountBoxSuccessStories />
     </div>
   
     </div>
  )
}

export default CountInfoSection
