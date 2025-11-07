import React, { useEffect, useState } from "react";
import product from "../../assets/images/product.jpg";
import closecircle from "../../assets/images/closecircle.png";
import { toast } from "react-toastify";
import SellingProducts from "../bestSellingProducts/SellingProducts";
import { NavLink } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import axiosInstance from "../../api/axiosInstance";

const CartDetails = () => {
  const [cartItems, setCartItems] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  useEffect(() => {
    getCartItems();
  }, []);

  const getCartItems = async () => {
    try {
      const res = await axiosInstance.get(
        `/cart/getAllProductsAvailableInCart`
      );

      if (res.data.success) {
        setCartItems(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error("Error fetching cart items:", error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleDeleteClick = (productId) => {
    setSelectedProductId(productId);
    setConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedProductId) {
      await deleteProductFromTheCart(selectedProductId);
      setConfirmDelete(false);
      setSelectedProductId(null);
    }
  };

  const handleCancelDelete = () => {
    setConfirmDelete(false);
    setSelectedProductId(null);
  };

  const deleteProductFromTheCart = async (productId) => {
    try {
      const res = await axiosInstance.delete(
        `/cart/deleteProductFromTheCart/${productId}`
      );

      if (res.data.success) {
        getCartItems();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const subTotal = cartItems.reduce(
    (acc, item) => acc + item.discountedPrice * item.quantity,
    0
  );

  const total = subTotal + 32.12 + 32.12;

  const incrementQty = async (productId) => {
    try {
      const res = await axiosInstance.put(
        `/cart/incrementQuantity/${productId}`,
        {}
      );

      if (res.data.success) {
        getCartItems();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const decrementQty = async (productId) => {
    try {
      const res = await axiosInstance.put(
        `/cart/decrementQuantity/${productId}`,
        {}
      );

      if (res.data.success) {
        getCartItems();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <div className="w-full ">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={product}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Cart Detail
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>cart</span>
              </p>
            </div>
          </div>

          <div className="pt-[100px] flex flex-col xl:flex-row gap-8 lg:gap-10">
            <div className="flex flex-col w-full xl:w-[70%]">
              <h3 className="font-belfast font-semibold text-xl sm:text-2xl pb-5 sm:pb-7">
                Shopping bag
              </h3>

              <TableContainer
                sx={{
                  overflowX: "auto",
                  borderRadius: "12px",
                  scrollbarWidth: "thin",
                  "&::-webkit-scrollbar": {
                    height: "6px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#ccc",
                    borderRadius: "3px",
                  },
                }}
              >
                <Table sx={{ minWidth: 600 }} aria-label="shopping cart table">
                  <TableBody>
                    {cartItems.map((product) => (
                      <TableRow
                        key={product._id}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                          display: { xs: "block", sm: "table-row" },
                          borderBottom: { xs: "1px solid #eee", sm: "none" },
                          mb: { xs: 2, sm: 0 },
                        }}
                      >
                        <TableCell
                          component="th"
                          scope="row"
                          className="!py-4 !ps-0"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: { xs: 1.5, sm: 2 },
                            flexWrap: "wrap",
                            justifyContent: {
                              xs: "flex-start",
                              sm: "flex-start",
                            },
                          }}
                        >
                          <img
                            src={closecircle}
                            alt="remove"
                            onClick={() => handleDeleteClick(product.productId)}
                            className="cursor-pointer"
                            style={{
                              width: "20px",
                              height: "20px",
                              flexShrink: 0,
                            }}
                          />

                          <img
                            src={`${import.meta.env.VITE_IMG_URL}/${product.image}`}
                            alt={product.productName}
                            style={{
                              width: "clamp(50px, 15vw, 90px)",
                              height: "clamp(50px, 15vw, 90px)",
                              borderRadius: "12px",
                              objectFit: "cover",
                              flexShrink: 0,
                            }}
                          />

                          <p
                            className="font-belfast font-semibold text-[#161616]"
                            style={{
                              fontSize: "clamp(0.75rem, 2.5vw, 1rem)",
                              maxWidth: "150px",
                              wordBreak: "break-word",
                            }}
                          >
                            {product.productName}
                          </p>
                        </TableCell>

                        <TableCell
                          align="center"
                          className="!ps-2 sm:!ps-6 md:!ps-10"
                        >
                          <p
                            className="font-[Poppins] font-medium text-[#404040]"
                            style={{
                              fontSize: "clamp(0.75rem, 2.2vw, 1rem)",
                            }}
                          >
                            ${product.discountedPrice}
                          </p>
                        </TableCell>

                        <TableCell align="center">
                          <div className="flex items-center justify-between mx-auto gap-3 w-[110px] sm:w-[132px] bg-[#EFEFEF] border border-[#EFEFEF] px-2 sm:px-3 py-1 rounded-full">
                            <IconButton
                              size="small"
                              onClick={() => decrementQty(product.productId)}
                              sx={{ color: "#018D43" }}
                            >
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <p className="font-[Poppins] font-semibold text-sm sm:text-base text-[#000000]">
                              {product.quantity}
                            </p>
                            <IconButton
                              size="small"
                              onClick={() => incrementQty(product.productId)}
                              sx={{ color: "#018D43" }}
                            >
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </div>
                        </TableCell>

                        <TableCell align="right" className="!pe-0">
                          <p className="font-[Poppins] text-sm sm:text-base font-medium text-[#018D43]">
                            $
                            {(
                              product.discountedPrice * product.quantity
                            ).toFixed(2)}
                          </p>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>

            <div className="w-full xl:w-[30%] flex flex-col">
              <h3 className="font-belfast font-semibold text-xl sm:text-2xl pb-5 sm:pb-7">
                Cart Totals
              </h3>

              <div className="bg-[url('/images/cartDetailsbg.png')] font-[Poppins] bg-no-repeat bg-cover bg-center text-[#161616] flex flex-col justify-center py-12 sm:py-16 md:py-20 px-5 sm:px-7 md:px-9 rounded-3xl min-h-[550px] sm:min-h-[600px] md:min-h-[650px]">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-sm sm:text-base">Subtotal</p>
                    <p className="font-medium text-lg sm:text-2xl">
                      ${subTotal.toFixed(2)}
                    </p>
                  </div>

                  <hr className="border border-[#D9D9D980] h-[1px]" />

                  <div className="flex flex-col gap-3 sm:gap-4">
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-sm sm:text-base">
                        Includes CGST
                      </p>
                      <p className="font-medium text-[16px] sm:text-[20px]">
                        $32.12
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-sm sm:text-base">
                        Includes SGST
                      </p>
                      <p className="font-medium text-[16px] sm:text-[20px]">
                        $32.12
                      </p>
                    </div>
                  </div>

                  <hr className="border border-[#D9D9D980] h-[1px]" />

                  <div className="flex justify-between items-center pb-3 sm:pb-5">
                    <p className="font-medium text-sm sm:text-base">Total</p>
                    <p className="font-semibold text-lg sm:text-2xl text-[#018D43]">
                      ${total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <hr className="border border-[#D9D9D980] h-[1px] my-4 sm:my-5" />

                <div className="flex flex-col gap-3 sm:gap-4 py-4 sm:py-6">
                  <p className="font-medium text-sm sm:text-base">
                    Have a gift card?
                  </p>
                  <div className="flex flex-col xs:flex-row gap-3 sm:gap-4">
                    <input
                      type="text"
                      placeholder="Gift card number"
                      className="font-medium text-sm sm:text-base border border-[#BFC2CC] rounded-full py-3 ps-6 sm:ps-8 outline-none bg-[#FFFFFF] text-[#404040] flex-1"
                    />
                    <button className="text-[#FFFFFF] bg-[#018D43] cursor-pointer px-5 sm:px-7 py-3 sm:py-4 text-sm sm:text-base font-medium border border-[#018D43] rounded-full whitespace-nowrap">
                      Apply
                    </button>
                  </div>
                </div>

                <hr className="border border-[#D9D9D980] h-[1px] my-4 sm:my-5" />

                <div>
                  <NavLink to="/checkout">
                    <button className="text-center w-full py-3 sm:py-4 text-[#FFFFFF] font-medium text-sm sm:text-base cursor-pointer bg-[#018D43] border border-[#018D43] rounded-full">
                      Proceed to Checkout
                    </button>
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-[80px] md:pt-[100px]">
        <SellingProducts />
      </div>

      <Dialog open={confirmDelete} onClose={handleCancelDelete}>
        <DialogTitle
          sx={{ fontWeight: 600, fontFamily: "belfast", color: "#161616" }}
        >
          Confirm Deletion
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            className="!font-[Poppins]"
            sx={{ color: "#555", fontSize: "0.95rem" }}
          >
            Are you sure you want to remove this item from your cart?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            className="!font-[Poppins]"
            onClick={handleCancelDelete}
            variant="outlined"
            sx={{
              color: "#161616",
              borderColor: "#BFC2CC",
              borderRadius: "9999px",
              textTransform: "none",
              px: 3,
              py: 0.7,
            }}
          >
            Cancel
          </Button>
          <Button
            className="!font-[Poppins]"
            onClick={handleConfirmDelete}
            variant="contained"
            sx={{
              backgroundColor: "#E53935",
              "&:hover": { backgroundColor: "#D32F2F" },
              color: "#fff",
              fontWeight: 600,
              borderRadius: "9999px",
              textTransform: "none",
              px: 3,
              py: 0.7,
              boxShadow: "none",
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CartDetails;
