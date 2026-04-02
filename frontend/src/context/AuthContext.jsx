import { useState, useEffect, createContext } from "react"
export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const storedUser = localStorage.getItem("user")
        const storedToken = localStorage.getItem("token")
        if (storedToken && storedUser) {
            setUser(JSON.parse(storedUser))
        }
        setLoading(false)
    }, [])

    function login(data) {
        setUser(data.user)
        localStorage.setItem("token", data.accessToken)
        localStorage.setItem("user", JSON.stringify(data.user))
    }

    function logout() {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setUser(null)
    }

    function updateUser(nextUser) {
        setUser(nextUser)
        localStorage.setItem("user", JSON.stringify(nextUser))
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
            {children}
        </AuthContext.Provider>
    )
}
