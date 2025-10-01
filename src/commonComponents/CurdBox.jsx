import React from 'react'
import { Link } from 'react-router'
//import CurdButton from './CurdButton'

const CurdBox = (props) => {
  return (
    <Link to={props.linkTo} className='flex justify-center items-center h-[80px] px-3 rounded bg-[#006D95] text-white'>{props.name}</Link>
    // <div className='w-full flex flex-col gap-1'>
        
    //     <CurdButton linkTo={props.linkTo} name={props.viewName}/>
    //     <CurdButton linkTo={props.linkTo} name={props.addName}/>
    //     <CurdButton linkTo={props.linkTo} name={props.updateName}/>
    //     <CurdButton linkTo={props.linkTo} name={props.delateName}/>
        
    //   </div>
  )
}

export default CurdBox
