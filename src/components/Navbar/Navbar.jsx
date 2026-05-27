import React from 'react';
import logo from '../../assets/logo (1).png';
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode";

// Menu
const Menu = [
  { id: 1, name: "Home", link: "#" },
  { id: 2, name: "Shop", link: "#" },
  { id: 3, name: "About", link: "#" },
  { id: 4, name: "Contact", link: "#" },
];

// Dropdown
const dropdownLinks = [
  { id: 1, name: "Trending", link: "#" },
  { id: 2, name: "Best Sellers", link: "#" },
  { id: 3, name: "Top Rated", link: "#" },
];

const Navbar = () => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-800 dark:text-white duration-200 relative z-40">

      {/* Upper Navbar */}
      <div className="bg-orange-200 dark:bg-slate-950 dark:text-white py-3 sm:py-0">
        <div className="container flex justify-between items-center">

          {/* Logo */}
          <a href="#" className="font-bold text-2xl sm:text-3xl flex items-center gap-2 text-black dark:text-white">
            <img src={logo} alt="logo" className="w-10" />
            Bithi
          </a>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Search */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search for products"
                className="w-[200px] group-hover:w-[300px] transition-all duration-300 border border-gray-300 dark:border-gray-500
               dark:bg-gray-800 rounded-full px-2 py-1 focus:outline-none focus:border-orange-300 bg-white dark:bg-gray-700 dark:text-white"
              />
              <IoMdSearch className="text-gray-500 dark:text-gray-300 group-hover:text-orange-300 absolute top-1/2 -translate-y-1/2 right-3" />
            </div>

            {/* Order Button */}
            <button
              onClick={() => alert('Order not available yet!')}
              className="bg-gradient-to-r from-orange-400 to-orange-600 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
            >
              <span className="group-hover:block hidden">Order Now</span>
              <FaCartShopping className="text-xl" />
            </button>

            {/* Dark Mode */}
            <DarkMode />

          </div>
        </div>
      </div>

      {/* Lower Navbar */}
      <div className="flex justify-center">
        <ul className="sm:flex hidden items-center dark:text-white">

          {/* Menu Items */}
          {Menu.map((data) => (
            <li key={data.id}>
              <a
                href={data.link}
                className="inline-block px-4 text-gray-900 dark:text-gray-100 hover:text-orange-400 duration-200"
              >
                {data.name}
              </a>
            </li>
          ))}

          {/* Dropdown */}
          <li className="group relative">
            <a href="#" className="flex items-center gap-[2px] py-2 text-gray-900 dark:text-gray-100">
              Trending Products
              <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
            </a>

            {/* Dropdown menu */}
            <div className="absolute left-0 top-full hidden group-hover:block text-black w-[150px] bg-white dark:bg-gray-800 rounded-md shadow-lg">
              <ul>
                {dropdownLinks.map((data) => (
                  <li key={data.id}>
                    <a
                      href={data.link}
                      className="block px-3 py-2 hover:bg-orange-300 dark:hover:bg-gray-700 dark:text-white"
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>

        </ul>
      </div>

    </div>
  );
};

export default Navbar;