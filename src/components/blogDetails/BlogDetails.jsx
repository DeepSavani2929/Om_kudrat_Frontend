import React, { useEffect, useState } from "react";
import blogDetailsImg from "../../assets/images/blogdetailsimg.png";
import { useNavigate, useParams } from "react-router";
import { format } from "date-fns";
import DOMPurify from "dompurify";
import { Divider } from "@mui/material";
import note from "../../assets/images/note.png";
import { toast } from "react-toastify";
import axios from "axios";

const BlogDetails = () => {
  const params = useParams();
  const { blogSlug } = params;
  const [blogDetails, setBlogDetails] = useState({});
  const [otherBlogDetails, setOtherBlogDetails] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getBlogDeatils();
    otherBlogs();
  }, [blogSlug]);

  const getBlogDeatils = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/blog/getBlog/${blogSlug}`
      );

      if (res.data.success) {
        setBlogDetails(res.data.data);
        console.log(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const otherBlogs = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/blog/getOtherBlogs/${blogSlug}`
      );

      if (res.data.success) {
        setOtherBlogDetails(res.data.data);
        console.log(res.data.data);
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
        <div className="w-[80%] mx-auto pt-[80px] lg:pt-[100px] font-[Poppins]">
          <div className="relative">
            <img
              src={blogDetailsImg}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Blogs Detail
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>Blog</span>
              </p>
            </div>
          </div>

          <div className="my-10 md:my-18">
            <h1 className="text-2xl md:text-3xl xl:text-4xl mb-4 font-belfast font-semibold">
              {blogDetails.blogTitle}
            </h1>
            {blogDetails.createdAt ? (
              <span className="text-gray-500 font-regular font-[Poppins] leading-[140%] text-base">
                By Omkudrat.com |{" "}
                {format(new Date(blogDetails.createdAt), "MMM dd, yyyy")}
              </span>
            ) : (
              <span className="text-gray-400 text-sm">Loading...</span>
            )}

            <div className = "mt-8 font-regular font-[Poppins] leading-[140%] text-base">
              {blogDetails.shortDescription}
            </div>
            <div
              className="mt-5 space-y-7 w-full blogImg"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(blogDetails.content),
              }}
            ></div>
          </div>

          <div className="bg-[#EFEFEF] p-5 md:p-10 rounded-2xl">
            <h1 className="text-2xl font-belfast font-semibold">5 Comments</h1>
            <div>
              <div className="mt-10">
                <div className="flex flex-col">
                  <div className="flex flex-row gap-4 md:gap-10">
                    <div className="flex gap-3 items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        June 5, 2024
                      </p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        James Crader
                      </p>
                    </div>
                  </div>
                  <Divider className="!my-5 w-full md:w-1/3" />
                </div>
                <p className="text-gray-700 text-base">
                  Id semper risus in hendrerit gravida rutrum quisque non
                  tellus. Sed lectus vestibulum mattis ullamcorper. Amet
                  venenatis urna cursus eget nunc. Eu augue ut lectus arcu.
                  Fermentum iaculis eu non diam phasellus vestibulum lorem sed
                  risus.Amet venenatis urna cursus eget nunc.
                </p>
              </div>
              <div className="mt-10">
                <div className="flex flex-col w-full ">
                  <div className="flex flex-row gap-4  md:gap-10">
                    <div className="flex gap-3 items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        June 5, 2024
                      </p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        James Crader
                      </p>
                    </div>
                  </div>
                  <Divider className="!my-5 w-full md:w-1/3 " />
                </div>
                <p className="text-gray-700 text-base">
                  Id semper risus in hendrerit gravida rutrum quisque non
                  tellus. Sed lectus vestibulum mattis ullamcorper. Amet
                  venenatis urna cursus eget nunc. Eu augue ut lectus arcu.
                  Fermentum iaculis eu non diam phasellus vestibulum lorem sed
                  risus.Amet venenatis urna cursus eget nunc.
                </p>
              </div>
              <div className="mt-10">
                <div className="flex flex-col w-full ">
                  <div className="flex flex-row gap-4  md:gap-10">
                    <div className="flex gap-3 items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm items-center md:text-base">
                        June 5, 2024
                      </p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm items-center md:text-base">
                        James Crader
                      </p>
                    </div>
                  </div>
                  <Divider className="!my-5 w-full md:w-1/3" />
                </div>
                <p className="text-gray-700 text-base">
                  Id semper risus in hendrerit gravida rutrum quisque non
                  tellus. Sed lectus vestibulum mattis ullamcorper. Amet
                  venenatis urna cursus eget nunc. Eu augue ut lectus arcu.
                  Fermentum iaculis eu non diam phasellus vestibulum lorem sed
                  risus.Amet venenatis urna cursus eget nunc.
                </p>
              </div>
              <div className="mt-10">
                <div className="flex flex-col w-full ">
                  <div className="flex flex-row gap-4 md:gap-10">
                    <div className="flex gap-3 items-center ">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        June 5, 2024
                      </p>
                    </div>
                    <div className="flex gap-3 items-center ">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        James Crader
                      </p>
                    </div>
                  </div>
                  <Divider className="!my-5 w-full md:w-1/3" />
                </div>
                <p className="text-gray-700 text-base">
                  Id semper risus in hendrerit gravida rutrum quisque non
                  tellus. Sed lectus vestibulum mattis ullamcorper. Amet
                  venenatis urna cursus eget nunc. Eu augue ut lectus arcu.
                  Fermentum iaculis eu non diam phasellus vestibulum lorem sed
                  risus.Amet venenatis urna cursus eget nunc.
                </p>
              </div>
              <div className="mt-10">
                <div className="flex flex-col w-full">
                  <div className="flex flex-row gap-4 md:gap-10">
                    <div className="flex gap-3  items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        June 5, 2024
                      </p>
                    </div>
                    <div className="flex gap-3  items-center">
                      <img src={note} alt="note" />
                      <p className="font-semibold text-sm md:text-base">
                        James Crader
                      </p>
                    </div>
                  </div>
                  <Divider className="!my-5 w-full md:w-1/3" />
                </div>
                <p className="text-gray-700 text-base">
                  Id semper risus in hendrerit gravida rutrum quisque non
                  tellus. Sed lectus vestibulum mattis ullamcorper. Amet
                  venenatis urna cursus eget nunc. Eu augue ut lectus arcu.
                  Fermentum iaculis eu non diam phasellus vestibulum lorem sed
                  risus.Amet venenatis urna cursus eget nunc.
                </p>
              </div>
            </div>
            <div className="w-full mt-10">
              <h1 className="text-2xl font-belfast font-semibold">
                Leave Comment
              </h1>
              <form
                className="w-full flex flex-col gap-4 md:gap-6 mt-7"
                action=""
              >
                <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                  <input
                    className="w-full h-12 rounded-full ps-5 bg-transparent outline-[#018D43] border border-gray-300 placeholder:text-gray-600"
                    type="text"
                    placeholder="Your Name*"
                  />
                  <input
                    className="w-full h-12 rounded-full ps-5 bg-transparent outline-[#018D43] border border-gray-300 placeholder:text-gray-600"
                    type="text"
                    placeholder="Your Email*"
                  />
                </div>
                <textarea
                  className="w-full min-h-52 rounded-3xl p-5 bg-transparent outline-[#018D43] border border-gray-300 placeholder:text-gray-600"
                  name="message"
                  id="message"
                  placeholder="Message"
                ></textarea>
                <button className="px-7 cursor-pointer  py-3 bg-[#018D43] text-white rounded-full w-fit">
                  Post Comment
                </button>
              </form>
            </div>
          </div>

          <div className="my-14 xl:mt-18">
            <h1 className="text-3xl xl:text-3xl font-belfast font-semibold mb-5 xl:mb-10">
              Other Blogs
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 items-stretch">
              {otherBlogDetails.map((blog) => {
                return (
                  <div
                    key={blog._id}
                    className="flex flex-col gap-4 relative cursor-pointer w-full h-full sm:max-w-[350px] md:max-w-[400px] rounded-3xl "
                    onClick={() => {
                      navigate(`/blogDetails/${blog._id}`);
                    }}
                  >
                    <div>
                      <img
                        className="w-full h-[200px] sm:h-[220px] md:h-[230px] rounded-3xl object-cover"
                        src={`${import.meta.env.VITE_IMG_URL}/${
                          blog.blogImage
                        }`}
                        alt={blog.blogTitle}
                      />
                    </div>

                    <div className="font-[Poppins] flex flex-col justify-between flex-grow p-1">
                      <div>
                        <p className="text-[#161616] font-medium text-[18px] sm:text-[20px] pb-1 leading-snug">
                          {blog.blogTitle}
                        </p>

                        <p className="text-[#404040] text-[13px] sm:text-[14px] leading-[1.4] pt-2 line-clamp-3 overflow-hidden text-ellipsis">
                          {blog.shortDescription}....
                        </p>
                      </div>

                      <button className="text-[#FFFFFF] cursor-pointer w-[117px] border mt-5 border-[#018D43] rounded-full py-2.5 px-3 font-[Poppins] font-medium text-sm bg-[#018D43]">
                        Read More
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetails;
