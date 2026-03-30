import React from "react";
import BannerImg from "../../assets/4547829.jpg";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-950">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">

          {/* image section */}
          <div data-aos="zoom-in" className="relative">
            <img
              src={BannerImg}
              alt=""
              className="max-w-[400px] h-[350px] w-full mx-auto object-cover rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
            {/* subtle glow */}
            <div className="absolute inset-0 bg-primary/10 rounded-xl blur-xl -z-10"></div>
          </div>

          {/* text details section */}
          <div className="flex flex-col justify-center gap-6 sm:pt-0">
            <h1
              data-aos="fade-up"
              className="text-3xl sm:text-4xl font-bold leading-tight"
            >
              Winter Sale upto{" "}
              <span className="text-primary">50% Off</span>
            </h1>

            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 tracking-wide leading-6"
            >
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque
              reiciendis inventore iste ratione ex alias quis magni at optio
            </p>

            <div className="flex flex-col gap-4">

              <div
                data-aos="fade-up"
                className="flex items-center gap-4 group"
              >
                <GrSecure className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-violet-100 dark:bg-violet-400 group-hover:scale-110 transition duration-300" />
                <p className="group-hover:text-primary transition">
                  Quality Products
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="flex items-center gap-4 group"
              >
                <IoFastFood className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-orange-100 dark:bg-orange-400 group-hover:scale-110 transition duration-300" />
                <p className="group-hover:text-primary transition">
                  Fast Delivery
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="flex items-center gap-4 group"
              >
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-green-100 dark:bg-green-400 group-hover:scale-110 transition duration-300" />
                <p className="group-hover:text-primary transition">
                  Easy Payment method
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="flex items-center gap-4 group"
              >
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-yellow-100 dark:bg-yellow-400 group-hover:scale-110 transition duration-300" />
                <p className="group-hover:text-primary transition">
                  Get Offers
                </p>
              </div>

            </div>

            {/* CTA Button */}
            <div data-aos="fade-up">
              <button className="mt-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition-transform duration-300">
                Shop Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;