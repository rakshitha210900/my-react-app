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
import UserefHook from "./component/UserefHook";
import UseCallbackHook from "./component/useCallbackHook";
import { BrowserRouter,Link,Route,Router,Routes } from "react-router-dom";
import WebDev from "./MainComponents/WebDev";
import Contact from "./MainComponents/Contact";
import About from "./MainComponents/About";
import Header from "./MainComponents/Header";
import Home from "./MainComponents/Home";
import Service from "./MainComponents/Service";
import AppDev from "./MainComponents/AppDev";
import BlogList from "./component/BlogList";


export default function App() {
  const name="rakshitha";
  return(
    <div>
      <BrowserRouter>
      
      <Header/>
      
      <Routes>
    <Route path="" element={<Home/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/service" element={<Service/>}>
    <Route path=""element={<WebDev/>}/>
    <Route path="appdev" element={<AppDev/>}/>
    </Route>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/blogs/:id" element={<BlogList/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  );
}



/*import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App */
