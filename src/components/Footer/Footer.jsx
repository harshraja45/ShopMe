import React from "react";
// import footerLogo from "../../assets/logo.png";
// import Banner from "../../assets/website/footer-pattern.jpg";
import { FiShoppingBag } from "react-icons/fi";
import { FaMapLocationDot } from "react-icons/fa6";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { IoCall } from "react-icons/io5";

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "Blog",
    link: "/#blog",
  },
];

const Footer = () => {
  return (
    <div className="text-white bg-gradient-to-b from-[#212529] to-[#111315] relative">
      
      {/* subtle top glow */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>

      <div className="container">
        <div data-aos="zoom-in" className="grid md:grid-cols-3 pb-32 pt-10">

          {/* company details */}
          <div className="py-8 px-4">
            <h1 className="sm:text-3xl text-xl font-bold mb-3 flex items-center gap-2">
              <FiShoppingBag size="30" className="text-primary" />
              ShopMe
            </h1>
            <p className="text-gray-400 leading-6">
              Discover quality products with seamless shopping experience.
              Fast delivery, secure payments, and exciting offers await you.
            </p>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">

            <div>
              <div className="py-8 px-4">
                <h1 className="text-xl font-bold mb-3 border-b border-gray-700 pb-1">
                  Important Links
                </h1>
                <ul className="flex flex-col gap-3">
                  {FooterLinks.map((link) => (
                    <li
                      className="cursor-pointer text-gray-300 hover:text-primary hover:translate-x-2 transition-all duration-300"
                      key={link.title}
                    >
                      <span className="relative after:content-[''] after:block after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                        {link.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="py-8 px-4">
                <h1 className="text-xl font-bold mb-3 border-b border-gray-700 pb-1">
                  Links
                </h1>
                <ul className="flex flex-col gap-3">
                  {FooterLinks.map((link) => (
                    <li
                      className="cursor-pointer text-gray-300 hover:text-primary hover:translate-x-2 transition-all duration-300"
                      key={link.title}
                    >
                      <span className="relative after:content-[''] after:block after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                        {link.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* social links */}
            <div>
              <div className="flex items-center gap-4 mt-6">
                <a href="#">
                  <FaInstagram className="text-3xl hover:text-primary hover:scale-110 transition duration-300" />
                </a>
                <a href="#">
                  <FaFacebook className="text-3xl hover:text-primary hover:scale-110 transition duration-300" />
                </a>
                <a href="#">
                  <FaLinkedin className="text-3xl hover:text-primary hover:scale-110 transition duration-300" />
                </a>
              </div>

              <div className="mt-6 text-gray-400">
                <div className="flex items-center gap-3 hover:text-white transition">
                  <FaMapLocationDot className="text-primary" />
                  <p>Bihar Patna</p>
                </div>

                <div className="flex items-center gap-3 mt-3 hover:text-white transition">
                  <IoCall className="text-primary" />
                  <p >Created By  Harsh Raja </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* bottom line */}
        <div className="text-center text-gray-500 pb-6 text-sm">
          © {new Date().getFullYear()} ShopMe. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default Footer;