import React from "react";
import {useParams} from 'react-router-dom'

const Userdetail = () => {
    const params=useParams();
    const id=params.id
    console.log(id);
    
  return (
    <div>
      <h1>Details about USer</h1>
    </div>
  );
};

export default Userdetail;
