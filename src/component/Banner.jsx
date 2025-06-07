import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Banner = () => {

    const settings = {
    dots: true,
    infinite: true,
    speed: 200,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
  };

  const slides = [
    {
      title: "Bring Nature Home – Explore Our Beautiful Plant Collection",
      description: "Discover a curated selection of vibrant houseplants and garden favorites that breathe life into any space. Perfect for beginners and seasoned plant lovers alike.",
      image: "/images/download (1).jpeg",
    },
    {
      title: "Green Up Your Space – Shop Indoor & Outdoor Plants Today",
      description: "Transform your home or garden with lush greenery. From low-maintenance succulents to stunning statement plants, we’ve got the perfect plant for every corner.",
      image: "/images/download.jpeg",
    },
    {
      title: "From Our Garden to Yours – Fresh, Lush, and Thriving Plants",
      description: "We grow with care so your plants arrive healthy, happy, and ready to thrive. Explore our handpicked collection and bring the joy of gardening to your doorstep.",
      image: "/images/download (6).jpeg",
    },
    
  ];

    return (
      <div className="w-full  bg-green-100 ">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div className=" w-[90%] mx-auto  flex flex-col lg:flex-row items-center justify-between p-6 gap-6">
              
              <div className="flex-1 text-left">
                <h2 className="text-5xl font-bold mb-7 text-base-content">{slide.title}</h2>
                <p className="text-lg text-gray-600">{slide.description}</p>
              </div>

          
              <div className="flex-1 mb-12 mt-5">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-[350px] object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
    );
};

export default Banner;