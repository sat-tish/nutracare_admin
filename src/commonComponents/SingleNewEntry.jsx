
const SingleNewEntry = (props) => {
  return (
     <div key={props.id} className='w-full flex gap-3 px-3 py-2 bg-white rounded shadow'>
           <div className='shrink-0'>
             <img className="rounded-[50%] w-[40px] h-[40px] " src={props.cardImage} alt="" />
           </div>
           <div className='w-full flex flex-col text-sm text-gray-700'>
            <div className='w-full flex justify-between'>
               <h1 className='font-semibold'>{props.centerName} </h1>
               <h2>{props.city}</h2>
            </div>
            <div className='w-full flex justify-between'>
               <h2>Category name</h2>
               <h3>{props.phone}</h3>
            </div>
          </div>
        </div>
  )
}

export default SingleNewEntry
