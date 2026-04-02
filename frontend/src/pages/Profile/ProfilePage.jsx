import { useContext, useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  Building2,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Mail,
  MapPin,
  Package,
  PencilLine,
  Phone,
  Save,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck
} from "lucide-react"
import API from "../../services/axiosInstance"
import { AuthContext } from "../../context/AuthContext"
import { useNotifications } from "../../context/NotificationContext"

const roleContent = {
  buyer: {
    tag: "Customer Account",
    title: "Buyer Profile",
    subtitle: "Manage your delivery details, preferences, and shopping identity.",
    accent: "var(--primary)",
    icon: ShoppingBag,
    statsLabel: "Orders placed",
    cta: { to: "/buyer/order", label: "View Orders", icon: ClipboardList },
    secondaryCta: { to: "/buyer/dashboard", label: "Go to Dashboard", icon: LayoutDashboard },
    heroCopy: "Keep your address and contact details current so checkout stays fast and hassle-free."
  },
  seller: {
    tag: "Seller Account",
    title: "Seller Profile",
    subtitle: "Manage your store identity, business contact details, and seller presence.",
    accent: "var(--accent)",
    icon: Store,
    statsLabel: "Products live",
    cta: { to: "/seller/add-product", label: "Add Product", icon: Package },
    secondaryCta: { to: "/seller/dashboard", label: "Seller Dashboard", icon: LayoutDashboard },
    heroCopy: "A complete seller profile builds trust and makes your storefront feel professional."
  }
}

function formatDate(value) {
  if (!value) return "Recently joined"

  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  })
}

function buildProfileStats(role, payload) {
  if (role === "seller") {
    const products = payload || []
    const lowStockCount = products.filter(product => Number(product.stock || 0) <= 5).length
    const inventoryValue = products.reduce((sum, product) => (
      sum + (Number(product.price || 0) * Number(product.stock || 0))
    ), 0)

    return {
      primaryValue: products.length,
      secondaryValue: lowStockCount,
      tertiaryValue: inventoryValue,
      secondaryLabel: "Low stock alerts",
      tertiaryLabel: "Inventory value"
    }
  }

  const orders = payload || []
  const totalSpent = orders.reduce((sum, order) => sum + Number(order.totalAmount || 0), 0)
  const deliveredCount = orders.filter(order => (order.status || "").toLowerCase() === "delivered").length

  return {
    primaryValue: orders.length,
    secondaryValue: deliveredCount,
    tertiaryValue: totalSpent,
    secondaryLabel: "Delivered",
    tertiaryLabel: "Total spent"
  }
}

function calculateCompletion(role, profile) {
  const requiredFields = role === "seller"
    ? ["name", "phone", "storeName", "addressLine1", "city", "state", "postalCode", "country", "bio"]
    : ["name", "phone", "addressLine1", "city", "state", "postalCode", "country", "bio"]

  const completed = requiredFields.filter(field => String(profile?.[field] || "").trim()).length
  return Math.round((completed / requiredFields.length) * 100)
}

