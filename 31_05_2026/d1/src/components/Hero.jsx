import React from "react";

export default function Hero({
  title,
  description,
  buttonText,
  image,
  reverse,
}) {
  return (
    <div
      className={`w-full h-full flex ${reverse && " flex-row-reverse"} items-center justify-evenly bg-indigo-300 border border-indigo-700 p-8 rounded-2xl`}
    >
      <div className="w-1/3 h-[70%] flex flex-col text-center items-center justify-center gap-4">
        <h2 className="text-5xl font-bold">{title}</h2>

        <p className="text-lg">{description}</p>

        <button className="text-lg bg-indigo-700 text-white px-4 py-2 rounded-xl">
          {buttonText}
        </button>
      </div>

      <div className="w-1/2 h-[80%] rounded-2xl overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
