import React, { useContext, useEffect, useState } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

const PlantCard = () => {
  const { user } = useContext(AuthContext); // fixed useContext usage
  const data = useLoaderData();
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    if (user?.email) {
      const matchdata = data.filter((item) => item.email === user.email);
      setPlants(matchdata);
    }
  }, [user?.email, data]); // run when user or data changes

  const handleDelete = (_id)=> {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {

            fetch(`https://b11-a10-server.vercel.app/plants/${_id}`,{
                method:'DELETE'
            })
            .then(ress=>ress.json())
            .then(data=>{
                console.log(data)
            })

            Swal.fire({
                title: "Deleted!",
                text: "Your Plant has been deleted.",
                icon: "success"
            });

            const remainingCoffees = plants.filter(cof=>cof._id!==_id);
            setPlants(remainingCoffees)

        }
    });
}

  return (
    <div className="min-h-screen bg-green-200 bg-[url('/your-leaves-bg.png')] bg-cover bg-center p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-green-900 text-center mb-2">
        Welcome to <span className="text-green-800">Your Plant Gallery</span>
      </h1>
      <p className="text-lg text-purple-700 italic text-center mb-6">-Helping Your Plants Thrive Every Day!-</p>

      {plants?.map((plant) => (
        <div
          key={plant._id}
          className="bg-base-100 border-2 border-yellow-400 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between shadow-xl w-full max-w-4xl gap-4 mb-4"
        >
          <div className="flex items-center gap-4">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img src={plant.photoURL} alt="avatar" />
              </div>
            </div>
            <span className="text-2xl font-bold text-green-800">{plant.name}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <p>
              <span className="font-semibold">Category:</span> {plant.category}
            </p>
            <p>
              <span className="font-semibold">Next Watering Date:</span> {plant.nextWateredDate}
            </p>
          </div>

          <div className="flex gap-3">
            <Link to={`/plantdetails/${plant._id}`} className="btn bg-green-900 hover:bg-green-700 text-white">
              <FaEye />
            </Link>
            <Link to={`/myplants/${plant._id}`} className="btn bg-green-900 hover:bg-green-700 text-white">
              <FaEdit />
            </Link>
            <button onClick={()=>handleDelete(plant._id)} className="btn bg-green-900 hover:bg-green-700 text-white">
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlantCard;
