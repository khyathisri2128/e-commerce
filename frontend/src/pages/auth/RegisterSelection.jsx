import { Link } from "react-router-dom"
import { Rocket, ShoppingCart, Store, ArrowRight } from "lucide-react"

const RegisterSelection = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            width: 72, height: 72, borderRadius: 'var(--r-lg)',
            background: 'linear-gradient(135deg, var(--success), #059669)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.25rem', boxShadow: '0 12px 32px rgba(16,185,129,0.35)',
            color: '#fff'
          }}>
            <Rocket size={34} />
          </div>
          <h3>Create Account</h3>
          <p className="subtitle">Start your journey on ShopVerse today</p>
        </div>

        <div className="d-grid gap-3">
          <Link to="/buyer/register" className="btn btn-success btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px' }}>
            <ShoppingCart size={20} />
            Register as Buyer
          </Link>
          <Link to="/seller/register" className="btn btn-outline-primary btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px' }}>
            <Store size={20} />
            Register as Seller
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <small style={{ color: 'var(--text-3)' }}>
            Already have an account?{' '}
            <Link to="/login" className="d-inline-flex align-items-center gap-1" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
              Sign in <ArrowRight size={14} />
            </Link>
          </small>
        </div>
      </div>
    </div>
  )
}

export default RegisterSelection