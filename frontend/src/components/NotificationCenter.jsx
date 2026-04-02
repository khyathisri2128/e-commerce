import { useContext, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Bell,
  CheckCheck,
  CreditCard,
  ExternalLink,
  Package,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
  Trash2,
  TriangleAlert,
  X
} from "lucide-react"
import { AuthContext } from "../context/AuthContext"
import { useNotifications } from "../context/NotificationContext"

const filterConfig = {
  buyer: ["all", "orders", "cart", "payments", "account", "system"],
  seller: ["all", "products", "inventory", "account", "system"]
}

const filterLabels = {
  all: "All",
  orders: "Orders",
  cart: "Cart",
  payments: "Payments",
  account: "Account",
  system: "System",
  products: "Products",
  inventory: "Inventory"
}

const categoryTheme = {
  orders: { icon: ShoppingBag, color: "var(--primary)", bg: "rgba(99,102,241,0.1)" },
  cart: { icon: ShoppingCart, color: "var(--accent)", bg: "rgba(245,158,11,0.12)" },
  payments: { icon: CreditCard, color: "var(--success)", bg: "rgba(16,185,129,0.12)" },
  account: { icon: ShieldCheck, color: "var(--primary-dark)", bg: "rgba(79,70,229,0.12)" },
  products: { icon: Store, color: "var(--accent-dark)", bg: "rgba(217,119,6,0.12)" },
  inventory: { icon: Package, color: "var(--danger)", bg: "rgba(239,68,68,0.12)" },
  system: { icon: Bell, color: "var(--text-2)", bg: "rgba(148,163,184,0.16)" }
}

function getRelativeTime(timestamp, nowValue) {
  const diffInSeconds = Math.max(0, Math.round((nowValue - new Date(timestamp).getTime()) / 1000))

  if (diffInSeconds < 45) return "Just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`

  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  })
}

function NotificationListItem({ item, nowValue, onAction, onDismiss, onMarkRead }) {
  const theme = categoryTheme[item.category] || categoryTheme.system
  const Icon = theme.icon

  return (
    <button
      type="button"
      className={`notification-item ${item.read ? "" : "notification-item--unread"}`}
      onClick={() => onMarkRead(item.id)}
    >
      <div className="notification-item__icon" style={{ background: theme.bg, color: theme.color }}>
        <Icon size={18} />
      </div>

      <div className="notification-item__content">
        <div className="notification-item__topline">
          <strong>{item.title}</strong>
          <span>{getRelativeTime(item.time, nowValue)}</span>
        </div>
        <p>{item.message}</p>

        <div className="notification-item__footer">
          <span className={`notification-chip notification-chip--${item.type}`}>{item.category}</span>
          {item.actionUrl && (
            <span className="notification-inline-link">
              {item.actionLabel || "Open"} <ExternalLink size={13} />
            </span>
          )}
        </div>
      </div>

      <div className="notification-item__actions">
        {item.actionUrl && (
          <button
            type="button"
            className="notification-action-btn"
            onClick={(event) => {
              event.stopPropagation()
              onAction(item)
            }}
          >
            Open
          </button>
        )}
        <button
          type="button"
          className="notification-icon-btn"
          aria-label="Dismiss notification"
          onClick={(event) => {
            event.stopPropagation()
            onDismiss(item.id)
          }}
        >
          <X size={16} />
        </button>
      </div>
    </button>
  )
}

function ToastItem({ item, onDismiss, onAction }) {
  const theme = categoryTheme[item.category] || categoryTheme.system
  const Icon = theme.icon

  return (
    <div className={`notification-toast notification-toast--${item.type}`}>
      <div className="notification-toast__icon" style={{ background: theme.bg, color: theme.color }}>
        <Icon size={18} />
      </div>
      <div className="notification-toast__content">
        <strong>{item.title}</strong>
        <p>{item.message}</p>
        {item.actionUrl && (
          <button type="button" className="notification-toast__link" onClick={() => onAction(item)}>
            {item.actionLabel || "View update"}
          </button>
        )}
      </div>
      <button type="button" className="notification-icon-btn" onClick={() => onDismiss(item.id)}>
        <X size={16} />
      </button>
    </div>
  )
}

