import React from "react";

const Subscribe = () => {
  return (
    <div
      data-aos="zoom-in"
      className="mb-20 bg-gradient-to-r from-slate-700 to-slate-900 dark:from-gray-800 dark:to-gray-900 text-white relative overflow-hidden"
    >
      
      {/* background glow */}
      <div className="absolute inset-0 bg-primary/10 blur-2xl"></div>

      <div className="container backdrop-blur-sm py-12 px-4 relative z-10">
        <div className="space-y-6 max-w-xl mx-auto text-center sm:text-left">
          
          <h1 className="text-2xl sm:text-4xl font-semibold leading-snug">
            Get Notified About{" "}
            <span className="text-primary">New Products</span>
          </h1>

          {/* input + button */}
          <div className="flex flex-col sm:flex-row gap-3">
            
            <input
              data-aos="fade-up"
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-full outline-none text-black focus:ring-2 focus:ring-primary transition"
            />

            <button
              data-aos="fade-up"
              className="bg-primary hover:scale-105 transition-transform duration-300 px-6 py-3 rounded-full font-medium shadow-md"
            >
              Subscribe
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Subscribe;