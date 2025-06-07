import { useState, useEffect } from "react";
import { FaEye } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import { parse, compareAsc, isValid } from "date-fns";

const AllPlantsTable = () => {
  const initialPlants = useLoaderData(); // assume data is loaded properly
  const [plants, setPlants] = useState(initialPlants);
  const [sortKey, setSortKey] = useState("nextWateredDate");

  const safeParse = (dateStr) => {
    const parsed = parse(dateStr, "yyyy-MM-dd", new Date());
    return isValid(parsed) ? parsed : new Date(0);
  };

  // Sorting inside useEffect
  useEffect(() => {
    const sortedPlants = [...plants].sort((a, b) => {
      if (sortKey === "careLavel") {
        return a.careLavel.localeCompare(b.careLavel);
      }
      if (sortKey === "nextWateredDate") {
        return compareAsc(
          safeParse(a.nextWateredDate),
          safeParse(b.nextWateredDate)
        );
      }
      return 0;
    });
    setPlants(sortedPlants);
  }, [sortKey]);

  // Handler to trigger sorting
  const handleSortChange = (e) => {
    setSortKey(e.target.value);
  };

  return (
    <div className="px-6 py-12 bg-amber-50">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-green-900 mx-auto">
          All <span className="text-yellow-500">Plants</span>
        </h2>
        <select
          className="select select-bordered shadow-lg"
          onChange={handleSortChange}
          value={sortKey}
        >
          <option value="nextWateredDate">Sort by Next Watering Date</option>
          <option value="careLavel">Sort by Care Level</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full border border-yellow-400 rounded-lg bg-green-50">
          <thead className="text-green-800 text-md">
            <tr>
              <th>SL</th>
              <th>Name</th>
              <th>Category</th>
              <th>Health Status</th>
              <th>Care Level</th>
              <th>Next Watering Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="text-base-content">
            {plants?.map((plant,index) => (
              <tr key={plant._id} className="hover:bg-yellow-100 ">
                <td>{index+1}</td>
                <td>{plant.name}</td>
                <td>{plant.category}</td>
                <td>{plant.healthStatus}</td>
                <td>{plant.careLavel}</td>
                <td>{plant.nextWateredDate}</td>
                <td>
                  <Link to={`/plantdetails/${plant._id}`}>
                  <button className="btn btn-success btn-sm text-white gap-2">
                    <FaEye /> View Details
                  </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllPlantsTable;
