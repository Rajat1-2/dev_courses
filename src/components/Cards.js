// import React, { useState } from "react";
// import Card from './Card';

// function Cards({courses,category}) {
//     const[likedcourse,setlikedcourse]=useState([]);




//     function getcourse()  {
//         // if (!courses) return [];
//         if(category=== "All"){
//          // Return an empty array if courses is null or undefined
//         const allcourse = [];
//         Object.values(courses).forEach((coursecatarr) => {
//             coursecatarr.forEach((course) => {
//                 allcourse.push(course);
//             })
//         })

//         return allcourse;  
//         }
//         else{
//             //specific category ka array pass
//             return courses[category];
//         }
        


//     }
  

//     return (
//         <div  className="flex flex-wrap justify-center gap-4 mb-4 ">
          
//             {
//                 // console.log(course);
//                 getcourse().map((course) => {
//                  return   <Card key={course.id} course={course} likedcourse={likedcourse}
//                  setlikedcourse={setlikedcourse}></Card> // Added key prop for each Card
//                 })
//             }
//         </div>
//     );
// }

// export default Cards;

import React, { useState } from "react";
import Card from './Card';

function Cards({ courses, category,setcategory }) {
    const [likedcourse, setlikedcourse] = useState([]);

    function getcourse() {
        // Check if courses is defined
        if (!courses) return []; // Return an empty array if courses is undefined

        if (category === "All") {
            const allcourse = [];
            Object.values(courses).forEach((coursecatarr) => {
                coursecatarr.forEach((course) => {
                    allcourse.push(course);
                });
            });
            return allcourse;  
        } else {
            // Check if the category exists in courses
            return courses[category] || []; // Return an empty array if category does not exist
        }
    }

    return (
        <div className="flex flex-wrap justify-center gap-4 mb-4">
            {
                getcourse().map((course) => (
                    <Card 
                        key={course.id} 
                        course={course} 
                        likedcourse={likedcourse} 
                        setlikedcourse={setlikedcourse} 
                    />
                ))
            }
        </div>
    );
}

export default Cards;

