import "./App.css";
import "./font/css/all.min.css";
import Authentication from "./auth/layout/Authentication";
import Login from "./auth/Login";
import ForgotPassword from "./auth/ForgotPassword";
import Register from "./auth/Register";
import Verification from "./auth/Verification";
import ResetPassword from "./auth/ResetPassword";
import ResendVerification from "./auth/ResendVerification";
import Home from "./components/home/Home";
import { Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AllProducts from "./components/allProducts/AllProducts.jsx";
import Layout from "./components/layout/Layout.jsx"
import ProductDetails from "./components/productDetails/ProductDetails.jsx";
import CartDetails from "./components/cartDetails/CartDetails.jsx";
import Checkout from "./components/checkout/Checkout.jsx";
import PlaceOrder from "./components/placeOrder/PlaceOrder.jsx";
import WishList from "./components/wishList/WishList.jsx";
import Blog from "./components/blog/Blog.jsx";
import Faqs from "./components/faqs/Faqs.jsx";
import ContactUs from "./components/contactUs/ContactUs.jsx";
import AboutUs from "./components/about/AboutUs.jsx";
import ScrollToTop from "./components/scrollToTop/ScrollToTop.jsx";
import PaymentSuccess from "./components/placeOrder/PaymentSuccess.jsx"
import PaymentFailed from "./components/placeOrder/PaymentFailed.jsx"
import BlogDetails from "./components/blogDetails/BlogDetails.jsx";



function App() {
  return (
    <>
    <ScrollToTop /> 
      <Routes>
        <Route element={<Authentication />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
          <Route path="/resendVerification/:email" element={<ResendVerification />} />

          <Route
            path="/verifyOtp/:resetPasswordToken/:id"
            element={<Verification />}
          />
          <Route path="/resetPassword/:id" element={<ResetPassword />} />
        </Route>

         <Route element = {<Layout/>}>
             <Route path="/" element={<Home />} />
             <Route path="/products" element={<AllProducts/>} />
             <Route path="/productDetails/:productSlug" element={<ProductDetails/>} />
             <Route path="/cartDetails" element={<CartDetails/>} />
             <Route path="/checkout" element={<Checkout/>} />
             <Route path="/placeOrder" element={<PlaceOrder/>} />
             <Route path="/wishList" element = {<WishList/>}/>  
              <Route path="/blogs" element = {<Blog/>}/>  
               <Route path="/blogDetails/:blogSlug" element = {<BlogDetails/>}/>  
             <Route path="/faqs" element = {<Faqs/>}/>  
             <Route path = "/aboutUs" element = {<AboutUs/>}/>
             <Route path = "/contactUs" element = {<ContactUs/>}/>
         </Route>
        <Route path="/paymentSuccess" element={<PaymentSuccess/>} />
        <Route path="/paymentFailed" element={<PaymentFailed />} />

      </Routes>

          <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  );
}

export default App;
