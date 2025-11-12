import React,{useState} from "react";
export default function ConditionalRender(){
    const[login,setlogin]=useState(true);
    return(
        <div>
            {login ? <p> Welcome Back...!</p>:<p> Please Log in</p>}
            <button onClick={() => setlogin(!login)}>
                {login? "sign out": "sign in"}
            </button>
            </div>
    );
}


