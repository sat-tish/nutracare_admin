
import Header from '../commonComponents/Header'
import Sidebar from './Sidebar'
import React, {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { fetchAllBlogs } from '../features/allBlogsSlice';
import centerImg from '../assets/images/illustrations/yogaImage.jpg'
import SearchInput from '../commonComponents/SearchInput'
import SingleBlogListBox from '../commonComponents/SingleBlogListBox'

const AllBlogs = () => {
const dispatch = useDispatch();
  const {allBlogs, loading, error} = useSelector((state)=>state.allBlogs);
   useEffect(()=>{
      dispatch(fetchAllBlogs());
   },[dispatch]);
   
  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error: {error.message}</div>;

      const allBlogsList = allBlogs.map((e)=>{
             return(
                   <SingleBlogListBox key={e.id} cardImage={centerImg} blogName={e.company.name} phone={e.phone} city={e.address.city}/>
                )
      })

  return (
    <section className="w-full bg-gray-50 h-[100vh]">
        <Header />
      <div className="w-[94%] m-auto">
        <div className="grid grid-cols-5 gap-2">
             <div className="col-1 ">
               <Sidebar />
             </div>
             <div className="col-span-4 pt-[30px] ps-5">
                
                <div className='grid grid-cols-3 gap-5 pb-5'>
                  <div className='col-span-2'><SearchInput /></div>
                  
                  <button type='button' className='font-medium w-full px-5 py-2.5 rounded bg-[#006D95] hover:bg-[#024b66] text-white' >Search Blog</button>
                </div>
              
                <div className='w-full h-[80vh] flex flex-col items-center gap-y-3 overflow-y-scroll'>
               {allBlogsList}
              </div>
             </div>
        </div>

      </div>
    </section>
  )
}

export default AllBlogs
