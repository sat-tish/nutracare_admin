
import CurdButton from '../commonComponents/CurdButton'
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { useState } from 'react';
import SearchInput from '../commonComponents/SearchInput';
 

const Sidebar = () => {
   //const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  return (
    <div className='w-full flex flex-col gap-2 my-3 pe-3'>
      <CurdButton linkTo="/nutracare_admin/" name="Dashboard" />
      <SearchInput value={searchTerm} onChange={handleSearchChange} />
      {/* <input type="text" placeholder='Search' className='w-full px-3 py-2 rounded border-1 border-[#006D95]' /> */}
      <CurdButton linkTo="/nutracare_admin/newCenterAdd" name="Add New Center" />
      <CurdButton linkTo="/nutracare_admin/newProfessionalAdd" name="Add New Professionals" />
      <CurdButton linkTo="/nutracare_admin/newProfessionalAdd" name="Add New Blog" />
      <CurdButton linkTo="/nutracare_admin/newProfessionalAdd" name="Add New Success Story" />
         <button
            onClick={() => dispatch(logout())}
            className="bg-[#006D95] text-white py-2 px-4 rounded-md"
          >
            Logout
          </button> 
    </div>
  )
}

export default Sidebar
