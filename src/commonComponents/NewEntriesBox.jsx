import React, {useEffect} from 'react'
import SingleNewEntry from './SingleNewEntry'
import {useDispatch, useSelector} from 'react-redux'
import { fetchAllCenters } from '../features/allCentersSlice';
import centerImg from '../assets/images/illustrations/yogaImage.jpg'


const NewEntriesBox = () => {

const dispatch = useDispatch();
   const {allCenters, loading, error} = useSelector((state)=>state.allCenters);
    useEffect(()=>{
       dispatch(fetchAllCenters());
    },[dispatch]);

  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error: {error.message}</div>;

      const allCentersList = allCenters.map((e)=>{
              return(
                
                   <SingleNewEntry id={e.id} cardImage={centerImg} centerName={e.company.name} phone={e.phone} city={e.address.city}/>
                
           
                    )
      })

  return (

    <div className='w-full rounded shadow  mt-5  font-medium h-[450px]'>
        <div className='w-full flex justify-center items-center h-7 bg-[#006D95] rounded text-white'>
            <h1 className=''>Recent Entries</h1>
        </div>
        <div className='w-full h-[422px] flex flex-col items-center gap-y-1 overflow-y-scroll'>
         {allCentersList}
        </div>
        
        
      </div>
  )
}

export default NewEntriesBox
