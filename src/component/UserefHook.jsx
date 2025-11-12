import React,{useRef,useState,useEffect} from 'react';

export default function UserefHook() {

    const inputRef=useRef();
    const focusinput=()=>{
        inputRef.current.focus();
    };

    const[sec,setSec]=useState(0);
    const intervalRef=useRef();
    useEffect(()=>{
        intervalRef.current=setInterval(()=>{
            setSec((prev)=>prev+1);
        },1000);
    
  return ()=>clearInterval(intervalRef.current);
    },[]);


    const [imageURL,SetImageURL]=useState("null");
    const inputImg=useRef();
    const handleImage=(e)=>{
        const file=e.target.files[0];
        if(file){
            const preview=URL.createObjectURL(file);
            SetImageURL(preview);
        }
        
        };
    

    return(
<div>
    <h2>Userref hook</h2>
    <input type="text" placeholder="Name" ref={inputRef} />
    <button onClick={focusinput}>Focus</button>


    <p>Timer:{sec}</p>
    <button onClick={()=>clearInterval(intervalRef.current)}>Stop</button>

    <input
    type="file"
    accept="image/*"
    ref={inputImg}
    hidden
    onChange={handleImage}
    />

    {imageURL ? (
        <div className="container-img" onClick={()=>inputImg.current.click()}>
            <img
            src={imageURL}
            alt="Uploaded"
            className="Image"
            style={{
                width:"250px",
                height:"250px",
                objectFit:"cover",
                borderRadius:"10px",
            }}
            />
    
  </div>
    ):(
<div
 className="container-img" 
 onClick={()=>inputImg.current.onClick()}
 style={{
    width:"250px",
    height:"250px",
    boarder:"2px dashed gray",
    display:"flex",
    allignItems:"center",
    justifyContent:"center",
    borderRadius:"10px",
    cursor:"pointer",
 }}
>
    Upload Image
</div>
    )}
    </div>
    )};
