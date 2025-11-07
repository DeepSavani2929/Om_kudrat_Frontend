import React, { useEffect, useState } from "react";
import placeorderbg from "../../assets/images/placeorderbg.png";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import SellingProducts from "../bestSellingProducts/SellingProducts";
import deleteIcon from "../../assets/images/delete.png";
import { useNavigate } from "react-router";
import { useWishlist } from "../context/wishListContext.jsx";

const WishList = () => {
  const navigate = useNavigate();
  const { wishListProducts, getWishListProducts, removeItemFromWishlist } =
    useWishlist();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      navigate("/login");
      return;
    }
    getWishListProducts();
  }, [navigate, getWishListProducts]);

  const handleDeleteClick = (productId) => {
    setSelectedProductId(productId);
    setConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedProductId) {
      await removeItemFromWishlist(selectedProductId);
      setConfirmDelete(false);
      setSelectedProductId(null);
    }
  };

  const handleCancelDelete = () => {
    setConfirmDelete(false);
    setSelectedProductId(null);
  };

  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={placeorderbg}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Checkout
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>Wishlist</span>
              </p>
            </div>
          </div>

          <div className="pt-[80px]">
            <p className="pb-4 font-belfast font-semibold text-xl sm:text-2xl text-[#161616]">
              My Wishlist
            </p>

            {wishListProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[300px] text-center bg-white rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-2xl sm:text-3xl font-belfast font-semibold text-gray-700 mb-2">
                  Your wishlist is empty 💔
                </h3>
                <p className="text-gray-500 text-base sm:text-lg font-[Poppins]">
                  Add some products you love to see them here later!
                </p>
              </div>
            ) : (
              <Box
                sx={{
                  width: "100%",
                  overflowX: "auto",
                }}
              >
                <TableContainer
                  component={Paper}
                  sx={{
                    boxShadow: "none",
                    minWidth: {
                      xs: 280,
                      sm: 350,
                      md: 500,
                      lg: 700,
                      xl: 900,
                    },
                    borderRadius: { xs: "8px", md: "12px" },
                  }}
                >
                  <Table
                    sx={{
                      minWidth: {
                        xs: 280,
                        sm: 350,
                        md: 500,
                        lg: 700,
                        xl: 900,
                      },
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell
                          className="!px-0 !font-[Poppins]"
                          sx={{
                            fontWeight: 400,
                            color: "#404040",
                            fontSize: {
                              xs: "12px",
                              sm: "14px",
                              md: "16px",
                            },
                            whiteSpace: "nowrap",
                          }}
                        >
                          Products
                        </TableCell>
                        <TableCell
                          align="left"
                          className="!font-[Poppins]"
                          sx={{
                            fontWeight: 400,
                            color: "#404040",
                            fontSize: {
                              xs: "12px",
                              sm: "14px",
                              md: "16px",
                            },
                            whiteSpace: "nowrap",
                          }}
                        >
                          Price
                        </TableCell>
                        <TableCell
                          align="right"
                          className="!px-0 !font-[Poppins]"
                          sx={{
                            fontWeight: 400,
                            color: "#404040",
                            fontSize: {
                              xs: "12px",
                              sm: "14px",
                              md: "16px",
                            },
                            whiteSpace: "nowrap",
                          }}
                        >
                          Action
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {wishListProducts.map((product) => (
                        <TableRow
                          key={product._id}
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          <TableCell
                            component="th"
                            scope="row"
                            className="!py-6 !px-0"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: { xs: 1, sm: 2 },
                              flexWrap: { xs: "flex-col", sm: "nowrap" },
                            }}
                          >
                            <Box
                              component="img"
                              src={`${import.meta.env.VITE_IMG_URL}/${
                                product.image
                              }`}
                              alt={product.productName}
                              sx={{
                                width: { xs: 60, sm: 75, md: 85 },
                                height: { xs: 60, sm: 75, md: 85 },
                                objectFit: "contain",
                                borderRadius: "8px",
                                backgroundColor: "#f9f9f9",
                                p: "4px",
                                flexShrink: 0,
                              }}
                            />
                            <Typography
                              className="!font-semibold"
                              sx={{
                                fontSize: {
                                  xs: "14px",
                                  sm: "18px",
                                  md: "20px",
                                  lg: "22px",
                                },
                                fontFamily: "BelfastGrotesk",
                                color: "#161616",
                                wordBreak: "break-word",
                                maxWidth: { xs: "140px", sm: "unset" },
                              }}
                            >
                              {product.productName}
                            </Typography>
                          </TableCell>

                          <TableCell
                            align="left"
                            className="!font-[Poppins]"
                            sx={{
                              fontSize: { xs: "14px", sm: "18px", md: "20px" },
                              color: "#404040",
                              fontWeight: 500,
                              whiteSpace: "nowrap",
                            }}
                          >
                            ${product.discountedPrice.toFixed(2)}
                          </TableCell>

                          <TableCell align="right" className="!px-0">
                            <Box
                              className="flex justify-end"
                              sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                                alignItems: "center",
                              }}
                            >
                              <Box
                                onClick={() =>
                                  handleDeleteClick(product.productId)
                                }
                                component="img"
                                src={deleteIcon}
                                alt="Delete"
                                sx={{
                                  width: { xs: 24, sm: 28, md: 32 },
                                  height: { xs: 24, sm: 28, md: 32 },
                                  cursor: "pointer",
                                  filter:
                                    "brightness(0) saturate(100%) invert(17%) sepia(97%) saturate(5987%) hue-rotate(357deg) brightness(100%) contrast(112%)",
                                }}
                              />
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}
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
            Are you sure you want to remove this item from your wishlist?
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

export default WishList;
