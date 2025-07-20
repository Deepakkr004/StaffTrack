import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import EmployeeService from '../service/EmployeeService';
const EmployeeList = () => {

    const[ loading , setLoading]= useState(true);
    const [employees, setEmployees]= useState(null);

    useEffect(()=>{
        const fetchData = async() =>{
          setLoading(true)
          try{
            const response =await EmployeeService.getEmployees();
            setEmployees(response.data);
          }catch(error){
            console.log(error);
          }
          setLoading(false)
        };
        fetchData();
    },[]);

    const deleteEmployee = (e,id)=>{
      e.preventDefault();
        EmployeeService.deleteEmployeeById(id)
        .then(()=>{
          if(employees){
          setEmployees((preventElement) => {
          return preventElement.filter((employee)=> employee.id != id);
          })
        }
      })
    };

    const editEmployee =(e,id)=>{
      e.preventDefault();
      navigate(`/editEmployee/${id}`)
    }
    const navigate = useNavigate();
  return (
    <>
    {/* Background and Content */}
      <div className="min-h-screen bg-cover bg-center p-8" style={{ backgroundImage: "url('/background.jpg')" }}>
        {/* Add Employee Button */}
        <div className="flex justify-center my-8">
          <button 
          onClick={()=>navigate("/addEmployee")}
          className="bg-slate-600 hover:bg-blue-700 font-semibold text-white px-8 py-2 rounded shadow-md">
            👩‍🦱 Add Employee
          </button>
        </div>

        {/* Employee Table */}
        <div className="flex justify-center">
          <table className="text-white text-lg font-medium bg-gray-800 bg-opacity-70 rounded-lg shadow-lg overflow-hidden">
            <thead className="bg-gray-700 border-b border-gray-500">
              <tr className="divide-x divide-gray-500">
                <th className="px-6 py-3 text-left uppercase">Name</th>
                <th className="px-6 py-3 text-left uppercase">Phone</th>
                <th className="px-6 py-3 text-left uppercase">Email</th>
                <th className="px-6 py-3 text-left uppercase">Action</th>
              </tr>
            </thead>

            {!loading && (
            <tbody>
              {employees.map((employee)=> (
                <tr className="divide-x divide-gray-500 hover:bg-pink-400 transition">
                  <td className="px-6 py-4">{employee.name}</td>
                  <td className="px-6 py-4">{employee.phone}</td>
                  <td className="px-6 py-4">{employee.email}</td>
                  <td className="px-6 py-4 space-x-4">
                    <a 
                    onClick={(e,id) => editEmployee(e,employee.id)}
                    href="#" className="hover:text-green-400 cursor-pointer">Edit 📝</a>
                    <a 
                    onClick={(e,id) => deleteEmployee(e,employee.id)}
                    href="#" className="hover:text-yellow-400 cursor-pointer">Delete 🗑️</a>
                  </td>
                </tr>
            ))}
              </tbody>
              )}
          </table>
        </div>
      </div>
      </>
  )
}

export default EmployeeList