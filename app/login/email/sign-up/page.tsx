'use client';

import { useEffect } from "react";

const page = () => {
  useEffect(()=>{
        fetch("/api/geolocalisation") // GET is default method
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
  },[])
  return (
    <div>page</div>
  )
}

export default page