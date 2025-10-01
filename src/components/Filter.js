import React from "react";
function Filter({filterdata,category,setcategory}){ 

    function filterhandler(tittle){
        setcategory(tittle);
    }

    return(
        <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
            {
              filterdata.map(  (data)=>{
                  return <button onClick={ ()=> filterhandler(data.tittle)} className="bg-black text-white rounded-md text-lg px-2 py-1 font-medium hover:bg-opacity-50 border-2 transition-all duration-300 cursor-pointer"  key={data.id}>
                      {data.tittle}
                   </button>
              }
              )
            }

        </div>
    )

}

export default Filter;