import React from "react";
import Card from "./Card";

export default function Blogs({ data }) {
  const { title, subtitle, blogs } = data;
  return (
    <section id="blogs" className="min-h-screen bg-black  px-6 py-20">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          {title}
        </h2>

        <p className="text-gray-500 text-lg">{subtitle}</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {blogs.map((blog) => (
          <Card
            key={blog.id}
            img={blog.image}
            title={blog.title}
            description={blog.description}
          />
        ))}
      </div>
    </section>
  );
}
