import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navigation from "./pages/Navigation.jsx"
import ProtectedRoute, { Unauthorized } from "./pages/ProtectedRoutes.jsx"
import RegisterSelection from "./pages/auth/RegisterSelection"
import LoginSelection from "./pages/auth/LoginSelection"
import SellerRegister from "./pages/Seller/SellerRegister"
import SellerLogin from "./pages/Seller/SellerLogin"
import SellerDashboard from "./pages/Seller/Sellerdashboard"
import AddProduct from "./pages/Seller/AddProduct"
import BuyerRegister from "./pages/Buyer/BuyerRegister"
import BuyerLogin from "./pages/Buyer/BuyerLogin"
import CartPage from "./pages/Buyer/CartPage.jsx"
import CheckoutPage from "./pages/Buyer/CheckoutPage"
import OrdersPage from "./pages/Buyer/OrdersPage"
import BuyerDashboard from "./pages/Buyer/BuyerDashboard"
import ProfilePage from "./pages/Profile/ProfilePage"

import PaymentSuccess from "./pages/Buyer/PaymentSuccess"
import PaymentCancel from "./pages/Buyer/PaymentCancel"

import Home from "./pages/Home.jsx"
import Footer from "./pages/Footer.jsx"

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100svh' }}>
        <Navigation />

        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<RegisterSelection />} />
            <Route path="/login" element={<LoginSelection />} />
            <Route path="/seller/register" element={<SellerRegister />} />
            <Route path="/seller/login" element={<SellerLogin />} />

            <Route
              path="/seller/dashboard"
              element={
                <ProtectedRoute roles={["seller"]}>
                  <SellerDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/add-product"
              element={
                <ProtectedRoute roles={["seller"]}>
                  <AddProduct />
                </ProtectedRoute>
              }
            />
            <Route path="/buyer/register" element={<BuyerRegister />} />
            <Route path="/buyer/login" element={<BuyerLogin />} />

            <Route
              path="/buyer/cart"
              element={
                <ProtectedRoute roles={["buyer"]}>
                  <CartPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/checkout"
              element={
                <ProtectedRoute roles={["buyer"]}>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/order"
              element={
                <ProtectedRoute roles={["buyer"]}>
                  <OrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/dashboard"
              element={
                <ProtectedRoute roles={["buyer"]}>
                  <BuyerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/profile"
              element={
                <ProtectedRoute roles={["buyer"]}>
                  <ProfilePage role="buyer" />
                </ProtectedRoute>
              }
            />

            {/* Stripe Redirect Pages */}
            <Route path="/payment-success" element={<PaymentSuccess/>}/>
            <Route path="/payment-cancel" element={<PaymentCancel/>}/>
            <Route
              path="/seller/profile"
              element={
                <ProtectedRoute roles={["seller"]}>
                  <ProfilePage role="seller" />
                </ProtectedRoute>
              }
            />
            <Route path="/unauthorized" element={<Unauthorized />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
