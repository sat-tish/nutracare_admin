
import './App.css'
import { Routes, Route } from "react-router";
import AllCenters from './components/AllCenters';
import HomePage from './pages/HomePage';
import Home from './pages/Home'
import AllProfessionals from './components/AllProfessionals';
import AllBlogs from './components/AllBlogs';
import AllSuccessStories from './components/AllSuccessStories';
import SingleCenter from './components/SingleCenter';
import SingleProfessional from './components/SingleProfessional';
import NewCenterAdd from './components/NewCenterAdd';
import NewProfessionalAdd from './components/NewProfessionalAdd';


function App() {
  

  return (
    <Routes>
      <Route path='/nutracare_admin' element={<HomePage />} />
      <Route path="/nutracare_admin/home" element={<Home />} />
      <Route path="/nutracare_admin/allCenters" element={<AllCenters />} />
      <Route path="/nutracare_admin/allProfessionals" element={<AllProfessionals />} />
      <Route path="/nutracare_admin/allBlogs" element={<AllBlogs />} />
      <Route path="/nutracare_admin/allSuccessStories" element={<AllSuccessStories />} />
      <Route path="/nutracare_admin/singleCenter" element={<SingleCenter />} />
      <Route path="/nutracare_admin/singleProfessional" element={<SingleProfessional />} />
      <Route path="/nutracare_admin/newCenterAdd" element={<NewCenterAdd />} />
      <Route path="/nutracare_admin/newProfessionalAdd" element={<NewProfessionalAdd />} />
    </Routes>
  )
}

export default App
