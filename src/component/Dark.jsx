import React, {useState} from "react";
export default function Dark() {
    const[dark,setDark] =useState(false);
    return(
        <div
        style={{
            backgroundcolour:dark ? "#333" : "#fff",
            color:dark ? "#fff" : "#333",
            padding:"40px",
        }}
        >
            <button onClick={()=>setDark(!dark)}>
                switch to {dark ? "light" : "dark"} mode
            </button>
            <p> you are in a {dark ?"dark":"light"} mode</p> 
        </div>
    )
}