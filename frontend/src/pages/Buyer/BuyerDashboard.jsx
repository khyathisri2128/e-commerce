import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ClipboardList, CreditCard, Package, ShoppingBag, ShoppingBasket, ShoppingCart } from "lucide-react"
import API from "../../services/axiosInstance"
import { useNotifications } from "../../context/NotificationContext"

export default function BuyerDashboard() {
  const [orders, setOrders] = useState([])
  const [totalSpent, setTotalSpent] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  const [loading, setLoading] = useState(true)
  const { addNotification } = useNotifications()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/my-orders")
      const ordersData = res.data
      setOrders(ordersData)

      let spent = 0
      let items = 0

      ordersData.forEach(order => {
        spent += order.totalAmount
        order.items.forEach(item => {
          items += item.quantity
        })
      })

      setTotalSpent(spent)
      setTotalItems(items)

      ordersData.slice(0, 3).forEach(order => {
        addNotification({
          title: `Order ${order.status || "Pending"}`,
          message: `Order #${order._id?.slice(-8).toUpperCase()} worth Rs. ${Number(order.totalAmount || 0).toLocaleString()} is in your timeline.`,
          type: (order.status || "").toLowerCase() === "delivered" ? "success" : "info",
          category: "orders",
          actionUrl: "/buyer/order",
          actionLabel: "Track order",
          dedupeKey: `buyer-order-${order._id}-${order.status || "Pending"}`,
          silentToast: true
        })
      })
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const statusColor = (status) => {
    if (!status) return "#64748B"
    const normalizedStatus = status.toLowerCase()
    if (normalizedStatus === "delivered") return "var(--success)"
    if (normalizedStatus === "cancelled") return "var(--danger)"
    if (normalizedStatus === "processing") return "var(--accent)"
    return "var(--primary)"
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} role="status" />
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <div className="page-header animate-fade-up">
        <div>
          <h1 className="page-title">My Dashboard</h1>
          <p className="page-subtitle">Track your orders, spending, and shopping activity</p>
        </div>
        <Link to="/" className="btn btn-primary d-flex align-items-center gap-2" style={{ borderRadius: "999px" }}>
          <ShoppingCart size={18} />
          Browse Products
        </Link>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-4 animate-fade-up delay-1">
          <div className="stat-card stat-card--primary">
            <div className="stat-card__icon">
              <Package size={24} />
            </div>
            <span className="stat-card__label">Total Orders</span>
            <span className="stat-card__value">{orders.length}</span>
          </div>
        </div>

        <div className="col-12 col-sm-4 animate-fade-up delay-2">
          <div className="stat-card stat-card--accent">
            <div className="stat-card__icon">
              <ShoppingBag size={24} />
            </div>
            <span className="stat-card__label">Items Purchased</span>
            <span className="stat-card__value">{totalItems}</span>
          </div>
        </div>

        <div className="col-12 col-sm-4 animate-fade-up delay-3">
          <div className="stat-card stat-card--success">
            <div className="stat-card__icon">
              <CreditCard size={24} />
            </div>
            <span className="stat-card__label">Total Spent</span>
            <span className="stat-card__value">{`Rs. ${totalSpent.toLocaleString()}`}</span>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5 animate-fade-up delay-2">
        <div className="col-12 col-sm-4">
          <div className="action-card">
            <span className="action-card__icon">
              <ShoppingCart size={32} />
            </span>
            <h5>Browse Store</h5>
            <p>Explore thousands of premium products</p>
            <Link to="/" className="btn btn-primary d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: "999px", width: "100%" }}>
              View Products
            </Link>
          </div>
        </div>

        <div className="col-12 col-sm-4">
          <div className="action-card">
            <span className="action-card__icon">
              <ShoppingBasket size={32} />
            </span>
            <h5>My Cart</h5>
            <p>Review and update your shopping cart</p>
            <Link to="/buyer/cart" className="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: "999px", width: "100%" }}>
              Go to Cart
            </Link>
          </div>
        </div>

        <div className="col-12 col-sm-4">
          <div className="action-card">
            <span className="action-card__icon">
              <ClipboardList size={32} />
            </span>
            <h5>My Orders</h5>
            <p>Track your delivery and order history</p>
            <Link to="/buyer/order" className="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2" style={{ borderRadius: "999px", width: "100%" }}>
              View Orders
            </Link>
          </div>
        </div>
      </div>

      <div className="animate-fade-up delay-3">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 style={{ fontWeight: 800, fontSize: "1.25rem", margin: 0 }}>Recent Orders</h3>
          {orders.length > 0 && (
            <Link to="/buyer/order" className="d-flex align-items-center gap-1" style={{ fontSize: "0.85rem", color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}>
              View all <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">
              <ShoppingCart size={48} />
            </div>
            <h4>No Orders Yet</h4>
            <p>Start shopping and your orders will appear here.</p>
            <Link to="/" className="btn btn-primary mt-3 d-inline-flex align-items-center gap-2" style={{ borderRadius: "999px" }}>
              Start Shopping <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div style={{ background: "var(--surface)", borderRadius: "var(--r-lg)", border: "1px solid var(--border)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Status</th>
                    <th>Items</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map(order => (
                    <tr key={order._id}>
                      <td>
                        <span style={{ fontFamily: "monospace", fontSize: "0.78rem", color: "var(--text-3)", background: "var(--surface-2)", padding: "2px 8px", borderRadius: "4px" }}>
                          #{order._id?.slice(-8).toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <span style={{
                          background: `${statusColor(order.status)}20`,
                          color: statusColor(order.status),
                          padding: "4px 12px",
                          borderRadius: "999px",
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          textTransform: "capitalize"
                        }}>
                          {order.status || "Pending"}
                        </span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{order.items?.length || 0}</td>
                      <td style={{ fontWeight: 700, color: "var(--primary)" }}>{`Rs. ${order.totalAmount?.toLocaleString()}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
