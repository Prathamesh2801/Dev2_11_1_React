import React from "react";

export default function Card({ img, title, description }) {
  return (
    <>
      <div className="relative isolate overflow-hidden h-96 rounded-3xl shadow-md ">
        <div
          className={`absolute inset-0   bg-cover  bg-center -z-20`}
          style={{ backgroundImage: `url(${img})` }}
        />
        <div className={`absolute inset-0   bg-black/60  -z-10`} />
        <div className="h-full w-full p-4  flex flex-col items-center justify-evenly text-center ">
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-gray-400 text-md font-medium ">{description}</p>
          <button className="bg-black py-2 px-4 rounded-lg shadow-sm active:scale-90">
            Explore Now
          </button>
        </div>
      </div>
    </>
  );
}
