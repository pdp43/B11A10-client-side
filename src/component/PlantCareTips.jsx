import { FaTint, FaSun, FaSeedling } from 'react-icons/fa';

const PlantCareTips = () => {
  const tips = [
    {
      icon: <FaTint className="text-4xl text-blue-400" />,
      title: "Water Wisely",
      description: "Too much water can be as damaging as too little—always check the soil's moisture first.",
    },
    {
      icon: <FaSun className="text-4xl text-yellow-400" />,
      title: "Light Matters",
      description: "Position your plants based on how much sunlight they thrive in: direct, indirect, or minimal.",
    },
    {
      icon: <FaSeedling className="text-4xl text-green-800" />,
      title: "Repot Regularly",
      description: "Give your plants a new home once a year or when they become root-bound",
    },
  ];

  return (
    <div className="bg-green-100 py-10 px-4 text-center">
      <h2 className="text-3xl font-bold text-green-800">
        Plant Care <span className="text-yellow-500">Tips 🌿</span>
      </h2>
      <div className="mt-8 flex flex-col md:flex-row gap-6 justify-center items-center">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="bg-green-800 text-white p-6 rounded-xl shadow-md w-full md:w-80 text-center hover:bg-green-400"
          >
            <div className="mb-4 flex justify-center">{tip.icon}</div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">{tip.title}</h3>
            <p className="text-sm">{tip.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlantCareTips;
