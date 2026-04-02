import React, { useEffect, useState, useContext } from "react"
import API, { BASE_URL } from "../services/axiosInstance"
import { AuthContext } from "../context/AuthContext"
import { useNotifications } from "../context/NotificationContext"
import { useNavigate } from "react-router-dom"
import { 
  CheckCircle2, 
  Package, 
  Image as ImageIcon, 
  ShoppingCart, 
  ArrowRight, 
  Sparkles,
  Star,
  Heart
} from "lucide-react"

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [addingId, setAddingId] = useState(null)
  const [wishlist, setWishlist] = useState([])
  const { user } = useContext(AuthContext)
  const { addNotification } = useNotifications()
  const navigate = useNavigate()

  useEffect(() => { fetchProducts() }, [])

  const fetchProducts = async () => {
    try {
      const res = await API.get("/product/all-products")
      // Add fake ratings and original prices for the "real-time" feel
      const augmented = res.data.map(p => ({
        ...p,
        rating: (Math.random() * (5 - 3.8) + 3.8).toFixed(1),
        reviews: Math.floor(Math.random() * 500) + 20,
        originalPrice: Math.round(p.price * 1.25)
      }))
      setProducts(augmented)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async (productId) => {
    if (!user) { alert("Please login first"); navigate("/login"); return }
    if (user.role !== "buyer") { alert("Only buyers can add to cart"); return }
    try {
      const selectedProduct = products.find(product => product._id === productId)
      setAddingId(productId)
      await API.post("/cart/add", { productId, quantity: 1 })
      addNotification({
        title: "Added to cart",
        message: `${selectedProduct?.name || "Item"} is ready in your cart.`,
        type: "success",
        category: "cart",
        actionUrl: "/buyer/cart",
        actionLabel: "Open cart",
        dedupeKey: `cart-${productId}`
      })
    } catch (err) {
      console.log(err)
      addNotification({
        title: "Could not add item",
        message: err.response?.data?.message || "Please try again.",
        type: "error",
        category: "cart"
      })
    } finally {
      setAddingId(null)
    }
  }

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  return (
    <div className="page-wrapper">
      {/* HERO */}
      <div className="hero-section animate-fade-up">
        <h1 className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
          Shop the <span>Future</span> Today
          <Sparkles className="text-warning d-none d-md-block" size={40} />
        </h1>
        <p>Discover handpicked products from top sellers — premium quality, unbeatable prices, delivered fast.</p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <a href="#products" className="btn btn-primary btn-lg px-5" style={{ borderRadius: 'var(--r-full)' }}>
            Start Shopping <ArrowRight size={20} className="ms-1" />
          </a>
          {!user && (
            <a href="/register" className="btn btn-lg px-5" style={{
              borderRadius: 'var(--r-full)',
              background: 'rgba(255,255,255,0.05)', color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(8px)'
            }}>
              Join Now
            </a>
          )}
        </div>

        {/* Trust badges */}
        <div className="d-flex gap-4 justify-content-center mt-5 flex-wrap opacity-75" style={{ fontSize: '0.85rem', color: '#fff' }}>
          <div className="d-flex align-items-center gap-2">
            <CheckCircle2 size={18} className="text-success" />
            <span>Buyer Protection</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <CheckCircle2 size={18} className="text-success" />
            <span>Fast Shipping</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <CheckCircle2 size={18} className="text-success" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div id="products">
        <div className="d-flex align-items-center justify-content-between mb-5 flex-wrap gap-2 animate-fade-up delay-1">
          <div>
            <span className="section-tag">Marketplace</span>
            <h2 className="section-title">Trending Now</h2>
          </div>
          <span style={{ color: 'var(--text-3)', fontSize: '0.875rem', fontWeight: 500 }}>
             Showing {products.length} hand-picked items
          </span>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center align-items-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">
              <Package size={48} />
            </div>
            <h4>No Products Found</h4>
            <p>Our sellers are busy adding new inventory. Check back soon!</p>
          </div>
        ) : (
          <div className="row g-3 g-md-4">
            {products.map((p, i) => (
              <div key={p._id} className={`col-6 col-md-4 col-lg-3 col-xl-2-4 animate-fade-up delay-${(i % 5) + 1}`}>
                <div className="product-card h-100 border-0 shadow-sm hover-shadow-xl transition-all duration-300">
                  <div className="product-card__img-wrapper bg-light position-relative" style={{ aspectRatio: '4/5', height: 'auto' }}>
                    {p.images?.length > 0 ? (
                      <img
                        src={`${BASE_URL}/product/image/${p.images[0]}`}
                        alt={p.name}
                        className="w-100 h-100 object-fit-cover"
                      />
                    ) : (
                      <div className="d-flex align-items-center justify-content-center h-100 opacity-20">
                        <ImageIcon size={48} />
                      </div>
                    )}
                    
                    {/* Badge Overlay */}
                    <span className="product-card__badge bg-primary text-white" style={{ fontSize: '10px' }}>
                      NEW
                    </span>

                    {/* Wishlist Button Overlay */}
                    <button 
                      className={`wishlist-btn ${wishlist.includes(p._id) ? 'active' : ''}`}
                      onClick={() => toggleWishlist(p._id)}
                    >
                      <Heart size={18} fill={wishlist.includes(p._id) ? "currentColor" : "none"} />
                    </button>
                    
                    {/* Hover Quick Action */}
                    <div className="position-absolute bottom-0 start-0 end-0 p-3 translate-y-10 transition-transform duration-300 card-hover-actions">
                         {/* Optional Quick View button could go here */}
                    </div>
                  </div>

                  <div className="product-card__body p-3 d-flex flex-column gap-1">
                    <div className="d-flex align-items-center gap-1 rating-stars small">
                        <Star size={12} fill="currentColor" />
                        <span className="text-dark fw-bold">{p.rating}</span>
                        <span className="text-muted">({p.reviews})</span>
                    </div>

                    <h3 className="product-card__name fw-bold mb-1" style={{ fontSize: '0.95rem' }}>{p.name}</h3>
                    <p className="product-card__desc text-muted mb-3" style={{ fontSize: '0.8rem' }}>{p.description}</p>
                    
                    <div className="mt-auto pt-2 border-top">
                      <div className="price-tag mb-3">
                        <span className="product-card__price fw-800 text-primary h5 mb-0">₹{p.price.toLocaleString()}</span>
                        <span className="price-original">₹{p.originalPrice.toLocaleString()}</span>
                        <span className="price-discount">25% OFF</span>
                      </div>
                      
                      <button
                        className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 py-2"
                        onClick={() => handleAddToCart(p._id)}
                        disabled={addingId === p._id}
                        style={{ borderRadius: 'var(--r-md)', fontSize: '0.85rem' }}
                      >
                        {addingId === p._id ? (
                          <span className="spinner-border spinner-border-sm" />
                        ) : (
                          <>
                            <ShoppingCart size={16} />
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
