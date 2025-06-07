import {  FaLeaf, FaHandsHelping  } from 'react-icons/fa';
import { PiPottedPlantLight } from "react-icons/pi";

const services = [
  {
    icon: <PiPottedPlantLight className="text-4xl text-green-400" />,
    title: "Plant Gallery",
    description: "Explore an ever-expanding plant database featuring care guides, lighting needs, and growth advice.",
  },
  {
    icon: <FaLeaf className="text-4xl text-lime-500" />,
    title: "Plant Care Guidance",
    description: "Access expert tips and personalized care instructions to help your plants thrive.",
  },
  {
    icon: <FaHandsHelping className="text-4xl text-yellow-400" />,
    title: "Customer Support",
    description: "Need help? Our friendly team is here to assist with any plant or order-related queries.",
  },
];

const OurServices = () => {
  return (
    <section className="bg-gray-100 py-12 px-6 text-center">
      <h2 className="text-3xl font-bold text-green-700 mb-8">Our Services</h2>
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-green-50 hover:bg-green-100 transition p-6 rounded-xl shadow w-full md:w-72"
          >
            <div className="mb-4 flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold text-green-700 mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurServices;
