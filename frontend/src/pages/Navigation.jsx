import { useContext } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import {
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  ShoppingCart,
  Store,
  User
} from "lucide-react"
import { AuthContext } from "../context/AuthContext"
import API from "../services/axiosInstance"
import NotificationCenter from "../components/NotificationCenter"

export default function Navigation() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const profilePath = user?.role === "seller" ? "/seller/profile" : "/buyer/profile"

  async function handleLogout() {
    try {
      await API.post("/logout")
    } catch (err) {
      console.log(err)
    } finally {
      logout()
      navigate("/login")
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top glass-nav">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-3" to="/">
          <div className="brand-logo-wrapper">
             <img src="/logo.png" alt="ShopVerse Logo" />
          </div>
          <div className="brand-text">
            <span className="brand-name">ShopVerse</span>
            <span className="brand-tagline">Premium Marketplace</span>
          </div>
        </Link>

        <div className="d-flex align-items-center gap-3 ms-auto order-lg-3">
          {user && <NotificationCenter />}
          
          {user?.role === "buyer" && (
            <Link to="/buyer/cart" className="nav-icon-btn d-none d-md-flex" aria-label="Cart">
              <ShoppingCart size={20} />
            </Link>
          )}

          <button
            className="navbar-toggler border-0 p-2 d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <Menu size={22} />
          </button>
        </div>

        <div className="collapse navbar-collapse order-lg-2" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            {!user && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">Explore</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Sign In</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">Create Account</NavLink>
                </li>
              </>
            )}

            {user?.role === "seller" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/seller/dashboard">
                    <LayoutDashboard size={18} /> Stats
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/seller/add-product">
                    <PlusCircle size={18} /> New Product
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/seller/profile">
                    <Store size={18} /> Storefront
                  </NavLink>
                </li>
              </>
            )}

            {user?.role === "buyer" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/buyer/dashboard">
                    <LayoutDashboard size={18} /> My Feed
                  </NavLink>
                </li>
                <li className="nav-item d-lg-none">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/buyer/cart">
                    <ShoppingCart size={18} /> Cart
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/buyer/order">
                    <History size={18} /> Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link d-flex align-items-center gap-2" to="/buyer/profile">
                    <User size={18} /> Profile
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {user && (
            <div className="nav-auth-section d-none d-lg-flex">
              <div className="v-separator" />
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
