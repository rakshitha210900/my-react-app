import React,{useState,useCallback}from 'react';

export default function UseCallbackHook() {

    const[users,setUsers]=useState([]);
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        phone:"",
    });
    const handleChange=useCallback((e)=>{
        const {name,value}=e.target;
        setFormData((prev)=>({...prev,[name]:value}));
    },[]);
    const addUser=useCallback(()=>{
        if(!formData.name||!formData.email||formData.phone){
            alert("please fill all fields!");
            return;
        }
    setUsers((prevUsers)=>[...prevUsers,formData]);
    setFormData({name:"",email:"",phone:""});
},[formData]);


  return (
    <div style={{ padding:"20px"}}>
        <h2>User Table</h2>
        <div style={{marginBottom:"15px"}}>
            <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            />

<input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            style={{marginLeft:"10px"}}
            />

<input
            type="text"
            name="phone"
            placeholder="Enter Phone No"
            value={formData.phone}
            onChange={handleChange}
            style={{marginLeft:"10px"}}
            />

            <button onClick={addUser}>Add</button>
            
            </div>

            <table border="1" cellPadding="10" style={{width:"100%"}}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone No</th>
                    </tr>
                </thead>
            <tbody>
                
                    {users.map((user,index)=>(
                        <tr key={index}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                        </tr>
                    ))}
                
                    
                
                
            </tbody>
            </table>
            </div>
  );
}
























      