export default function ProfilePage({ role }) {
  const { user, updateUser } = useContext(AuthContext)
  const { addNotification } = useNotifications()
  const [profile, setProfile] = useState(null)
  const [metricsPayload, setMetricsPayload] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const content = roleContent[role]
  const RoleIcon = content.icon
  const primaryStats = useMemo(
    () => buildProfileStats(role, metricsPayload),
    [role, metricsPayload]
  )

  useEffect(() => {
    let ignore = false

    async function loadProfile() {
      try {
        const profileRequest = API.get("/profile/me")
        const metricsRequest = role === "seller"
          ? API.get("/product/my-products")
          : API.get("/orders/my-orders")

        const [profileRes, metricsRes] = await Promise.all([profileRequest, metricsRequest])

        if (ignore) return

        setProfile(profileRes.data.profile)
        setMetricsPayload(metricsRes.data || [])
      } catch (err) {
        console.log(err)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      ignore = true
    }
  }, [role])

  function handleChange(event) {
    const { name, value } = event.target
    setProfile(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setSaving(true)
      const { data } = await API.put("/profile/me", profile)
      setProfile(data.profile)

      updateUser({
        ...user,
        name: data.profile.name,
        email: data.profile.email,
        role: data.profile.role,
        phone: data.profile.phone,
        storeName: data.profile.storeName
      })

      addNotification({
        title: role === "seller" ? "Store profile updated" : "Profile updated",
        message: role === "seller"
          ? "Your seller details are live and ready for customers."
          : "Your account details were saved successfully.",
        type: "success",
        category: "account"
      })
    } catch (err) {
      console.log(err)
      addNotification({
        title: "Profile update failed",
        message: err.response?.data?.message || "Please try again.",
        type: "error",
        category: "account"
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading || !profile) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-primary" style={{ width: "2rem", height: "2rem" }} role="status" />
      </div>
    )
  }

  const completion = calculateCompletion(role, profile)
  const initials = (profile.name || user?.name || "A")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join("")

  const PrimaryCtaIcon = content.cta.icon
  const SecondaryCtaIcon = content.secondaryCta.icon

  return (
    <div className="page-wrapper container py-5 mt-4">
      {/* Header with quick actions */}
      <div className="d-flex align-items-center justify-content-between mb-5 flex-wrap gap-4 animate-fade-up">
        <div>
          <span className="section-tag">{content.tag}</span>
          <h1 className="fw-800 mb-2 mt-1" style={{ fontSize: '2.5rem', letterSpacing: '-1.5px' }}>{content.title}</h1>
          <p className="text-muted mb-0">{content.subtitle}</p>
        </div>
        <div className="d-flex gap-2">
          <Link to={content.secondaryCta.to} className="btn btn-outline-primary shadow-sm px-4" style={{ borderRadius: 'var(--r-full)' }}>
             <SecondaryCtaIcon size={18} className="me-2" />
             {content.secondaryCta.label}
          </Link>
          <Link to={content.cta.to} className="btn btn-primary shadow-sm px-4" style={{ borderRadius: 'var(--r-full)' }}>
             <PrimaryCtaIcon size={18} className="me-2" />
             {content.cta.label}
          </Link>
        </div>
      </div>

      {/* Identity Hero Section */}
      <div className="profile-hero animate-fade-up delay-1 mb-5">
        <div className="profile-hero__identity">
          <div className="profile-avatar" style={{ 
            background: role === 'seller' 
              ? 'linear-gradient(135deg, var(--accent), #f97316)' 
              : 'linear-gradient(135deg, var(--primary), #818cf8)' 
          }}>
            {initials || "A"}
          </div>
          <div>
            <div className="profile-pill">
              <RoleIcon size={14} />
              {role === "seller" ? "Verified ShopVerse Partner" : "Premium ShopVerse Buyer"}
            </div>
            <h2 className="fw-800 mb-2">{profile.name || "Set your Name"}</h2>
            <div className="profile-meta">
              <span><Mail size={16} /> {profile.email}</span>
              <span><CalendarDays size={16} /> Member since {formatDate(profile.createdAt)}</span>
              {role === 'seller' && profile.storeName && (
                <span><Store size={16} /> {profile.storeName}</span>
              )}
            </div>
          </div>
        </div>

        <div className="profile-hero__stats">
          <div className="profile-insight-card">
            <span className="profile-insight-card__label">{content.statsLabel}</span>
            <strong>{primaryStats.primaryValue}</strong>
          </div>
          <div className="profile-insight-card">
            <span className="profile-insight-card__label">{primaryStats.secondaryLabel}</span>
            <strong>{primaryStats.secondaryValue}</strong>
          </div>
          <div className="profile-insight-card">
            <span className="profile-insight-card__label">{primaryStats.tertiaryLabel}</span>
            <strong>₹{primaryStats.tertiaryValue.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {/* Left Column: Progress & Insights */}
        <div className="col-lg-4 animate-fade-up delay-1">
          <div className="sticky-top" style={{ top: '6rem', zIndex: 10 }}>
            <div className="profile-card mb-4">
              <div className="profile-card__section">
                <div className="d-flex align-items-center justify-content-between mb-3">
                   <h3 className="h5 fw-800 mb-0">Profile Health</h3>
                   <span className="badge rounded-pill bg-primary-light text-primary fw-800 px-3 py-2" style={{ fontSize: '10px' }}>
                     {completion}% COMPLETE
                   </span>
                </div>
                <div className="profile-progress bg-light" style={{ height: '8px' }}>
                  <div className="profile-progress__bar bg-primary" style={{ width: `${completion}%` }} />
                </div>
                <p className="mt-3 text-muted small">A complete profile builds trust with {role === 'seller' ? 'your customers' : 'our delivery partners'}.</p>
              </div>

              <div className="profile-card__section">
                <h3 className="h6 fw-800 mb-4 opacity-50 text-uppercase letter-spacing-1">Activity Highlights</h3>
                <div className="profile-highlight-list">
                  <div className="profile-highlight-item">
                    <div className="p-2 rounded-3 bg-primary-light text-primary">
                       <ShieldCheck size={20} />
                    </div>
                    <div>
                      <strong>Security Verified</strong>
                      <span>Two-factor authentication and identity checks passed.</span>
                    </div>
                  </div>
                  <div className="profile-highlight-item">
                    <div className="p-2 rounded-3 bg-success-light text-success">
                       <MapPin size={20} />
                    </div>
                    <div>
                      <strong>Saved Locations</strong>
                      <span>{profile.addressLine1 ? "Primary billing address is set." : "No address saved for faster checkout."}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-spark-card glass-morphism">
               <Sparkles size={24} className="text-warning flex-shrink-0" />
               <p className="mb-0 small">
                 {role === 'seller' 
                   ? 'Complete your Store Story to appear in trending marketplace collections.' 
                   : 'Save your delivery preferences for priority processing on your next order.'}
               </p>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Form */}
        <div className="col-lg-8 animate-fade-up delay-2">
          <form className="profile-card" onSubmit={handleSubmit}>
            <div className="profile-card__section bg-light border-bottom">
               <h3 className="h5 fw-800 mb-2">Account Information</h3>
               <p className="text-muted small mb-0">Update your public presence and private contact details.</p>
            </div>

            <div className="profile-card__section">
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label fw-600">Full Name</label>
                  <div className="profile-input-icon">
                    <User size={18} />
                    <input
                      className="form-control"
                      name="name"
                      value={profile.name || ""}
                      onChange={handleChange}
                      placeholder="Your business or full name"
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-600">Email (Read-only)</label>
                  <div className="profile-input-icon opacity-75">
                    <Mail size={18} />
                    <input className="form-control bg-light" value={profile.email || ""} readOnly />
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-600">Contact Number</label>
                  <div className="profile-input-icon">
                    <Phone size={18} />
                    <input
                      className="form-control"
                      name="phone"
                      value={profile.phone || ""}
                      onChange={handleChange}
                      placeholder="+91-1234567890"
                    />
                  </div>
                </div>

                {role === "seller" && (
                  <div className="col-md-6">
                    <label className="form-label fw-600">Store Name</label>
                    <div className="profile-input-icon">
                      <Building2 size={18} />
                      <input
                        className="form-control"
                        name="storeName"
                        value={profile.storeName || ""}
                        onChange={handleChange}
                        placeholder="Brand or Shop name"
                      />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-4">
                 <label className="form-label fw-600">Biography / Store Story</label>
                 <textarea
                   className="form-control"
                   name="bio"
                   rows="4"
                   value={profile.bio || ""}
                   onChange={handleChange}
                   placeholder={role === 'seller' ? "Our store started in..." : "I prefer delivery between 9 AM and 5 PM..."}
                   style={{ borderRadius: 'var(--r-lg)', resize: 'none' }}
                 />
              </div>
            </div>

            <div className="profile-card__section bg-light border-top border-bottom">
               <h3 className="h5 fw-800 mb-2">Location & Logistics</h3>
               <p className="text-muted small mb-0">Ensuring our partners can reach you without any delays.</p>
            </div>

            <div className="profile-card__section">
              <div className="row g-4">
                <div className="col-12">
                  <label className="form-label fw-600">Primary Street Address</label>
                  <input
                    className="form-control"
                    name="addressLine1"
                    value={profile.addressLine1 || ""}
                    onChange={handleChange}
                    placeholder="Building No, Street, Landmark"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-600">City</label>
                  <input className="form-control" name="city" value={profile.city || ""} onChange={handleChange} placeholder="City name" />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-600">State / Region</label>
                  <input className="form-control" name="state" value={profile.state || ""} onChange={handleChange} placeholder="State" />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-600">Postal Code</label>
                  <input className="form-control" name="postalCode" value={profile.postalCode || ""} onChange={handleChange} placeholder="6-digit PIN" />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-600">Country</label>
                  <input className="form-control" name="country" value={profile.country || ""} onChange={handleChange} placeholder="Country" />
                </div>
              </div>
            </div>

            <div className="profile-card__footer d-flex align-items-center justify-content-between gap-3 p-4">
               <div className="text-muted small">
                  <ShieldCheck size={16} className="me-1 text-success" />
                  Your data is protected and stored securely.
               </div>
               <button className="btn btn-primary px-5 py-2 shadow" type="submit" disabled={saving} style={{ borderRadius: 'var(--r-full)' }}>
                {saving ? (
                  <span className="spinner-border spinner-border-sm me-2" />
                ) : (
                  <Save size={18} className="me-2" />
                )}
                {saving ? "Saving Changes..." : "Secure Update"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
