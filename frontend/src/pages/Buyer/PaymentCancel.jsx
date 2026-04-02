import { Link } from "react-router-dom"
import { XCircle, ShoppingCart, ShoppingBag } from "lucide-react"

const PaymentCancel = () => {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ textAlign: 'center', maxWidth: '480px' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'rgba(239,68,68,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--danger)', margin: '0 auto 1.5rem',
          border: '2px solid rgba(239,68,68,0.25)',
          boxShadow: '0 8px 16px rgba(239,68,68,0.15)'
        }}>
          <XCircle size={40} strokeWidth={3} />
        </div>
        <h3 style={{ color: 'var(--danger)', marginBottom: '0.75rem', fontWeight: 800, fontSize: '1.75rem' }}>Payment Cancelled</h3>
        <p style={{ color: 'var(--text-2)', marginBottom: '2.5rem', fontSize: '1rem', lineHeight: '1.6' }}>
          Your payment was not completed. No charges were made. If you had an issue, please try again or contact support.
        </p>
        <div className="d-grid gap-3">
          <Link to="/buyer/cart" className="btn btn-primary btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px', padding: '0.85rem' }}>
            <ShoppingCart size={20} />
            Return to Cart
          </Link>
          <Link to="/" className="btn btn-outline-primary btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px', padding: '0.85rem' }}>
            <ShoppingBag size={20} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PaymentCancel
