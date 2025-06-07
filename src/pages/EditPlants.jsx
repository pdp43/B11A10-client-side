import React, { use } from "react";
import { useLoaderData } from "react-router";
import Swal from 'sweetalert2';
import { AuthContext } from "../provider/AuthProvider";

const AddPlantForm = () => {

  const {user}=use(AuthContext)

  const data=useLoaderData();
  console.log(data);

  const handleUpdatePlant = (e) => {
          e.preventDefault();
          const form = e.target;
          const formData = new FormData(form)
          const updatePlant = Object.fromEntries(formData.entries())
          // console.log(updatePlant)
  
          fetch(`https://b11-a10-server.vercel.app/plants/${data._id}`, {
              method: "PUT",
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify(updatePlant)
          })
              .then(res => res.json())
              .then(data => {
                  if (data.modifiedCount) {
                      Swal.fire({
                          position: "top-end",
                          icon: "success",
                          title: "Plant update has successful!",
                          showConfirmButton: false,
                          timer: 1500
                      });
                    }
              })
  
  
      }


  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-6" style={{ backgroundImage: "url('/images/bg-3.jpg')" }}>
      <div className="bg-green-100 bg-opacity-90 rounded-2xl shadow-lg p-8 w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-center text-green-900 mb-6">Update Your Plant</h2>
        <form onSubmit={handleUpdatePlant} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Name */}
          <div>
            <label className="label"><span className="label-text">Name</span></label>
            <input type="text"  name="name" defaultValue={data.name} placeholder="Enter plant name" className="input input-bordered w-full" />
          </div>
          
          {/* Photo */}
          <div>
            <label className="label"><span className="label-text">Photo</span></label>
            <input type="text" name="photoURL" defaultValue={data.photoURL} placeholder="Enter photo URL" className="input input-bordered w-full" />
          </div>

          {/* Category */}
          <div>
            <label className="label"><span className="label-text">Category</span></label>
            <select className="select select-bordered w-full" name="category" defaultValue={data.category}>
              <option>Succulent</option>
              <option>Herb</option>
              <option>Fern</option>
              <option>Flowering</option>
            </select>
          </div>

          {/* Care Level */}
          <div>
            <label className="label"><span className="label-text">Care Level</span></label>
            <select className="select select-bordered w-full" name="careLavel" defaultValue={data.careLavel}>
              <option>Easy</option>
              <option>Moderate</option>
              <option>Difficult</option>
            </select>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="label"><span className="label-text">Description</span></label>
            <textarea className="textarea textarea-bordered w-full" name="description" defaultValue={data.description} placeholder="Enter description"></textarea>
          </div>

          {/* Last Watered Date */}
          <div>
            <label className="label"><span className="label-text">Last Watered Date</span></label>
            <input type="date" name="lastWateredDate" defaultValue={data.lastWateredDate}  className="input input-bordered w-full" />
          </div>

          {/* Next Watering Date */}
          <div>
            <label className="label"><span className="label-text">Next Watering Date</span></label>
            <input type="date" name="nextWateredDate" defaultValue={data.nextWateredDate}  className="input input-bordered w-full" />
          </div>

          {/* Health Status */}
          <div>
            <label className="label"><span className="label-text">Health Status</span></label>
            <input type="text" name="healthStatus" defaultValue={data.healthStatus} placeholder="Enter Health Status" className="input input-bordered w-full" />
          </div>

          {/* User Email */}
          <div>
            <label className="label"><span className="label-text">User Email</span></label>
            <input type="email"  name="email" defaultValue={user.email} readOnly className="input input-bordered w-full" />
          </div>

          {/* User Name */}
          <div className="md:col-span-2">
            <label className="label"><span className="label-text">User Name</span></label>
            <input type="text" name="userName" defaultValue={user.displayName} readOnly className="input input-bordered w-full" />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 mt-4">
            <button type="submit" className="btn btn-success w-full text-white bg-green-900">Update Plant</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlantForm;