export default function NotificationCenter() {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const {
    notifications,
    unreadCount,
    toasts,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearNotifications,
    dismissToast
  } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState("all")
  const [nowValue, setNowValue] = useState(Date.now())

  useEffect(() => {
    const intervalId = window.setInterval(() => setNowValue(Date.now()), 60000)
    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeydown(event) {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeydown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      window.removeEventListener("keydown", handleKeydown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const filters = filterConfig[user?.role] || ["all", "system"]
  const visibleNotifications = activeFilter === "all"
    ? notifications
    : notifications.filter(item => item.category === activeFilter)

  const newestLabel = useMemo(() => {
    if (!notifications.length) return "No recent alerts"
    return `Updated ${getRelativeTime(notifications[0].time, nowValue)}`
  }, [notifications, nowValue])

  function handleAction(item) {
    markAsRead(item.id)
    setIsOpen(false)
    navigate(item.actionUrl)
  }

  if (!user) {
    return (
      <div className="notification-toast-stack">
        {toasts.map(item => (
          <ToastItem key={item.id} item={item} onDismiss={dismissToast} onAction={handleAction} />
        ))}
      </div>
    )
  }

  return (
    <>
      <div className="notification-center">
        <button
          type="button"
          className={`notification-trigger ${unreadCount ? "notification-trigger--active" : ""}`}
          onClick={() => setIsOpen(true)}
          aria-label="Open notifications"
        >
          <Bell size={19} />
          {unreadCount > 0 && (
            <span className="notification-badge">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </button>
      </div>

      {isOpen && (
        <>
          <button type="button" className="notification-overlay" onClick={() => setIsOpen(false)} aria-label="Close notifications" />
          <aside className="notification-panel">
            <div className="notification-panel__header">
              <div>
                <div className="notification-panel__eyebrow">
                  <span className="notification-live-dot" />
                  Live notifications
                </div>
                <h3>Notifications</h3>
                <p>{newestLabel}</p>
              </div>
              <button type="button" className="notification-icon-btn" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="notification-panel__toolbar">
              <div className="notification-toolbar__summary">
                <strong>{notifications.length}</strong>
                <span>{unreadCount} unread</span>
              </div>
              <div className="notification-toolbar__actions">
                <button type="button" className="notification-secondary-btn" onClick={markAllAsRead}>
                  <CheckCheck size={15} />
                  Mark all read
                </button>
                <button type="button" className="notification-secondary-btn notification-secondary-btn--danger" onClick={clearNotifications}>
                  <Trash2 size={15} />
                  Clear
                </button>
              </div>
            </div>

            <div className="notification-filter-row">
              {filters.map(filter => (
                <button
                  key={filter}
                  type="button"
                  className={`notification-filter-pill ${activeFilter === filter ? "notification-filter-pill--active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filterLabels[filter] || filter}
                </button>
              ))}
            </div>

            <div className="notification-panel__body">
              {visibleNotifications.length === 0 ? (
                <div className="notification-empty-state">
                  <TriangleAlert size={32} />
                  <h4>No alerts here</h4>
                  <p>New commerce activity, account updates, and checkout signals will show up here.</p>
                </div>
              ) : (
                <div className="notification-list">
                  {visibleNotifications.map(item => (
                    <NotificationListItem
                      key={item.id}
                      item={item}
                      nowValue={nowValue}
                      onAction={handleAction}
                      onDismiss={removeNotification}
                      onMarkRead={markAsRead}
                    />
                  ))}
                </div>
              )}
            </div>
          </aside>
        </>
      )}

      <div className="notification-toast-stack">
        {toasts.map(item => (
          <ToastItem key={item.id} item={item} onDismiss={dismissToast} onAction={handleAction} />
        ))}
      </div>
    </>
  )
}
