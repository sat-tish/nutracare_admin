import React from 'react'
import CurdBox from '../commonComponents/CurdBox'

const CurdSection = () => {
  return (
    <div className='w-full grid grid-cols-4 gap-2 mt-5'>
      {/* <CurdBox name="Centers" viewName ="View" addName="Add New" updateName="Update" delateName="Delate" linkTo="/allCenters"/>
      <CurdBox name="Professionals" viewName ="View" addName="Add New" updateName="Update" delateName="Delate" linkTo="/allCenters" />
      <CurdBox name="Blogs" viewName ="View" addName="Add New" updateName="Update" delateName="Delate" linkTo="/allCenters"/>
      <CurdBox name="Success Stories" viewName ="View" addName="Add New" updateName="Update" delateName="Delate" linkTo="/allCenters"/> */}
      <CurdBox linkTo="/nutracare_admin/allCenters" name="All Centers" />
      <CurdBox linkTo="/nutracare_admin/allProfessionals" name="All Professionals" />
      <CurdBox linkTo="/nutracare_admin/allBlogs" name="All Blogs" />
      <CurdBox linkTo="/nutracare_admin/allSuccessStories" name="All Success Stories" />
      
    </div>
  )
}

export default CurdSection
