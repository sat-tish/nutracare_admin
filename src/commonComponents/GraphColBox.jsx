import React from 'react'

const GraphColBox = (props) => {
  return (
     <div className='w-full bg-white rounded shadow flex flex-col justify-between items-center mt-5 gap-3 font-medium h-[450px]'>
        <div className='w-full flex justify-center items-center h-7 px-4 bg-[#006D95] rounded text-white'>
            <h1 className=''>{props.name}</h1>
        </div>
        
        <h2>{props.graph}</h2>
      </div>
  )
}

export default GraphColBox
