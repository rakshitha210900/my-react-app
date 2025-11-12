import React,{useActionState,startTransition} from 'react';

export default function UseactionEg2() {
    async function increment(prevCount){
        await new Promise((resolve)=>setTimeout(resolve,1000));
        return prevCount+1;
    }
    const[count,incrementAction,Ispending]=useActionState(increment,0);
  return (
    <div>
        <p>Count:{count}</p>
        <button
        onClick={()=>{
            startTransition(()=>incrementAction(count));

        }}
        >
            {Ispending ? "loading...":"increment"}
        </button>
      
    </div>
  );
}
