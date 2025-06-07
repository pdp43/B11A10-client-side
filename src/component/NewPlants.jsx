import React from 'react';
import { FaEye } from "react-icons/fa";
import { Link } from 'react-router';

const NewPlants = ({ data }) => {
  //const {name,photoURL}=data
  return (
    <section className="py-12 bg-amber-50">
      <h2 className="text-3xl font-bold text-center mb-10">
        New <span className="text-green-600">Plants</span> 🌿
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-6 ">
        {data?.slice(0, 6)?.map((plant, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6 w-full md:w-80 text-center"
          >
            <div className="mb-4">
              <img
                src={plant.photoURL}
                alt={plant.name}
                className="h-64 w-full object-contain rounded-lg bg-gray-100 p-4"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">{plant.name}</h3>
            <Link to={`/plantdetails/${plant._id}`}>
              <button className="btn bg-green-700 hover:bg-green-800 text-white">
                <FaEye /> View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewPlants;