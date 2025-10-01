import { useEffect, useState } from 'react';
import './App.css';
import Cards from './components/Cards';
import Filter from './components/Filter';
import Navbar from './components/Navbar';
import Spinner from './Spinner';
import {ApiUrl, apiUrl,filterdata} from './data';
import { ToastContainer } from 'react-toastify';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import About from './components/about';


function App() {

  // const [];
  const [courses,setcourses]=useState([]);
  const [loading,setloading]=useState(true);
  const [category,setcategory]=useState(filterdata[0].tittle);



  useEffect( ()=>{ 
    const fetchData=async() =>{
      setloading(true);
      try{
        const res= await fetch(ApiUrl);
        const output=await res.json();
        //save data into variable
        // console.log(data);
        setcourses(output.data);
      }
      catch(error){
       toast.error("something went wrong");

      }
    }
    fetchData();
  },[]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-600" >

      <div>
        <Navbar></Navbar>
      </div>

      <div>
        <Filter filterdata={filterdata} category={category}  setcategory={setcategory} ></Filter>
      </div>
      <div  className="w-11/12 max-w-[1200px] mx-auto flex  flex-wrap justify-center items-center min-h-[50vh]">
        {/* {
          loading ? (<Spinner/>) : (<Cards courses={courses} ></Cards>)
        } */}
        <Cards courses={courses} category={category}  setcategory={setcategory}></Cards>
      </div>

      <div>
        <About>

        </About>
      </div>
        
    
    </div>
  );
}

export default App;
