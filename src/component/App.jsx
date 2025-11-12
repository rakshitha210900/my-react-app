import React,{ useState } from "react";
import UsestateHook from "./component/UsestateHook";
import ConditionalRender from "./component/ConditionalRender";
import ListRendering from "./component/ListRendering";
import Dark from "./component/Dark";
import Input from "./component/Input";
import MultipleField  from "./component/MultipleField";
import RegisterForm from "./component/RegisterForm";
import Sec from "./component/Sec";
import AIPuseEffect from "./component/AIPuseEffect";
import UseeffectHook from "./component/UseeffectHook";
import Timer from "./component/Timer";





export default function App() {
  const [user,setUser]=useState(true);
  return(
    <div>
    <UseCallbackHook/>
      <UserefHook/>
      <Timer/>
      <UseeffectHook/>
      <AIPuseEffect/>
      <Sec/>
      <RegisterForm/>
    <MultipleField/>
    <Input/>
    <button onClick={() => setUser(!user)}>switch</button>
      {user ? <ListRendering/> : <ConditionalRender/>}
      <UsestateHook/>
      <Dark/>
    </div>
  )
}




