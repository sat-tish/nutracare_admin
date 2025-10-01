import { useSelector } from 'react-redux';
//import { useSelector, useDispatch } from 'react-redux';
//import { logout } from '../features/auth/authSlice';

import Home from './Home';
import Login from './Login';

const HomePage=()=> {
    const { isAuthenticated } = useSelector((state) => state.auth);
  //const { isAuthenticated, user } = useSelector((state) => state.auth);
 // const dispatch = useDispatch();

  return (
    <div>
      {isAuthenticated ? (
        // <div className="min-h-screen flex flex-col items-center justify-center bg-green-100">
        //   <h1 className="text-3xl font-bold mb-4">Welcome, {user.email}!</h1>
        //   <button
        //     onClick={() => dispatch(logout())}
        //     className="bg-red-500 text-white py-2 px-4 rounded-md"
        //   >
        //     Logout
        //   </button>
        // </div>
         <Home/>
      ) : (
    
        <Login />
      )}
    </div>
  );
}

export default HomePage;
