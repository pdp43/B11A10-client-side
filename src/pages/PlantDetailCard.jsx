import React from "react";
import { GiPlantSeed,GiLoveMystery } from "react-icons/gi";
import { FaLeaf, FaCalendarAlt, FaHeartbeat, FaWater } from "react-icons/fa";
import { MdDescription } from "react-icons/md";
import { useLoaderData } from "react-router";

const PlantDetailCard = () => {

  const data = useLoaderData()


  return (
    <div className="bg-green-100 py-5">
    <div className="bg-amber-50 shadow-2xl rounded-xl p-6  flex flex-col md:flex-row items-center md:items-start gap-6 max-w-5xl mx-auto">
      
      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={data.photoURL}
          alt="Plant"
          className="rounded-lg w-40 md:w-60 object-contain"
        />
      </div>

      {/* Details Section */}
      <div className="flex-1 w-full text-lg space-y-2 text-gray-800">
        <p>
          <strong className="text-gray-900"><GiPlantSeed className="inline-block mr-2 text-green-600" />Name:</strong>{" "}
          <span className="text-red-500 font-bold">{data.name}</span>
        </p>
        <p>
          <strong className="text-gray-900"><FaLeaf className="inline-block mr-2 text-green-600" />Category:</strong>{" "}
          <span className="text-red-500 font-bold">{data.category}</span>
        </p>
        <p>
          <strong className="text-gray-900"><MdDescription className="inline-block mr-2 text-green-600" />Description:</strong>{" "}
          <span className="text-red-500 font-bold">{data.description}</span>
        </p>
        <p>
          <strong className="text-gray-900"><GiLoveMystery className="inline-block mr-2 text-green-600" />Care Level:</strong>{" "}
          <span className="text-red-500 font-bold">{data.careLavel}</span>
        </p>
        <p>
          <strong className="text-gray-900"><FaWater className="inline-block mr-2 text-green-600" />Health Status:</strong>{" "}
          <span className="text-red-500 font-bold">{data.healthStatus}</span>
        </p>
        <p>
          <strong className="text-gray-900"><FaCalendarAlt className="inline-block mr-2 text-green-600" />Last Watered Date:</strong>{" "}
          <span className="text-red-500 font-bold">{data.lastWateredDate}</span>
        </p>
        <p>
          <strong className="text-gray-900"><FaCalendarAlt className="inline-block mr-2 text-green-600" />Next Watering Date:</strong>{" "}
          <span className="text-red-500 font-bold">{data.nextWateredDate}</span>
        </p>
      </div>
    </div>
    </div>
  );
};

export default PlantDetailCard;
