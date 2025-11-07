import React, { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import axiosInstance from "../../api/axiosInstance";

const CartModal = ({ open, handleClose, navigate }) => {
  const { cartItems, refreshCart, getCartItems } = useCart();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token);
    if (token) getCartItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const subTotal = cartItems.reduce(
    (acc, item) => acc + item.discountedPrice * item.quantity,
    0
  );

  const incrementQty = async (productId) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return toast.error("Please log in to modify your cart.");

    try {
      const res = await axiosInstance.put(
        `/cart/incrementQuantity/${productId}`,
        {}
      );

      if (res.data.success) {
        refreshCart();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const decrementQty = async (productId) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return toast.error("Please log in to modify your cart.");

    try {
      const res = await axiosInstance.put(
        `/cart/decrementQuantity/${productId}`,
        {}
      );

      if (res.data.success) {
        refreshCart();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteProductFromTheCart = async (productId) => {
    const token = localStorage.getItem("accessToken");
    if (!token)
      return toast.error("Please log in to delete items from your cart.");

    try {
      const res = await axiosInstance.delete(
        `/cart/deleteProductFromTheCart/${productId}`
      );

      if (res.data.success) {
        refreshCart();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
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

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        slotProps={{
          backdrop: {
            sx: {
              backdropFilter: "blur(3px)",
            },
          },
        }}
      >
        <Box
          sx={{
            width: { xs: "95%", sm: "85%", md: 400 },
            bgcolor: "#fff",
            borderRadius: "16px",
            boxShadow: 24,
            p: { xs: 2, sm: 2.5 },
            maxHeight: "90vh",
            overflowY: "auto",
            position: "relative",
          }}
        >
          <Box display="flex" flexDirection="column" gap={2}>
            {cartItems.map((item) => (
              <Box
                key={item._id}
                display="flex"
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  borderBottom: "1px solid #eee",
                  pb: 2,
                  gap: { xs: 1, sm: 2 },
                }}
              >
                <Box display="flex" alignItems="center" gap={2}>
                  <img
                    src={`${import.meta.env.VITE_IMG_URL}/${item.image}`}
                    alt={item.name}
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: "12px",
                      objectFit: "cover",
                    }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "16px",
                        fontFamily: "BelfastGrotesk",
                        color: "#161616",
                      }}
                    >
                      {item.productName}
                    </Typography>
                    <Typography
                      className="!font-[Poppins] !font-regular "
                      sx={{
                        fontSize: "10px",
                        textDecoration: "line-through",
                        color: "#BFC2CC",
                      }}
                    >
                      ${item.price}
                    </Typography>
                    <Typography
                      className="!font-[Poppins] !font-medium "
                      sx={{ fontWeight: 500, color: "#018D43" }}
                    >
                      ${item.discountedPrice.toFixed(2)} x {item.quantity}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  display="flex"
                  flexDirection="column"
                  gap={1}
                  alignItems="flex-end"
                >
                  <IconButton color="error" size="small" sx={{ p: 0.5 }}>
                    <DeleteOutlineIcon
                      fontSize="small"
                      onClick={() => handleDeleteClick(item.productId)}
                    />
                  </IconButton>

                  <Box
                    display="flex"
                    alignItems="center"
                    gap={0.5}
                    sx={{
                      backgroundColor: "#EFEFEF",
                      borderRadius: "9999px",
                      px: 1,
                      py: 0.3,
                    }}
                  >
                    <IconButton size="small" sx={{ p: 0.3 }}>
                      <RemoveIcon
                        fontSize="small"
                        sx={{ color: "#018D43" }}
                        onClick={() => decrementQty(item.productId)}
                      />
                    </IconButton>
                    <Typography
                      className="!font-[Poppins]"
                      sx={{ fontWeight: 600, fontSize: "0.85rem" }}
                    >
                      {item.quantity}
                    </Typography>
                    <IconButton size="small" sx={{ p: 0.3 }}>
                      <AddIcon
                        fontSize="small"
                        sx={{ color: "#018D43" }}
                        onClick={() => incrementQty(item.productId)}
                      />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          <Box mt={2} display="flex" justifyContent="space-between">
            <Typography
              className="!font-semibold text-base"
              sx={{
                fontWeight: 600,
                fontFamily: "BelfastGrotesk",
                color: "#161616",
              }}
            >
              Sub Total
            </Typography>
            <Typography
              className="text-base"
              sx={{
                fontWeight: 700,
                fontFamily: "BelfastGrotesk",
                color: "#018D43",
              }}
            >
              ${subTotal.toFixed(2)}
            </Typography>
          </Box>

          <Box mt={2} display="flex" flexDirection="column" gap={1.5}>
            {cartItems.length === 0 && (
              <Typography
                className="font-[Poppins]"
                sx={{
                  textAlign: "center",
                  color: "#7D7D7D",
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  mb: 1,
                }}
              >
                Your cart is empty!
              </Typography>
            )}

            <Button
              variant="contained"
              disabled={!isLoggedIn || cartItems.length === 0}
              className="!font-[Poppins] f!ont-medium text-base"
              sx={{
                color: "#FFFFFF",
                backgroundColor:
                  isLoggedIn && cartItems.length > 0 ? "#018D43" : "#BFC2CC",
                py: 1.3,
                borderRadius: "9999px",
                textTransform: "none",
              }}
              onClick={() => {
                if (!isLoggedIn) {
                  toast.error("Please log in to proceed to checkout.");
                  return;
                }
                if (cartItems.length === 0) {
                  toast.error("Your cart is empty!");
                  return;
                }
                handleClose(false);
                navigate("/checkout");
              }}
            >
              Checkout
            </Button>

            <Button
              className="!font-[Poppins] f!ont-medium text-base"
              variant="outlined"
              disabled={!isLoggedIn || cartItems.length === 0}
              sx={{
                color: isLoggedIn ? "#161616" : "#BFC2CC",
                borderColor: "#BFC2CC",
                py: 1.3,
                borderRadius: "9999px",
                textTransform: "none",
              }}
              onClick={() => {
                if (!isLoggedIn) {
                  toast.error("Please log in to view your cart.");
                  return;
                }
                handleClose(false);
                navigate("/cartDetails");
              }}
            >
              View Cart
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* Confirm Delete Dialog */}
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

export default CartModal;
