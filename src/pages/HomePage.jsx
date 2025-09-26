import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../services/context/AuthContext";
import axios from "axios";

function HomePage() {
    const { user, loggedIn, handleLogin, logout } = useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [products, setProducts] = useState([]);

    const login = async () => {
        console.log(username, password);
        try {
            let response = await axios.post("http://localhost:8000/api/token/", {
                username,
                password
            });
            if (response.status === 200) {
                let token = response.data.token;
                handleLogin(username, token);
                alert("Login successful");
            } else {
                alert("Login failed");
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Something went wrong while logging in");
        }
    };

    const handleLogout = () => {
        logout();
        alert("Logged out");
    };

    const getProducts = async () => {
        try {
            let response = await axios.get("http://localhost:8000/api/products/");
            if (response.status === 200) {
                setProducts(response.data);
            } else {
                alert("Failed to fetch products");
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            alert("Error fetching products");
        }
    };

    useEffect(() => {
        if (loggedIn) {
            getProducts();
        }
    }, [loggedIn]);

    return (
        <>
            <h1>Home Page</h1>
            <h1>{user}</h1>
            <h1>{loggedIn ? "Logged In" : "Logged Out"}</h1>

            <input
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                placeholder="Password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={login}>Login</button>
            <button onClick={handleLogout}>Logout</button>

            {loggedIn && (
                <>
                    <h2>Welcome, {user}</h2>
                    <h2>Products</h2>
                    <ul>
                        {products.map((product) => (
                            <li key={product.id}>{product.name}</li>
                        ))}
                    </ul>
                </>
            )}
        </>
    );
}

export default HomePage;
