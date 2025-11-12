import React ,{useState} from 'react';

export default function Input() {
    const[name,setName]=useState("");
    const[isChecked,setIsChecked]=useState(false);
    console.log(isChecked);
  return (
    <div>
        <h2> Controlled text input</h2>
        <input
        type="text"
        value={name}
        placeholder='enter name'
        onChange={(e)=>setName(e.target.value)}
        />
        <p>Type name : {name}
        </p>
        <h2> Controlled check box</h2>
        <input
        type="checkbox"
        checked={isChecked}
        onChange={(e)=>setIsChecked(e.target.checked)}
        />
      
    </div>
  );
}
