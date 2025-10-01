import Header from "../commonComponents/Header"
import HomeDashboard from "../components/HomeDashboard"
import Sidebar from "../components/Sidebar"

const Home = () => {
  return (
    <section className="w-full bg-gray-50 h-[100vh]">
        <Header />
      <div className="w-[94%] m-auto">
        <div className="grid grid-cols-5 gap-2">
             <div className="col-1 ">
               <Sidebar />
             </div>
             <div className="col-span-4 ">
                <HomeDashboard />
             </div>
        </div>

      </div>
    </section>
  )
}

export default Home
