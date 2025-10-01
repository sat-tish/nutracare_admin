import centerName from '../assets/images/illustrations/yogaImage.jpg'
import Header from '../commonComponents/Header';
import SaveEditDelateButtons from '../commonComponents/SaveEditDelateButtons';
import SingleGallary from '../commonComponents/SingleGallary';
import WeekTimings from '../commonComponents/WeekTimings';
import Sidebar from './Sidebar';
// import React, {useEffect} from 'react'
// import {useDispatch, useSelector} from 'react-redux'
// import { fetchAllCenters } from '../features/allCentersSlice';
// import centerImg from '../assets/images/illustrations/yogaImage.jpg'

const SingleCenter = () => {

 //const dispatch = useDispatch();
   //const {allCenters, loading, error} = useSelector((state)=>state.allCenters);
//     useEffect(()=>{
//        dispatch(fetchAllCenters());
//     },[dispatch]);

//   if (loading) return <div>Loading data...</div>;
//   if (error) return <div>Error: {error.message}</div>;

    //   const allCentersList = allCenters.map((e)=>{
    //           return(
    //                <SingleCenterListBox key={e.id} cardImage={centerImg} centerName={e.company.name} phone={e.phone} city={e.address.city}/>
    //             )
    //   })

  return (
   <section className="w-full bg-gray-50">
        <Header />
      <div className="w-[94%] m-auto">
        <div className="grid grid-cols-5 gap-2">
             <div className="col-1 ">
               <Sidebar />
             </div>
             <div className="col-span-4 my-5">
                <div className="w-[95%] m-auto pb-5 bg-white border border-gray-300 rounded-lg shadow">
                       <div  className="w-full flex flex-wrap gap-x-5 xl:gap-x-[100px] items-center ">
                          <div className='max-md:m-auto'>
                             <img className=" rounded-[50%] w-[300px] h-[300px] p-5 " src={centerName} alt="" />
                          </div>
                          
                     
                          <div className="p-5">
                              <h1 className="mb-2 text-lg font-semibold text-gray-900">Name of Center</h1>
                          <p className="mb-3 text-sm font-medium text-gray-900">Speciality</p>
                          <p className="mb-3 text-sm font-normal text-gray-700">address of center</p>
                          <p className="mb-3 text-sm font-normal text-gray-700">emailaddress@email.com</p>
                          <p className="mb-5 text-sm font-normal text-gray-700">phone number</p>
                          <div className='flex gap-5 justify-between'>
                             <button className='inline-flex items-center px-3 py-1.5 text-sm text-center text-white bg-[#006D95] hover:bg-[#0473B9] rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                             Contact now</button>
                             <button className='inline-flex items-center px-3 py-1.5 text-sm text-center text-white bg-[#006D95] hover:bg-[#0473B9] rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                             Visit Website</button>
                          </div>
                           
                         </div>
                       </div>
                  <div className='flex flex-col p-5 gap-2'>
                    <h1 className='font-semibold'>Services :</h1>
                    <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-sm text-gray-700'>
                       <p>Chiropractice</p>
                       <p>Chiropractice</p>
                       <p>Chiropractice</p>
                       <p>Chiropractice</p>
                       <p>Chiropractice</p>
                       <p>Chiropractice</p>
                    </div>
                    <hr className='h-[1px] bg-gray-300 border-none mt-4' />
        
                     <h1 className='font-semibold  mt-3'>Short Information : </h1>
                     <p className='text-sm text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium sed quae facere aliquam, ducimus dicta ad, assumenda neque minus eos, 
                      cumque aperiam natus fuga accusantium dolore! Molestiae minus non ipsum! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sequi nostrum repellendus natus nesciunt ab soluta asperiores itaque omnis, nobis, quod assumenda 
                      inventore reiciendis sed, tenetur optio dolorem possimus dolore non?</p>
                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      <h1 className='font-semibold  mt-3'>Achievements : </h1>
                     <p className='text-sm text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium sed quae facere aliquam, ducimus dicta ad, assumenda neque minus eos, 
                      cumque aperiam natus fuga accusantium dolore! Molestiae minus non ipsum! Lorem ipsum </p>
                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      <h1 className='font-semibold  mt-3'>Working Hours : </h1>
                      <WeekTimings />

                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      {/* <h1 className='font-semibold  mt-3'>Customer Reviews : </h1>
                      <div className='flex'>
                        <div className='shrink-0'>
                          <img className="rounded-[50%] w-[90px] h-[90px] p-5" src={centerName} alt="" />
                        </div>
                        <div className='flex flex-col'>
                          <h1 className='font-semibold  mt-2'>Customer name </h1>
                          <p className='text-sm text-gray-700'>Lorem ipsum rerum a quibusdam nulla, ut sit harum omnis commodi?</p>
                          <div className='text-sm'>
                        star star star star star
                      </div>
                        </div>
                        <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      </div> */}
                  <div className='text-end mt-5'>
                    <button className='inline-flex items-center px-3 py-1.5 text-sm text-center text-white bg-[#006D95] hover:bg-[#0473B9] rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                Book Appointment</button>
                  </div>
                  <SaveEditDelateButtons />
                  </div>
                </div>
               </div>
             </div>
             <SingleGallary />
        </div>
    </section>
     )
}

export default SingleCenter
