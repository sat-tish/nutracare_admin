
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
      <Route path='/' element={<HomePage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/allCenters" element={<AllCenters />} />
      <Route path="/allProfessionals" element={<AllProfessionals />} />
      <Route path="/allBlogs" element={<AllBlogs />} />
      <Route path="/allSuccessStories" element={<AllSuccessStories />} />
      <Route path="/singleCenter" element={<SingleCenter />} />
      <Route path="/singleProfessional" element={<SingleProfessional />} />
      <Route path="/newCenterAdd" element={<NewCenterAdd />} />
      <Route path="/newProfessionalAdd" element={<NewProfessionalAdd />} />
    </Routes>
  )
}

export default App
