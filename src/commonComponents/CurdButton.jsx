import React from 'react'
import { Link } from 'react-router'

const CurdButton = (props) => {
  return (
    <Link to={props.linkTo} className='w-full bg-[#006D95] px-3 py-2 rounded text-white flex justify-center items-center'>{props.name}</Link>
  )
}

export default CurdButton
