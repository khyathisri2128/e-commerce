import React, { useState, useContext } from "react"
import axios from "../../services/axiosInstance"
import { AuthContext } from "../../context/AuthContext"
import { useNavigate, Link } from "react-router-dom"
import { Store, ArrowRight, ArrowLeft, Mail, Lock } from "lucide-react"

export default function SellerLogin() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await axios.post("/seller/login", formData)
      login(res.data)
      navigate("/seller/dashboard")
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card animate-fade-up">
        {/* Branding */}
        <div className="text-center mb-5">
          <Link to="/" className="d-inline-block mb-4">
            <img src="/logo.png" alt="ShopVerse" style={{ height: '64px', width: '64px', objectFit: 'contain' }} />
          </Link>
          <h3 className="fw-800" style={{ letterSpacing: '-1px' }}>Seller Portal</h3>
          <p className="text-muted small">Manage your business on ShopVerse</p>
        </div>

        <form onSubmit={handleLogin} className="d-flex flex-column gap-3">
          <div className="form-group">
            <label className="form-label text-uppercase small fw-800 opacity-50">Business Email</label>
            <div className="position-relative">
              <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                <Mail size={18} />
              </span>
              <input
                type="email"
                name="email"
                className="form-control ps-5"
                placeholder="seller@business.com"
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group mb-2">
            <label className="form-label text-uppercase small fw-800 opacity-50">Password</label>
            <div className="position-relative">
              <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                <Lock size={18} />
              </span>
              <input
                type="password"
                name="password"
                className="form-control ps-5"
                placeholder="Enter your password"
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 py-3 mt-2 shadow-lg"
            style={{ borderRadius: 'var(--r-md)', background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', border: 'none' }}
            disabled={loading}
          >
            {loading ? (
              <><span className="spinner-border spinner-border-sm me-2" /> Authenticating...</>
            ) : (
              <>Access Dashboard <ArrowRight size={20} className="ms-1" /></>
            )}
          </button>
        </form>

        <div className="mt-5 pt-4 border-top text-center">
          <p className="text-muted small mb-3">
            Not a seller yet?{' '}
            <Link to="/seller/register" className="fw-bold text-decoration-none" style={{ color: '#7C3AED' }}>
              Apply to join
            </Link>
          </p>
          <Link to="/login" className="btn btn-link btn-sm text-muted text-decoration-none d-inline-flex align-items-center gap-2">
            <ArrowLeft size={14} /> Back to options
          </Link>
        </div>
      </div>
    </div>
  )
}