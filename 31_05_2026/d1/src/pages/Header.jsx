import React from "react";
import Logo from "../assets/image/logo.jpg";
export default function Header() {
  return (
    <div className="w-full h-20 p-4 flex items-center justify-around bg-black text-white">
      <div>
        <img
          src={Logo}
          alt=""
          className="h-12 w-12 rounded-full border-2 border-white"
        />
      </div>
      <menu className="flex items-center justify-evenly w-1/3 text-xl font-semibold ">
        <li>HOME</li>
        <li>FEATURES</li>
        <li>BLOG</li>
      </menu>
      <div className=" w-1/3 flex items-center justify-center text-black space-x-3">
        <input
          type="search"
          name=""
          id=""
          className="bg-white p-2 rounded-2xl"
        />
        <button className=" px-4 py-1 rounded-2xl  text-white border border-amber-700 active:scale-95">
          Search
        </button>
      </div>
    </div>
  );
}
