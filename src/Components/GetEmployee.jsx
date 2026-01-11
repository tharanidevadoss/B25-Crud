import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const GetEmployee = () => {
    const navigate=useNavigate();
  const [empdata, setData] = useState([]);
  //Load data
  useEffect(() => getEmployeeData(), []);
  const getEmployeeData = () => {
    axios
      .get("https://692fc99f778bbf9e006e7b18.mockapi.io/Employee")
      .then((res) => setData(res.data));
  };
  //Edite Data
  const handleEdit = (id) => {
    const edit="/emp/"+id;
    navigate(edit);
  };
  //Delete Data
  const handleDelete = (id) => {
    axios
      .delete(`https://692fc99f778bbf9e006e7b18.mockapi.io/Employee/${id}`)
      .then(() => getEmployeeData());
    alert("Deleted successsfully");
  };
  return (
    <div>
      <div>
       <Link to="/emp"> <button className="bg-blue-500 text-white p-4 m-4">Add Employee</button></Link>
        <h1>Employee data</h1>
        <table className="border-collapse border">
          <tr>
            <th className="border border-spacing-2">id</th>
            <th className="border border-spacing-2">Name</th>
            <th className="border border-spacing-2 ">Email</th>
            <th className="border border-spacing-8 ">Password</th>
            <th className="border ">Edit/Delete</th>
          </tr>
          {empdata.map((data) => (
            <tr>
              <td className="border ">{data.id}</td>
              <td className="border ">{data.username}</td>
              <td className="border ">{data.email}</td>
              <td className="border ">{data.password}</td>
              <td>
                <button
                  onClick={() => handleEdit(data.id)}
                  className="bg-green-500 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(data.id)}
                  className="bg-red-500 text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
};

export default GetEmployee;
