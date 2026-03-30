import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "Rahul Sharma",
    text: "Absolutely loved the quality! Delivery was super fast and packaging was premium. Highly recommended!",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Priya Verma",
    text: "The products are exactly as shown. Got amazing discounts during the sale. Will shop again for sure!",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text: "Top-notch quality and smooth shopping experience. This platform is doing a great job!",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 4,
    name: "Sachin Tendulkar",
    text: "Reliable service and great product range. Loved the experience. Keep it up!",
    img: "https://picsum.photos/103/103",
  },
];

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="py-10 mb-10 bg-gradient-to-b from-white to-gray-100 dark:from-slate-900 dark:to-slate-950">
      <div className="container px-4">
        
        {/* header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary font-medium">
            What our customers are saying 🇮🇳
          </p>

          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Testimonials
          </h1>

          <p data-aos="fade-up" className="text-xs text-gray-400">
            Real experiences from our happy customers across India
          </p>
        </div>

        {/* Testimonial cards */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((data) => (
              <div key={data.id} className="my-6">
                <div className="flex flex-col gap-4 shadow-xl py-8 px-6 mx-4 rounded-xl bg-white dark:bg-slate-700 relative group hover:scale-[1.02] transition duration-300">
                  
                  {/* image */}
                  <div className="mb-4 flex justify-center">
                    <img
                      src={data.img}
                      alt={data.name}
                      className="rounded-full w-20 h-20 border-4 border-primary/30 group-hover:scale-105 transition"
                    />
                  </div>

                  {/* content */}
                  <div className="flex flex-col items-center gap-4 text-center">
                    <p className="text-sm text-gray-500 dark:text-slate-300 leading-5">
                      "{data.text}"
                    </p>

                    <h1 className="text-lg font-bold text-black/80 dark:text-white">
                      {data.name}
                    </h1>
                  </div>

                  {/* quote icon */}
                  <p className="text-primary/10 text-8xl font-serif absolute top-0 right-2">
                    ”
                  </p>

                </div>
              </div>
            ))}
          </Slider>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;