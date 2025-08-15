import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Update = () => {

    const update = useLoaderData();


    const handleSubmit = e =>{
        e.preventDefault();
        const form =e.target;
        const name =form.name.value;
        const age = form.age.value;
        const gender =form.gender.value;
        const email =form.email.value;
        const department =form.department.value;

        const updatedStudent = {name,age,gender,email,department};
        console.log(updatedStudent);

        fetch(`http://localhost:5000/students/${update._id}`,{
            method: 'PUT',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(updatedStudent)
        })
        .then(res => res.json())
        .then(data =>{
            console.log(data);
            form.reset();
        })
    }


    return (
        <div>
             
              
       <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-r from-purple-400 via-pink-500 to-red-500
                    animate-gradient-x">
      <div className="w-full max-w-2xl p-8 bg-white shadow-2xl rounded-xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Update Students Info</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          

          {/* Name */}
          <div className="flex items-center">
            <label className="w-1/3 text-gray-700 font-medium">Name:</label>
            <input
              type="text"
              name="name"
              defaultValue={update?.name}
              className="w-2/3 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Age */}
          <div className="flex items-center">
            <label className="w-1/3 text-gray-700 font-medium">Age:</label>
           
            <input
              type="number"
              name="age"
              defaultValue={update?.age}
              className="w-2/3 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Gender */}
          <div className="flex items-center">
            <label className="w-1/3 text-gray-700 font-medium">Gender:</label>
            <select
              name="gender"
              defaultValue={update?.gender}
              className="w-2/3 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Email */}
          <div className="flex items-center">
            <label className="w-1/3 text-gray-700 font-medium">Email:</label>
            <input
              type="email"
              name="email"
              defaultValue={update?.email}
              className="w-2/3 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Department */}
          <div className="flex items-center">
            <label className="w-1/3 text-gray-700 font-medium">Department:</label>
            <input
              type="text"
              name="department"
              defaultValue={update?.department}
              className="w-2/3 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Update
            </button>
          </div>
        </form>
      </div>

      {/* Tailwind Animation */}
      <style>
        {`
          @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 6s ease infinite;
          }
        `}
      </style>


<br /> <br />


    </div>
        </div>
    );
};

export default Update;