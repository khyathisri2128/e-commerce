import React, { useEffect, useState } from "react"
import API, { BASE_URL } from "../../services/axiosInstance"
import { CheckCircle2, XCircle, Loader2, Package, Inbox, ShoppingBag, ArrowRight } from "lucide-react"

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchOrders() }, [])

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/my-orders")
      setOrders(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const statusConfig = (status) => {
    const s = (status || '').toLowerCase()
    if (s === 'delivered') return { color: 'var(--success)', bg: 'rgba(16,185,129,0.1)', icon: <CheckCircle2 size={14} /> }
    if (s === 'cancelled') return { color: 'var(--danger)',  bg: 'rgba(239,68,68,0.1)',   icon: <XCircle size={14} /> }
    if (s === 'processing') return { color: '#D97706',       bg: 'rgba(245,158,11,0.1)',  icon: <Loader2 size={14} className="animate-spin-slow" /> }
    return { color: 'var(--primary)', bg: 'rgba(99,102,241,0.1)', icon: <Package size={14} /> }
  }

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status" />
    </div>
  )

  return (
    <div className="page-wrapper">
      <div className="page-header animate-fade-up">
        <div>
          <h1 className="page-title">My Orders</h1>
          <p className="page-subtitle">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state animate-fade-up">
          <div className="empty-state__icon">
            <Inbox size={48} />
          </div>
          <h4>No Orders Yet</h4>
          <p>Your order history will appear here once you make a purchase.</p>
          <a href="/" className="btn btn-primary mt-3 d-flex align-items-center gap-2" style={{ borderRadius: '999px' }}>
            <ShoppingBag size={18} />
            Shop Now
          </a>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {orders.map((order, i) => {
            const cfg = statusConfig(order.status)
            return (
              <div
                key={order._id}
                className={`animate-fade-up delay-${(i % 4) + 1}`}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--r-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'var(--t-base)'
                }}
              >
                {/* Order Header */}
                <div style={{
                  padding: '1.1rem 1.5rem',
                  background: 'var(--surface-2)',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <span style={{
                      fontFamily: 'monospace', fontSize: '0.78rem',
                      background: 'var(--border)', padding: '3px 10px',
                      borderRadius: '4px', color: 'var(--text-2)'
                    }}>
                      #{order._id?.slice(-10).toUpperCase()}
                    </span>
                    <span style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      background: cfg.bg, color: cfg.color,
                      padding: '4px 14px', borderRadius: '999px',
                      fontSize: '0.78rem', fontWeight: 700, textTransform: 'capitalize'
                    }}>
                      {cfg.icon}
                      {order.status || 'Pending'}
                    </span>
                  </div>
                  <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary)' }}>
                    ₹{order.totalAmount?.toLocaleString()}
                  </span>
                </div>

                {/* Items */}
                <div style={{ padding: '1rem 1.5rem' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-3)', marginBottom: '0.75rem' }}>
                    Items in this order
                  </p>
                  <div className="d-flex flex-column gap-2">
                    {order.items.map(item => (
                      <div key={item._id} style={{
                        display: 'flex', alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.6rem 0.85rem',
                        background: 'var(--surface-2)',
                        borderRadius: 'var(--r-sm)',
                        fontSize: '0.875rem'
                      }}>
                        <div className="d-flex align-items-center gap-3">
                          {item.product?.images?.length > 0 ? (
                            <img 
                              src={`${BASE_URL}/product/image/${item.product.images[0]}`} 
                              alt={item.product.name}
                              style={{ width: 44, height: 44, borderRadius: 'var(--r-sm)', objectFit: 'cover', border: '1px solid var(--border)' }}
                            />
                          ) : (
                            <div style={{ width: 44, height: 44, borderRadius: 'var(--r-sm)', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)' }}>
                              <Package size={20} />
                            </div>
                          )}
                          <span style={{ fontWeight: 600, color: 'var(--text-1)' }}>
                            {item.product?.name || 'Product'}
                          </span>
                        </div>
                        <span style={{
                          background: 'var(--primary)', color: '#fff',
                          padding: '2px 10px', borderRadius: '999px',
                          fontSize: '0.75rem', fontWeight: 700
                        }}>
                          ×{item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}