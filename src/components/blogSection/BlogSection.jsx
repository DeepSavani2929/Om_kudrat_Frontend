import axios from "axios";
import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const BlogSection = () => {
  const [recentBlogs, setRecentBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getTopThreeRecenllyAddedBlogs();
  }, []);

  const getTopThreeRecenllyAddedBlogs = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/blog/getTopThreeRecentBlogs`
      );

      if (res.data.success) {
        setRecentBlogs(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[130px] font-[Poppins]">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-0 mb-8">
            <h2 className="text-2xl lg:text-3xl font-semibold text-gray-800 font-belfast">
              From Our Blog
            </h2>
            <p className="text-gray-600 w-full lg:w-[49%] text-sm md:text-base lg:text-end leading-relaxed">
              Explore our blog to discover the benefits of various spices,
              gardening tips, and delicious recipes that showcase the vibrant
              tastes of our products.
            </p>
          </div>

          <div className="w-full grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-10">
            {recentBlogs.map((blog) => {
              return (
                <div key={blog._id} className="rounded-2xl h-fit">
                  <img
                    onClick={() => navigate(`/blogDetails/${blog.blogSlug}`)}
                    className="h-[368px] w-[100%] object-cover rounded-2xl cursor-pointer"
                    src={`${import.meta.env.VITE_IMG_URL}/${blog.blogImage}`}
                    alt={blog.blogTitle}
                  />
                  <p
                    onClick={() => navigate(`/blogDetails/${blog._id}`)}
                    className="font-semibold text-xl mt-4 mb-2 line-clamp-2 font-[BelfastGrotesk] cursor-pointer"
                  >
                    {blog.shortDescription}
                  </p>
                  <span className="text-gray-500 text-sm">
                    By Omkudrat.com |{" "}
                    {format(new Date(blog.createdAt), "MMM dd, yyyy")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogSection;
