import { useState, useEffect } from 'react'
import axios from '../../services/axiosInstance'
import { Link } from 'react-router-dom'
import { useNotifications } from '../../context/NotificationContext'
import { 
  Package, 
  FileText, 
  Tag, 
  IndianRupee, 
  BarChart3, 
  CheckCircle2, 
  Rocket, 
  Camera, 
  ArrowLeft 
} from 'lucide-react'

export default function AddProduct() {
  const [product, setProduct] = useState({ name: "", description: "", price: "", category: "", stock: "" })
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  const [previews, setPreviews] = useState([])
  const [success, setSuccess] = useState(false)
  const { addNotification } = useNotifications()

  function handleChange(e) {
    setProduct(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleImageChange(e) {
    const files = e.target.files
    if (!files) return
    setImages(files)
    
    // Revoke previous URLs to prevent memory leaks
    previews.forEach(url => URL.revokeObjectURL(url))
    
    const urls = Array.from(files).map(f => URL.createObjectURL(f))
    setPreviews(urls)
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      previews.forEach(url => URL.revokeObjectURL(url))
    }
  }, [previews])

  function handleAddProduct(e) {
    e.preventDefault()
    const formData = new FormData()
    formData.append("name", product.name)
    formData.append("description", product.description)
    formData.append("price", Number(product.price))
    formData.append("category", product.category)
    formData.append("stock", Number(product.stock))
    for (let i = 0; i < images.length; i++) formData.append("images", images[i])

    setLoading(true)
    axios.post("/product/add-product", formData, { headers: { "Content-Type": "multipart/form-data" } })
      .then(() => {
        addNotification({
          title: "Product published",
          message: `${product.name} is now live in your marketplace feed.`,
          type: "success",
          category: "products",
          actionUrl: "/seller/dashboard",
          actionLabel: "Open dashboard"
        })
        setProduct({ name: "", description: "", price: "", category: "", stock: "" })
        setImages([])
        setPreviews([])
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3500)
      })
      .catch(err => {
        addNotification({
          title: "Product publish failed",
          message: err.response?.data?.message || "Please try again.",
          type: "error",
          category: "products"
        })
        alert("Error adding product. Please try again.")
      })
      .finally(() => setLoading(false))
  }

  return (
    <div className="page-wrapper">
      <div className="page-header animate-fade-up">
        <div>
          <span className="section-tag">Seller Portal</span>
          <h1 className="page-title">Add New Product</h1>
          <p className="page-subtitle">Fill in the details to list your product on the marketplace</p>
        </div>
        <Link to="/seller/dashboard" className="btn btn-outline-primary d-flex align-items-center gap-2" style={{ borderRadius: '999px' }}>
          <ArrowLeft size={18} />
          My Products
        </Link>
      </div>

      {success && (
        <div className="animate-fade-up mb-4" style={{
          background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
          borderRadius: 'var(--r-md)', padding: '1rem 1.5rem',
          display: 'flex', alignItems: 'center', gap: 10,
          color: '#065F46', fontWeight: 600, fontSize: '0.9rem'
        }}>
          <CheckCircle2 size={20} className="text-success" />
          Product published successfully!
        </div>
      )}

      <div className="row g-4">
        {/* Form */}
        <div className="col-12 col-lg-8">
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--r-xl)', padding: '2rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <form onSubmit={handleAddProduct}>
              {/* Name */}
              <div className="mb-4">
                <label className="form-label">PRODUCT NAME</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }}>
                    <Package size={18} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: '2.75rem' }}
                    placeholder="e.g. Premium Wireless Headphones"
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="form-label">DESCRIPTION</label>
                <div style={{ position: 'relative' }}>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Describe your product's features, materials, dimensions..."
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                    required
                    style={{ paddingLeft: '2.75rem' }}
                  />
                  <span style={{ position: 'absolute', left: '1rem', top: '1.25rem', color: 'var(--text-3)' }}>
                    <FileText size={18} />
                  </span>
                </div>
              </div>

              {/* Category + Price in row */}
              <div className="row g-3 mb-4">
                <div className="col-12 col-sm-6">
                  <label className="form-label">CATEGORY</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }}>
                      <Tag size={18} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      style={{ paddingLeft: '2.75rem' }}
                      placeholder="e.g. Electronics"
                      name="category"
                      value={product.category}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label">PRICE (₹)</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{
                      position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                      color: 'var(--primary)'
                    }}>
                      <IndianRupee size={18} />
                    </span>
                    <input
                      type="number"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      placeholder="0.00"
                      name="price"
                      value={product.price}
                      onChange={handleChange}
                      required
                      min="1"
                    />
                  </div>
                </div>
              </div>

              {/* Stock */}
              <div className="mb-4 col-12 col-sm-6">
                <label className="form-label">INITIAL STOCK</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }}>
                    <BarChart3 size={18} />
                  </span>
                  <input
                    type="number"
                    className="form-control"
                    style={{ paddingLeft: '2.75rem' }}
                    placeholder="e.g. 100"
                    name="stock"
                    value={product.stock}
                    onChange={handleChange}
                    min="0"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 d-flex align-items-center justify-content-center gap-2"
                style={{ borderRadius: '999px', marginTop: '0.5rem' }}
                disabled={loading}
              >
                {loading ? (
                  <><span className="spinner-border spinner-border-sm" /> Publishing...</>
                ) : (
                  <>Publish Product <Rocket size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Image Upload Panel */}
        <div className="col-12 col-lg-4">
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--r-xl)', padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)', position: 'sticky', top: 'calc(var(--nav-height) + 16px)'
          }}>
            <h5 style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem' }}>Product Images</h5>

            <label style={{
              display: 'block', border: '2px dashed var(--border)',
              borderRadius: 'var(--r-lg)', padding: '2rem 1rem',
              textAlign: 'center', cursor: 'pointer', transition: 'var(--t-base)',
              background: 'var(--surface-2)'
            }}
              className="upload-zone"
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--primary)'
                e.currentTarget.style.background = 'rgba(99,102,241,0.04)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background = 'var(--surface-2)'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <Camera size={40} className="text-primary mb-1" />
                <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', margin: 0, fontWeight: 600 }}>
                  Click to upload images
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', margin: 0 }}>
                  PNG, JPG, WEBP up to 10MB
                </p>
              </div>
              <input
                type="file"
                multiple
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: 'none' }}
              />
            </label>

            {previews.length > 0 && (
              <div className="mt-3">
                <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-3)', marginBottom: '0.5rem' }}>
                  Preview ({previews.length})
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {previews.map((url, i) => (
                    <div key={i} style={{ borderRadius: 'var(--r-sm)', overflow: 'hidden', aspectRatio: '1', background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                      <img src={url} alt={`preview-${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
