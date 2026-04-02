import React, { useEffect, useState } from "react"
import API, { BASE_URL } from "../../services/axiosInstance"
import { useNotifications } from "../../context/NotificationContext"
import { useNavigate } from "react-router-dom"
import { ShoppingCart, ArrowRight, Plus, Minus, Trash2 } from "lucide-react"

export default function CartPage() {
  const navigate = useNavigate()
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addNotification } = useNotifications()

  async function fetchCart() {
    try {
      const res = await API.get("/cart")
      setCart(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCart() }, [])

  async function updateQuantity(productId, quantity) {
    if (quantity < 1) return
    try {
      const productName = cart?.items?.find(item => item.product._id === productId)?.product?.name || "Item"
      await API.put("/cart/update", { productId, quantity })
      fetchCart()
      addNotification({
        title: "Cart updated",
        message: `${productName} quantity changed to ${quantity}.`,
        type: "info",
        category: "cart",
        actionUrl: "/buyer/cart",
        actionLabel: "Review cart",
        dedupeKey: `cart-update-${productId}`
      })
    } catch (err) { console.log(err) }
  }

  async function removeItem(productId) {
    try {
      const productName = cart?.items?.find(item => item.product._id === productId)?.product?.name || "Item"
      await API.delete(`/cart/remove/${productId}`)
      fetchCart()
      addNotification({
        title: "Removed from cart",
        message: `${productName} was removed from your cart.`,
        type: "warning",
        category: "cart",
        actionUrl: "/buyer/cart",
        actionLabel: "View cart"
      })
    } catch (err) { console.log(err) }
  }

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status" />
    </div>
  )

  if (!cart || cart.items.length === 0) return (
    <div className="page-wrapper">
      <div className="empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="empty-state__icon">
          <ShoppingCart size={48} />
        </div>
        <h4>Your Cart is Empty</h4>
        <p>Looks like you haven't added anything yet.</p>
        <button className="btn btn-primary mt-3 d-flex align-items-center gap-2" style={{ borderRadius: '999px' }} onClick={() => navigate('/')}>
          Start Shopping <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )

  const totalPrice = cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)

  return (
    <div className="page-wrapper">
      <div className="page-header animate-fade-up">
        <div>
          <h1 className="page-title">Your Cart</h1>
          <p className="page-subtitle">{cart.items.length} item{cart.items.length !== 1 ? 's' : ''} in your cart</p>
        </div>
        <button className="btn btn-outline-primary d-flex align-items-center gap-2" style={{ borderRadius: '999px' }} onClick={() => navigate('/')}>
          <Plus size={18} />
          Add More Items
        </button>
      </div>

      <div className="row g-4">
        {/* Cart Items */}
        <div className="col-12 col-lg-8">
          {cart.items.map((item, i) => {
            const product = item.product
            return (
              <div key={product._id} className={`cart-item animate-fade-up delay-${(i % 4) + 1}`}>
                <img
                  src={`${BASE_URL}/product/image/${product.images[0]}`}
                  alt={product.name}
                  className="cart-item__img"
                />
                <div className="cart-item__body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h4 className="cart-item__name">{product.name}</h4>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', margin: '0 0 1rem' }}>
                        Unit Price: ₹{product.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      className="btn btn-link text-danger p-0"
                      onClick={() => removeItem(product._id)}
                      title="Remove Item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <div className="qty-control d-flex align-items-center gap-3" style={{ background: 'var(--surface-2)', padding: '4px 12px', borderRadius: '999px' }}>
                      <button 
                        onClick={() => updateQuantity(product._id, item.quantity - 1)}
                        style={{ border: 'none', background: 'none', display: 'flex', alignItems: 'center' }}
                      >
                        <Minus size={16} />
                      </button>
                      <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(product._id, item.quantity + 1)}
                        style={{ border: 'none', background: 'none', display: 'flex', alignItems: 'center' }}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <span className="cart-item__price" style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.1rem' }}>
                      ₹{(product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Order Summary */}
        <div className="col-12 col-lg-4">
          <div className="order-summary-card animate-fade-up delay-2">
            <h4 style={{ marginBottom: '1.5rem', fontWeight: 800 }}>Order Summary</h4>
            <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem' }}>
              {cart.items.map(item => (
                <div key={item.product._id} className="summary-row d-flex justify-content-between mb-2">
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-2)', maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.product.name} (x{item.quantity})
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>₹{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="summary-total d-flex justify-content-between pt-3 mt-3" style={{ borderTop: '2px solid var(--border)' }}>
              <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>Total</span>
              <span className="price" style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.25rem' }}>₹{totalPrice.toLocaleString()}</span>
            </div>
            <button
              className="btn btn-primary btn-lg w-100 mt-4 d-flex align-items-center justify-content-center gap-2"
              style={{ borderRadius: '999px', padding: '0.875rem' }}
              onClick={() => navigate("/buyer/checkout")}
            >
              Proceed to Checkout <ArrowRight size={20} />
            </button>
            <button
              className="btn btn-outline-primary w-100 mt-3 d-flex align-items-center justify-content-center gap-2"
              style={{ borderRadius: '999px', fontSize: '0.9rem' }}
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
