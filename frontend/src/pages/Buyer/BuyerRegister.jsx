import React, { useState } from "react"
import axios from "../../services/axiosInstance"
import { useNavigate, Link } from "react-router-dom"
import { ShoppingCart, Check, Mail, CheckCircle2, ArrowRight, User, Lock, ShieldCheck } from "lucide-react"

export default function BuyerRegister() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })
  const [otp, setOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [emailVerified, setEmailVerified] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSendOtp = async (e) => {
    e.preventDefault()
    if (!formData.email) return alert("Enter email first")
    try {
      setLoading(true)
      const res = await axios.post("/buyer/send-otp", { email: formData.email })
      if (res.data.message) { alert(res.data.message); setOtpSent(true) }
    } catch (err) {
      alert(err.response?.data?.message || "OTP sending failed")
    } finally { setLoading(false) }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await axios.post("/buyer/verify-otp", { email: formData.email, otp })
      if (res.data.message) {
        alert(res.data.message)
        setEmailVerified(true)
        setOtpSent(false)
      }
    } catch (err) {
      alert(err.response?.data?.message || "OTP verification failed")
    } finally { setLoading(false) }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await axios.post("/buyer/register", formData)
      if (res.data.message) { alert(res.data.message); navigate("/buyer/login") }
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed")
    } finally { setLoading(false) }
  }

  return (
    <div className="auth-container">
      <div className="auth-card animate-fade-up">
        {/* Branding */}
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-block mb-3">
            <img src="/logo.png" alt="ShopVerse" style={{ height: '56px', width: '56px', objectFit: 'contain' }} />
          </Link>
          <h3 className="fw-800" style={{ letterSpacing: '-1px' }}>Join ShopVerse</h3>
          <p className="text-muted small">Create your buyer account today</p>
        </div>

        {/* Steps indicator */}
        <div className="d-flex align-items-center gap-2 mb-4 px-2">
          {['Details', 'Verify', 'Done'].map((s, i) => (
            <React.Fragment key={s}>
              <div className="d-flex align-items-center gap-2">
                <span className={`rounded-circle d-flex align-items-center justify-content-center fw-bold`} 
                      style={{ 
                        width: 24, height: 24, fontSize: '0.7rem',
                        background: emailVerified && i <= 2 ? 'var(--success)' : 
                                   (i === 0 || (i === 1 && (otpSent || emailVerified))) ? 'var(--primary)' : 'var(--border)',
                        color: '#fff'
                      }}>
                  {emailVerified && i <= 2 ? <Check size={14} /> : i + 1}
                </span>
                <span className="small fw-bold d-none d-md-block" style={{ color: i === 0 || (i === 1 && (otpSent || emailVerified)) || (i === 2 && emailVerified) ? 'var(--text-1)' : 'var(--text-3)' }}>{s}</span>
              </div>
              {i < 2 && <div className="flex-fill" style={{ height: 2, background: (i === 0 && otpSent) || emailVerified ? 'var(--primary)' : 'var(--border)', minWidth: '10px' }} />}
            </React.Fragment>
          ))}
        </div>

        <form className="d-flex flex-column gap-3">
          <div className="form-group">
            <label className="form-label text-uppercase small fw-800 opacity-50">Full Name</label>
            <div className="position-relative">
              <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                <User size={18} />
              </span>
              <input
                type="text" name="name" className="form-control ps-5"
                placeholder="John Doe" onChange={handleChange} required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label text-uppercase small fw-800 opacity-50">Email Address</label>
            <div className="d-flex gap-2">
              <div className="position-relative flex-fill">
                <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                  <Mail size={18} />
                </span>
                <input
                  type="email" name="email" className="form-control ps-5"
                  placeholder="name@example.com" onChange={handleChange} required
                  disabled={emailVerified}
                />
              </div>
              <button
                className={`btn ${emailVerified ? 'btn-success' : 'btn-outline-primary'} flex-shrink-0 d-flex align-items-center gap-2`}
                style={{ borderRadius: 'var(--r-md)', whiteSpace: 'nowrap' }}
                onClick={handleSendOtp} disabled={loading || emailVerified}
                type="button"
              >
                {loading && !otpSent && !emailVerified ? <span className="spinner-border spinner-border-sm" /> : 
                 emailVerified ? <><Check size={16} /> Verified</> : 'Send OTP'}
              </button>
            </div>
          </div>

          {otpSent && !emailVerified && (
            <div className="form-group animate-fade-up bg-primary-glow p-3 rounded-lg border border-primary-soft">
              <label className="form-label text-uppercase small fw-800 text-primary">Email Verification</label>
              <div className="d-flex gap-2">
                <div className="position-relative flex-fill">
                  <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                    <ShieldCheck size={18} />
                  </span>
                  <input
                    type="text" className="form-control ps-5"
                    placeholder="Enter 6-digit OTP"
                    onChange={(e) => setOtp(e.target.value)}
                    style={{ letterSpacing: '0.1em', fontWeight: 700 }}
                  />
                </div>
                <button className="btn btn-primary flex-shrink-0" style={{ borderRadius: 'var(--r-md)' }}
                  onClick={handleVerifyOtp} disabled={loading} type="button">
                  {loading ? <span className="spinner-border spinner-border-sm" /> : 'Verify'}
                </button>
              </div>
            </div>
          )}

          <div className="form-group mb-2">
            <label className="form-label text-uppercase small fw-800 opacity-50">Secure Password</label>
            <div className="position-relative">
              <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                <Lock size={18} />
              </span>
              <input
                type="password" name="password" className="form-control ps-5"
                placeholder="Minimum 8 characters"
                onChange={handleChange} required
              />
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg w-100 py-3 mt-3 shadow-lg d-flex align-items-center justify-content-center gap-2"
            style={{ borderRadius: 'var(--r-md)' }}
            disabled={!emailVerified || loading}
            onClick={handleRegister}
            type="submit"
          >
            {loading ? (
              <><span className="spinner-border spinner-border-sm" /> Processing...</>
            ) : (
              <>Complete Registration <ArrowRight size={20} /></>
            )}
          </button>
        </form>

        <div className="mt-4 pt-4 border-top text-center">
          <p className="text-muted small mb-0">
            Already have an account?{' '}
            <Link to="/buyer/login" className="fw-bold text-primary text-decoration-none">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}