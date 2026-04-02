import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Camera, CheckCircle, Package, Plus, ShoppingBag, Tag, TrendingUp } from "lucide-react"
import axiosInstance, { BASE_URL } from "../../services/axiosInstance"
import { useNotifications } from "../../context/NotificationContext"

const SellerDashboard = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { addNotification } = useNotifications()

  const fetchProducts = async () => {
    try {
      const res = await axiosInstance.get("/product/my-products")
      setProducts(res.data)

      res.data
        .filter(product => Number(product.stock || 0) <= 5)
        .slice(0, 3)
        .forEach(product => {
          addNotification({
            title: product.stock > 0 ? "Low stock alert" : "Out of stock",
            message: `${product.name} has ${product.stock || 0} unit${product.stock === 1 ? "" : "s"} left.`,
            type: product.stock > 0 ? "warning" : "error",
            category: "inventory",
            actionUrl: "/seller/dashboard",
            actionLabel: "Review inventory",
            dedupeKey: `inventory-${product._id}-${product.stock}`,
            silentToast: true
          })
        })
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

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
          <span className="section-tag">Seller Portal</span>
          <h1 className="page-title">My Products</h1>
          <p className="page-subtitle">{products.length} product{products.length !== 1 ? "s" : ""} listed</p>
        </div>
        <Link to="/seller/add-product" className="btn btn-primary btn-lg d-flex align-items-center gap-2" style={{ borderRadius: "999px" }}>
          <Plus size={20} />
          Add New Product
        </Link>
      </div>

      <div className="row g-3 mb-5 animate-fade-up delay-1">
        <div className="col-6 col-md-3">
          <div className="stat-card stat-card--primary">
            <div className="stat-card__icon">
              <Package size={24} />
            </div>
            <span className="stat-card__label">Total Products</span>
            <span className="stat-card__value">{products.length}</span>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="stat-card stat-card--success">
            <div className="stat-card__icon">
              <CheckCircle size={24} />
            </div>
            <span className="stat-card__label">In Stock</span>
            <span className="stat-card__value">{products.filter(product => (product.stock || 0) > 0).length}</span>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="stat-card stat-card--accent">
            <div className="stat-card__icon">
              <TrendingUp size={24} />
            </div>
            <span className="stat-card__label">Avg. Price</span>
            <span className="stat-card__value" style={{ fontSize: "1.5rem" }}>
              {`Rs. ${products.length ? Math.round(products.reduce((sum, product) => sum + (product.price || 0), 0) / products.length).toLocaleString() : 0}`}
            </span>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="stat-card stat-card--primary">
            <div className="stat-card__icon">
              <Tag size={24} />
            </div>
            <span className="stat-card__label">Categories</span>
            <span className="stat-card__value">{new Set(products.map(product => product.category).filter(Boolean)).size}</span>
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="empty-state animate-fade-up">
          <div className="empty-state__icon">
            <ShoppingBag size={48} />
          </div>
          <h4>No Products Yet</h4>
          <p>Start by adding your first product to the marketplace.</p>
          <Link to="/seller/add-product" className="btn btn-primary mt-3 d-inline-flex align-items-center gap-2" style={{ borderRadius: "999px" }}>
            <Plus size={18} />
            Add First Product
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {products.map((product, index) => (
            <div key={product._id} className={`col-12 col-sm-6 col-lg-4 animate-fade-up delay-${(index % 4) + 1}`}>
              <div className="product-card">
                <div className="product-card__img-wrapper">
                  {product.images?.length > 0 ? (
                    <img src={`${BASE_URL}/product/image/${product.images[0]}`} alt={product.name} />
                  ) : (
                    <div className="d-flex align-items-center justify-content-center h-100" style={{ opacity: 0.2, background: "var(--surface-2)" }}>
                      <Camera size={48} />
                    </div>
                  )}

                  <span className="product-card__badge" style={{
                    background: (product.stock || 0) > 0 ? "var(--success)" : "var(--danger)"
                  }}>
                    {(product.stock || 0) > 0 ? `Stock: ${product.stock}` : "Out of Stock"}
                  </span>
                </div>

                <div className="product-card__body">
                  <h3 className="product-card__name">{product.name}</h3>
                  <p className="product-card__desc">{product.description}</p>
                  {product.category && (
                    <span style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: "var(--primary)",
                      background: "rgba(99,102,241,0.08)",
                      padding: "3px 10px",
                      borderRadius: "999px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: "0.75rem",
                      display: "inline-block"
                    }}>
                      {product.category}
                    </span>
                  )}
                  <div className="product-card__footer">
                    <span className="product-card__price">{`Rs. ${product.price?.toLocaleString()}`}</span>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      style={{ borderRadius: "999px" }}
                      onClick={() => alert("Edit feature coming soon!")}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SellerDashboard
