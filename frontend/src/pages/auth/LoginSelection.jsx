import { Link } from "react-router-dom"
import { ShoppingBag, ShoppingCart, Store, ArrowRight } from "lucide-react"

const LoginSelection = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            width: 72, height: 72, borderRadius: 'var(--r-lg)',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.25rem', boxShadow: '0 12px 32px rgba(99,102,241,0.35)',
            color: '#fff'
          }}>
            <ShoppingBag size={34} />
          </div>
          <h3>Welcome Back</h3>
          <p className="subtitle">Choose your account type to continue</p>
        </div>

        <div className="d-grid gap-3">
          <Link to="/buyer/login" className="btn btn-primary btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px' }}>
            <ShoppingCart size={20} />
            Login as Buyer
          </Link>
          <Link to="/seller/login" className="btn btn-outline-primary btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px' }}>
            <Store size={20} />
            Login as Seller
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <small style={{ color: 'var(--text-3)' }}>
            New here?{' '}
            <Link to="/register" className="d-inline-flex align-items-center gap-1" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
              Create an account <ArrowRight size={14} />
            </Link>
          </small>
        </div>
      </div>
    </div>
  )
}

export default LoginSelection