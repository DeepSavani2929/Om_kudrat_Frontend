import { useNavigate } from "react-router";

const BlogListing = ({ blog }) => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col gap-4 relative cursor-pointer w-full sm:max-w-[350px] md:max-w-[400px] h-full bg-white"
      onClick={() => navigate(`/blogDetails/${blog.blogSlug}`)}
    >
      <div className="flex-shrink-0">
        <img
          className="w-full h-[200px] sm:h-[220px] md:h-[230px] rounded-3xl object-cover"
          src={`${import.meta.env.VITE_IMG_URL}/${blog.blogImage}`}
          alt={blog.blogTitle}
        />
      </div>

      <div className="font-[Poppins] flex flex-col justify-between flex-grow">
        <div>
          <p className="text-[#161616] font-medium text-[18px] sm:text-[20px] pb-1 leading-snug">
            {blog.blogTitle}
          </p>

          <p className="text-[#404040] text-[13px] sm:text-[14px] leading-[1.4] pt-2 line-clamp-3 overflow-hidden text-ellipsis">
            {blog.shortDescription}....
          </p>
        </div>

        <div>
          <button className="text-[#FFFFFF] cursor-pointer w-[117px] border mt-5 border-[#018D43] rounded-full py-2.5 px-3 font-[Poppins] font-medium text-sm bg-[#018D43]">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogListing;
