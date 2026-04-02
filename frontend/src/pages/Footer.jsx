import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

// Custom Brand Icons (Lucide-style SVGs)
const Twitter = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const Instagram = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const Facebook = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const Linkedin = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  const socialLinks = [
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Facebook, href: '#' },
    { icon: Linkedin, href: '#' }
  ]
  
  return (
    <footer style={{ 
      background: 'var(--nav-bg)', 
      backdropFilter: 'blur(18px)',
      borderTop: '1px solid rgba(255,255,255,0.08)',
      padding: '4rem 1.5rem 2rem',
      color: 'rgba(255,255,255,0.6)',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Brand */}
          <div className="col-12 col-md-4">
            <Link className="navbar-brand mb-3 d-flex align-items-center" to="/" style={{ fontSize: '1.5rem', width: 'fit-content' }}>
              <ShoppingBag size={24} className="me-2" style={{ color: '#818cf8' }} />
              ShopVerse
            </Link>
            <p style={{ maxWidth: '300px', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Experience the next generation of online shopping. Premium products, secure payments, and worldwide delivery.
            </p>
            <div className="d-flex gap-3 mt-4">
              {socialLinks.map((social, i) => (
                <a key={i} href={social.href} style={{ 
                  width: 38, height: 38, borderRadius: '50%', 
                  background: 'rgba(255,255,255,0.05)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', textDecoration: 'none', transition: 'var(--t-fast)',
                  border: '1px solid rgba(255,255,255,0.08)'
                }} onMouseOver={e => {
                  e.currentTarget.style.background = 'rgba(129,140,248,0.2)'
                  e.currentTarget.style.borderColor = 'rgba(129,140,248,0.4)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                   onMouseOut={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}>
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="col-6 col-md-2">
            <h6 style={{ color: '#fff', fontWeight: 700, marginBottom: '1.25rem' }}>Shop</h6>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.85rem' }}>
              <li><Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link></li>
              <li><Link to="/products" style={{ color: 'inherit', textDecoration: 'none' }}>All Products</Link></li>
              <li><Link to="/categories" style={{ color: 'inherit', textDecoration: 'none' }}>Categories</Link></li>
              <li><Link to="/featured" style={{ color: 'inherit', textDecoration: 'none' }}>Featured</Link></li>
            </ul>
          </div>
          
          <div className="col-6 col-md-2">
            <h6 style={{ color: '#fff', fontWeight: 700, marginBottom: '1.25rem' }}>Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.85rem' }}>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Help Center</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Track Order</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Shipping Info</a></li>
              <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Returns</a></li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div className="col-12 col-md-4">
            <h6 style={{ color: '#fff', fontWeight: 700, marginBottom: '1.25rem' }}>Stay Updated</h6>
            <p style={{ fontSize: '0.85rem' }}>Subscribe to our newsletter for exclusive offers and updates.</p>
            <div className="mt-3 d-flex gap-2">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Enter email" 
                style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  borderRadius: '999px',
                  paddingLeft: '1.25rem'
                }} 
              />
              <button className="btn btn-primary" style={{ borderRadius: '999px', padding: '0 1.5rem' }}>
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div style={{ 
          paddingTop: '2rem', 
          borderTop: '1px solid rgba(255,255,255,0.05)', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem'
        }}>
          <span>&copy; {currentYear} ShopVerse Inc. All rights reserved.</span>
          <div className="d-flex gap-4">
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
