import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

export function AuthContextProvider({ children }) {  
    const [user, setUser] = useState(null);
    const [loggedIn, setLoggedIn] = useState(false);
    const [token, setToken] = useState(null);

    function handleLogin(user, token) {
        setUser(user);
        setToken(token);
        setLoggedIn(true);
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
    }

    const logout = () => {
        setUser(null);
        setToken(null);
        setLoggedIn(false);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    function getLoggedInUser() {
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");
        return {
            token: token,
            user: user ? JSON.parse(user) : null
        };
    }

    // ✅ Initialize context from localStorage on mount
    useEffect(() => {
        const saved = getLoggedInUser();
        if (saved.token && saved.user) {
            setUser(saved.user);
            setToken(saved.token);
            setLoggedIn(true);
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, loggedIn, handleLogin, token, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
