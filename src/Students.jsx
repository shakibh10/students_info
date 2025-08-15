import { Link, useLoaderData } from "react-router-dom";



const Students = () => {

   const students =useLoaderData();

   const handleDelete= (_id)=>{
    console.log(_id);

    fetch(`http://localhost:5000/students/${_id}`,{
        method:'DELETE'
    })
    .then(res =>res.json())
    .then(data =>{
    console.log(data);
    })
   }

    return (
        <div>

            {
        <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Student Details</h1>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Age</th>
            <th className="px-4 py-2 border">Gender</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Department</th>
            <th className="px-4 py-2 border">Delete</th>
            <th className="px-4 py-2 border">Update</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr
              key={student._id}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50 hover:bg-gray-100"}
            >
              <td className="px-4 py-2 border">{student._id}</td>
              <td className="px-4 py-2 border">{student.name}</td>
              <td className="px-4 py-2 border">{student.age}</td>
              <td className="px-4 py-2 border">{student.gender}</td>
              <td className="px-4 py-2 border">{student.email}</td>
              <td className="px-4 py-2 border">{student.department}</td>
              <td className="px-4 py-2 border"><button  onClick={()=>handleDelete(student._id)}
              className="text-red-700 text-2xl font-bold" >X</button></td>
              <td className="px-4 py-2 border"><Link to={`/update/${student._id}`}><button>Update</button></Link></td>
            </tr>

          ))}
        </tbody>
      </table>
    </div>
      }
            
        </div>
    );
};

export default Students;