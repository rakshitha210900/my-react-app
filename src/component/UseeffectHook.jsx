import React ,{useEffect,useState}from 'react';

export default function UseeffectHook() {
    const[count,setCount]=useState(0);
    useEffect(()=> {
        console.log("component render");
    },[count]);
    useEffect(()=>{
        console.log('count change to:${count}');
    },[count]);
  return (
    <>
    <div> React useeffect</div>
    <h2>Count:{count}</h2>
    <button onClick={()=> setCount(count+1)}>Increment</button>
    </>
    
      
    
  );
}
