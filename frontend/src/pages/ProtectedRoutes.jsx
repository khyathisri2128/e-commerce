import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { ShieldAlert, Home as HomeIcon } from "lucide-react"

export default function ProtectedRoute({ children, roles }) {

    const { user, loading } = useContext(AuthContext)

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
                <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />
    }

    return children
}

export const Unauthorized = () => {
    return (
        <div className="auth-container">
            <div className="auth-card text-center" style={{ maxWidth: '440px' }}>
                <div style={{ 
                    width: 80, height: 80, borderRadius: '50%', 
                    background: 'rgba(239, 68, 68, 0.1)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--danger)', margin: '0 auto 1.5rem',
                    border: '2px solid rgba(239, 68, 68, 0.2)',
                    boxShadow: '0 8px 16px rgba(239, 68, 68, 0.15)'
                }}>
                    <ShieldAlert size={40} strokeWidth={2.5} />
                </div>
                <h2 className="fw-bold mb-3" style={{ color: 'var(--text-1)', fontSize: '1.75rem' }}>Access Denied</h2>
                <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>You do not have permission to view this page. Please contact support if you think this is a mistake.</p>
                <div className="d-grid gap-2">
                    <button 
                        className="btn btn-primary d-flex align-items-center justify-content-center gap-2" 
                        onClick={() => window.location.href = '/'} 
                        style={{ borderRadius: '999px', padding: '0.75rem' }}
                    >
                        <HomeIcon size={18} />
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    )
}