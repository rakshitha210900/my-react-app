import React from 'react'
import {Link,Outlet} from "react-router-dom";
import AIPinteragation from '../component/AIPintegration';

export default function Service() {
  return (
    <div>
      Service
      <nav>
        <Link to={""}>Web development</Link>
        <Link to={"appdev"}> App development</Link>
        <Outlet/>
        <AIPinteragation/>
      </nav>
    </div>
  );
}
