import React, { useState } from 'react'
import axios from '../../services/axiosInstance'
import { useNavigate, Link } from 'react-router-dom'
import { Store, Check, Mail, CheckCircle2, Rocket, ArrowRight, User, Lock, ShieldCheck } from 'lucide-react'

export default function SellerRegister() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })
  const [otp, setOtp] = useState(null)
  const [otpSent, setOtpSent] = useState(false)
  const [emailVerified, setEmailVerified] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSendOtp(e) {
    e.preventDefault()
    setLoading(true)
    axios.post("/seller/send-otp", { email: formData.email })
      .then(res => { if (res.data.message) setOtpSent(true) })
      .catch(err => console.log(err.response))
      .finally(() => setLoading(false))
  }

  function handleVerifyOtp(e) {
    e.preventDefault()
    setLoading(true)
    axios.post("/seller/verify-otp", { email: formData.email, otp })
      .then(res => {
        if (res.data.message) {
          alert(res.data.message)
          setEmailVerified(true)
          setOtpSent(false)
        }
      })
      .catch(err => { alert(err.response?.message); setLoading(false) })
      .finally(() => setLoading(false))
  }

  function handleRegister(e) {
    e.preventDefault()
    setLoading(true)
    axios.post("/seller/register", formData)
      .then(res => { if (res.data.message) { alert(res.data.message); navigate("/seller/login") } })
      .catch(err => alert(err.response?.message))
      .finally(() => setLoading(false))
  }

  return (
    <div className="auth-container">
      <div className="auth-card animate-fade-up">
        {/* Branding */}
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-block mb-3">
            <img src="/logo.png" alt="ShopVerse" style={{ height: '56px', width: '56px', objectFit: 'contain' }} />
          </Link>
          <h3 className="fw-800" style={{ letterSpacing: '-1px' }}>Seller Registration</h3>
          <p className="text-muted small">Launch your business on ShopVerse marketplace</p>
        </div>

        {/* Step Indicator */}
        <div className="d-flex align-items-center gap-2 mb-4 px-2">
          {['Store Info', 'Verify', 'Done'].map((s, i) => (
            <React.Fragment key={s}>
               <div className="d-flex align-items-center gap-2">
                <span className={`rounded-circle d-flex align-items-center justify-content-center fw-bold`} 
                      style={{ 
                        width: 24, height: 24, fontSize: '0.7rem',
                        background: emailVerified && i < 3 ? 'var(--success)' : 
                                   (i === 0 || (i === 1 && (otpSent || emailVerified))) ? '#7C3AED' : 'var(--border)',
                        color: '#fff'
                      }}>
                  {emailVerified && i < 3 ? <Check size={14} /> : i + 1}
                </span>
                <span className="small fw-bold d-none d-md-block" style={{ color: i === 0 || (i === 1 && (otpSent || emailVerified)) || (i === 2 && emailVerified) ? 'var(--text-1)' : 'var(--text-3)' }}>{s}</span>
              </div>
              {i < 2 && <div className="flex-fill" style={{ height: 2, background: (i === 0 && otpSent) || emailVerified ? '#7C3AED' : 'var(--border)', minWidth: '10px' }} />}
            </React.Fragment>
          ))}
        </div>

        <form className="d-flex flex-column gap-3">
          <div className="form-group">
            <label className="form-label text-uppercase small fw-800 opacity-50">Business Name</label>
            <div className="position-relative">
              <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                <Store size={18} />
              </span>
              <input
                type="text" name="name" className="form-control ps-5"
                placeholder="e.g. Acme Corporation" onChange={handleChange} required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label text-uppercase small fw-800 opacity-50">Work Email</label>
            <div className="d-flex gap-2">
              <div className="position-relative flex-fill">
                <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                  <Mail size={18} />
                </span>
                <input
                  type="email" name="email" className="form-control ps-5"
                  placeholder="seller@business.com" onChange={handleChange} required
                  disabled={emailVerified}
                />
              </div>
              <button
                className="btn flex-shrink-0 d-flex align-items-center gap-2"
                style={{ 
                  borderRadius: 'var(--r-md)', whiteSpace: 'nowrap',
                  border: `2px solid ${emailVerified ? 'var(--success)' : '#7C3AED'}`,
                  color: emailVerified ? 'var(--success)' : '#7C3AED',
                  fontWeight: 700, fontSize: '0.85rem'
                }}
                onClick={handleSendOtp} disabled={loading || emailVerified}
                type="button"
              >
                {loading && !otpSent ? <span className="spinner-border spinner-border-sm" /> : 
                 emailVerified ? <><Check size={16} /> Verified</> : 'Send OTP'}
              </button>
            </div>
          </div>

          {otpSent && !emailVerified && (
            <div className="form-group animate-fade-up p-3 rounded-lg border" style={{ background: 'rgba(124,58,237,0.05)', borderColor: 'rgba(124,58,237,0.2)' }}>
              <label className="form-label text-uppercase small fw-800" style={{ color: '#7C3AED' }}>Verification Code</label>
              <div className="d-flex gap-2">
                <div className="position-relative flex-fill">
                  <span className="position-absolute start-0 top-50 translate-middle-y ms-3 text-muted">
                    <ShieldCheck size={18} />
                  </span>
                  <input
                    type="text" className="form-control ps-5"
                    placeholder="6-digit OTP"
                    onChange={(e) => setOtp(e.target.value)}
                    style={{ letterSpacing: '0.1em', fontWeight: 700 }}
                  />
                </div>
                <button className="btn btn-primary flex-shrink-0" style={{ borderRadius: 'var(--r-md)', background: '#7C3AED', border: 'none' }}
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
                placeholder="Create a strong password"
                onChange={handleChange} required
              />
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg w-100 py-3 mt-3 shadow-lg d-flex align-items-center justify-content-center gap-2"
            style={{ 
              borderRadius: 'var(--r-md)',
              background: emailVerified ? 'linear-gradient(135deg, #7C3AED, #5B21B6)' : 'var(--border)',
              border: 'none'
            }}
            disabled={!emailVerified || loading}
            onClick={handleRegister}
            type="submit"
          >
            {loading ? (
              <><span className="spinner-border spinner-border-sm" /> Processing...</>
            ) : (
              <>Launch My Store <Rocket size={20} /></>
            )}
          </button>
        </form>

        <div className="mt-4 pt-4 border-top text-center">
          <p className="text-muted small mb-0">
            Already a merchant?{' '}
            <Link to="/seller/login" className="fw-bold text-decoration-none" style={{ color: '#7C3AED' }}>
              Sign in to dashboard
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}