import blogSectionImg from "../../assets/images/blogSectionImg.png";
import { useState, useEffect, useRef } from "react";
import BlogListing from "./BlogListing.jsx";
import { toast } from "react-toastify";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import { Navigation, HashNavigation } from "swiper/modules";
import { Navigate, useNavigate } from "react-router";

const Blog = () => {
  const selectRef = useRef(null);
  const [page, setPage] = useState(1);
  const [blogs, setBlogs] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [sortOption, setSortOption] = useState("createdAt:desc");

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAllBlogs();
    getTopThreeRecenllyAddedBlogs();
    sellingProducts();
  }, [sortOption, page]);

  const getAllBlogs = async () => {
    try {
      const query = { page, limit: 9, sort: sortOption };

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/blog/getAllBlogs`,
        { params: query,  headers: { "Cache-Control": "no-cache" }}
      );

      if (res.data.success) {
        setBlogs(res.data.data);
        setTotalPages(res.data.totalPages || 1);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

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

  const sellingProducts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/getBestSellingProducts`
      );

      if (res.data.success) {
        setProducts(res.data.data || []);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
    setPage(1);
  };

  const handlePageClick = (p) => setPage(p);

  return (
    <div className="w-full">
      <div className=" w-[80%] mx-auto pt-[80px] md:pt-[100px]">
        <div className="relative">
          <img
            src={blogSectionImg}
            className="h-[250px] sm:h-[300px] md:h-[350px] w-full object-center rounded-2xl object-cover"
            alt="Blog section"
          />
          <div className="flex flex-col gap-1 absolute top-[72%] md:top-[77%] bg-white pe-5 rounded-tr-2xl">
            <h2 className="font-belfast font-semibold text-[32px] md:text-[40px]">
              Blogs
            </h2>
            <p className="text-[#404040] font-[Poppins] text-[14px] md:text-[16px] leading-[140%]">
              <span>Home</span> <span>&gt;</span> <span>Blog</span>
            </p>
          </div>
        </div>

        <div className="pt-[60px] flex flex-col md:flex-row gap-8 w-full">
          <div className="w-full md:w-[30%] pt-2.5 ">
            <div>
              <div className="flex gap-2 md:gap-4">
                <p className="font-belfast text-sms md:text-base font-semibold text-[#018D43]">
                  Recent Articles
                </p>
                <hr className=" w-[150px] sm:w-[200px] md:w-[220px] border mt-3 border-[#D9D9D9]" />
              </div>

              <div className="flex flex-col items-start max-w-[310px] gap-4 mt-6">
                {recentBlogs.map((blog) => (
                  <div
                    key={blog._id}
                    className="flex justify-between gap-4 cursor-pointer"
                    onClick={() => navigate(`/blogDetails/${blog.blogSlug}`)}
                  >
                    <div>
                      <img
                        src={`${import.meta.env.VITE_IMG_URL}/${blog.blogImage}`}
                        className="w-[80px] h-[60px] rounded-lg object-cover"
                        alt={blog.blogTitle}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-[#161616] font-[Poppins] text-sm font-medium">
                        {blog.blogTitle}
                      </p>
                      <p className="font-[Poppins] leading-[130%] text-xs text-[#404040] line-clamp-2">
                        {blog.shortDescription}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex gap-4 mt-6 items-center">
                <p className="font-belfast text-base font-semibold text-[#018D43]">
                  Tags
                </p>
                <hr className="border mt-1 w-[220px] sm:w-[320px] border-[#D9D9D9]" />
              </div>

              <div className="flex flex-col gap-3 mt-6 ms-5 text-[#404040] font-[Poppins] text-sm">
                <p>Flavour Spices</p>
                <p>Garam</p>
                <p>Masala Powder</p>
                <p>Pulses</p>
                <p>Pulses Powder</p>
              </div>
            </div>

            <div>
              <div className="flex gap-2 md:gap-4 mt-4 items-center mb-6">
                <p className="font-belfast text-sm md:text-base font-semibold text-[#018D43]">
                  Best Seller
                </p>
                <hr className="border mt-1 w-[150px] sm:w-[210px] md:w-[261px] border-[#D9D9D9]" />
              </div>

              <div className="relative">
                <div className="absolute top-[85%] right-11 z-10">
                  <button
                    ref={prevRef}
                    className="w-11 h-11 flex items-center justify-center rounded-full border border-[#BFC2CC] cursor-pointer hover:bg-gray-100 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-4 h-4 text-[#161616]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>

                <div className="absolute top-[85%] right-0 z-10">
                  <button
                    ref={nextRef}
                    className="w-11 h-11 flex items-center justify-center rounded-full border border-[#BFC2CC] cursor-pointer hover:bg-gray-100 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-4 h-4 text-[#161616]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>

                <Swiper
                  spaceBetween={30}
                  hashNavigation={{ watchState: true }}
                  onInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.init();
                    swiper.navigation.update();
                  }}
                  modules={[Navigation, HashNavigation]}
                  className="mySwiper cursor-pointer"
                >
                  {products.map((product, index) => (
                    <SwiperSlide
                      key={index}
                      onClick={() => navigate(`/productDetails/${product._id}`)}
                    >
                      <img
                        src={`${import.meta.env.VITE_IMG_URL}/${product.image}`}
                        className="w-full cursor-pointer h-[250px] bg-[#F8F8F8] border border-[#F8F8F8] rounded-3xl object-contain"
                        alt={product.productName}
                      />
                      <div className="flex justify-between items-center mt-6">
                        <div className="font-[Poppins]">
                          <p className="font-medium text-md pb-1 text-[#161616]">
                            {product.productName}
                          </p>
                          <p className="font-medium text-[#018D43] text-[17px]">
                            ${product.discountedPrice}
                          </p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[70%]  flex flex-col gap-8">
            <div className="flex items-center justify-between flex-wrap pt-1 gap-3">
              <h2 className="font-belfast font-semibold xl:text-[24px] text-[#161616]">
                Featured Blogs
              </h2>

              <div className="flex items-center gap-1 pt-0.5">
                <span className="font-medium text-sm pt-0.2 text-[#BFC2CC]">
                  Sort By:
                </span>
                <div className="relative inline-block">
                  <select
                    ref={selectRef}
                    value={sortOption}
                    onChange={handleSortChange}
                    className="appearance-none bg-transparent rounded-md pr-6 font-[Poppins] text-sm text-[#000000] focus:outline-none cursor-pointer"
                  >
                    <option value="blogTitle:asc">A-Z</option>
                    <option value="blogTitle:desc">Z-A</option>
                    <option value="createdAt:desc">Default</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-1 pt-0.5 flex items-center">
                    <svg
                      className="w-4 h-4 text-[#FFFFFF] rounded-md bg-[#018D43]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="
                grid 
                grid-cols-1
                sm:grid-cols-2 
                lg:grid-cols-2 
                xl:grid-cols-3
                gap-x-6 gap-y-8
              "
            >
              {blogs.map((blog, index) => (
                <BlogListing blog={blog} key={index} />
              ))}
            </div>

            <div className="flex gap-2 items-center justify-start mt-4 flex-wrap">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (p) =>
                    p === 1 ||
                    p === totalPages ||
                    (p >= page - 1 && p <= page + 1)
                )
                .map((p, index, arr) => (
                  <div key={p}>
                    {index > 0 && arr[index - 1] !== p - 1 && (
                      <span className="px-2 text-gray-400">...</span>
                    )}
                    <button
                      onClick={() => handlePageClick(p)}
                      className={`w-8 h-8 cursor-pointer font-semibold font-[Poppins] flex items-center justify-center rounded-full ${
                        p === page
                          ? "bg-[#018D43] text-white"
                          : " hover:bg-gray-300"
                      }`}
                    >
                      {p}
                    </button>
                  </div>
                ))}

              {page < totalPages && totalPages > 1 && (
                <button
                  onClick={() => handlePageClick(page + 1)}
                  className="px-4 py-1 cursor-pointer rounded-full text-[#161616]"
                >
                  &gt;
                </button>
              )}

              {totalPages > 1 && (
                <button
                  onClick={() => handlePageClick(totalPages)}
                  className="px-4 py-1 border cursor-pointer border-[#BFC2CC] font-medium rounded-full text-sm font-[Poppins] transition"
                >
                  Last
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
