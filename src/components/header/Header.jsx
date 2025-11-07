import React, { useEffect, useState, useRef } from "react";
import logo from "../../assets/images/logo.png";
import wishList from "../../assets/images/wishlist.svg";
import cart from "../../assets/images/cart.svg";
import profileIcon from "../../assets/images/profile.jpg";
import { NavLink, useNavigate } from "react-router-dom";
import CartModal from "../cartModal/CartModal.jsx";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/wishListContext.jsx";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState(null);

  const { cartItems, refreshCart, clearCart, removeItemFromCart } = useCart();
  const { wishListProducts, clearWishlist, getWishListProducts } =
    useWishlist();
  const navigate = useNavigate();

  const mobileMenuRef = useRef(null);

  const handleCartOpen = () => setIsCartOpen(true);
  const handleCartClose = () => setIsCartOpen(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setHasToken(Boolean(token));
    if (token) {
      getWishListProducts();
      refreshCart();
    }
  }, [cartItems.length, wishListProducts.length]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    clearCart();
    clearWishlist();
    window.dispatchEvent(new Event("clearWishlistOnLogout"));
    setHasToken(false);
    toast.success("Logged out successfully");
    navigate("/");
  };

  const confirmDeleteItem = (itemId) => {
    setDeleteItemId(itemId);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (deleteItemId) {
      await removeItemFromCart(deleteItemId);
      toast.success("Item removed from cart");
      refreshCart();
    }
    setShowConfirm(false);
    setDeleteItemId(null);
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
    setDeleteItemId(null);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest(".hamburger-btn")
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/aboutUs" },
    { name: "Blog", path: "/blogs" },
    { name: "Contact Us", path: "/contactUs" },
  ];

  return (
    <>
      <header className="w-full bg-white fixed z-[100] py-6">
        <div className="w-[80%] mx-auto font-[Poppins] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <NavLink to="/">
              <img
                src={logo}
                alt="logo"
                className="w-20 sm:w-24 md:w-28 lg:w-32 h-8 sm:h-10 md:h-12 object-contain rounded-lg"
              />
            </NavLink>
          </div>

          <nav className="hidden lg:flex items-center font-[Poppins] gap-3 lg:gap-9 text-[12px] sm:text-[10px] md:text-[12px] lg:text-[14px] text-[#161616]">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `transition ${
                    isActive
                      ? "border-b-2 border-black font-semibold text-[#161616]"
                      : "font-normal "
                  } `
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-2 md:gap-4 lg:gap-6">
            <div className="hidden md:flex items-center">
              <NavLink to="/wishList" className="relative">
                <img
                  src={wishList}
                  alt="wishlist"
                  className="cursor-pointer w-6 sm:w-8 md:w-9 lg:w-10 h-auto"
                />
                {wishListProducts.length > 0 && (
                  <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-green-600 text-white text-[10px] sm:text-[11px] md:text-[12px] font-semibold rounded-full px-[5px]">
                    {wishListProducts.length}
                  </span>
                )}
              </NavLink>

              <button onClick={handleCartOpen} className="relative">
                <img
                  src={cart}
                  alt="cart"
                  className="cursor-pointer w-6 sm:w-8 md:w-9 lg:w-10 h-auto"
                />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-green-600 text-white text-[10px] sm:text-[11px] md:text-[12px] font-semibold rounded-full px-[5px]">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </div>

            <div className="hidden md:flex items-center">
              {hasToken ? (
                <div className="flex items-center gap-3">
                  <img
                    src={profileIcon}
                    alt="Profile"
                    className="w-10 h-10 rounded-full cursor-pointer border border-gray-300 hover:border-green-600"
                    onClick={() => navigate("/profile")}
                  />
                  <button
                    onClick={handleLogout}
                    className="bg-[#EFEFEF] hover:bg-[#ddd] font-[Poppins] rounded-full px-5 py-2 text-[13px] lg:text-[14px] font-medium cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div
                  className="flex justify-between bg-[#EFEFEF] font-[Poppins] rounded-full
                  w-[100px] sm:w-[130px] md:w-[150px] lg:w-[220px] py-1 sm:py-1.5 pr-1"
                >
                  <button
                    onClick={() => navigate("/login")}
                    className="pl-4 sm:pl-5 lg:pl-8 text-[11px] sm:text-[12px] lg:text-[14px] font-medium cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => navigate("/register")}
                    className="px-4 sm:px-4 lg:px-7 py-1 sm:py-2 lg:py-3 text-center cursor-pointer rounded-full bg-white text-[11px] sm:text-[12px] lg:text-[14px] font-medium"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border border-gray-300 rounded-md hover:bg-gray-100 hamburger-btn"
            >
              {isOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            ref={mobileMenuRef}
            className="absolute top-13 md:top-16 left-0 w-full font-[Poppins] text-[12px] sm:text-[10px] md:text-[12px] lg:text-[14px] bg-white border-t border-gray-200 shadow-md flex flex-col items-center py-7 mt-7 space-y-3 lg:hidden z-50"
          >
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `transition ${
                    isActive
                      ? "border-b-2 border-black font-semibold"
                      : "font-normal "
                  } hover:text-[#161616]`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="flex items-center">
              <NavLink to="/wishList" className="relative">
                <img
                  src={wishList}
                  alt="wishlist"
                  className="cursor-pointer w-8 md:w-9 lg:w-10 h-auto"
                />
                {wishListProducts.length > 0 && (
                  <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-green-600 text-white text-[10px] sm:text-[11px] md:text-[12px] font-semibold rounded-full px-[5px]">
                    {wishListProducts.length}
                  </span>
                )}
              </NavLink>

              <button onClick={handleCartOpen} className="relative">
                <img
                  src={cart}
                  alt="cart"
                  className="cursor-pointer w-8 md:w-9 lg:w-10 h-auto"
                />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-green-600 text-white text-[10px] sm:text-[11px] md:text-[12px] font-semibold rounded-full px-[5px]">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </div>

            <div className="flex gap-2 mt-3">
              {hasToken ? (
                <div className="flex items-center gap-3 ps-5">
                  <img
                    src={profileIcon}
                    alt="Profile"
                    className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 hover:border-green-600"
                    onClick={() => {
                      setIsOpen(false);
                      navigate("/profile");
                    }}
                  />
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="bg-[#EFEFEF] hover:bg-[#ddd] font-[Poppins] rounded-full px-4 py-1 text-[12px] font-medium cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div
                  className="flex justify-between bg-[#EFEFEF] font-[Poppins] rounded-full
                  w-[130px] sm:w-[150px] md:w-[160px] py-1.5 pr-2"
                >
                  <button
                    onClick={() => {
                      navigate("/login");
                      setIsOpen(false);
                    }}
                    className="pl-4 text-[11px] sm:text-[12px] font-medium cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      navigate("/register");
                      setIsOpen(false);
                    }}
                    className="px-3 sm:px-4 py-1 text-center cursor-pointer rounded-full bg-white text-[11px] sm:text-[12px] font-medium"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {isCartOpen && (
        <CartModal
          open={isCartOpen}
          handleClose={handleCartClose}
          confirmDeleteItem={confirmDeleteItem}
          navigate={navigate}
          cartItems={cartItems}
          hasToken={hasToken}
        />
      )}

      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[200]">
          <div className="bg-white rounded-2xl w-[90%] sm:w-[400px] p-6 text-center shadow-lg font-[Poppins]">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 text-gray-800">
              Remove this item?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Are you sure you want to delete this product from your cart?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleCancelDelete}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-5 rounded-full text-sm sm:text-base transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="bg-[#EF4444] hover:bg-[#DC2626] text-white font-medium py-2 px-5 rounded-full text-sm sm:text-base transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
