import centerName from '../assets/images/illustrations/yogaImage.jpg'
import Header from '../commonComponents/Header';
import InputField from '../commonComponents/InputField';
import TextAreaComponent from '../commonComponents/TextAreaComponent';
import Sidebar from './Sidebar';
// import ConfirmationModal from "../commonComponents/ConfirmationModal";
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitForm, resetFormState } from '../features/allCentersSlice';

const NewCenterAdd = () => {
 const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.allCenters);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    if (success || error) {
      setTimeout(() => {
        dispatch(resetFormState());
      }, 3000);
    }
  }, [success, error, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitForm(formData));
  };

//const [isModalOpen, setIsModalOpen] = useState(false);


  // const handleSubmit = () => {
  //   console.log("✅ Information submitted!");
  //   // You can replace this with actual form submission logic
  // };

  return (
    <section className="w-full bg-gray-50">
        <Header />
      <div className="w-[94%] m-auto">
        <div className="grid grid-cols-5 gap-2">
             <div className="col-1 ">
               <Sidebar />
             </div>
             <div className="col-span-4 my-5">
                
                <form onSubmit={handleSubmit} className="w-[95%] m-auto pb-5 bg-white border border-gray-300 rounded-lg shadow">
                       <div  className="w-full flex gap-x-5 xl:gap-x-[100px] items-center ">
                          <div className='max-md:m-auto flex-2'>
                            <h1>Add Image</h1>
                             <img className=" rounded-[50%] w-[300px] h-[300px] p-5 " src={centerName} alt="" />
                          </div>
                          
                          <div className='flex-3'>
                              <div className="p-5 flex flex-col gap-3">
                                <InputField name="name" type='text' placeholder="Add Center" value={formData.name}
                                         onChange={handleChange} required />
                                <InputField type='text' placeholder="Add Category name" />
                                <InputField type='text' placeholder="Add Center Professionals 1" />
                                <InputField type='text' placeholder="Add Center Professionals 2" />
                                <InputField type='text' placeholder="Add Center Professionals 3" />
                                <InputField type='text' placeholder="Add address of clinic" />
                                <InputField name="email" type='email' placeholder="Add email id" value={formData.email}
                                          onChange={handleChange} required />
                                <InputField type='phone' placeholder="Add phone number" />
                                <InputField type='text' placeholder="Add website" />
                         </div>
                          </div>
                         
                       </div>
                  <div className='flex flex-col p-5 gap-2'>
                    <h1 className='font-semibold'>Add Services :</h1>
                    <div className='grid grid-cols-5 gap-2 text-sm text-gray-700'>
                      <InputField type='text' placeholder="Add Services 1" />
                      <InputField type='text' placeholder="Add Services 2" />
                      <InputField type='text' placeholder="Add Services 3" />
                      <InputField type='text' placeholder="Add Services 4" />
                      <InputField type='text' placeholder="Add Services 5" />
                      <InputField type='text' placeholder="Add Services 6" />
                      <InputField type='text' placeholder="Add Services 7" />
                      <InputField type='text' placeholder="Add Services 8" />
                      <InputField type='text' placeholder="Add Services 9" />
                      <InputField type='text' placeholder="Add Services 10" />
                       
                    </div>
                    <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                    <h1 className='font-semibold  mt-3'>Add Experience : </h1>
                    <InputField type='text' placeholder="Add Experience" />
                    
                     <h1 className='font-semibold  mt-3'>Short Information : </h1>
                     <TextAreaComponent />
                
                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      <h1 className='font-semibold  mt-3'>Achievements : </h1>
                     <TextAreaComponent />
                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      <h1 className='font-semibold  mt-3'>Working Hours : </h1>
                    <div className='box-border w-full lg:w-[60%] m-auto flex flex-col gap-3 text-sm text-gray-700 mt-2'>
                         <div className='flex justify-between gap-3'> 
                          <p>Monday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                         
                         <div className='flex justify-between gap-3'> 
                          <p>Tuesday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                         
                         <div className='flex justify-between gap-3'> 
                          <p>Wednusday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                        
                         <div className='flex justify-between gap-3'> 
                          <p>Thursday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                         
                         <div className='flex justify-between gap-3'> 
                          <p>Friday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                         
                         <div className='flex justify-between gap-3'> 
                          <p>Saturday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                       
                         <div className='flex justify-between gap-3'> 
                          <p>Sunday</p>
                          <InputField type='text' placeholder="Add Morning time" />
                          <InputField type='text' placeholder="Add Evening time" />
                         </div>
                         <hr className='h-[1px] bg-gray-300 border-none' />

                      </div>

                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      <h1 className='font-semibold  mt-3 text-center'> Success Story Section </h1>
                      <h1 className='font-semibold  mt-3'>Add Success Story : </h1>
                     <TextAreaComponent />
                
                      <hr className='h-[1px] bg-gray-300 border-none mt-4' />
                      <h1 className='font-semibold  mt-3 text-center'>Blog Section </h1>
                     <InputField type='text' placeholder="Add Blog Name" />
                     <InputField type='text' placeholder="Add Blog Date" />
                     <InputField type='text' placeholder="Add Blog Category" />
                    
                     <h1 className='font-semibold  mt-3'>Add Blog : </h1>
                     <TextAreaComponent />
                      {/* <h1 className='font-semibold  mt-3'>Customer Reviews : </h1>
                      <div className='flex'>
                        <div className='shrink-0'>
                          <img className="rounded-[50%] w-[90px] h-[90px] p-5" src={personOne} alt="" />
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


                      <h1>Add Images</h1>
                      <div className='w-full flex justify-center'>
                    <button type='submit' disabled={loading} className='inline-flex w-[40%] font-semibold justify-center items-center px-3 py-3  text-white bg-[#006D95] hover:bg-[#0473B9] rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                      {loading ? 'Submitting...' : 'Submit'}
                </button>

                {/* {success && (
                     <p className="text-green-600 text-center">Form submitted successfully!</p>
                      )}
                      {error && (
                      <p className="text-red-600 text-center">{error}</p>
                     )} */}





                {/* onClick={() => setIsModalOpen(true)} */}
                {/* <ConfirmationModal
                   isOpen={isModalOpen}
                   onClose={() => setIsModalOpen(false)}
                   onConfirm={handleSubmit}
                 /> */}
                </div>
                  
                  </div>
                </form>
             </div>
             </div>
        </div>

    </section>
           
  )
}

export default NewCenterAdd
