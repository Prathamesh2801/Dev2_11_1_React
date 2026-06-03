import React from "react";

export default function Gallery({ data }) {
  const { title, subtitle, galleries } = data;
  const [g1, g2, g3, g4] = galleries;
  return (
    <div id="gallery" className="bg-black/70 min-h-screen p-6 py-20">
      <div className="mx-auto max-w-3xl text-center ">
        <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          {title}
        </h2>
        <p className="mt-8 text-lg font-medium text-pretty text-gray-300 sm:text-xl/8">
          {subtitle}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px] p-6 ">
        <div className="md:row-span-2  relative  rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/60" />
          <img
            src={g1.image}
            alt={g1.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 p-6 text-white">
            <h3>{g1.title}</h3>
          </div>
        </div>
        <div className=" relative  rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/60" />
          <img
            src={g2.image}
            alt={g2.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 p-6 text-white">
            <h3>{g2.title}</h3>
          </div>
        </div>
        <div className="relative  rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/60" />
          <img
            src={g3.image}
            alt={g3.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 p-6 text-white">
            <h3>{g3.title}</h3>
          </div>
        </div>
        <div className=" md:col-span-2 relative  rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/60" />
          <img
            src={g4.image}
            alt={g4.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 p-6 text-white">
            <h3>{g4.title}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
