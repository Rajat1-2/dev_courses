import React from "react";
import { toast } from 'react-toastify';
import './Card.css';

import {FcLike,FcLikePlaceholder} from "react-icons/fc";


function Card({course,likedcourse,setlikedcourse}){

    function clickhandler(){
        if(likedcourse.includes(course.id)){
            setlikedcourse((prev)=>prev.filter( (cid) =>(cid !==course.id)));
            toast.warning("Like removed");
        }
        else{
            //pehle se like nhi h to insert in liked
            if(likedcourse.length===0){
                setlikedcourse([course.id])

            }
            else{
                //non-empty
                setlikedcourse((prev)=> [...prev,course.id]);
            }
            toast.success("liked succesfully");
        }

    }


   return(
    <div className= " card bg-slate-800 w-[300px] rounded-md overflow-hidden  ">
        <div className="relative ">
            <img src={course.image.url}></img>
       


           <div className="rounded-full w-[40px] h-[40px] bg-white absolute right-2 bottom-3 grid place-items-center ">
                 <button onClick={clickhandler}>
                    {
                        !likedcourse.includes(course.id) ? 
                        (<FcLikePlaceholder fontSize="1.75rem"/>)
                        :( <FcLike fontSize="1.75rem"/>)
                    }
                 </button>
            </div>
        </div>
        


        <div className="p-4">
                <p className="text-white font-bold text-lg leading-6 cursor-progress">  {course.title} </p>
                <p className="text-white mt-2 cursor-pointer">
                    {
                        course.description.length>100 ? 
                        (course.description.substr(0,100))+ "...":
                        (course.description)
                    }
                </p>
        </div>
       
    </div>
   )


}

export default Card;