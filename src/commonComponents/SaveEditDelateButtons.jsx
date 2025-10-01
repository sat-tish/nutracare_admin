import React, { useState } from "react";
import ConfirmationModal from "../commonComponents/ConfirmationModal";

const SaveEditDelateButtons = () => {
 const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = () => {
    console.log("✅ Information submitted!");
    // You can replace this with actual form submission logic
  };

  return (
    <div className='w-full flex gap-3 mt-5'>
                    <div className='flex-1'><button onClick={() => setIsModalOpen(true)} className='inline-flex w-full font-semibold justify-center items-center px-3 py-3  text-white bg-[#006D95] hover:bg-[#0473B9] rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                Save</button></div>
                   <div className='flex-1'><button onClick={() => setIsModalOpen(true)} className='inline-flex w-full font-semibold justify-center items-center px-3 py-3  text-white bg-[#006D95] hover:bg-[#0473B9] rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                Edit / Update</button></div>
                   <div className='flex-1'><button onClick={() => setIsModalOpen(true)} className='inline-flex w-full font-semibold justify-center items-center px-3 py-3   text-white bg-red-600 hover:bg-red-900 rounded focus:ring-4 focus:outline-none focus:ring-blue-300'>
                Delate</button></div>
                

                 <ConfirmationModal
                   isOpen={isModalOpen}
                   onClose={() => setIsModalOpen(false)}
                   onConfirm={handleSubmit}
                 />
                  </div>
  )
}

export default SaveEditDelateButtons
