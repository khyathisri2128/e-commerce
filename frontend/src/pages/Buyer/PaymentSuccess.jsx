import { Link } from "react-router-dom"
import { CheckCircle2, ShoppingBag, ArrowRight } from "lucide-react"

const PaymentSuccess = () => {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ textAlign: 'center', maxWidth: '480px' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'rgba(16,185,129,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--success)', margin: '0 auto 1.5rem',
          border: '2px solid rgba(16,185,129,0.3)',
          boxShadow: '0 8px 16px rgba(16,185,129,0.2)'
        }}>
          <CheckCircle2 size={40} strokeWidth={3} />
        </div>
        <h3 style={{ color: 'var(--success)', marginBottom: '0.75rem', fontWeight: 800, fontSize: '1.75rem' }}>Payment Successful!</h3>
        <p style={{ color: 'var(--text-2)', marginBottom: '2.5rem', fontSize: '1rem', lineHeight: '1.6' }}>
          Your order has been placed. You'll receive a confirmation shortly. Thank you for shopping with us!
        </p>
        <div className="d-grid gap-3">
          <Link to="/buyer/order" className="btn btn-success btn-lg d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px', padding: '0.85rem' }}>
            View My Orders <ArrowRight size={20} />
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

export default PaymentSuccess