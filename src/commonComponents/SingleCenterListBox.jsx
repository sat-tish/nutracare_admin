import React from 'react'

const SingleCenterListBox = (props) => {
  return (
    <div key={props.key} className='w-full flex gap-5 px-3 py-3 bg-white rounded shadow'>
           <div className='shrink-0'>
             <img className="rounded-[50%] w-[80px] h-[80px] " src={props.cardImage} alt="" />
           </div>
           <div className='w-full flex flex-col text-gray-700'>
            <div className='w-full flex justify-between'>
               <h1 className='font-semibold'>{props.centerName} </h1>
               <h2>{props.city}</h2>
            </div>
            <div className='w-full flex justify-between'>
               <h2>Category name</h2>
               <h3>{props.phone}</h3>
            </div>
            <h1>Services : Ayurveda, Homeopathy</h1>
          </div>
        </div>
  )
}

export default SingleCenterListBox
