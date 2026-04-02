import React from "react"
import { useState } from "react"
import axios from "../../services/axiosInstance"
import { useNotifications } from "../../context/NotificationContext"
import { Lock, Check, ShieldCheck } from "lucide-react"

export default function CheckoutPage() {
  const [address, setAddress] = useState("")
  const [loading, setLoading] = useState(false)
  const { addNotification } = useNotifications()

  const handleCheckout = async () => {
    try {
      setLoading(true)
      const cart = await axios.get("/cart")
      let user = JSON.parse(localStorage.getItem("user"))
      const itemsCount = cart.data.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
      const totalAmount = cart.data.items.reduce((sum, item) => (
        sum + (Number(item.product?.price || 0) * Number(item.quantity || 0))
      ), 0)

      sessionStorage.removeItem("shopverse_last_checkout_result")
      sessionStorage.setItem("shopverse_pending_checkout", JSON.stringify({
        address: address.trim(),
        itemsCount,
        totalAmount,
        createdAt: new Date().toISOString()
      }))

      addNotification({
        title: "Redirecting to payment",
        message: `Secure payment started for ${itemsCount} item${itemsCount !== 1 ? "s" : ""}.`,
        type: "info",
        category: "payments",
        actionUrl: "/buyer/checkout",
        actionLabel: "Checkout",
        dedupeKey: "checkout-pending"
      })

      const res = await axios.post("/payment/create-checkout-session", {
        items: cart.data.items,
        address,
        email: user.email
      })
      window.location.href = res.data.url
    } catch (err) {
      sessionStorage.removeItem("shopverse_pending_checkout")
      addNotification({
        title: "Checkout could not start",
        message: err.response?.data?.message || "Please try again.",
        type: "error",
        category: "payments"
      })
      alert(err.response?.data?.message)
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div style={{ width: '100%', maxWidth: '560px', zIndex: 1 }}>
        <div className="auth-card" style={{ maxWidth: '100%' }}>
          {/* Header */}
          <div className="d-flex align-items-center gap-3 mb-4">
            <div style={{
              width: 48, height: 48, borderRadius: 'var(--r-md)',
              background: 'rgba(99,102,241,0.1)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: 'var(--primary)'
            }}>
              <Lock size={24} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Secure Checkout</h3>
              <p className="subtitle" style={{ margin: 0, fontSize: '0.82rem' }}>Your payment is encrypted & safe</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="d-flex align-items-center mb-4 gap-2">
            {['Cart', 'Address', 'Payment'].map((step, i) => (
              <React.Fragment key={step}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontSize: '0.78rem', fontWeight: 600,
                  color: i <= 1 ? 'var(--primary)' : 'var(--text-3)'
                }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: i <= 1 ? 'var(--primary)' : 'var(--border)',
                    color: i <= 1 ? '#fff' : 'var(--text-3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', fontWeight: 700
                  }}>
                    {i < 1 ? <Check size={14} /> : i + 1}
                  </span>
                  {step}
                </div>
                {i < 2 && <div style={{ flex: 1, height: 2, background: i < 1 ? 'var(--primary)' : 'var(--border)', borderRadius: 4 }} />}
              </React.Fragment>
            ))}
          </div>

          {/* Address */}
          <div className="mb-4">
            <label className="form-label">DELIVERY ADDRESS</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Enter your full shipping address including street, city, state & pincode..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Trust */}
          <div style={{
            background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 'var(--r-md)', padding: '0.85rem 1.1rem',
            display: 'flex', alignItems: 'center', gap: 10,
            color: '#065F46', fontSize: '0.82rem', marginBottom: '1.25rem', fontWeight: 500
          }}>
            <ShieldCheck size={18} className="text-success" />
            <span>You'll be redirected to Stripe's secure payment page.</span>
          </div>

          <button
            className="btn btn-primary btn-lg w-100 d-flex align-items-center justify-content-center gap-2"
            style={{ borderRadius: '999px' }}
            onClick={handleCheckout}
            disabled={loading || !address.trim()}
          >
            {loading ? (
              <><span className="spinner-border spinner-border-sm" /> Redirecting...</>
            ) : (
              <>
                <Lock size={18} />
                Proceed to Payment
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
