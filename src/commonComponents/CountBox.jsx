import React from 'react'

const CountBox = (props) => {
  return (
    <div className='w-[90%] flex flex-col p-3 shadow-lg rounded-lg bg-white justify-center items-center m-auto'>
        <h1 className='font-semibold'>{props.name}</h1>
        <h2 className='text-red-900 font-semibold'>{props.count}</h2>
      </div>
  )
}

export default CountBox
