import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react"
import { AuthContext } from "./AuthContext"

const NotificationContext = createContext()
const MAX_NOTIFICATIONS = 60
const TOAST_LIMIT = 4
const DEFAULT_CATEGORY = "system"
const DEFAULT_TYPE = "info"

const roleWelcomeNotifications = {
  buyer: {
    title: "Account ready",
    message: "Save your address and payment flow details for faster checkout.",
    category: "account",
    type: "info",
    actionUrl: "/buyer/profile",
    actionLabel: "Complete profile",
    dedupeKey: "buyer-welcome"
  },
  seller: {
    title: "Seller hub is live",
    message: "Complete your seller profile so your storefront looks polished and trustworthy.",
    category: "account",
    type: "info",
    actionUrl: "/seller/profile",
    actionLabel: "Edit profile",
    dedupeKey: "seller-welcome"
  }
}

function buildStorageKey(user) {
  if (!user?.id || !user?.role) return null
  return `shopverse_notifications_${user.role}_${user.id}`
}

function normalizeNotification(payload, legacyType = DEFAULT_TYPE) {
  if (typeof payload === "string") {
    return normalizeNotification({
      title: legacyType === "success" ? "Success update" : "New update",
      message: payload,
      type: legacyType
    })
  }

  const timestamp = payload.time || new Date().toISOString()

  return {
    id: payload.id || `${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
    title: payload.title || "New update",
    message: payload.message || "",
    type: payload.type || DEFAULT_TYPE,
    category: payload.category || DEFAULT_CATEGORY,
    time: timestamp,
    read: Boolean(payload.read),
    actionUrl: payload.actionUrl || "",
    actionLabel: payload.actionLabel || "",
    dedupeKey: payload.dedupeKey || "",
    silentToast: Boolean(payload.silentToast)
  }
}

function mergeNotification(existingNotification, nextNotification) {
  return {
    ...existingNotification,
    ...nextNotification,
    id: existingNotification.id,
    read: nextNotification.read ?? false,
    time: nextNotification.time || new Date().toISOString()
  }
}

export const useNotifications = () => useContext(NotificationContext)

export const NotificationProvider = ({ children }) => {
  const { user } = useContext(AuthContext)
  const [notifications, setNotifications] = useState([])
  const [toasts, setToasts] = useState([])
  const toastTimersRef = useRef(new Map())
  const storageKey = useMemo(() => buildStorageKey(user), [user])

  useEffect(() => {
    if (!storageKey) {
      setNotifications([])
      setToasts([])
      return
    }

    const saved = localStorage.getItem(storageKey)

    if (saved) {
      try {
        setNotifications(JSON.parse(saved))
        return
      } catch (err) {
        console.log("Notification storage parse error:", err)
      }
    }

    const welcomeNotification = roleWelcomeNotifications[user?.role]
    setNotifications(welcomeNotification ? [normalizeNotification(welcomeNotification)] : [])
  }, [storageKey, user?.role])

  useEffect(() => {
    if (!storageKey) return
    localStorage.setItem(storageKey, JSON.stringify(notifications))
  }, [notifications, storageKey])

  useEffect(() => {
    if (!storageKey) return undefined

    function handleStorage(event) {
      if (event.key !== storageKey || !event.newValue) return

      try {
        setNotifications(JSON.parse(event.newValue))
      } catch (err) {
        console.log("Notification sync error:", err)
      }
    }

    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [storageKey])

  useEffect(() => {
    return () => {
      toastTimersRef.current.forEach(timeoutId => window.clearTimeout(timeoutId))
      toastTimersRef.current.clear()
    }
  }, [])

  function dismissToast(id) {
    setToasts(prev => prev.filter(toast => toast.id !== id))

    if (toastTimersRef.current.has(id)) {
      window.clearTimeout(toastTimersRef.current.get(id))
      toastTimersRef.current.delete(id)
    }
  }

  function queueToast(notification) {
    setToasts(prev => [notification, ...prev.filter(item => item.id !== notification.id)].slice(0, TOAST_LIMIT))

    if (toastTimersRef.current.has(notification.id)) {
      window.clearTimeout(toastTimersRef.current.get(notification.id))
    }

    const timeoutId = window.setTimeout(() => dismissToast(notification.id), 4200)
    toastTimersRef.current.set(notification.id, timeoutId)
  }

  function addNotification(payload, legacyType = DEFAULT_TYPE) {
    const nextNotification = normalizeNotification(payload, legacyType)

    setNotifications(prev => {
      let nextState = prev

      if (nextNotification.dedupeKey) {
        const existing = prev.find(item => item.dedupeKey === nextNotification.dedupeKey)
        if (existing) {
          nextState = [
            mergeNotification(existing, nextNotification),
            ...prev.filter(item => item.id !== existing.id)
          ]
        } else {
          nextState = [nextNotification, ...prev]
        }
      } else {
        nextState = [nextNotification, ...prev]
      }

      return nextState.slice(0, MAX_NOTIFICATIONS)
    })

    if (!nextNotification.silentToast) {
      queueToast(nextNotification)
    }

    return nextNotification
  }

  function markAsRead(id) {
    setNotifications(prev => prev.map(item => (
      item.id === id ? { ...item, read: true } : item
    )))
  }

  function markAllAsRead() {
    setNotifications(prev => prev.map(item => ({ ...item, read: true })))
  }

  function removeNotification(id) {
    setNotifications(prev => prev.filter(item => item.id !== id))
    dismissToast(id)
  }

  function clearNotifications() {
    setNotifications([])
    setToasts([])
    toastTimersRef.current.forEach(timeoutId => window.clearTimeout(timeoutId))
    toastTimersRef.current.clear()
  }

  const unreadCount = useMemo(
    () => notifications.filter(item => !item.read).length,
    [notifications]
  )

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      toasts,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification,
      clearNotifications,
      dismissToast
    }}>
      {children}
    </NotificationContext.Provider>
  )
}
