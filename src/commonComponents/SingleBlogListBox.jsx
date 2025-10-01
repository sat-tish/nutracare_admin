import React from 'react'

const SingleBlogListBox = (props) => {
  return (
    <div key={props.key} className='w-full flex gap-5 px-3 py-3 bg-white rounded shadow'>
           <div className='shrink-0'>
             <img className="rounded-[50%] w-[80px] h-[80px] " src={props.cardImage} alt="" />
           </div>
           <div className='w-full flex flex-col text-gray-700 pt-2'>
            <div className='w-full flex justify-between'>
               <h1 className='font-semibold'>{props.blogName} </h1>
               
            </div>
            <div className='w-full flex justify-between'>
               <h2>Blog Author</h2>
               <h3>Designation</h3>
            </div>
            
          </div>
        </div>
  )
  
}

export default SingleBlogListBox
