import BlogCard from "./BlogCard";

import { blogs } from "../data/blogs";

const BlogSection = () => {
  return (
    <section className="section">
      <h2 className="section-title">Latest Blogs</h2>

      <div className="blog-container">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            title={blog.title}
            description={blog.description}
          />
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
