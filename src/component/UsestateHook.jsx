import React,{useState} from "react";
export default function UsestateHook() {
    const [count,setcount] =useState(0);
    return(
        <div>
            <h3> Count:{count}</h3>
            <button onClick={()=>setcount(count+1)} >
                </button>
                 <button onClick={()=>setcount(count-1)}>

                 </button>
                  <button onClick={()=>setcount(reset)}>

            </button>
            
        </div>
    )
}


