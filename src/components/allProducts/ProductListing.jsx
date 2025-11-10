import { useNavigate } from "react-router";

const ProductListing = ({ product }) => {
  const navigate = useNavigate();

  const showProductDetails = (productSlug) => {
    navigate(`/productDetails/${productSlug}`);
  };

  return (
    <>
      <div
        className="flex flex-col gap-4 relative cursor-pointer"
        onClick={() => showProductDetails(product.productSlug)}
      >
        <div>
          <img
            className="w-[304px] h-[304px] rounded-3xl"
            src={`${import.meta.env.VITE_IMG_URL}/${product.image}`}
            alt=""
          />
        </div>

        <div className="font-[Poppins]">
          <p className="text-[#161616] font-medium text-[20px] pb-1">
            {product.productName}
          </p>
          <p className="font-[Poppins] text-xs font-regular text-[#BFC2CC] line-through">
            ${product.price}
          </p>
          <p className="text-[#018D43] font-[Poppins] font-medium text-[18px]">
            ${product.discountedPrice}
          </p>
        </div>
        <p
          className="absolute top-3 left-3 z-30 
              w-10 h-10 flex items-center justify-center 
              text-[10px] font-[Poppins] font-semibold 
              text-white bg-[#FD7745] rounded-full"
        >
          SALE !
        </p>
        <div></div>
      </div>
    </>
  );
};

export default ProductListing;
