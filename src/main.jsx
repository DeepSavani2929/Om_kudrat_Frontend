import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { CartProvider } from "./components/context/CartContext.jsx";
import { WishListProvider } from "./components/context/wishListContext.jsx"; // ✅ Import this

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <WishListProvider>  
          <App />
        </WishListProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
