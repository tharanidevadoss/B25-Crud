import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate,useParams } from "react-router-dom";

const Employee = () => {
    const navigate=useNavigate();
    const empid=useParams();
    const [text,setText] =useState('');
  //UseState hook
  const [formData, setformData] = useState({
    username: "",
    email: "",
    password: "",
    // sta  te:""
  });
  const [errors, setErrors] = useState({});
  //Change Event
  const handleChange = (e) => {
    // console.log(formData);

    setformData({ ...formData, [e.target.name]: e.target.value });
  };
  //Validate function
  const Validate = () => {
    let newErrors = {};
    if (!formData.username) {
      newErrors.name = "Name is Required";
    }
    if (!formData.email) {
      newErrors.email = "Email is Required";
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)
    ) {
      newErrors.email = "This is not a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is REquired";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be atleast 6 chars";
    }
    // if(!formData.state){
    //     newErrors.state="Select state"
    // }
    console.log(newErrors);

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  //Load with edit id
  function LoadEditEmpId()
  {
    const fetchdata=async()=>{
        axios.get(`https://692fc99f778bbf9e006e7b18.mockapi.io/Employee/${empid.id}`)
        .then((res)=>{
            let res1=res.data;
            console.log(res1);
            setformData({...formData,username:res1.username,email:res1.email,password:res1.password})
            
        })
        .catch((err)=>console.log(err)
        )
    };
    fetchdata();
    

  }
  useEffect(()=>{
    if(empid.id==undefined)
    {
      setText('save')
      
    }else{
      setText('Update')
      LoadEditEmpId();
    }
    },[]
)
  //Save
  const handleSubmit = (e) => {
    e.preventDefault();
    if (Validate()) {
      if(text==='save')
      {
      axios.post(
        "https://692fc99f778bbf9e006e7b18.mockapi.io/Employee",
        formData
      );
    }else{
      axios.put(`https://692fc99f778bbf9e006e7b18.mockapi.io/Employee/${empid.id}`,formData)
    }
      console.log(formData);
      setformData({username:"",email:"",password:""})
      navigate('/getemp');

    }
  };
  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded shadow-md mt-10">
       <Link to="/getemp"><button className="bg-blue-500 text-white p-4 m-4">Go Back</button></Link> 
      <h2 className="text-xl font-bold mb-4 text-fuchsia-900 text-center">
        Registration form
      </h2>
      <form onSubmit={handleSubmit} method="POST">
        <div className="mb-3">
          <label className="font-medium text-fuchsia-900">Name</label>
          <input
            type="text"
            className="border w-full p-2 rounded"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
          {errors.name && <p className="text-red-800 text-xl">{errors.name}</p>}
        </div>
        <div className="mb-3">
          <label className="font-medium text-fuchsia-900">Email</label>
          <input
            type="email"
            className="border w-full p-2 rounded"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-red-800 text-xl">{errors.email}</p>
          )}
        </div>
        <div className="mb-3">
          <label className="font-medium text-fuchsia-900">Password</label>
          <input
            type="password"
            className="border w-full p-2 rounded"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="text-red-800 text-xl">{errors.password}</p>
          )}
        </div>
        {/* <div className="mb-3">
          <label className="font-medium text-fuchsia-900">Select State</label>
         <select name="state" value={formData.state} onChange={handleChange}>
            <option value="">--Select--</option>
            <option value="TN">TamilNadu</option>
            <option value="KL">Kerala</option>
            <option value="KA">Karnataka</option>
         </select>
             {errors.state && <p className="text-red-800 text-xl">{errors.state}</p>} 
        </div> */}
        <button
          type="submit"
          className="bg-blue-900 text-white px-4 py-2 rounded-4xl hover:bg-blue-600"
        >
          {text}
        </button>
      </form>
    </div>
  );
};

export default Employee;
